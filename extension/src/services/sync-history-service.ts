import type {
  Submission,
  LeetCodeProblem,
  LeetCodeTopicTag,
  LeetCodeGraphQLError,
  LeetCodeStatStatusPair,
  LeetCodeSubmissionDetail,
} from "~types/leetcode";
import { GitHubFileService } from "./github-file-service";
import { LeetCodeAPIService } from "./leetcode-api-service";

interface SyncProgress {
  total: number;
  synced: number;
  failed: number;
  current: string;
}

interface SubmissionTracker {
  id: string;
  lang: string;
  title: string;
  langName: string;
  timestamp: number;
}

interface SubmissionWithCode {
  lang: string;
  code?: string;
  title: string;
  langName: string;
  titleSlug: string;
  timestamp: string;
  questionId: string;
}

export class SyncHistoryService {
  private static readonly DETAIL_DELAY = 800;
  private static readonly SUBMISSION_DELAY = 500;
  private static readonly RATE_LIMIT_DELAY = 1000;

  static async syncAllSolvedProblems(
    token: string,
    username: string,
    repo: string,
    settings: { groupByDifficulty?: boolean; syncMultiple?: boolean },
    onProgress?: (progress: SyncProgress) => void
  ): Promise<{ success: number; failed: number }> {
    try {
      const solvedProblems = await this.getSolvedProblems();

      if (solvedProblems.length === 0) {
        throw new Error(
          "No solved problems found. Please solve and submit problems on LeetCode first, or ensure you're logged in."
        );
      }

      const progress: SyncProgress = {
        synced: 0,
        failed: 0,
        current: "Starting sync...",
        total: solvedProblems.length,
      };

      if (onProgress) onProgress({ ...progress });

      for (let i = 0; i < solvedProblems.length; i++) {
        const problemData = solvedProblems[i];
        const titleSlug = problemData.stat.question__title_slug;

        try {
          const problemDetails = await LeetCodeAPIService.getProblemBySlug(titleSlug);

          if (!problemDetails) {
            progress.failed++;
            if (onProgress) onProgress({ ...progress });
            continue;
          }

          progress.current = problemDetails.title;
          if (onProgress) onProgress({ ...progress });

          const problem: LeetCodeProblem = {
            id: problemDetails.questionFrontendId,
            title: problemDetails.title,
            slug: problemDetails.titleSlug,
            difficulty: problemDetails.difficulty,
            tags: problemDetails.topicTags?.map((t: LeetCodeTopicTag) => t.name) || [],
            description: problemDetails.content,
            hints: problemDetails.hints || [],
            images: [],
            url: `https://leetcode.com/problems/${problemDetails.titleSlug}/`,
          };

          const submissions = await this.getSubmissionsByLanguage(titleSlug);

          if (Object.keys(submissions).length === 0) {
            progress.failed++;
            if (onProgress) onProgress({ ...progress });
            continue;
          }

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
      throw error;
    }
  }

  private static async getSolvedProblems(): Promise<LeetCodeStatStatusPair[]> {
    try {
      const response = await fetch("https://leetcode.com/api/problems/all/", {
        method: "GET",
        credentials: "include",
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      const data = await response.json();

      if (!data.user_name || data.user_name.trim() === "") {
        throw new Error("You are not logged in to LeetCode. Please log in first.");
      }

      const solvedProblems = data.stat_status_pairs.filter(
        (problem: LeetCodeStatStatusPair) => problem.status === "ac"
      );

      return solvedProblems;
    } catch (error) {
      throw error;
    }
  }

  private static async getSubmissionsByLanguage(
    titleSlug: string
  ): Promise<Record<string, SubmissionWithCode>> {
    try {
      await this.delay(this.SUBMISSION_DELAY);

      let allSubmissions: LeetCodeSubmissionDetail[] = [];
      let offset = 0;
      let hasNext = true;
      let lastKey = null;
      const limit = 20;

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
            },
          }),
        });

        if (!response.ok) {
          throw new Error(`HTTP error: ${response.status}`);
        }

        const data = await response.json();

        if (data.errors) {
          throw new Error(
            `GraphQL errors: ${data.errors.map((e: LeetCodeGraphQLError) => e.message).join(", ")}`
          );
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

      const acceptedSubmissions = allSubmissions.filter(
        (sub: LeetCodeSubmissionDetail) => sub.status === 10
      );

      if (acceptedSubmissions.length === 0) {
        return {};
      }

      const submissionsByLang: Record<string, SubmissionTracker> = {};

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

      const result: Record<string, SubmissionWithCode> = {};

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
      return {};
    }
  }

  private static delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  private static normalizeLanguage(langName: string): string {
    const lowerLangName = langName.toLowerCase();

    const languageMap: Record<string, string> = {
      c: "c",
      cpp: "cpp",
      sql: "sql",
      php: "php",
      "c++": "cpp",
      java: "java",
      dart: "dart",
      go: "golang",
      ruby: "ruby",
      rust: "rust",
      swift: "swift",
      "c#": "csharp",
      scala: "scala",
      kotlin: "kotlin",
      racket: "racket",
      csharp: "csharp",
      erlang: "erlang",
      elixir: "elixir",
      golang: "golang",
      python: "python",
      python3: "python3",
      javascript: "javascript",
      typescript: "typescript",
    };

    if (languageMap[lowerLangName]) {
      return languageMap[lowerLangName];
    }

    const normalized = lowerLangName.replace(/[\s\+#]/g, "");
    return languageMap[normalized] || normalized;
  }
}
