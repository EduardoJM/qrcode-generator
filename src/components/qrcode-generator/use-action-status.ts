import { useEffect, useRef, useState } from "react";

export type ActionStatus = "idle" | "success" | "error";

const RESET_DELAY = 2000;

export const useActionStatus = () => {
  const [status, setStatus] = useState<ActionStatus>("idle");
  const timeout = useRef<number>(undefined);

  useEffect(() => () => window.clearTimeout(timeout.current), []);

  const run = async (action: () => Promise<unknown>) => {
    try {
      await action();
      setStatus("success");
    } catch {
      setStatus("error");
    }
    window.clearTimeout(timeout.current);
    timeout.current = window.setTimeout(() => setStatus("idle"), RESET_DELAY);
  };

  return { status, run };
};
