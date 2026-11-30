"use client";

import { useEffect, useState } from "react";
import { AlertTriangle, RefreshCw, Users } from "lucide-react";
import {
  MembersListResponseSchema,
  type Member,
  type RoleFilter as RoleFilterType,
} from "@/lib/schemas/member";
import { MemberCard } from "@/components/MemberCard";
import { MemberDetailModal } from "@/components/MemberDetailModal";
import { RoleFilter } from "@/components/RoleFilter";

export function TeamDirectory() {
  const [members, setMembers] = useState<Member[]>([]);
  const [selectedRole, setSelectedRole] = useState<RoleFilterType>("All");
  const [selectedMemberId, setSelectedMemberId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadTick, setReloadTick] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    let cancelled = false;

    async function loadMembers() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch("/api/members", {
          signal: controller.signal,
        });
        if (!res.ok) {
          throw new Error("Không thể tải danh sách thành viên.");
        }
        const json: unknown = await res.json();
        const parsed = MembersListResponseSchema.parse(json);
        if (!cancelled) {
          setMembers(parsed.members);
        }
      } catch (err) {
        if (!cancelled && !(err instanceof DOMException && err.name === "AbortError")) {
          setError("Không thể kết nối tới máy chủ để tải danh sách thành viên.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void loadMembers();

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [reloadTick]);

  const visibleMembers =
    selectedRole === "All"
      ? members
      : members.filter((member) => member.role === selectedRole);

  return (
    <section
      id="team-members"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="flex flex-col justify-between gap-6 border-b border-slate-800/80 pb-8 md:flex-row md:items-end">
        <div>
          <div className="inline-flex items-center gap-2 text-sm font-semibold text-sky-400">
            <Users className="h-4 w-4" aria-hidden="true" />
            <span>Đội ngũ nòng cốt</span>
          </div>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Thành viên Team (PM · BA · FE · BE)
          </h2>
          <p className="mt-2 text-sm text-slate-400 sm:text-base">
            Chọn vai trò để lọc nhanh hoặc nhấn vào từng hồ sơ để xem chi tiết kinh nghiệm và dự án tiêu biểu.
          </p>
        </div>

        <RoleFilter selectedRole={selectedRole} onSelectRole={setSelectedRole} />
      </div>

      {loading && (
        <div
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4"
          aria-busy="true"
          aria-label="Đang tải danh sách thành viên"
        >
          {[0, 1, 2, 3].map((idx) => (
            <div
              key={idx}
              className="h-80 animate-pulse rounded-2xl border border-slate-800 bg-slate-900/50 p-6"
            >
              <div className="h-16 w-16 rounded-2xl bg-slate-800" />
              <div className="mt-5 h-5 w-3/4 rounded bg-slate-800" />
              <div className="mt-2 h-3 w-1/2 rounded bg-slate-800" />
              <div className="mt-4 h-16 w-full rounded bg-slate-800" />
              <div className="mt-6 h-10 w-full rounded-xl bg-slate-800" />
            </div>
          ))}
        </div>
      )}

      {!loading && error && (
        <div
          role="alert"
          className="mt-10 flex flex-col items-center justify-center rounded-2xl border border-rose-500/30 bg-rose-500/5 px-6 py-12 text-center"
        >
          <AlertTriangle className="h-10 w-10 text-rose-400" aria-hidden="true" />
          <h3 className="mt-4 text-lg font-semibold text-white">
            Không thể tải dữ liệu thành viên
          </h3>
          <p className="mt-2 max-w-md text-sm text-slate-300">{error}</p>
          <button
            type="button"
            onClick={() => setReloadTick((prev) => prev + 1)}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            <span>Thử lại</span>
          </button>
        </div>
      )}

      {!loading && !error && (
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {visibleMembers.map((member) => (
            <MemberCard
              key={member.id}
              member={member}
              onSelect={(id) => setSelectedMemberId(id)}
            />
          ))}
        </div>
      )}

      <MemberDetailModal
        memberId={selectedMemberId}
        onClose={() => setSelectedMemberId(null)}
      />
    </section>
  );
}
