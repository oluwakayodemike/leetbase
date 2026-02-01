export interface LeetCodeStats {
  solved: number;
  easy: number;
  medium: number;
  hard: number;
  totalEasy: number;
  totalMedium: number;
  totalHard: number;
}

export interface LeetCodeStreak {
  currentStreak: number;
  longestStreak: number;
}

export interface RecentSubmission {
  title: string;
  titleSlug: string;
  timestamp: string;
  statusDisplay: string;
  lang: string;
  difficulty: string;
}

export class LeetCodeAPIService {
  private static readonly GRAPHQL_URL = "https://leetcode.com/graphql";
  private static cachedUsername: string | null = null;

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
    } catch (error) {
      console.error("Failed to detect username:", error);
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
        body: JSON.stringify({
          query,
          variables: { username },
        }),
      });

      if (!response.ok) return null;

      const data = await response.json();

      const allQuestions = data.data?.allQuestionsCount || [];
      const acSubmissions = data.data?.matchedUser?.submitStats?.acSubmissionNum || [];

      const totalEasy = allQuestions.find((q: any) => q.difficulty === "Easy")?.count || 0;
      const totalMedium = allQuestions.find((q: any) => q.difficulty === "Medium")?.count || 0;
      const totalHard = allQuestions.find((q: any) => q.difficulty === "Hard")?.count || 0;

      const easy = acSubmissions.find((s: any) => s.difficulty === "Easy")?.count || 0;
      const medium = acSubmissions.find((s: any) => s.difficulty === "Medium")?.count || 0;
      const hard = acSubmissions.find((s: any) => s.difficulty === "Hard")?.count || 0;

      return {
        solved: easy + medium + hard,
        easy,
        medium,
        hard,
        totalEasy,
        totalMedium,
        totalHard,
      };
    } catch (error) {
      console.error("Failed to fetch LeetCode stats:", error);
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
              streak
            }
          }
        }
      `;

      const response = await fetch(this.GRAPHQL_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          query,
          variables: { username },
        }),
      });

      if (!response.ok) return null;

      const data = await response.json();
      const streak = data.data?.matchedUser?.userCalendar?.streak || 0;

      return {
        currentStreak: streak,
        longestStreak: streak,
      };
    } catch (error) {
      console.error("Failed to fetch LeetCode streak:", error);
      return null;
    }
  }

  static async getRecentSubmissions(username?: string, limit: number = 10): Promise<RecentSubmission[]> {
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
    } catch (error) {
      console.error("Failed to fetch recent submissions:", error);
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
        body: JSON.stringify({
          query,
          variables: { titleSlug },
        }),
      });

      if (!response.ok) return null;

      const data = await response.json();
      return data.data?.question?.difficulty || null;
    } catch (error) {
      console.error("Failed to fetch problem difficulty:", error);
      return null;
    }
  }
}
