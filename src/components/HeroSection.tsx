import { ArrowDown, Mail, Sparkles } from "lucide-react";
import { TEAM_CONFIG } from "@/data/members.seed";

export function HeroSection() {
  return (
    <header className="relative overflow-hidden border-b border-slate-800/80 bg-gradient-to-b from-slate-900 via-[#090d16] to-[#090d16]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-sky-500/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <nav className="mb-12 flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3.5 py-1.5 text-xs font-medium text-sky-300">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{TEAM_CONFIG.teamName}</span>
          </div>

          <a
            href={`mailto:${TEAM_CONFIG.contactEmail}`}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-700/80 bg-slate-900/70 px-3.5 py-2 text-sm text-slate-200 transition hover:border-sky-500/60 hover:text-white"
          >
            <Mail className="h-4 w-4 text-sky-400" aria-hidden="true" />
            <span>{TEAM_CONFIG.contactEmail}</span>
          </a>
        </nav>

        <div className="max-w-3xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-sky-400">
            Team Profile · PM · BA · FE · BE
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {TEAM_CONFIG.slogan}
          </h1>
          <p className="mt-6 text-base leading-relaxed text-slate-300 sm:text-lg">
            {TEAM_CONFIG.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#team-members"
              className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/20 transition hover:bg-sky-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
            >
              <span>Xem đội ngũ 4 thành viên</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/60 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:text-white"
            >
              <Mail className="h-4 w-4 text-sky-400" aria-hidden="true" />
              <span>Liên hệ hợp tác</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
