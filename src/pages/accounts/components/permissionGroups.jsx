export const PERMISSION_GROUPS = [
  // ─── Dashboard ───────────────────────────────────────────
  {
    group: "Dashboard",
    permissions: [{ key: "dashboard.view", label: "View Dashboard" }],
  },
  // ─── Recruitment, Selection & Placement ───────────────────────────────────────────
  {
    group: "Recruitment, Selection & Placement",
    permissions: [
      { key: "hiring.view", label: "View Hiring" },
      { key: "hiring.manage", label: "Manage Hiring" },
      {
        key: "hiring.plantilla.postings.view",
        label: "View Plantilla Postings",
      },
      {
        key: "hiring.plantilla.postings.manage",
        label: "Manage Plantilla Postings",
      },
      {
        key: "hiring.plantilla.applications.view",
        label: "View Plantilla Applications",
      },
      {
        key: "hiring.plantilla.applications.manage",
        label: "Manage Plantilla Applications",
      },
      {
        key: "hiring.plantilla.onboarding.view",
        label: "View Plantilla Onboarding",
      },
      {
        key: "hiring.plantilla.onboarding.manage",
        label: "Manage Plantilla Onboarding",
      },
      {
        key: "hiring.nonplantilla.applicants.view",
        label: "View Non-Plantilla Applicants",
      },
      {
        key: "hiring.nonplantilla.applicants.manage",
        label: "Manage Non-Plantilla Applicants",
      },
      {
        key: "hiring.nonplantilla.applications.view",
        label: "View Non-Plantilla Applications",
      },
      {
        key: "hiring.nonplantilla.applications.manage",
        label: "Manage Non-Plantilla Applications",
      },
      {
        key: "hiring.nonplantilla.onboarding.view",
        label: "View Non-Plantilla Onboarding",
      },
      {
        key: "hiring.nonplantilla.onboarding.manage",
        label: "Manage Non-Plantilla Onboarding",
      },
      { key: "leave.dashboard.view", label: "View Leave Dashboard" },
      { key: "leave.approval.view", label: "View Leave Approval Screen" },
      {
        key: "leave.approval.manage",
        label: "Approve / Reject Leave Requests",
      },
      { key: "leave.balance.view", label: "View Leave Balance" },
      { key: "leave.balance.manage", label: "Manage Leave Balance" },
      { key: "leave.calendar.view", label: "View Leave Calendar" },
      { key: "leave.request.view", label: "View Leave Requests" },
      { key: "leave.request.manage", label: "Submit New Leave Request" },
      { key: "leave.holidays.manage", label: "Manage Leave Holidays" },
      { key: "leave.types.manage", label: "Manage Leave Types" },
      { key: "leave.suspensions.manage", label: "Declare Work Suspensions" },
      { key: "employees.view", label: "View Employees" },
      { key: "employees.manage", label: "Manage Employees" },
      { key: "renewals.view", label: "View Renewal Management" },
      { key: "renewals.manage", label: "Manage Renewal Management" },
      { key: "team.view", label: "View Team" },
      {
        key: "orientation.view",
        label: "View Orientation Compliance Monitoring",
      },
    ],
  },
  // ─── Learning & Development ───────────────────────────────────────────
  {
    group: "Learning & Development",
    permissions: [
      { key: "trainings.view", label: "View Trainings" },
      { key: "trainings.manage", label: "Manage Trainings" },
      { key: "trainings.join", label: "Join Trainings" },
      { key: "trainings.skill_gap", label: "Skill Gap Analysis" },
      {
        key: "trainings.effectiveness",
        label: "Training Effectiveness Analysis",
      },
      { key: "trainings.coaching", label: "Coaching & Mentoring" },
    ],
  },
  // ─── SPMS ───────────────────────────────────────────
  {
    group: "SPMS",
    permissions: [
      { key: "spms.view", label: "View SPMS" },
      { key: "spms.manage", label: "Manage SPMS" },
    ],
  },
  // ─── Compensation & Benefits ───────────────────────────────────────────
  {
    group: "Compensation & Benefits",
    permissions: [
      { key: "compensation.view", label: "View Compensation & Benefits" },
      { key: "compensation.manage", label: "Manage Compensation & Benefits" },
    ],
  },
  // ─── System Management ───────────────────────────────────────────
  {
    group: "System Management",
    permissions: [
      { key: "accounts.view", label: "View Accounts Management" },
      { key: "accounts.manage", label: "Manage Accounts / System" },
      { key: "departments.view", label: "View Departments" },
      { key: "departments.manage", label: "Manage Departments" },
      { key: "plantilla_items.view", label: "View Plantilla Items" },
      { key: "plantilla_items.manage", label: "Manage Plantilla Items" },
      { key: "positions.view", label: "View Positions (COS / Consultant)" },
      { key: "roles.view", label: "View Role Management" },
      { key: "roles.manage", label: "Create / Edit / Delete Roles" },
    ],
  },
  // ─── Rewards & Recognition ───────────────────────────────────────────
  {
    group: "Rewards & Recognition",
    permissions: [{ key: "rewards.view", label: "View Rewards & Recognition" }],
  },
  // ─── Analytics ───────────────────────────────────────────
  {
    group: "Analytics",
    permissions: [{ key: "analytics.view", label: "View Analytics" }],
  },
  // ─── Announcements ───────────────────────────────────────────
  {
    group: "Announcements",
    permissions: [
      { key: "announcements.view", label: "View Announcements" },
      { key: "announcements.manage", label: "Manage Announcements (Own)" },
      {
        key: "announcements.manage.all",
        label: "Manage Any Announcement (Override Ownership)",
      },
    ],
  },
  // ─── Manpower Mapping ───────────────────────────────────────────
  {
    group: "Manpower Mapping",
    permissions: [
      { key: "manpower.view", label: "View Manpower Mapping" },
      { key: "manpower.manage", label: "Manage Manpower Mapping" },
    ],
  },
  // ─── Task Monitoring ───────────────────────────────────────────
  {
    group: "Task Monitoring",
    permissions: [
      { key: "task_monitoring.view", label: "View Task Monitoring" },
      { key: "task_monitoring.manage", label: "Manage Task Monitoring" },
    ],
  },
  // ─── Bug Reports ───────────────────────────────────────────
  {
    group: "Bug Reports",
    permissions: [{ key: "bug-reports.view", label: "View Bug Reports" }],
  },
  // ─── AI Assistant ───────────────────────────────────────────
  {
    group: "AI Assistant",
    permissions: [{ key: "ai_chat.use", label: "Use AI Chat Assistant" }],
  },
  // ─── Users ───────────────────────────────────────────
  {
    group: "Users",
    permissions: [
      { key: "users.view", label: "View Users" },
      { key: "users.manage", label: "Manage Users (Activate/View Pending)" },
      {
        key: "users.manage.roles",
        label: "Assign Roles & Permissions to Users",
      },
    ],
  },
  // ─── Notifications ───────────────────────────────────────────
  {
    group: "Notifications",
    permissions: [{ key: "notifications.view", label: "View Notifications" }],
  },
  // ─── DTR ───────────────────────────────────────────
  {
    group: "DTR",
    permissions: [
      { key: "dtr.view", label: "View DTR" },
      { key: "dtr.manage", label: "Manage DTR" },
      { key: "dtr.audit.view", label: "View DTR Audit Logs" },
      { key: "dtr.schedule.view", label: "View Work Schedules (all departments)" },
      { key: "dtr.schedule.view.own", label: "View Own Department Work Schedule" },
      { key: "dtr.schedule.manage", label: "Manage Work Schedule (department head)" },
      { key: "dtr.schedule.approve", label: "Approve Work Schedules" },
    ],
  },
  // ─── Audit Logs ───────────────────────────────────────────
  {
    group: "Audit Logs",
    permissions: [{ key: "audit_logs.view", label: "View Audit Logs" }],
  },
];
