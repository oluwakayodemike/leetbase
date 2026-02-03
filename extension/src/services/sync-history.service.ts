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
  private static readonly SUBMISSION_DELAY = 500;
  private static readonly DETAIL_DELAY = 800;

  static async syncAllSolvedProblems(
    token: string,
    username: string,
    repo: string,
    settings: { groupByDifficulty?: boolean; syncMultiple?: boolean },
    onProgress?: (progress: SyncProgress) => void
  ): Promise<{ success: number; failed: number }> {
    try {
      console.log("🌐 Fetching your solved problems from LeetCode...");

      // Get all solved problems using the public API (no premium needed!)
      const solvedProblems = await this.getSolvedProblems();

      if (solvedProblems.length === 0) {
        throw new Error(
          "No solved problems found. Please solve and submit problems on LeetCode first, or ensure you're logged in."
        );
      }

      console.log(`✅ Found ${solvedProblems.length} solved problems`);

      const progress: SyncProgress = {
        total: solvedProblems.length,
        synced: 0,
        failed: 0,
        current: "Starting sync...",
      };

      if (onProgress) onProgress({ ...progress });

      // Process each problem
      for (let i = 0; i < solvedProblems.length; i++) {
        const problemData = solvedProblems[i];
        const titleSlug = problemData.stat.question__title_slug;

        console.log(`\n📝 Processing problem ${i + 1}/${solvedProblems.length}: ${titleSlug}`);

        try {
          // Fetch problem details
          const problemDetails = await LeetCodeAPIService.getProblemBySlug(titleSlug);

          if (!problemDetails) {
            console.warn(`  ⚠️ Could not fetch details for ${titleSlug}`);
            progress.failed++;
            if (onProgress) onProgress({ ...progress });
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

          // Fetch submissions for this problem (with code!)
          console.log(`  📥 Fetching submissions...`);
          const submissions = await this.getSubmissionsByLanguage(titleSlug);

          if (Object.keys(submissions).length === 0) {
            console.warn(`  ⚠️ No accepted submissions found for ${titleSlug}`);
            progress.failed++;
            if (onProgress) onProgress({ ...progress });
            continue;
          }

          const submissionCount = Object.keys(submissions).length;
          console.log(`  Found ${submissionCount} submission(s) with code`);

          // Sync each language version if syncMultiple is enabled
          if (settings.syncMultiple) {
            for (const lang in submissions) {
              const sub = submissions[lang];
              const normalizedLang = this.normalizeLanguage(sub.langName || lang);
              const submission: Submission = {
                code: sub.code,
                language: normalizedLang,
                status: "Accepted",
                timestamp: parseInt(sub.timestamp) * 1000,
                problemId: problemDetails.questionFrontendId,
              };

              console.log(
                `    → Syncing ${sub.langName} as ${normalizedLang} (${sub.code.length} chars)`
              );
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
            // Only sync the first submission (most recent)
            const firstLang = Object.keys(submissions)[0];
            const sub = submissions[firstLang];
            const normalizedLang = this.normalizeLanguage(sub.langName || firstLang);
            const submission: Submission = {
              code: sub.code,
              language: normalizedLang,
              status: "Accepted",
              timestamp: parseInt(sub.timestamp) * 1000,
              problemId: problemDetails.questionFrontendId,
            };

            console.log(
              `    → Syncing ${sub.langName} as ${normalizedLang} (${sub.code.length} chars)`
            );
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
          console.log(`  ✅ Successfully synced ${titleSlug}`);
          if (onProgress) onProgress({ ...progress });
        } catch (error) {
          console.error(`  ❌ Failed to sync ${titleSlug}:`, error);
          progress.failed++;
          if (onProgress) onProgress({ ...progress });
        }

        if (i + 1 < solvedProblems.length) {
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

  // Get solved problems from LeetCode API (no premium needed!)
  private static async getSolvedProblems(): Promise<any[]> {
    try {
      const response = await fetch("https://leetcode.com/api/problems/all/", {
        method: "GET",
        credentials: "include",
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      const data = await response.json();

      // Verify user is logged in
      if (!data.user_name || data.user_name.trim() === "") {
        throw new Error("You are not logged in to LeetCode. Please log in first.");
      }

      // Filter for accepted submissions only
      const solvedProblems = data.stat_status_pairs.filter(
        (problem: any) => problem.status === "ac"
      );

      console.log(`Found ${solvedProblems.length} solved problems for user: ${data.user_name}`);

      return solvedProblems;
    } catch (error) {
      console.error("Failed to fetch solved problems:", error);
      throw error;
    }
  }

  // Get submissions by language for a specific problem (includes code!)
  private static async getSubmissionsByLanguage(titleSlug: string): Promise<Record<string, any>> {
    try {
      await this.delay(this.SUBMISSION_DELAY);

      let allSubmissions: any[] = [];
      let offset = 0;
      let hasNext = true;
      let lastKey = null;
      const limit = 20;

      // Fetch all submissions with pagination
      while (hasNext) {
        const query = `
          query submissionList($offset: Int!, $limit: Int!, $lastKey: String, $questionSlug: String!, $status: Int) {
            questionSubmissionList(
              offset: $offset
              limit: $limit
              lastKey: $lastKey
              questionSlug: $questionSlug
              status: $status
            ) {
              lastKey
              hasNext
              submissions {
                id
                title
                titleSlug
                status
                statusDisplay
                lang
                langName
                runtime
                timestamp
                url
                memory
              }
            }
          }
        `;

        const response = await fetch("https://leetcode.com/graphql", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({
            query,
            variables: {
              questionSlug: titleSlug,
              offset,
              limit,
              lastKey,
              status: 10, // Only accepted submissions
            },
          }),
        });

        if (!response.ok) {
          throw new Error(`HTTP error: ${response.status}`);
        }

        const data = await response.json();

        if (data.errors) {
          throw new Error(`GraphQL errors: ${data.errors.map((e: any) => e.message).join(", ")}`);
        }

        if (!data.data || !data.data.questionSubmissionList) {
          throw new Error("Invalid submission list response");
        }

        const submissionList = data.data.questionSubmissionList;
        allSubmissions = allSubmissions.concat(submissionList.submissions);

        hasNext = submissionList.hasNext;
        lastKey = submissionList.lastKey;
        offset += limit;

        if (hasNext) {
          await this.delay(300);
        }
      }

      // Filter for accepted submissions
      const acceptedSubmissions = allSubmissions.filter((sub: any) => sub.status === 10);

      if (acceptedSubmissions.length === 0) {
        return {};
      }

      // Group by language and get the most recent for each
      const submissionsByLang: Record<string, any> = {};

      for (const submission of acceptedSubmissions) {
        const lang = submission.lang;
        const timestamp = parseInt(submission.timestamp);

        if (!submissionsByLang[lang] || timestamp > submissionsByLang[lang].timestamp) {
          submissionsByLang[lang] = {
            id: submission.id,
            title: submission.title,
            timestamp,
            lang,
            langName: submission.langName,
          };
        }
      }

      // Fetch detailed code for each language submission
      const result: Record<string, any> = {};

      for (const lang in submissionsByLang) {
        await this.delay(this.DETAIL_DELAY);

        const submissionId = submissionsByLang[lang].id;

        const detailsQuery = `
          query submissionDetails($submissionId: Int!) {
            submissionDetails(submissionId: $submissionId) {
              runtime
              runtimeDisplay
              memory
              memoryDisplay
              code
              timestamp
              statusCode
              lang {
                name
                verboseName
              }
              question {
                questionId
                titleSlug
              }
            }
          }
        `;

        const detailsResponse = await fetch("https://leetcode.com/graphql", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({
            query: detailsQuery,
            variables: { submissionId: parseInt(submissionId) },
          }),
        });

        if (!detailsResponse.ok) {
          console.warn(`Failed to fetch details for submission ${submissionId}`);
          continue;
        }

        const detailsData = await detailsResponse.json();

        if (detailsData.errors || !detailsData.data) {
          console.warn(`GraphQL error fetching details for submission ${submissionId}`);
          continue;
        }

        const details = detailsData.data.submissionDetails;

        if (!details || !details.code) {
          console.warn(`No code available for submission ${submissionId}`);
          continue;
        }

        result[lang] = {
          questionId: details.question.questionId,
          title: submissionsByLang[lang].title,
          titleSlug: details.question.titleSlug,
          code: details.code,
          timestamp: details.timestamp,
          lang,
          langName: details.lang.verboseName || details.lang.name,
        };
      }

      return result;
    } catch (error) {
      console.error(`Failed to fetch submissions for ${titleSlug}:`, error);
      return {};
    }
  }

  private static delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  // Normalize LeetCode language names to match extension mapping
  private static normalizeLanguage(langName: string): string {
    // Handle special cases before normalization
    const lowerLangName = langName.toLowerCase();
    
    // Map common variations directly
    const languageMap: Record<string, string> = {
      c: "c",
      "c++": "cpp",
      cpp: "cpp",
      "c#": "csharp",
      csharp: "csharp",
      java: "java",
      python: "python",
      python3: "python3",
      javascript: "javascript",
      typescript: "typescript",
      php: "php",
      swift: "swift",
      kotlin: "kotlin",
      dart: "dart",
      go: "golang",
      golang: "golang",
      ruby: "ruby",
      scala: "scala",
      rust: "rust",
      racket: "racket",
      erlang: "erlang",
      elixir: "elixir",
    };

    // Check direct mapping first
    if (languageMap[lowerLangName]) {
      return languageMap[lowerLangName];
    }

    // Try normalized version (remove spaces, +, #)
    const normalized = lowerLangName.replace(/[\s\+#]/g, "");
    return languageMap[normalized] || normalized;
  }
}
