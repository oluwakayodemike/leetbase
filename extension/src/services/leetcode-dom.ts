import type { LeetCodeProblem, Submission } from "~types/leetcode";

export const LeetCodeDOMService = {
  waitForSubmissionResult: async (): Promise<string | null> => {
    try {
      const response = await chrome.runtime.sendMessage({
        type: "LEETCODE_SUBMISSION",
      });
      return response?.submissionId || null;
    } catch (error) {
      console.error("Failed to wait for submission result:", error);
      return null;
    }
  },

  // New method using GraphQL to get perfect data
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
          // Cookies are automatically sent by the browser in content scripts
        },
        body: JSON.stringify({
          query,
          variables: { submissionId: parseInt(submissionId) },
        }),
      });

      const data = await response.json();
      const details = data?.data?.submissionDetails;

      if (!details) return null;

      // Check if submission was accepted (statusCode 10 is Accepted)
      if (details.statusCode !== 10) {
        console.log("LeetBase: Submission not accepted. Status Code:", details.statusCode);
        return null;
      }

      const problem: LeetCodeProblem = {
        id: details.question.questionFrontendId,
        title: details.question.title,
        slug: details.question.titleSlug,
        difficulty: details.question.difficulty,
        url: `https://leetcode.com/problems/${details.question.titleSlug}/`,
        description: details.question.content,
        images: [], // Images are inside content HTML usually
        hints: details.question.hints,
        tags: details.question.topicTags.map((t: any) => t.name),
      };

      const submission: Submission = {
        problemId: details.question.questionFrontendId,
        language: details.lang.name, // e.g. "python3"
        code: details.code, // Clean code from database
        status: "Accepted",
        timestamp: details.timestamp * 1000, // LeetCode is in seconds
      };

      return { problem, submission };
    } catch (error) {
      console.error("Failed to fetch submission details via GraphQL:", error);
      return null;
    }
  },

  // Keep legacy extraction as fallback or remove if unused.
  // For now, replacing the main extraction methods with a bridge to the new one.
  extractProblemData: async (): Promise<LeetCodeProblem> => {
    throw new Error("Use fetchSubmissionData instead");
  },

  extractSubmissionData: async (): Promise<Submission> => {
    throw new Error("Use fetchSubmissionData instead");
  },
};

// Helper from demo extension
const baseLanguages: Record<string, { langName: string }> = {
  cpp: { langName: "cpp" },
  java: { langName: "java" },
  python: { langName: "python" },
  python3: { langName: "python" },
  c: { langName: "c" },
  csharp: { langName: "csharp" },
  javascript: { langName: "javascript" },
  typescript: { langName: "typescript" },
  php: { langName: "php" },
  swift: { langName: "swift" },
  kotlin: { langName: "kotlin" },
  dart: { langName: "dart" },
  golang: { langName: "golang" },
  ruby: { langName: "ruby" },
  scala: { langName: "scala" },
  rust: { langName: "rust" },
  racket: { langName: "racket" },
  erlang: { langName: "erlang" },
  elixir: { langName: "elixir" },
  mysql: { langName: "mysql" },
  postgresql: { langName: "postgresql" },
};

const alternativeNames: Record<string, string> = {
  "c++": "cpp",
  "c#": "csharp",
  go: "golang",
  postgres: "postgresql",
};

function getLanguageInfo(key: string) {
  if (!key) return { langName: "unknown" };
  const normalizedKey = key.toLowerCase();
  const mappedKey = alternativeNames[normalizedKey] || normalizedKey;
  return baseLanguages[mappedKey] || { langName: mappedKey };
}
