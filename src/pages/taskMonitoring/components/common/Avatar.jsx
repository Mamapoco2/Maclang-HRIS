import { Avatar as UIAvatar, AvatarFallback } from "@/components/ui/avatar";

export const AVATAR_COLORS = [
  { bg: "bg-[#E6F1FB]", text: "text-primary" },
  { bg: "bg-[#EAF3DE]", text: "text-[#3B6D11]" },
  { bg: "bg-[#FAEEDA]", text: "text-[#854F0B]" },
  { bg: "bg-[#EEEDFE]", text: "text-[#534AB7]" },
  { bg: "bg-[#FAECE7]", text: "text-[#993C1D]" },
];

export function Avatar({ initials, size = "md" }) {
  const safeInitials = String(initials || "?");
  const idx = safeInitials.charCodeAt(0) % AVATAR_COLORS.length;
  const { bg, text } = AVATAR_COLORS[idx];

  const sizeClass =
    {
      sm: "w-5 h-5 text-[9px]",
      md: "w-6 h-6 text-[10px]",
      lg: "w-8 h-8 text-[11px]",
      xl: "w-9 h-9 text-xs",
    }[size] ?? "w-8 h-8 text-[11px]";

  return (
    <UIAvatar className={`${sizeClass} shrink-0`}>
      <AvatarFallback className={`${bg} ${text} font-medium`}>
        {safeInitials}
      </AvatarFallback>
    </UIAvatar>
  );
}
