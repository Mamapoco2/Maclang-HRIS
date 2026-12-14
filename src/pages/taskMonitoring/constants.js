export const PRIORITY_META = {
  Low: { badge: "bg-[#EAF3DE] text-[#3B6D11] border-[#C0DD97]" },
  Medium: { badge: "bg-[#FAEEDA] text-[#854F0B] border-[#FAC775]" },
  High: { badge: "bg-[#E6F1FB] text-primary border-[#B5D4F4]" },
  Critical: { badge: "bg-[#FCEBEB] text-[#A32D2D] border-[#F7C1C1]" },
};

export const STATUS_META = {
  Pending: { badge: "bg-[#F1EFE8] text-muted-foreground border-[#D3D1C7]" },
  "In Progress": { badge: "bg-[#E6F1FB] text-primary border-[#85B7EB]" },
  Completed: { badge: "bg-[#EAF3DE] text-[#3B6D11] border-[#97C459]" },
  Cancelled: { badge: "bg-[#F1EFE8] text-muted-foreground border-border" },
  Review: { badge: "bg-[#F3F0FF] text-[#5E4DB2] border-[#DFD8FD]" },
  Overdue: { badge: "bg-[#FCEBEB] text-[#A32D2D] border-[#F09595]" },
};

export const COLUMNS = [
  ["Pending", "To do"],
  ["In Progress", "In progress"],
  ["Review", "In review"],
  ["Completed", "Done"],
];
export const STATUSES = [
  ...COLUMNS,
  ["Overdue", "Overdue"],
  ["Cancelled", "Cancelled"],
];

export const RANK = { Low: 1, Medium: 2, High: 3, Critical: 4 };
