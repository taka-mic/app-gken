export interface AnalyzeResponse {
  question: string;
  answer_label: string;
  answer: string;
  confidence: "high" | "medium" | "low";
  explanation: string;
  related: string;
}

export interface ReviewItem {
  id: string;
  question: string;
  answer: string;
  savedAt: number;
}
