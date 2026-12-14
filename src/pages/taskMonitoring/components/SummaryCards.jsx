import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function SummaryCards({ tasks }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
      {[
        [
          "Open",
          "bg-primary",
          (t) => !["Completed", "Cancelled"].includes(t.status),
        ],
        ["In progress", "bg-amber-500", (t) => t.status === "In Progress"],
        ["Overdue", "bg-red-500", (t) => t.status === "Overdue"],
        ["Done", "bg-emerald-500", (t) => t.status === "Completed"],
      ].map(([label, tone, match]) => (
        <Card key={label} className="transition-shadow hover:shadow-md">
          <CardHeader className="p-4 pb-0 flex flex-row items-center gap-2 space-y-0">
            <span className={`w-2.5 h-2.5 rounded-full ${tone}`} />
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {label}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-2">
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold tracking-tight">
                {tasks.filter(match).length}
              </span>
              <span className="text-xs text-muted-foreground">
                of {tasks.length} tasks
              </span>
            </div>
            <div className="mt-3 h-1.5 rounded-full bg-muted overflow-hidden">
              <div
                className={`h-full ${tone}`}
                style={{
                  width: `${tasks.length ? (tasks.filter(match).length / tasks.length) * 100 : 0}%`,
                }}
              />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
