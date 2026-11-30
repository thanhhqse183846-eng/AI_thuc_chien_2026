"use client";

import type { RoleFilter as RoleFilterType } from "@/lib/schemas/member";

const ROLE_OPTIONS: readonly { value: RoleFilterType; label: string }[] = [
  { value: "All", label: "All" },
  { value: "PM", label: "PM" },
  { value: "BA", label: "BA" },
  { value: "FE", label: "FE" },
  { value: "BE", label: "BE" },
];

interface RoleFilterProps {
  selectedRole: RoleFilterType;
  onSelectRole: (role: RoleFilterType) => void;
}

export function RoleFilter({ selectedRole, onSelectRole }: RoleFilterProps) {
  return (
    <div
      role="group"
      aria-label="Lọc thành viên theo vai trò"
      className="flex flex-wrap items-center gap-2"
    >
      {ROLE_OPTIONS.map((option) => {
        const isActive = selectedRole === option.value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={isActive}
            onClick={() => onSelectRole(option.value)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 ${
              isActive
                ? "bg-sky-500 text-slate-950 shadow-sm shadow-sky-500/25"
                : "border border-slate-700/80 bg-slate-900/70 text-slate-300 hover:border-slate-500 hover:text-white"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
