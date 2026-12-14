import { useState } from "react";
import { Input } from "@/components/ui/input";

export function QuickAdd({ onAdd }) {
  const [title, setTitle] = useState("");
  return (
    <Input
      value={title}
      onChange={(e) => setTitle(e.target.value)}
      onKeyDown={(e) => {
        if (e.key === "Enter" && title.trim()) {
          onAdd(title.trim());
          setTitle("");
        }
      }}
      placeholder="+ Create issue"
      aria-label="Create issue"
      className="w-full rounded border border-transparent bg-transparent px-2 py-1.5 text-sm focus:bg-card focus:border-primary"
    />
  );
}
