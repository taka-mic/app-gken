"use client";
import { useRef } from "react";
import { useCamera } from "@/hooks/useCamera";
import styles from "./CameraFrame.module.css";

interface Props {
  onCapture: (dataUrl: string) => void;
  disabled?: boolean;
}

export default function CameraFrame({ onCapture, disabled }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const { capture } = useCamera(videoRef);

  function handleTap() {
    if (disabled) return;
    const data = capture();
    if (data) onCapture(data);
  }

  return (
    <div className={`${styles.frame} ${disabled ? styles.disabled : ""}`} onClick={handleTap}>
      <video ref={videoRef} className={styles.video} autoPlay playsInline muted />
      <div className={styles.overlay}>
        <div className={styles.corner} />
        <div className={styles.corner} />
        <div className={styles.corner} />
        <div className={styles.corner} />
      </div>
      {!disabled && <p className={styles.hint}>タップで撮影</p>}
    </div>
  );
}
