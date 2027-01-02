"use client";

import { useSyncExternalStore } from "react";

function subscribe(onStoreChange: () => void) {
  const timer = window.setInterval(onStoreChange, 1000);
  return () => {
    window.clearInterval(timer);
  };
}

function getSnapshot() {
  return Math.floor(Date.now() / 1000);
}

function getServerSnapshot() {
  return 0;
}

function formatJapanTime(unixSeconds: number) {
  return new Intl.DateTimeFormat("ja-JP", {
    timeZone: "Asia/Tokyo",
    month: "numeric",
    day: "numeric",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(new Date(unixSeconds * 1000));
}

export function JapanClock() {
  const unixSeconds = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  return (
    <p className="text-xs tabular-nums text-zinc-600 dark:text-zinc-400">
      日本時間 {unixSeconds === 0 ? "--:--:--" : formatJapanTime(unixSeconds)}
    </p>
  );
}
