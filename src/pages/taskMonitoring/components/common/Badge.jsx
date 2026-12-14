import { Badge as UIBadge } from "@/components/ui/badge";

export function Badge({ label, meta }) {
  const cls =
    meta?.badge ?? "bg-[#F1EFE8] text-muted-foreground border-[#D3D1C7]";
  return (
    <UIBadge variant="outline" className={`whitespace-nowrap ${cls}`}>
      {label}
    </UIBadge>
  );
}
