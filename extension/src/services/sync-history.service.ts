import { LeetCodeAPIService } from "./leetcode-api.service";
import { GitHubFileService } from "./github-file.service";
import { IndexedDBService } from "./indexdb.service";
import type { LeetCodeProblem, Submission } from "~types/leetcode";

interface SyncProgress {
  total: number;
  synced: number;
  failed: number;
  current: string;
}

export class SyncHistoryService {
  private static readonly RATE_LIMIT_DELAY = 1000;
  private static readonly BATCH_SIZE = 3;

  static async syncAllSolvedProblems(
    token: string,
    username: string,
    repo: string,
    settings: { groupByDifficulty?: boolean; syncMultiple?: boolean },
    onProgress?: (progress: SyncProgress) => void
  ): Promise<{ success: number; failed: number }> {
    try {
      const leetcodeUsername = await LeetCodeAPIService.detectUsername();
      if (!leetcodeUsername) {
        throw new Error("Could not detect LeetCode username");
      }

      // First, get all local submissions from IndexedDB (if available)
      const localSubmissions = await IndexedDBService.getAllLocalSubmissions();
      console.log(`Found ${localSubmissions.length} local submissions in IndexedDB`);

      // Create a map of local code by problemId_language
      const localCodeMap = new Map<string, string>();
      localSubmissions.forEach((sub) => {
        const key = `${sub.problemId}_${sub.language.toLowerCase()}`;
        localCodeMap.set(key, sub.code);
      });

      // Get ALL problem slugs from LeetCode API
      const allProblemSlugs = await LeetCodeAPIService.getAllSubmissions(leetcodeUsername);

      if (allProblemSlugs.length === 0) {
        throw new Error("No submissions found");
      }

      console.log(`Found ${allProblemSlugs.length} total problems from LeetCode`);

      const progress: SyncProgress = {
        total: allProblemSlugs.length,
        synced: 0,
        failed: 0,
        current: "Fetching submissions...",
      };

      if (onProgress) onProgress({ ...progress });

      // Process each problem
      for (let i = 0; i < allProblemSlugs.length; i++) {
        const titleSlug = allProblemSlugs[i];

        try {
          // Get all submissions for this problem
          const submissions = await this.getSubmissionsForProblem(titleSlug, localCodeMap);

          if (submissions.length === 0) {
            progress.failed++;
            continue;
          }

          const latest = submissions[0];
          progress.current = latest.question.title;
          if (onProgress) onProgress({ ...progress });

          const problem: LeetCodeProblem = {
            id: latest.question.questionFrontendId,
            title: latest.question.title,
            slug: latest.question.titleSlug,
            difficulty: latest.question.difficulty,
            tags: latest.question.topicTags?.map((t: any) => t.name) || [],
            description: latest.question.content,
            hints: latest.question.hints || [],
            images: [],
            url: `https://leetcode.com/problems/${latest.question.titleSlug}/`,
          };

          // Sync each language version if syncMultiple is enabled
          if (settings.syncMultiple) {
            for (const sub of submissions) {
              const submission: Submission = {
                code: sub.code,
                language: IndexedDBService.getLanguageFromKey(sub.lang.name),
                status: "Accepted",
                timestamp: parseInt(sub.timestamp) * 1000,
                problemId: latest.question.questionFrontendId,
              };

              await GitHubFileService.syncSubmissionToGitHub(
                token,
                username,
                repo,
                problem,
                submission,
                settings
              );
            }
          } else {
            // Only sync the latest submission
            const submission: Submission = {
              code: latest.code,
              language: IndexedDBService.getLanguageFromKey(latest.lang.name),
              status: "Accepted",
              timestamp: parseInt(latest.timestamp) * 1000,
              problemId: latest.question.questionFrontendId,
            };

            await GitHubFileService.syncSubmissionToGitHub(
              token,
              username,
              repo,
              problem,
              submission,
              settings
            );
          }

          progress.synced++;
          if (onProgress) onProgress({ ...progress });
        } catch (error) {
          console.error(`Failed to sync ${titleSlug}:`, error);
          progress.failed++;
          if (onProgress) onProgress({ ...progress });
        }

        if (i + 1 < allProblemSlugs.length) {
          await this.delay(this.RATE_LIMIT_DELAY);
        }
      }

      return {
        success: progress.synced,
        failed: progress.failed,
      };
    } catch (error) {
      console.error("Sync history failed:", error);
      throw error;
    }
  }

  // Helper method to get submissions for a specific problem
  private static async getSubmissionsForProblem(
    titleSlug: string,
    localCodeMap: Map<string, string>
  ): Promise<any[]> {
    try {
      await this.delay(500);

      // Fetch submissions for this problem
      const query = `
        query submissionList($questionSlug: String!, $limit: Int!, $offset: Int!) {
          questionSubmissionList(
            questionSlug: $questionSlug
            limit: $limit
            offset: $offset
          ) {
            submissions {
              id
              statusDisplay
              lang
              timestamp
            }
          }
        }
      `;

      const response = await fetch("https://leetcode.com/graphql", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          query,
          variables: {
            questionSlug: titleSlug,
            limit: 20,
            offset: 0,
          },
        }),
      });

      if (!response.ok) return [];

      const data = await response.json();
      const submissions = data.data?.questionSubmissionList?.submissions || [];

      // Filter for accepted submissions
      const acceptedSubmissions = submissions.filter(
        (sub: any) => sub.statusDisplay === "Accepted"
      );

      if (acceptedSubmissions.length === 0) return [];

      // Group by language and get the most recent for each
      const submissionsByLang = new Map<string, any>();

      for (const sub of acceptedSubmissions) {
        const timestamp = parseInt(sub.timestamp);
        if (
          !submissionsByLang.has(sub.lang) ||
          timestamp > submissionsByLang.get(sub.lang).timestamp
        ) {
          submissionsByLang.set(sub.lang, { ...sub, timestamp });
        }
      }

      // Fetch details for each language
      const detailedSubmissions = [];

      for (const sub of submissionsByLang.values()) {
        await this.delay(800);

        const details = await LeetCodeAPIService.getSubmissionDetails(sub.id);

        if (details && details.statusCode === 10) {
          // Try to get code from IndexedDB first
          const localKey = `${details.question.questionFrontendId}_${details.lang.name.toLowerCase()}`;
          const localCode = localCodeMap.get(localKey);

          if (localCode) {
            details.code = localCode;
            console.log(`Using local code for ${details.question.title} (${details.lang.name})`);
          } else if (!details.code || details.code.trim() === "") {
            console.log(`No code available for ${details.question.title} (${details.lang.name})`);
            continue; // Skip if no code available
          }

          detailedSubmissions.push(details);
        }
      }

      return detailedSubmissions;
    } catch (error) {
      console.error(`Failed to fetch submissions for ${titleSlug}:`, error);
      return [];
    }
  }

  private static delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}
