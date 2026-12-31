"use client";

import { useEffect, useState } from "react";

export function useCountdown(targetTime: number | null) {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(Date.now());
    }, 250);

    return () => window.clearInterval(timer);
  }, []);

  if (targetTime === null || now === null) {
    return {
      seconds: 0,
      formatted: "00:00",
      isExpired: targetTime === null,
      isReady: false,
    };
  }

  const seconds = Math.max(0, Math.ceil((targetTime - now) / 1000));

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  const formatted = `${String(minutes).padStart(2, "0")}:${String(
    remainingSeconds,
  ).padStart(2, "0")}`;

  return {
    seconds,
    formatted,
    isExpired: seconds === 0,
    isReady: true,
  };
}
