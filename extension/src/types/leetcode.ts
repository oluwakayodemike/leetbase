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
  stats?: {
    memory: string;
    runtime: string;
    memoryPercentile: string;
    runtimePercentile: string;
  };
  timestamp: number;
}
