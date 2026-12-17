import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { NotificationsPanel } from "./NotificationsPanel";

export function PageHeader({ search, setSearch, onCreate, canCreate }) {
  return (
    <div className="flex flex-wrap items-center gap-2 mb-3">
      <h1 className="text-2xl font-bold tracking-tight m-0 mr-auto">
        Task Monitoring
      </h1>
      <Input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search"
        aria-label="Search issues"
        className="h-8 w-40 sm:w-64 rounded border border-border px-3 text-sm"
      />
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline" size="icon" aria-label="Notifications">
            <svg
              className="mx-auto"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0" />
            </svg>
          </Button>
        </PopoverTrigger>
        <PopoverContent align="end" className="w-80 p-0">
          <NotificationsPanel />
        </PopoverContent>
      </Popover>
      {canCreate && (
        <Button size="sm" onClick={() => onCreate()}>
          Create
        </Button>
      )}
    </div>
  );
}
