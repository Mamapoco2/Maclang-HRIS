export const TYPES = {
  Task: ["✓", "#4BADE8"],
  Story: ["★", "#63BA3C"],
  Bug: ["●", "#E5493A"],
};
export const TypeIcon = ({ type = "Task" }) => (
  <span
    title={type}
    className="inline-flex w-4 h-4 rounded-[3px] text-white text-[10px] items-center justify-center shrink-0"
    style={{ background: TYPES[type][1] }}
  >
    {TYPES[type][0]}
  </span>
);
