export function Priority({ level }) {
  const [icon, color] = {
    Critical: ["⏫", "#AE2A19"],
    High: ["▲", "#E2483D"],
    Medium: ["＝", "#E56910"],
    Low: ["▼", "#1D7AFC"],
  }[level];
  return (
    <span
      title={`${level} priority`}
      aria-label={`${level} priority`}
      className="inline-block w-4 text-center text-xs font-bold"
      style={{ color }}
    >
      {icon}
    </span>
  );
}
