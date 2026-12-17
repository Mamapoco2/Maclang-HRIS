import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  Pie,
  PieChart,
  XAxis,
  YAxis,
} from "recharts";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { ReportCard } from "./ReportCard";
import { COLORS, chartConfig } from "./chartConfig";

export function AnalyticsView({ tasks }) {
  const isDone = (t) => t.status === "Completed";
  const isOpen = (t) => !["Completed", "Cancelled"].includes(t.status);
  const split = (list) => ({
    done: list.filter(isDone).length,
    open: list.filter(isOpen).length,
  });

  const statuses = [
    ["Pending", "To do", COLORS.todo],
    ["In Progress", "In progress", COLORS.progress],
    ["Review", "In review", COLORS.review],
    ["Completed", "Done", COLORS.done],
    ["Overdue", "Overdue", COLORS.overdue],
    ["Cancelled", "Cancelled", COLORS.cancelled],
  ]
    .map(([key, name, fill]) => ({
      name,
      fill,
      value: tasks.filter((t) => t.status === key).length,
    }))
    .filter((x) => x.value);
  const rate = tasks.length
    ? Math.round((tasks.filter(isDone).length / tasks.length) * 100)
    : 0;

  const departmentNames = [...new Set(tasks.map((t) => t.dept))];
  const people = [
    ...new Map(
      tasks.filter((t) => t.assignee).map((t) => [t.assignedTo, t.assignee]),
    ).values(),
  ];

  const departments = departmentNames.map((name) => ({
    name,
    ...split(tasks.filter((t) => t.dept === name)),
  })).filter((d) => d.done + d.open);
  const priorities = ["Critical", "High", "Medium", "Low"].map((name, i) => ({
    name,
    fill: ["#dc2626", "#f97316", "#fbbf24", "#38bdf8"][i],
    count: tasks.filter((t) => t.priority === name && isOpen(t)).length,
  }));
  const workload = people.map((p) => ({
    name: p.name.split(" ")[0],
    points: tasks
      .filter((t) => t.assignedTo === p.id && isOpen(t))
      .reduce((n, t) => n + t.points, 0),
  }))
    .filter((p) => p.points)
    .sort((x, y) => y.points - x.points);
  const months = [
    ...new Set(
      tasks.filter((t) => t.dueDate).map((t) => t.dueDate.slice(0, 7)),
    ),
  ]
    .sort()
    .map((m) => ({
      name: new Date(`${m}-02`).toLocaleDateString("en-US", {
        month: "short",
        year: "2-digit",
      }),
      ...split(tasks.filter((t) => t.dueDate.startsWith(m))),
    }));

  const stacked = (data) => (
    <ChartContainer config={chartConfig} className="h-[260px] w-full">
      <BarChart data={data} accessibilityLayer>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="name"
          tickLine={false}
          axisLine={false}
          interval={0}
          tick={{ fontSize: 11 }}
        />
        <YAxis
          allowDecimals={false}
          tickLine={false}
          axisLine={false}
          width={24}
        />
        <ChartTooltip content={<ChartTooltipContent />} />
        <ChartLegend content={<ChartLegendContent />} />
        <Bar dataKey="done" stackId="a" fill="var(--color-done)" />
        <Bar
          dataKey="open"
          stackId="a"
          fill="var(--color-open)"
          radius={[6, 6, 0, 0]}
        />
      </BarChart>
    </ChartContainer>
  );

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <ReportCard
        title="Status breakdown"
        hint={`${rate}% of ${tasks.length} issues are done`}
      >
        <ChartContainer config={chartConfig} className="h-[220px] w-full">
          <PieChart>
            <ChartTooltip
              content={<ChartTooltipContent nameKey="name" hideLabel />}
            />
            <Pie
              data={statuses}
              dataKey="value"
              nameKey="name"
              innerRadius={65}
              outerRadius={95}
              paddingAngle={3}
              cornerRadius={4}
            >
              {statuses.map((x) => (
                <Cell key={x.name} fill={x.fill} />
              ))}
            </Pie>
          </PieChart>
        </ChartContainer>
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs">
          {statuses.map((x) => (
            <span key={x.name} className="flex items-center gap-1.5">
              <span
                className="h-2 w-2 rounded-full"
                style={{ background: x.fill }}
              />
              {x.name} <b>{x.value}</b>
            </span>
          ))}
        </div>
      </ReportCard>

      <ReportCard
        title="Open issues by priority"
        hint="What still needs attention"
      >
        <ChartContainer config={chartConfig} className="h-[260px] w-full">
          <BarChart
            data={priorities}
            layout="vertical"
            accessibilityLayer
            margin={{ right: 24 }}
          >
            <XAxis type="number" hide />
            <YAxis
              type="category"
              dataKey="name"
              tickLine={false}
              axisLine={false}
              width={64}
            />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar dataKey="count" radius={6}>
              {priorities.map((x) => (
                <Cell key={x.name} fill={x.fill} />
              ))}
              <LabelList dataKey="count" position="right" />
            </Bar>
          </BarChart>
        </ChartContainer>
      </ReportCard>

      <ReportCard title="Workload by assignee" hint="Story points still open">
        <ChartContainer config={chartConfig} className="h-[260px] w-full">
          <BarChart data={workload} accessibilityLayer margin={{ top: 20 }}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="name"
              tickLine={false}
              axisLine={false}
              interval={0}
              tick={{ fontSize: 11 }}
            />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar dataKey="points" fill="var(--color-points)" radius={6}>
              <LabelList dataKey="points" position="top" />
            </Bar>
          </BarChart>
        </ChartContainer>
      </ReportCard>

      <ReportCard title="Due by month" hint="Done and open issues by due date">
        {stacked(months)}
      </ReportCard>
      <ReportCard
        title="Departments"
        hint="Done and open issues per department"
        className="lg:col-span-2"
      >
        {stacked(departments)}
      </ReportCard>
    </div>
  );
}
