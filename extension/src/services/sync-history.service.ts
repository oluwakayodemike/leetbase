import { LeetCodeAPIService } from "./leetcode-api.service";
import { GitHubFileService } from "./github-file.service";
import type { LeetCodeProblem, Submission } from "~types/leetcode";

interface SyncProgress {
  total: number;
  synced: number;
  failed: number;
  current: string;
}

export class SyncHistoryService {
  private static readonly RATE_LIMIT_DELAY = 1000;
  private static readonly SUBMISSION_DELAY = 800;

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

      console.log("🌐 Fetching your solved problems from LeetCode API...");
      console.log("⚠️ Note: This feature requires LeetCode Premium to access submission code.");
      
      // Get all solved problem slugs from the API
      const problemSlugs = await LeetCodeAPIService.getAllSubmissions(leetcodeUsername);
      
      if (problemSlugs.length === 0) {
        throw new Error(
          "No solved problems found. Please solve and submit problems on LeetCode first, or ensure you're logged in."
        );
      }

      console.log(`✅ Found ${problemSlugs.length} solved problems on LeetCode`);

      const progress: SyncProgress = {
        total: problemSlugs.length,
        synced: 0,
        failed: 0,
        current: "Fetching submissions...",
      };

      if (onProgress) onProgress({ ...progress });

      // Process each problem
      for (let i = 0; i < problemSlugs.length; i++) {
        const slug = problemSlugs[i];
        console.log(`\n📝 Processing problem ${i + 1}/${problemSlugs.length}: ${slug}`);

        try {
          // Fetch problem details
          const problemDetails = await LeetCodeAPIService.getProblemBySlug(slug);
          
          if (!problemDetails) {
            console.warn(`  ⚠️ Could not fetch details for ${slug}`);
            progress.failed++;
            continue;
          }

          progress.current = problemDetails.title;
          console.log(`  ✓ Problem: ${problemDetails.title}`);
          if (onProgress) onProgress({ ...progress });

          const problem: LeetCodeProblem = {
            id: problemDetails.questionFrontendId,
            title: problemDetails.title,
            slug: problemDetails.titleSlug,
            difficulty: problemDetails.difficulty,
            tags: problemDetails.topicTags?.map((t: any) => t.name) || [],
            description: problemDetails.content,
            hints: problemDetails.hints || [],
            images: [],
            url: `https://leetcode.com/problems/${problemDetails.titleSlug}/`,
          };

          // Fetch submissions for this problem from LeetCode API
          console.log(`  📥 Fetching submissions from LeetCode API...`);
          const submissions = await this.getSubmissionsForProblem(slug);

          if (submissions.length === 0) {
            console.warn(`  ⚠️ No submissions with code found for ${slug}`);
            console.warn(`  💡 Make sure you have LeetCode Premium to access submission code.`);
            progress.failed++;
            continue;
          }

          console.log(`  Found ${submissions.length} submission(s) with code`);

          // Sync each language version if syncMultiple is enabled
          if (settings.syncMultiple) {
            console.log(`  Syncing ${submissions.length} language version(s)...`);
            for (const sub of submissions) {
              const submission: Submission = {
                code: sub.code,
                language: sub.lang.name,
                status: "Accepted",
                timestamp: parseInt(sub.timestamp) * 1000,
                problemId: problemDetails.questionFrontendId,
              };

              console.log(`    → Syncing ${sub.lang.name} (${sub.code.length} chars)`);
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
            // Only sync the most recent submission
            const sub = submissions[0];
            const submission: Submission = {
              code: sub.code,
              language: sub.lang.name,
              status: "Accepted",
              timestamp: parseInt(sub.timestamp) * 1000,
              problemId: problemDetails.questionFrontendId,
            };

            console.log(`    → Syncing ${sub.lang.name} (${sub.code.length} chars)`);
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
          console.log(`  ✅ Successfully synced ${slug}`);
          if (onProgress) onProgress({ ...progress });
        } catch (error) {
          console.error(`  ❌ Failed to sync ${slug}:`, error);
          progress.failed++;
          if (onProgress) onProgress({ ...progress });
        }

        if (i + 1 < problemSlugs.length) {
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

  // Helper method to get submissions for a specific problem from LeetCode API
  private static async getSubmissionsForProblem(titleSlug: string): Promise<any[]> {
    try {
      await this.delay(500);

      // Fetch all submissions in batches
      let allSubmissions: any[] = [];
      let offset = 0;
      const limit = 20;
      let hasMore = true;

      while (hasMore) {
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
              limit,
              offset,
            },
          }),
        });

        if (!response.ok) break;

        const data = await response.json();
        const submissions = data.data?.questionSubmissionList?.submissions || [];

        if (submissions.length === 0) {
          hasMore = false;
        } else {
          allSubmissions = allSubmissions.concat(submissions);
          offset += limit;

          // If we got less than limit, we've reached the end
          if (submissions.length < limit) {
            hasMore = false;
          } else {
            // Add delay between batch fetches
            await this.delay(300);
          }
        }
      }

      // Filter for accepted submissions
      const acceptedSubmissions = allSubmissions.filter(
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

      // Fetch full details (including code) for each language
      const detailedSubmissions = [];

      for (const sub of submissionsByLang.values()) {
        await this.delay(this.SUBMISSION_DELAY);

        const details = await LeetCodeAPIService.getSubmissionDetails(sub.id);

        if (details && details.statusCode === 10) {
          // Check if code is available (requires LeetCode Premium)
          if (!details.code || details.code.trim() === "") {
            console.log(`  ⚠️ No code available for ${sub.lang} submission (Premium required)`);
            continue;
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
