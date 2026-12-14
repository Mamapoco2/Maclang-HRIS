import { Children } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// shadcn Select that takes plain <option> children
export function Pick({
  value,
  onChange,
  children,
  className = "",
  "aria-label": label,
}) {
  return (
    <Select
      value={String(value || "__none")}
      onValueChange={(v) =>
        onChange({ target: { value: v === "__none" ? "" : v } })
      }
    >
      <SelectTrigger aria-label={label} className={className}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {Children.toArray(children).map((o) => {
          const v = String(o.props.value ?? o.props.children) || "__none";
          return (
            <SelectItem key={v} value={v}>
              {o.props.children}
            </SelectItem>
          );
        })}
      </SelectContent>
    </Select>
  );
}
