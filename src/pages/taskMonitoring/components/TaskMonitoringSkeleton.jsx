import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

const ROWS = 6;

export function TaskMonitoringSkeleton() {
  return (
    <div
      className="w-full min-w-0 bg-card p-4 md:p-6"
      role="status"
      aria-label="Loading task monitoring"
    >
      <div className="flex flex-wrap items-center gap-2 mb-3">
        <Skeleton className="h-8 w-48 mr-auto" />
        <Skeleton className="h-8 w-40 sm:w-64" />
        <Skeleton className="h-8 w-8" />
        <Skeleton className="h-8 w-24" />
      </div>

      <Skeleton className="h-9 w-72 mb-4" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Card key={i}>
            <CardHeader className="p-4 pb-0 flex flex-row items-center gap-2 space-y-0">
              <Skeleton className="h-2.5 w-2.5 rounded-full" />
              <Skeleton className="h-4 w-20" />
            </CardHeader>
            <CardContent className="p-4 pt-2">
              <Skeleton className="h-8 w-24" />
              <Skeleton className="h-1.5 w-full mt-3 rounded-full" />
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2 mb-4">
        <Skeleton className="h-8 w-8 rounded-full" />
        <Skeleton className="h-8 w-8 rounded-full" />
        <Skeleton className="h-8 w-8 rounded-full" />
        <Skeleton className="h-8 w-32 ml-auto" />
        <Skeleton className="h-8 w-32" />
      </div>

      <div className="bg-muted rounded-2xl p-3">
        <div className="flex items-center gap-2 px-1 pb-3">
          <Skeleton className="h-5 w-28" />
          <Skeleton className="h-4 w-32 mr-auto" />
          <Skeleton className="h-8 w-28" />
        </div>
        {Array.from({ length: ROWS }).map((_, i) => (
          <div
            key={i}
            className="flex items-center gap-3 bg-card border border-border rounded-lg mb-1.5 px-3 py-2.5"
          >
            <Skeleton className="h-4 w-4" />
            <Skeleton className="h-4 flex-1 max-w-md" />
            <Skeleton className="h-6 w-20 hidden sm:block" />
            <Skeleton className="h-5 w-8 rounded-full" />
            <Skeleton className="h-6 w-6 rounded-full" />
          </div>
        ))}
      </div>
    </div>
  );
}
