import { Github, Mail } from "lucide-react";
import { TEAM_CONFIG } from "@/data/members.seed";

export function FooterContact() {
  return (
    <footer
      id="contact"
      className="border-t border-slate-800/80 bg-slate-950/70 py-14"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <h2 className="text-xl font-bold text-white">
            Sẵn sàng hợp tác cùng {TEAM_CONFIG.teamName}?
          </h2>
          <p className="mt-1.5 text-sm text-slate-400">
            Liên hệ trực tiếp với chúng tôi qua Gmail hoặc xem mã nguồn dự án trên GitHub.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${TEAM_CONFIG.contactEmail}`}
            className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>{TEAM_CONFIG.contactEmail}</span>
          </a>

          <a
            href={TEAM_CONFIG.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:text-white"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            <span>GitHub Repo</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
