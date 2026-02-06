export interface LeetCodeProblem {
  id: string;
  url: string;
  slug: string;
  tags: string[];
  title: string;
  hints: string[];
  images: string[];
  description: string;
  difficulty: "Easy" | "Medium" | "Hard";
}

export interface Submission {
  code: string;
  language: string;
  problemId: string;
  status:
    | "Accepted"
    | "Wrong Answer"
    | "Time Limit Exceeded"
    | "Runtime Error"
    | "Compile Error"
    | "Memory Limit Exceeded"
    | "Output Limit Exceeded";
  timestamp: number;
}
export interface LeetCodeStats {
  easy: number;
  hard: number;
  medium: number;
  solved: number;
  totalEasy: number;
  totalHard: number;
  totalMedium: number;
}

export interface LeetCodeStreak {
  currentStreak: number;
  longestStreak: number;
}

export interface RecentSubmission {
  lang: string;
  title: string;
  timestamp: string;
  titleSlug: string;
  difficulty: string;
  statusDisplay: string;
}

// LeetCode API types for sync operations
export interface LeetCodeTopicTag {
  name: string;
  slug: string;
}

export interface LeetCodeStatStatusPair {
  stat: {
    question_id: number;
    question__title: string;
    question__title_slug: string;
    question__hide: boolean;
    total_acs: number;
    total_submitted: number;
    frontend_question_id: number;
    is_new_question: boolean;
  };
  status: string | null; // "ac" for accepted, null for not attempted
  difficulty: {
    level: number;
  };
  paid_only: boolean;
  is_favor: boolean;
  frequency: number;
  progress: number;
}

export interface LeetCodeSubmissionDetail {
  id: string;
  title: string;
  titleSlug: string;
  status: number; // 10 = Accepted
  statusDisplay: string;
  lang: string;
  langName: string;
  runtime: string;
  timestamp: string;
  url: string;
  memory: string;
  code?: string;
}

export interface LeetCodeGraphQLError {
  message: string;
  locations?: Array<{
    line: number;
    column: number;
  }>;
  path?: string[];
  extensions?: Record<string, unknown>;
}

export interface LeetCodeDifficultyCount {
  count: number;
  difficulty: "Easy" | "Medium" | "Hard";
}

export interface LeetCodeProblemBasicInfo {
  title: string;
  titleSlug: string;
  questionId: string;
  questionFrontendId: string;
  difficulty: "Easy" | "Medium" | "Hard";
  topicTags: Array<{
    name: string;
  }>;
}

export interface LeetCodeProblemDetail {
  title: string;
  hints: string[];
  content: string;
  titleSlug: string;
  questionId: string;
  questionFrontendId: string;
  topicTags: LeetCodeTopicTag[];
  difficulty: "Easy" | "Medium" | "Hard";
}
