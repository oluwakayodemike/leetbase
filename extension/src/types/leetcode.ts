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
