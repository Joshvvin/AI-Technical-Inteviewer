export interface Question {
  id: string;
  title: string;
  category: string;
  difficulty: string;
  description: string;
  core_concepts: string[];
  hints?: string[];
}

export interface User {
  email: string;
  name: string;
  picture?: string;
  google_id?: string;
  session_token?: string;
}

export interface InterviewSetup {
  role: string;
  experience_level: string;
  focus_topics: string[];
  interviewer_persona: string;
  aws_polly_voice: string;
}

export interface CodeExecutionResult {
  passed: boolean;
  total_tests: number;
  passed_tests: number;
  output: string;
  error?: string | null;
  exec_time_ms: number;
}

export interface EvaluationReport {
  session_id: string;
  overall_score: number;
  category_scores: Record<string, number>;
  strengths: string[];
  improvements: string[];
  matched_key_concepts: string[];
  missing_key_concepts: string[];
  model_answer_summary: string;
  summary_verdict: string;
}

export type AvatarState = 'IDLE' | 'SPEAKING' | 'LISTENING' | 'EVALUATING';
