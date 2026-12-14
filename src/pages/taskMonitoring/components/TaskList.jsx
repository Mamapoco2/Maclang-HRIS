import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { STATUS_META, RANK } from "../constants";
import { getEmployee, formatDate, statusLabel } from "../utils";
import { Avatar } from "./common/Avatar";
import { Badge } from "./common/Badge";
import { Priority } from "./common/Priority";
import { TypeIcon } from "./common/TypeIcon";

export function TaskList({ tasks, onOpen }) {
  const [sort, setSort] = useState({ field: "id", dir: 1 });
  const sortValue = (t) =>
    sort.field === "priority"
      ? RANK[t.priority]
      : sort.field === "assignedTo"
        ? getEmployee(t.assignedTo).name
        : t[sort.field];
  const rows = [...tasks].sort((a, b) =>
    sortValue(a) > sortValue(b) ? sort.dir : -sort.dir,
  );

  return (
    <div className="overflow-x-auto border border-border rounded-2xl">
      <Table className="w-full min-w-[760px] border-collapse text-sm">
        <TableHeader>
          <TableRow>
            {[
              ["id", "Key"],
              ["title", "Summary"],
              ["assignedTo", "Assignee"],
              ["priority", "Priority"],
              ["status", "Status"],
              ["dueDate", "Due date"],
            ].map(([f, l]) => (
              <TableHead
                key={f}
                onClick={() =>
                  setSort((s) => ({
                    field: f,
                    dir: s.field === f ? -s.dir : 1,
                  }))
                }
                className="text-left px-3 py-2 text-xs font-semibold text-muted-foreground border-b border-border cursor-pointer"
              >
                {l} {sort.field === f ? (sort.dir === 1 ? "↑" : "↓") : ""}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((t) => (
            <TableRow
              key={t.id}
              onClick={() => onOpen(t.id)}
              className="border-b border-border hover:bg-muted cursor-pointer"
            >
              <TableCell className="px-3 py-2 whitespace-nowrap text-muted-foreground">
                <span className="flex gap-2 items-center">
                  <TypeIcon />
                  {t.id}
                </span>
              </TableCell>
              <TableCell className="px-3 py-2">
                <button
                  onClick={() => onOpen(t.id)}
                  className="bg-transparent border-none p-0 text-left text-sm text-foreground cursor-pointer"
                >
                  {t.title}
                </button>
              </TableCell>
              <TableCell className="px-3 py-2 whitespace-nowrap">
                <span className="flex gap-2 items-center">
                  <Avatar initials={getEmployee(t.assignedTo).avatar} />
                  {getEmployee(t.assignedTo).name}
                </span>
              </TableCell>
              <TableCell className="px-3 py-2 whitespace-nowrap">
                <Priority level={t.priority} /> {t.priority}
              </TableCell>
              <TableCell className="px-3 py-2">
                <Badge
                  label={statusLabel(t.status)}
                  meta={STATUS_META[t.status]}
                />
              </TableCell>
              <TableCell className="px-3 py-2 whitespace-nowrap">
                {formatDate(t.dueDate)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {!rows.length && (
        <p className="text-center text-sm text-muted-foreground">
          No issues match. Clear the filters to see all of them.
        </p>
      )}
    </div>
  );
}
