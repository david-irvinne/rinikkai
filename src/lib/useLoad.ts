import { useCallback, useEffect, useState } from "react";

type State<T> = { status: "loading" } | { status: "error" } | { status: "ready"; data: T };

/** Memuat data saat `load` berubah. `load` harus stabil (useCallback atau fungsi modul). */
export function useLoad<T>(load: () => Promise<T>) {
  const [state, setState] = useState<State<T>>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    setState({ status: "loading" });
    load().then(
      (data) => active && setState({ status: "ready", data }),
      (err) => {
        console.error(err);
        if (active) setState({ status: "error" });
      },
    );
    return () => {
      active = false;
    };
  }, [load, attempt]);

  return { state, reload: useCallback(() => setAttempt((n) => n + 1), []) };
}
