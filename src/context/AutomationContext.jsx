import { createContext, useContext, useMemo, useState } from "react";

const AutomationContext = createContext(null);

export function AutomationProvider({ children }) {
  const [runs, setRuns] = useState(0);
  const [lastRun, setLastRun] = useState(null);
  const [isRunning, setIsRunning] = useState(false);

  async function runDemo() {
    if (isRunning) return;
    setIsRunning(true);
    await new Promise((resolve) => window.setTimeout(resolve, 900));
    const finishedAt = new Date().toLocaleTimeString();
    setRuns((count) => count + 1);
    setLastRun(finishedAt);
    setIsRunning(false);
  }

  const value = useMemo(
    () => ({ runs, lastRun, isRunning, runDemo }),
    [runs, lastRun, isRunning],
  );

  return <AutomationContext.Provider value={value}>{children}</AutomationContext.Provider>;
}

export function useAutomation() {
  const context = useContext(AutomationContext);
  if (!context) throw new Error("useAutomation must be used within AutomationProvider.");
  return context;
}
