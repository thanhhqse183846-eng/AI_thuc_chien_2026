"use client";

import { ArrowUpRight } from "lucide-react";
import type { Member, Role } from "@/lib/schemas/member";

const ROLE_BADGE_STYLES: Record<Role, string> = {
  PM: "border-sky-500/30 bg-sky-500/10 text-sky-300",
  BA: "border-violet-500/30 bg-violet-500/10 text-violet-300",
  FE: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
  BE: "border-amber-500/30 bg-amber-500/10 text-amber-300",
};

interface MemberCardProps {
  member: Member;
  onSelect: (memberId: string) => void;
}

export function MemberCard({ member, onSelect }: MemberCardProps) {
  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/60 p-6 transition hover:border-sky-500/50 hover:bg-slate-900">
      <div>
        <div className="flex items-start justify-between gap-4">
          <img
            src={member.avatarUrl}
            alt={`Ảnh đại diện của ${member.name}`}
            width={64}
            height={64}
            className="h-16 w-16 rounded-2xl border border-slate-700/80 object-cover"
          />
          <span
            className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${ROLE_BADGE_STYLES[member.role]}`}
          >
            {member.role}
          </span>
        </div>

        <h3 className="mt-5 text-lg font-bold text-white">{member.name}</h3>
        <p className="text-xs font-medium text-slate-400">{member.title}</p>
        <p className="mt-3 text-sm leading-relaxed text-slate-300">
          {member.shortBio}
        </p>

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Kỹ năng nổi bật">
          {member.skills.map((skill) => (
            <li
              key={skill}
              className="rounded-md border border-slate-700/70 bg-slate-800/70 px-2.5 py-1 text-xs text-slate-300"
            >
              {skill}
            </li>
          ))}
        </ul>
      </div>

      <button
        type="button"
        onClick={() => onSelect(member.id)}
        className="mt-6 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800/80 px-4 py-2.5 text-sm font-semibold text-slate-100 transition hover:border-sky-500/60 hover:bg-sky-500 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
      >
        <span>Xem chi tiết</span>
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </article>
  );
}
