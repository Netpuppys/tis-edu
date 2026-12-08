import { state } from "@/lib/data/states";

// CRM ids for the "Select Class" dropdown.
export const CLASS_OPTIONS = [
  { value: "1", label: "Class IV" },
  { value: "2", label: "Class V" },
  { value: "3", label: "Class VI" },
  { value: "4", label: "Class VII" },
  { value: "5", label: "Class VIII" },
  { value: "6", label: "Class IX" },
  { value: "7", label: "Class X" },
  { value: "8", label: "Class XI" },
  { value: "9", label: "Class XII" },
];

export const STATES_SORTED = state.slice().sort((a, b) => a.name.localeCompare(b.name));
