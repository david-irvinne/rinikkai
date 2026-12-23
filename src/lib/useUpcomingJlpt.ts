import { useEffect, useState } from "react";
import { getUpcomingJlpt } from "./jlpt";

/** Sesi JLPT terdekat; ikut berganti saat hari berganti tanpa perlu memuat ulang halaman. */
export function useUpcomingJlpt(count = 1) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const refresh = () => setNow(new Date());
    const interval = setInterval(refresh, 30_000);
    // Timer dijeda saat tab di latar belakang, jadi hitung ulang begitu tab dibuka lagi.
    document.addEventListener("visibilitychange", refresh);
    return () => {
      clearInterval(interval);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);

  return getUpcomingJlpt(now, count);
}
