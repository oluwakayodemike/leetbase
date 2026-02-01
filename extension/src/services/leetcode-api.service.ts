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
  private static problemsCache: Map<string, any> | null = null;

  // Fetch ALL LeetCode problems and cache them
  private static async getAllProblems(): Promise<Map<string, any>> {
    if (this.problemsCache) {
      return this.problemsCache;
    }

    console.log("    📚 Fetching all LeetCode problems (one-time operation)...");

    try {
      // Fetch problems in batches since API has limits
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
          console.error(`Failed to fetch problems batch at skip=${skip}`);
          break;
        }

        const data = await response.json();
        const questions = data.data?.problemsetQuestionList?.questions || [];
        const total = data.data?.problemsetQuestionList?.total || 0;

        console.log(
          `    📥 Fetched ${questions.length} problems (${skip + questions.length}/${total})...`
        );

        // Add to cache
        for (const q of questions) {
          this.problemsCache.set(q.questionFrontendId, q);
        }

        // Check if we should continue
        if (questions.length < batchSize || skip + questions.length >= total) {
          hasMore = false;
        } else {
          skip += batchSize;
        }

        // Add a small delay to avoid rate limiting
        if (hasMore) {
          await new Promise((resolve) => setTimeout(resolve, 100));
        }
      }

      console.log(`    ✓ Loaded ${this.problemsCache.size} problems into cache`);
      return this.problemsCache;
    } catch (error) {
      console.error("Failed to fetch all problems:", error);
      return new Map();
    }
  }

  static async getProblemByQuestionId(questionId: string): Promise<any | null> {
    try {
      console.log(
        `    🔍 Looking up problem with ID: "${questionId}" (type: ${typeof questionId})`
      );

      // Get all problems and look up this ID
      const problems = await this.getAllProblems();
      console.log(`    📚 Searching in cache of ${problems.size} problems...`);

      const basicInfo = problems.get(questionId);

      if (!basicInfo) {
        // Try logging what keys exist near this ID
        const nearbyKeys = Array.from(problems.keys())
          .filter((k) => {
            const keyNum = parseInt(k);
            const targetNum = parseInt(questionId);
            return !isNaN(keyNum) && !isNaN(targetNum) && Math.abs(keyNum - targetNum) <= 2;
          })
          .sort((a, b) => parseInt(a) - parseInt(b));

        console.warn(
          `    ⚠️ Could not find problem with ID "${questionId}" in LeetCode's problem set`
        );
        console.warn(`    🔎 Nearby problem IDs in cache: ${nearbyKeys.join(", ")}`);
        return null;
      }

      console.log(`    ✓ Found: "${basicInfo.title}" (${basicInfo.titleSlug})`);
      console.log(
        `    📋 Problem details: ID=${basicInfo.questionId}, FrontendID=${basicInfo.questionFrontendId}, Difficulty=${basicInfo.difficulty}`
      );

      // Fetch full details including content
      return await this.getProblemBySlug(basicInfo.titleSlug);
    } catch (error) {
      console.error(`Failed to fetch problem by question ID ${questionId}:`, error);

      return null;
    }
  }

  // Fetch all problems that the user has actually solved
  static async getUserSolvedProblems(username?: string): Promise<Set<string>> {
    if (!username) {
      username = await this.detectUsername();
      if (!username) {
        console.error("Could not detect username");
        return new Set();
      }
    }

    console.log(`🔍 Fetching all solved problems for user: ${username}`);

    try {
      // Use userProfileCalendar to get submission data and count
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
        console.error("Failed to fetch user profile");
        return new Set();
      }

      const data = await response.json();
      const acSubmissions = data.data?.matchedUser?.submitStats?.acSubmissionNum || [];

      // Get list of solved problem IDs from submissions
      const solvedProblemIds = new Set<string>();
      
      for (const difficultyGroup of acSubmissions) {
        const submissions = difficultyGroup.submissions || [];
        console.log(`📝 Found ${submissions.length} ${difficultyGroup.difficulty} problems`);
        
        for (const submissionId of submissions) {
          solvedProblemIds.add(submissionId.toString());
        }
      }

      console.log(`✅ Total solved problems found: ${solvedProblemIds.size}`);
      console.log(
        `📋 Solved problem IDs:`,
        Array.from(solvedProblemIds).sort((a, b) => parseInt(a) - parseInt(b))
      );

      return solvedProblemIds;
    } catch (error) {
      console.error("Failed to fetch user solved problems:", error);
      return new Set();
    }
  }

  static async getProblemBySlug(titleSlug: string): Promise<any | null> {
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
      console.error(`Failed to fetch problem by slug ${titleSlug}:`, error);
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

  static async getAllSubmissions(username?: string): Promise<string[]> {
    if (!username) {
      username = await this.detectUsername();
      if (!username) return [];
    }

    try {
      // Get list of all accepted problems first
      const acSubmissions = await this.getRecentSubmissions(username, 9999);

      // Extract unique submission IDs
      const submissionIds = new Set<string>();

      for (const sub of acSubmissions) {
        // We'll need to fetch submissions for each problem
        // For now, just use the recent submissions approach
        // The actual submission ID is not directly available, we need to fetch them per problem
      }

      // Alternative: Use the user's solved problems and fetch submissions for each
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

      // Get total count of solved problems
      const totalSolved = acSubmissionNum.reduce((sum: number, item: any) => sum + item.count, 0);

      console.log(`Total solved problems: ${totalSolved}`);

      // Fetch recent submissions with max possible limit
      // LeetCode API typically supports up to 9999, but we want ALL problems
      console.log("Fetching recent submissions with limit 9999...");
      const recentSubs = await this.getRecentSubmissions(username, 9999);
      console.log(`Received ${recentSubs.length} total submissions from API`);

      // Get unique problem slugs (recentAcSubmissionList returns submissions, not unique problems)
      const uniqueSlugs = [...new Set(recentSubs.map((sub) => sub.titleSlug))];

      console.log(`Found ${uniqueSlugs.length} unique problems from recent submissions`);
      console.log("Unique problem slugs:", uniqueSlugs);

      // If we got less than totalSolved, we might be missing some
      // This could happen if user has very old submissions
      if (uniqueSlugs.length < totalSolved) {
        console.warn(
          `⚠️ WARNING: Found ${uniqueSlugs.length} problems but expected ${totalSolved}. Some older problems may be missing.`
        );
        console.warn("This might be due to LeetCode API limitations or very old submissions.");
      }

      // Return the unique problem slugs
      return uniqueSlugs;
    } catch (error) {
      console.error("Failed to fetch all submissions:", error);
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
      console.error("Failed to fetch submission details:", error);
      return null;
    }
  }
}
