"use client";

import { useEffect, useState } from "react";
import {
  AlertCircle,
  Briefcase,
  ExternalLink,
  FolderGit2,
  Github,
  Linkedin,
  Mail,
  X,
} from "lucide-react";
import {
  MemberDetailResponseSchema,
  type Member,
} from "@/lib/schemas/member";

interface MemberDetailModalProps {
  memberId: string | null;
  onClose: () => void;
}

export function MemberDetailModal({ memberId, onClose }: MemberDetailModalProps) {
  const [member, setMember] = useState<Member | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [reloadTick, setReloadTick] = useState(0);

  useEffect(() => {
    if (!memberId) {
      setMember(null);
      setError(null);
      return;
    }

    const controller = new AbortController();
    let cancelled = false;

    async function loadMemberDetail() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`/api/members/${encodeURIComponent(memberId!)}`, {
          signal: controller.signal,
        });
        if (!res.ok) {
          throw new Error("Không thể tải thông tin chi tiết thành viên.");
        }
        const json: unknown = await res.json();
        const parsed = MemberDetailResponseSchema.parse(json);
        if (!cancelled) {
          setMember(parsed.member);
        }
      } catch (err) {
        if (!cancelled && !(err instanceof DOMException && err.name === "AbortError")) {
          setError("Đã xảy ra lỗi khi tải hồ sơ thành viên. Vui lòng thử lại.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void loadMemberDetail();

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [memberId, reloadTick]);

  useEffect(() => {
    if (!memberId) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [memberId, onClose]);

  if (!memberId) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Hồ sơ chi tiết thành viên"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-700/80 bg-slate-900 p-6 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng hồ sơ chi tiết"
          className="absolute right-4 top-4 rounded-lg border border-slate-700 bg-slate-800/80 p-2 text-slate-300 transition hover:border-slate-500 hover:text-white"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        {loading && (
          <div className="space-y-4 py-8" aria-busy="true" aria-label="Đang tải hồ sơ">
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 animate-pulse rounded-2xl bg-slate-800" />
              <div className="space-y-2">
                <div className="h-5 w-48 animate-pulse rounded bg-slate-800" />
                <div className="h-4 w-32 animate-pulse rounded bg-slate-800" />
              </div>
            </div>
            <div className="h-20 w-full animate-pulse rounded-xl bg-slate-800" />
            <div className="h-24 w-full animate-pulse rounded-xl bg-slate-800" />
          </div>
        )}

        {!loading && error && (
          <div className="flex flex-col items-center justify-center py-10 text-center">
            <AlertCircle className="h-10 w-10 text-rose-400" aria-hidden="true" />
            <p className="mt-3 text-sm text-rose-200">{error}</p>
            <button
              type="button"
              onClick={() => setReloadTick((prev) => prev + 1)}
              className="mt-4 rounded-lg bg-sky-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
            >
              Thử lại
            </button>
          </div>
        )}

        {!loading && !error && member && (
          <div>
            <div className="flex flex-wrap items-center gap-4 pr-10">
              <img
                src={member.avatarUrl}
                alt={`Ảnh đại diện của ${member.name}`}
                width={72}
                height={72}
                className="h-18 w-18 rounded-2xl border border-slate-700 object-cover"
              />
              <div>
                <span className="inline-flex rounded-full border border-sky-500/30 bg-sky-500/10 px-2.5 py-0.5 text-xs font-semibold text-sky-300">
                  {member.role}
                </span>
                <h2 className="mt-1 text-2xl font-bold text-white">{member.name}</h2>
                <p className="text-sm text-slate-400">{member.title}</p>
              </div>
            </div>

            <div className="mt-6 space-y-6">
              <section>
                <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-slate-400">
                  <Briefcase className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  <span>Kinh nghiệm & Định hướng</span>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-200">
                  {member.experience}
                </p>
              </section>

              <section>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
                  Kỹ năng chuyên môn
                </h3>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {member.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-1 text-xs font-medium text-slate-200"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-slate-400">
                  <FolderGit2 className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  <span>Dự án tiêu biểu</span>
                </h3>
                <div className="mt-2 space-y-3">
                  {member.featuredProjects.map((project) => (
                    <div
                      key={project.name}
                      className="rounded-xl border border-slate-800 bg-slate-950/60 p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="font-semibold text-white">{project.name}</h4>
                        {project.url && (
                          <a
                            href={project.url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-medium text-sky-400 hover:text-sky-300"
                          >
                            <span>Xem repo</span>
                            <ExternalLink className="h-3 w-3" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                      <p className="mt-1 text-xs font-medium text-sky-300/90">
                        Vai trò: {project.role}
                      </p>
                      <p className="mt-2 text-sm text-slate-300">{project.description}</p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded bg-slate-800 px-2 py-0.5 text-xs text-slate-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="border-t border-slate-800 pt-5">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
                  Kênh liên hệ
                </h3>
                <div className="mt-3 flex flex-wrap gap-3">
                  <a
                    href={`mailto:${member.contactLinks.email}`}
                    className="inline-flex items-center gap-2 rounded-xl border border-sky-500/40 bg-sky-500/10 px-4 py-2 text-sm font-medium text-sky-200 transition hover:bg-sky-500/20"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>{member.contactLinks.email}</span>
                  </a>

                  {member.contactLinks.github && (
                    <a
                      href={member.contactLinks.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:text-white"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                  )}

                  {member.contactLinks.linkedin && (
                    <a
                      href={member.contactLinks.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:text-white"
                    >
                      <Linkedin className="h-4 w-4" aria-hidden="true" />
                      <span>LinkedIn</span>
                    </a>
                  )}
                </div>
              </section>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
