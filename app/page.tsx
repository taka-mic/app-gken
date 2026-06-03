"use client";
import { useState } from "react";
import { useReview } from "@/hooks/useReview";
import TabBar from "@/components/TabBar";
import ScanView from "@/components/scan/ScanView";
import ReviewView from "@/components/review/ReviewView";
import styles from "./page.module.css";

type Tab = "scan" | "review";

export default function Home() {
  const [tab, setTab] = useState<Tab>("scan");
  const { items, add, remove } = useReview();

  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <span className={styles.logo}>G-SCAN</span>
      </header>
      <div className={styles.content}>
        {tab === "scan" ? (
          <ScanView onSaveReview={add} />
        ) : (
          <ReviewView items={items} onDelete={remove} />
        )}
      </div>
      <TabBar active={tab} reviewCount={items.length} onChange={setTab} />
    </div>
  );
}
