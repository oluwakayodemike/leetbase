import { CHROME_EVENTS } from "~constants/events";
import type { LeetCodeProblem, Submission } from "~types/leetcode";

export const LeetCodeDOMService = {
  waitForSubmissionResult: async (): Promise<string | null> => {
    try {
      const response = await chrome.runtime.sendMessage({
        type: CHROME_EVENTS.LEETCODE_SUBMISSION,
      });
      return response?.submissionId || null;
    } catch (error) {
      console.error("Failed to wait for submission result:", error);
      return null;
    }
  },

  fetchSubmissionData: async (
    submissionId: string
  ): Promise<{ problem: LeetCodeProblem; submission: Submission } | null> => {
    try {
      const query = `
          query submissionDetails($submissionId: Int!) {
            submissionDetails(submissionId: $submissionId) {
              code
              timestamp
              statusCode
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

      const response = await fetch("https://leetcode.com/graphql/", {
        method: "POST",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify({
          query,
          variables: { submissionId: parseInt(submissionId) },
        }),
      });

      const data = await response.json();
      const details = data?.data?.submissionDetails;

      if (!details) return null;

      if (details.statusCode !== 10) {
        console.log("LeetBase: Submission not accepted. Status Code:", details.statusCode);
        return null;
      }

      const problem: LeetCodeProblem = {
        images: [],
        title: details.question.title,
        hints: details.question.hints,
        slug: details.question.titleSlug,
        description: details.question.content,
        id: details.question.questionFrontendId,
        difficulty: details.question.difficulty,
        tags: details.question.topicTags.map((t: any) => t.name),
        url: `https://leetcode.com/problems/${details.question.titleSlug}/`,
      };

      const submission: Submission = {
        code: details.code,
        status: "Accepted",
        language: details.lang.name,
        timestamp: details.timestamp * 1000,
        problemId: details.question.questionFrontendId,
      };

      return { problem, submission };
    } catch (error) {
      console.error("Failed to fetch submission details via GraphQL:", error);
      return null;
    }
  },
};
