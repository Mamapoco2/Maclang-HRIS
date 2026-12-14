import { useState } from "react";
import { getEmployee } from "../utils";

export function useFilters(tasks) {
  const [search, setSearch] = useState("");
  const [people, setPeople] = useState([]);
  const [priority, setPriority] = useState("");
  const [dept, setDept] = useState("");
  const q = search.toLowerCase();
  const filtered = tasks.filter(
    (t) =>
      (!q ||
        `${t.title} ${t.id} ${getEmployee(t.assignedTo).name}`
          .toLowerCase()
          .includes(q)) &&
      (!people.length || people.includes(t.assignedTo)) &&
      (!priority || t.priority === priority) &&
      (!dept || t.dept === dept),
  );
  const filtering = Boolean(search || people.length || priority || dept);
  const clear = () => {
    setSearch("");
    setPeople([]);
    setPriority("");
    setDept("");
  };
  return {
    search,
    setSearch,
    people,
    setPeople,
    priority,
    setPriority,
    dept,
    setDept,
    filtered,
    filtering,
    clear,
  };
}
