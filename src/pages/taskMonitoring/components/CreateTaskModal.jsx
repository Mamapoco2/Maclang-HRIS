import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { SingleCombobox } from "@/pages/employees/components/shared/Combobox";
import { Pick } from "./common/Pick";
import { Priority } from "./common/Priority";
import { FieldLabel } from "./FieldLabel";

export function CreateTaskModal({
  directory,
  defaultDepartmentId,
  onClose,
  onSave,
}) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    departmentId: defaultDepartmentId ? String(defaultDepartmentId) : "",
    assignedTo: "",
    priority: "Medium",
    startDate: "",
    dueDate: "",
    estimatedHours: "",
    status: "Pending",
  });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.title.trim()) e.title = "Title is required";
    if (!form.departmentId) e.dept = "Department is required";
    if (!form.assignedTo) e.assignedTo = "Assignee is required";
    if (!form.dueDate) e.dueDate = "Due date is required";
    if (form.startDate && form.dueDate && form.startDate > form.dueDate)
      e.dueDate = "Due date must be after start date";
    return e;
  };

  const handleSave = async () => {
    const e = validate();
    if (Object.keys(e).length) {
      setErrors(e);
      return;
    }
    setSaving(true);
    try {
      await onSave({
        title: form.title.trim(),
        description: form.description,
        departmentId: Number(form.departmentId),
        assignedTo: Number(form.assignedTo),
        priority: form.priority,
        status: form.status,
        startDate: form.startDate,
        dueDate: form.dueDate,
        estimatedHours: parseInt(form.estimatedHours) || 0,
      });
    } finally {
      setSaving(false);
    }
  };

  const inputCls = (key) =>
    `w-full px-2.5 py-2 rounded-md text-[13px] border outline-none bg-card text-foreground box-border
    ${errors[key] ? "border-[#F09595]" : "border-border"}`;

  return (
    <Dialog open onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-[560px] max-h-[90vh] overflow-auto p-0 gap-0">
        <DialogTitle className="px-6 pt-5">Create issue</DialogTitle>

        {/* Body */}
        <div className="px-6 py-5 flex flex-col gap-3.5">
          {/* Title */}
          <div>
            <FieldLabel required>Summary</FieldLabel>
            {errors.title && (
              <p className="text-[11px] text-[#A32D2D] mt-0 mb-1">
                {errors.title}
              </p>
            )}
            <Input
              className={inputCls("title")}
              value={form.title}
              onChange={(e) =>
                setForm((f) => ({ ...f, title: e.target.value }))
              }
              placeholder="Enter task title"
              maxLength={100}
            />
            <span className="text-[11px] text-muted-foreground">
              {form.title.length}/100
            </span>
          </div>

          {/* Description */}
          <div>
            <FieldLabel>Description</FieldLabel>
            <Textarea
              className={`${inputCls("description")} h-20 resize-y`}
              value={form.description}
              onChange={(e) =>
                setForm((f) => ({ ...f, description: e.target.value }))
              }
              placeholder="Describe the task..."
              maxLength={500}
            />
          </div>

          {/* Dept + Assignee */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <FieldLabel required>Department</FieldLabel>
              {errors.dept && (
                <p className="text-[11px] text-[#A32D2D] mt-0 mb-1">
                  {errors.dept}
                </p>
              )}
              <SingleCombobox
                fitContent
                value={form.departmentId}
                onChange={(v) =>
                  setForm((f) => ({
                    ...f,
                    departmentId: v,
                    assignedTo: v === f.departmentId ? f.assignedTo : "",
                  }))
                }
                options={directory.departments.map((d) => ({
                  value: String(d.id),
                  label: d.name,
                }))}
                placeholder="Select department"
              />
            </div>
            <div>
              <FieldLabel required>Assigned To</FieldLabel>
              {errors.assignedTo && (
                <p className="text-[11px] text-[#A32D2D] mt-0 mb-1">
                  {errors.assignedTo}
                </p>
              )}
              <Pick
                className={inputCls("assignedTo")}
                value={form.assignedTo}
                onChange={(e) =>
                  setForm((f) => ({ ...f, assignedTo: e.target.value }))
                }
              >
                <option value="">Select employee</option>
                {directory.employees
                  .filter(
                    (e) =>
                      form.departmentId &&
                      e.department_ids.includes(Number(form.departmentId)),
                  )
                  .map((e) => (
                  <option key={e.id} value={e.id}>
                    {e.name}
                  </option>
                ))}
              </Pick>
            </div>
          </div>

          {/* Priority + Status */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <FieldLabel>Priority</FieldLabel>
              <Pick
                className={inputCls("priority")}
                value={form.priority}
                onChange={(e) =>
                  setForm((f) => ({ ...f, priority: e.target.value }))
                }
              >
                {["Low", "Medium", "High", "Critical"].map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </Pick>
            </div>
            <div>
              <FieldLabel>Status</FieldLabel>
              <Pick
                className={inputCls("status")}
                value={form.status}
                onChange={(e) =>
                  setForm((f) => ({ ...f, status: e.target.value }))
                }
              >
                {["Pending", "In Progress", "Completed"].map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </Pick>
            </div>
          </div>

          {/* Dates */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <FieldLabel>Start Date</FieldLabel>
              <Input
                type="date"
                className={inputCls("startDate")}
                value={form.startDate}
                onChange={(e) =>
                  setForm((f) => ({ ...f, startDate: e.target.value }))
                }
              />
            </div>
            <div>
              <FieldLabel required>Due Date</FieldLabel>
              {errors.dueDate && (
                <p className="text-[11px] text-[#A32D2D] mt-0 mb-1">
                  {errors.dueDate}
                </p>
              )}
              <Input
                type="date"
                className={inputCls("dueDate")}
                value={form.dueDate}
                onChange={(e) =>
                  setForm((f) => ({ ...f, dueDate: e.target.value }))
                }
              />
            </div>
          </div>

          {/* Hours */}
          <div>
            <FieldLabel>Estimated Hours</FieldLabel>
            <Input
              type="number"
              className={inputCls("estimatedHours")}
              value={form.estimatedHours}
              onChange={(e) =>
                setForm((f) => ({ ...f, estimatedHours: e.target.value }))
              }
              placeholder="e.g. 8"
              min="0"
              max="999"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-border flex justify-end gap-2 sticky bottom-0 bg-card">
          <Button size="sm" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button size="sm" onClick={handleSave} disabled={saving}>
            {saving ? "Creating…" : "Create"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}