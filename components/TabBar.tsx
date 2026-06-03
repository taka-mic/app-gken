"use client";
import styles from "./TabBar.module.css";

type Tab = "scan" | "review";

interface Props {
  active: Tab;
  reviewCount: number;
  onChange: (tab: Tab) => void;
}

export default function TabBar({ active, reviewCount, onChange }: Props) {
  return (
    <nav className={styles.nav}>
      <button
        className={`${styles.tab} ${active === "scan" ? styles.active : ""}`}
        onClick={() => onChange("scan")}
      >
        スキャン
      </button>
      <button
        className={`${styles.tab} ${active === "review" ? styles.active : ""}`}
        onClick={() => onChange("review")}
      >
        復習
        {reviewCount > 0 && <span className="badge">{reviewCount}</span>}
      </button>
    </nav>
  );
}
