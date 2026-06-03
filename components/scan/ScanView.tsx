"use client";
import { useState, useCallback } from "react";
import { AnalyzeResponse } from "@/types";
import CameraFrame from "./CameraFrame";
import ResultCard from "./ResultCard";
import styles from "./ScanView.module.css";

interface Props {
  onSaveReview: (question: string, answer: string) => void;
}

type State = "idle" | "loading" | "result" | "error";

export default function ScanView({ onSaveReview }: Props) {
  const [state, setState] = useState<State>("idle");
  const [result, setResult] = useState<AnalyzeResponse | null>(null);
  const [error, setError] = useState<string>("");
  const [saved, setSaved] = useState(false);

  const handleCapture = useCallback(async (dataUrl: string) => {
    setState("loading");
    setResult(null);
    setSaved(false);
    setError("");

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: dataUrl }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "API error");
      setResult(data as AnalyzeResponse);
      setState("result");
    } catch (e) {
      setError(e instanceof Error ? e.message : "エラーが発生しました");
      setState("error");
    }
  }, []);

  function handleSaveReview() {
    if (!result) return;
    onSaveReview(result.question, result.answer);
    setSaved(true);
  }

  function handleReset() {
    setState("idle");
    setResult(null);
    setSaved(false);
    setError("");
  }

  return (
    <div className={styles.container}>
      <CameraFrame onCapture={handleCapture} disabled={state === "loading"} />

      {state === "loading" && (
        <div className={styles.loading}>
          <div className={styles.spinner} />
          <p>解析中…</p>
        </div>
      )}

      {state === "error" && (
        <div className={styles.errorBox}>
          <p>{error}</p>
          <button className={styles.retryBtn} onClick={handleReset}>やり直す</button>
        </div>
      )}

      {state === "result" && result && (
        <>
          <ResultCard result={result} onSaveReview={handleSaveReview} saved={saved} />
          <button className={styles.scanAgainBtn} onClick={handleReset}>次の問題をスキャン</button>
        </>
      )}
    </div>
  );
}
