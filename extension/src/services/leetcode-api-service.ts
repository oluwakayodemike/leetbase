import type {
  LeetCodeStats,
  LeetCodeStreak,
  RecentSubmission,
  LeetCodeProblemDetail,
  LeetCodeDifficultyCount,
  LeetCodeProblemBasicInfo,
} from "~types/leetcode";
import { calculateStreaksFromSolvedDays } from "~lib/streak";

export class LeetCodeAPIService {
  private static cachedUsername: string | null = null;
  private static problemsCache: Map<string, LeetCodeProblemBasicInfo> | null = null;
  private static readonly GRAPHQL_URL = "https://leetcode.com/graphql";

  private static toLocalDayKeyFromUnixSeconds(timestampSeconds: number): string {
    const date = new Date(timestampSeconds * 1000);
    const year = date.getFullYear();
    const month = `${date.getMonth() + 1}`.padStart(2, "0");
    const day = `${date.getDate()}`.padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  private static async getAllProblems(): Promise<Map<string, LeetCodeProblemBasicInfo>> {
    if (this.problemsCache) {
      return this.problemsCache;
    }

    try {
      this.problemsCache = new Map();
      const batchSize = 100;
      let skip = 0;
      let hasMore = true;

      while (hasMore) {
        const query = `
          query problemsetQuestionList($categorySlug: String, $limit: Int, $skip: Int, $filters: QuestionListFilterInput) {
            problemsetQuestionList: questionList(
              categorySlug: $categorySlug
              limit: $limit
              skip: $skip
              filters: $filters
            ) {
              total: totalNum
              questions: data {
                questionId
                questionFrontendId
                title
                titleSlug
                difficulty
                topicTags {
                  name
                }
              }
            }
          }
        `;

        const response = await fetch(this.GRAPHQL_URL, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({
            query,
            variables: {
              categorySlug: "",
              limit: batchSize,
              skip: skip,
              filters: {},
            },
          }),
        });

        if (!response.ok) {
          break;
        }

        const data = await response.json();
        const questions = data.data?.problemsetQuestionList?.questions || [];
        const total = data.data?.problemsetQuestionList?.total || 0;

        for (const q of questions) {
          this.problemsCache.set(q.questionFrontendId, q);
        }

        if (questions.length < batchSize || skip + questions.length >= total) {
          hasMore = false;
        } else {
          skip += batchSize;
        }

        if (hasMore) {
          await new Promise((resolve) => setTimeout(resolve, 100));
        }
      }

      return this.problemsCache;
    } catch {
      return new Map();
    }
  }

  static async getProblemByQuestionId(questionId: string): Promise<LeetCodeProblemDetail | null> {
    try {
      const problems = await this.getAllProblems();

      const basicInfo = problems.get(questionId);

      if (!basicInfo) {
        Array.from(problems.keys())
          .filter((k) => {
            const keyNum = parseInt(k);
            const targetNum = parseInt(questionId);
            return !isNaN(keyNum) && !isNaN(targetNum) && Math.abs(keyNum - targetNum) <= 2;
          })
          .sort((a, b) => parseInt(a) - parseInt(b));

        return null;
      }

      return await this.getProblemBySlug(basicInfo.titleSlug);
    } catch {
      return null;
    }
  }

  static async getUserSolvedProblems(username?: string): Promise<Set<string>> {
    if (!username) {
      username = await this.detectUsername();
      if (!username) {
        return new Set();
      }
    }

    try {
      const query = `
        query userProfileCalendar($username: String!) {
          matchedUser(username: $username) {
            submitStats {
              acSubmissionNum {
                difficulty
                count
                submissions
              }
            }
            profile {
              ranking
            }
          }
          allQuestionsCount {
            difficulty
            count
          }
        }
      `;

      const response = await fetch(this.GRAPHQL_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          query,
          variables: { username },
        }),
      });

      if (!response.ok) {
        return new Set();
      }

      const data = await response.json();
      const acSubmissions = data.data?.matchedUser?.submitStats?.acSubmissionNum || [];

      const solvedProblemIds = new Set<string>();

      for (const difficultyGroup of acSubmissions) {
        const submissions = difficultyGroup.submissions || [];

        for (const submissionId of submissions) {
          solvedProblemIds.add(submissionId.toString());
        }
      }

      return solvedProblemIds;
    } catch (error) {
      return new Set();
    }
  }

  static async getProblemBySlug(titleSlug: string): Promise<LeetCodeProblemDetail | null> {
    try {
      const query = `
        query getQuestionDetail($titleSlug: String!) {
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
          }
        }
      `;

      const response = await fetch(this.GRAPHQL_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          query,
          variables: { titleSlug },
        }),
      });

      if (!response.ok) return null;

      const data = await response.json();
      return data.data?.question || null;
    } catch (error) {
      return null;
    }
  }

  static async detectUsername(): Promise<string | null> {
    if (this.cachedUsername) return this.cachedUsername;

    try {
      const response = await fetch(this.GRAPHQL_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          query: `
            query globalData {
              userStatus {
                username
              }
            }
          `,
        }),
      });

      if (!response.ok) return null;

      const data = await response.json();
      this.cachedUsername = data.data?.userStatus?.username || null;
      return this.cachedUsername;
    } catch {
      return null;
    }
  }

  static async getUserStats(username?: string): Promise<LeetCodeStats | null> {
    if (!username) {
      username = await this.detectUsername();
      if (!username) return null;
    }
    try {
      const query = `
        query getUserProfile($username: String!) {
          allQuestionsCount {
            difficulty
            count
          }
          matchedUser(username: $username) {
            submitStats {
              acSubmissionNum {
                difficulty
                count
              }
            }
          }
        }
      `;

      const response = await fetch(this.GRAPHQL_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          query,
          variables: { username },
        }),
      });

      if (!response.ok) return null;

      const data = await response.json();

      const allQuestions = data.data?.allQuestionsCount || [];
      const acSubmissions = data.data?.matchedUser?.submitStats?.acSubmissionNum || [];

      const totalEasy =
        allQuestions.find((q: LeetCodeDifficultyCount) => q.difficulty === "Easy")?.count || 0;
      const totalMedium =
        allQuestions.find((q: LeetCodeDifficultyCount) => q.difficulty === "Medium")?.count || 0;
      const totalHard =
        allQuestions.find((q: LeetCodeDifficultyCount) => q.difficulty === "Hard")?.count || 0;

      const easy =
        acSubmissions.find((s: LeetCodeDifficultyCount) => s.difficulty === "Easy")?.count || 0;
      const medium =
        acSubmissions.find((s: LeetCodeDifficultyCount) => s.difficulty === "Medium")?.count || 0;
      const hard =
        acSubmissions.find((s: LeetCodeDifficultyCount) => s.difficulty === "Hard")?.count || 0;

      return {
        solved: easy + medium + hard,
        easy,
        medium,
        hard,
        totalEasy,
        totalMedium,
        totalHard,
      };
    } catch {
      return null;
    }
  }

  static async getUserStreak(username?: string): Promise<LeetCodeStreak | null> {
    if (!username) {
      username = await this.detectUsername();
      if (!username) return null;
    }

    try {
      const query = `
        query getUserProfile($username: String!) {
          matchedUser(username: $username) {
            userCalendar {
              submissionCalendar
            }
          }
        }
      `;

      const response = await fetch(this.GRAPHQL_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          query,
          variables: { username },
        }),
      });

      if (!response.ok) return null;

      const data = await response.json();

      // GraphQL returns HTTP 200 even when the operation fails, embedding
      // failures in a top-level `errors` array. treat that as a hard failure.
      if (Array.isArray(data?.errors) && data.errors.length > 0) {
        console.error('LeetCode GraphQL error:', data.errors);
        return null;
      }

      const rawSubmissionCalendar = data.data?.matchedUser?.userCalendar?.submissionCalendar;
      if (!rawSubmissionCalendar || typeof rawSubmissionCalendar !== "string") {
        return { currentStreak: 0, longestStreak: 0 };
      }

      const parsedCalendar: unknown = JSON.parse(rawSubmissionCalendar);
      if (!parsedCalendar || typeof parsedCalendar !== "object" || Array.isArray(parsedCalendar)) {
        return { currentStreak: 0, longestStreak: 0 };
      }

      const solvedDays: string[] = [];
      for (const [timestampKey, countValue] of Object.entries(parsedCalendar)) {
        const timestampSeconds = Number(timestampKey);
        const submissionCount = Number(countValue);

        if (!Number.isFinite(timestampSeconds) || timestampSeconds <= 0) {
          continue;
        }

        if (!Number.isFinite(submissionCount) || submissionCount <= 0) {
          continue;
        }

        solvedDays.push(this.toLocalDayKeyFromUnixSeconds(timestampSeconds));
      }

      return calculateStreaksFromSolvedDays(solvedDays);
    } catch {
      return null;
    }
  }

  static async getRecentSubmissions(
    username?: string,
    limit: number = 10
  ): Promise<RecentSubmission[]> {
    if (!username) {
      username = await this.detectUsername();
      if (!username) return [];
    }

    try {
      const query = `
        query getRecentSubmissions($username: String!, $limit: Int) {
          recentAcSubmissionList(username: $username, limit: $limit) {
            id
            title
            titleSlug
            timestamp
            statusDisplay
            lang
          }
        }
      `;

      const response = await fetch(this.GRAPHQL_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          query,
          variables: { username, limit },
        }),
      });

      if (!response.ok) return [];

      const data = await response.json();
      const submissions = data.data?.recentAcSubmissionList || [];

      const results: RecentSubmission[] = [];
      for (const sub of submissions) {
        const difficulty = await this.getProblemDifficulty(sub.titleSlug);

        results.push({
          title: sub.title,
          titleSlug: sub.titleSlug,
          timestamp: sub.timestamp,
          statusDisplay: sub.statusDisplay,
          lang: sub.lang,
          difficulty: difficulty || "Unknown",
        });
      }

      return results;
    } catch {
      return [];
    }
  }

  private static async getProblemDifficulty(titleSlug: string): Promise<string | null> {
    try {
      const query = `
        query getProblemDifficulty($titleSlug: String!) {
          question(titleSlug: $titleSlug) {
            difficulty
          }
        }
      `;

      const response = await fetch(this.GRAPHQL_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          query,
          variables: { titleSlug },
        }),
      });

      if (!response.ok) return null;

      const data = await response.json();
      return data.data?.question?.difficulty || null;
    } catch {
      return null;
    }
  }

  static async getAllSubmissions(username?: string): Promise<string[]> {
    if (!username) {
      username = await this.detectUsername();
      if (!username) return [];
    }

    try {
      const statsQuery = `
        query getUserProfile($username: String!) {
          matchedUser(username: $username) {
            submitStats {
              acSubmissionNum {
                difficulty
                count
              }
            }
          }
        }
      `;

      const statsResponse = await fetch(this.GRAPHQL_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          query: statsQuery,
          variables: { username },
        }),
      });

      if (!statsResponse.ok) return [];

      const statsData = await statsResponse.json();
      const acSubmissionNum = statsData.data?.matchedUser?.submitStats?.acSubmissionNum || [];

      const totalSolved = acSubmissionNum.reduce(
        (sum: number, item: LeetCodeDifficultyCount) => sum + item.count,
        0
      );

      const recentSubs = await this.getRecentSubmissions(username, 9999);

      const uniqueSlugs = [...new Set(recentSubs.map((sub) => sub.titleSlug))];

      return uniqueSlugs;
    } catch {
      return [];
    }
  }

  static async getSubmissionDetails(submissionId: string): Promise<any | null> {
    try {
      const query = `
        query submissionDetails($submissionId: Int!) {
          submissionDetails(submissionId: $submissionId) {
            code
            timestamp
            statusCode
            runtime
            memory
            lang {
              name
              verboseName
            }
            question {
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
            }
          }
        }
      `;

      const response = await fetch(this.GRAPHQL_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          query,
          variables: { submissionId: parseInt(submissionId) },
        }),
      });

      if (!response.ok) return null;

      const data = await response.json();
      return data.data?.submissionDetails || null;
    } catch (error) {
      return null;
    }
  }
}
