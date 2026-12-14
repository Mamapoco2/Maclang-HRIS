import { useEffect } from "react";

export function useShortcuts({ isIssueOpen, onCreate, onClose }) {
  // Jira shortcuts: "c" creates an issue, Escape closes the open one
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
      if (
        e.key === "c" &&
        !e.ctrlKey &&
        !e.metaKey &&
        !isIssueOpen &&
        !/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)
      ) {
        e.preventDefault();
        onCreate();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isIssueOpen, onClose, onCreate]);
}
