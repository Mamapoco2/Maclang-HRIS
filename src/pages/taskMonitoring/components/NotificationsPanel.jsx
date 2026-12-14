export function NotificationsPanel() {
  const notifs = [
    {
      id: 1,
      title: "Office Safety Audit is overdue",
      time: "2 hours ago",
      type: "overdue",
    },
    {
      id: 2,
      title: "Annual Compliance Training due in 3 days",
      time: "Today",
      type: "warning",
    },
    {
      id: 3,
      title: "Contract Renewal 88% complete",
      time: "Yesterday",
      type: "info",
    },
    {
      id: 4,
      title: "Onboarding Deck Refresh completed",
      time: "Jun 15",
      type: "success",
    },
  ];
  const dotColor = {
    overdue: "bg-[#A32D2D]",
    warning: "bg-[#854F0B]",
    info: "bg-primary",
    success: "bg-[#3B6D11]",
  };

  return (
    <div className="">
      <div className="px-4 py-3 border-b border-border flex justify-between items-center">
        <span className="font-medium text-sm">Notifications</span>
      </div>
      {notifs.map((n) => (
        <div
          key={n.id}
          className="px-4 py-3 border-b border-border flex gap-2.5"
        >
          <div
            className={`w-2 h-2 rounded-full mt-1 shrink-0 ${dotColor[n.type]}`}
          />
          <div>
            <p className="m-0 text-[13px] text-foreground">{n.title}</p>
            <p className="m-0 mt-0.5 text-[11px] text-muted-foreground">
              {n.time}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
