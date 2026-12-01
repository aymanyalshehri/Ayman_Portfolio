"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ExternalLink, X } from "lucide-react";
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

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center bg-slate-950/90 backdrop-blur-md p-3 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={t(AW_COPY.titleAr, AW_COPY.titleEn)}
    >
      <div
        className={`relative w-full max-w-5xl max-h-[92vh] flex flex-col rounded-2xl border border-white/15 bg-[#0a0e16] shadow-2xl overflow-hidden ${
          lang === "ar" ? "text-right" : "text-left"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#121826] px-5 py-4">
          <div className="space-y-1">
            <h2 className="text-base sm:text-lg font-bold text-white">
              {t(AW_COPY.titleAr, AW_COPY.titleEn)}
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {AW_SQL_TAGS.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[11px] text-slate-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              href="/projects/adventureworks-executive-sql-yoy-analysis"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-mono font-semibold text-teal-300 hover:bg-teal-400 hover:text-slate-950 transition"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>{t("صفحة مستقلة", "Dedicated Page")}</span>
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

        <div className="overflow-y-auto p-5 sm:p-6">
          <AdventureWorksCaseStudy />
        </div>
      </div>
    </div>
  );
}
