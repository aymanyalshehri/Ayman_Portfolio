"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { Database, ExternalLink, Terminal, X } from "lucide-react";
import { AdventureWorksCaseStudy } from "@/components/adventureworks-case-study";
import { AW_COPY, AW_SQL_TAGS } from "@/data/adventureworks-sql";
import { useLanguage } from "@/components/language-context";

export function AdventureWorksModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { lang, t } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open || !mounted) return null;

  return createPortal(
    <div
      dir={lang === "ar" ? "rtl" : "ltr"}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-950/90 backdrop-blur-md p-2.5 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={t(AW_COPY.titleAr, AW_COPY.titleEn)}
    >
      <div
        className={`relative w-full max-w-5xl max-h-[92vh] flex flex-col rounded-2xl border border-sky-400/40 bg-[#0a0e16] shadow-[0_0_60px_rgba(56,189,248,0.18)] overflow-hidden ${
          lang === "ar" ? "text-right" : "text-left"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Glowing Accent Bar */}
        <div className="h-1 w-full bg-gradient-to-r from-sky-400 via-cyan-300 to-indigo-400 shrink-0" />

        {/* Modal Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-white/10 bg-[#121826] px-4 sm:px-6 py-4 shrink-0">
          <div className="space-y-2 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/50 bg-sky-400/15 px-3 py-1 font-mono text-[11px] font-bold text-sky-200 shadow-[0_0_16px_rgba(56,189,248,0.28)]">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-85" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-300" />
                </span>
                <Terminal className="h-3 w-3 shrink-0 text-sky-300" />
                <span>SQL</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] font-semibold text-slate-300">
                <Database className="h-3 w-3 shrink-0 text-sky-300" />
                <span>{t(AW_COPY.badgeAr, AW_COPY.badgeEn)}</span>
              </span>
            </div>

            <h2 className="text-base sm:text-xl font-extrabold text-white leading-snug">
              {t(AW_COPY.titleAr, AW_COPY.titleEn)}
            </h2>

            <div className="flex flex-wrap gap-1.5">
              {AW_SQL_TAGS.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-sky-400/25 bg-sky-400/10 px-2 py-0.5 font-mono text-[11px] text-sky-200"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 shrink-0">
            <Link
              href="/projects/adventureworks-executive-sql-yoy-analysis"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 rounded-lg border border-sky-400/35 bg-sky-400/10 px-3 py-2 text-xs font-mono font-semibold text-sky-300 hover:bg-sky-400 hover:text-slate-950 transition"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>{t("صفحة مستقلة", "Full Page")}</span>
            </Link>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-white/15 bg-white/5 p-2 text-slate-200 hover:bg-white/15 hover:text-white transition cursor-pointer"
              aria-label={t("إغلاق", "Close")}
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto p-4 sm:p-6">
          <AdventureWorksCaseStudy />
        </div>
      </div>
    </div>,
    document.body
  );
}
