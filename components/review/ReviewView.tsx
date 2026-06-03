"use client";
import { ReviewItem as TReviewItem } from "@/types";
import ReviewItem from "./ReviewItem";
import styles from "./ReviewView.module.css";

interface Props {
  items: TReviewItem[];
  onDelete: (id: string) => void;
}

export default function ReviewView({ items, onDelete }: Props) {
  if (items.length === 0) {
    return (
      <div className={styles.empty}>
        <p>復習リストは空です</p>
        <p className={styles.sub}>「わからなかった」問題がここに表示されます</p>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <p className={styles.count}>{items.length} 件</p>
      {items.map((item) => (
        <ReviewItem key={item.id} item={item} onDelete={onDelete} />
      ))}
    </div>
  );
}
