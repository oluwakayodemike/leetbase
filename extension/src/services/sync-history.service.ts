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
  private static readonly RATE_LIMIT_DELAY = 2000;
  private static readonly BATCH_SIZE = 5;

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

      const allSubmissions = await this.fetchAllAcceptedSubmissions(leetcodeUsername);
      
      const progress: SyncProgress = {
        total: allSubmissions.length,
        synced: 0,
        failed: 0,
        current: "",
      };

      for (let i = 0; i < allSubmissions.length; i += this.BATCH_SIZE) {
        const batch = allSubmissions.slice(i, i + this.BATCH_SIZE);
        
        await Promise.all(
          batch.map(async (sub) => {
            try {
              progress.current = sub.title;
              if (onProgress) onProgress({ ...progress });

              const problemData = await this.fetchProblemDetails(sub.titleSlug);
              if (!problemData) {
                progress.failed++;
                return;
              }

              await GitHubFileService.syncSubmissionToGitHub(
                token,
                username,
                repo,
                problemData.problem,
                problemData.submission,
                settings
              );

              progress.synced++;
              if (onProgress) onProgress({ ...progress });
            } catch (error) {
              console.error(`Failed to sync ${sub.title}:`, error);
              progress.failed++;
              if (onProgress) onProgress({ ...progress });
            }
          })
        );

        if (i + this.BATCH_SIZE < allSubmissions.length) {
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

  private static async fetchAllAcceptedSubmissions(
    username: string
  ): Promise<Array<{ title: string; titleSlug: string; timestamp: string }>> {
    try {
      const query = `
        query getRecentSubmissions($username: String!, $limit: Int) {
          recentAcSubmissionList(username: $username, limit: $limit) {
            title
            titleSlug
            timestamp
          }
        }
      `;

      const response = await fetch("https://leetcode.com/graphql", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          query,
          variables: { username, limit: 100 },
        }),
      });

      if (!response.ok) return [];

      const data = await response.json();
      return data.data?.recentAcSubmissionList || [];
    } catch (error) {
      console.error("Failed to fetch submissions:", error);
      return [];
    }
  }

  private static async fetchProblemDetails(
    titleSlug: string
  ): Promise<{ problem: LeetCodeProblem; submission: Submission } | null> {
    try {
      const query = `
        query getProblemDetails($titleSlug: String!) {
          question(titleSlug: $titleSlug) {
            questionId
            questionFrontendId
            title
            titleSlug
            content
            difficulty
            topicTags {
              name
            }
            hints
            codeSnippets {
              lang
              langSlug
              code
            }
          }
        }
      `;

      const response = await fetch("https://leetcode.com/graphql", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          query,
          variables: { titleSlug },
        }),
      });

      if (!response.ok) return null;

      const data = await response.json();
      const q = data.data?.question;

      if (!q) return null;

      const pythonSnippet = q.codeSnippets?.find(
        (s: any) => s.langSlug === "python3" || s.langSlug === "python"
      );

      const problem: LeetCodeProblem = {
        images: [],
        title: q.title,
        hints: q.hints || [],
        slug: q.titleSlug,
        description: q.content,
        id: q.questionFrontendId,
        difficulty: q.difficulty,
        tags: q.topicTags?.map((t: any) => t.name) || [],
        url: `https://leetcode.com/problems/${q.titleSlug}/`,
      };

      const submission: Submission = {
        code: pythonSnippet?.code || "// Code not available",
        status: "Accepted",
        language: pythonSnippet?.lang || "Python3",
        timestamp: Date.now(),
        problemId: q.questionFrontendId,
      };

      return { problem, submission };
    } catch (error) {
      console.error("Failed to fetch problem details:", error);
      return null;
    }
  }

  private static delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}
