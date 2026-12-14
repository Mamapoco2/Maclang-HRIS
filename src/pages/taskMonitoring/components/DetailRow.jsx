export const DetailRow = ({ label, children }) => (
  <div className="grid grid-cols-[110px_1fr] items-center gap-2 min-h-[32px]">
    <span className="text-xs font-semibold text-muted-foreground">{label}</span>
    <div className="text-sm">{children}</div>
  </div>
);
