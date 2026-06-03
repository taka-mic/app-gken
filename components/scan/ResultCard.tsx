"use client";
import { AnalyzeResponse } from "@/types";
import styles from "./ResultCard.module.css";

interface Props {
  result: AnalyzeResponse;
  onSaveReview: () => void;
  saved: boolean;
}

const confidenceLabel: Record<string, string> = {
  high: "確度 高",
  medium: "確度 中",
  low: "確度 低",
};

const confidenceClass: Record<string, string> = {
  high: styles.confHigh,
  medium: styles.confMedium,
  low: styles.confLow,
};

export default function ResultCard({ result, onSaveReview, saved }: Props) {
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <span className={`${styles.conf} ${confidenceClass[result.confidence] ?? ""}`}>
          {confidenceLabel[result.confidence] ?? result.confidence}
        </span>
        {result.answer_label && (
          <span className={styles.label}>{result.answer_label}</span>
        )}
      </div>

      <p className={styles.question}>{result.question}</p>

      <div className={styles.answerRow}>
        <span className={styles.answerKey}>正解</span>
        <span className={styles.answerVal}>{result.answer}</span>
      </div>

      <p className={styles.explanation}>{result.explanation}</p>

      <div className={styles.related}>
        <span className={styles.relatedKey}>関連</span>
        {result.related}
      </div>

      <button
        className={`${styles.saveBtn} ${saved ? styles.saved : ""}`}
        onClick={onSaveReview}
        disabled={saved}
      >
        {saved ? "✓ 復習リストに保存済み" : "わからなかった — 復習リストへ"}
      </button>
    </div>
  );
}
