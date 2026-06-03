"use client";
import { ReviewItem as TReviewItem } from "@/types";
import styles from "./ReviewItem.module.css";

interface Props {
  item: TReviewItem;
  onDelete: (id: string) => void;
}

export default function ReviewItem({ item, onDelete }: Props) {
  const date = new Date(item.savedAt).toLocaleDateString("ja-JP", {
    month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit",
  });

  return (
    <div className={styles.item}>
      <div className={styles.body}>
        <p className={styles.question}>{item.question}</p>
        <p className={styles.answer}>{item.answer}</p>
        <p className={styles.date}>{date}</p>
      </div>
      <button className={styles.deleteBtn} onClick={() => onDelete(item.id)} aria-label="削除">
        ✕
      </button>
    </div>
  );
}
