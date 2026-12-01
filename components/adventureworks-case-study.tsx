"use client";

import React, { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import {
  Check,
  ChevronDown,
  ChevronUp,
  Code2,
  Copy,
  Database,
  ExternalLink,
  Layers,
  Terminal,
  TrendingUp,
  X,
  ZoomIn,
} from "lucide-react";
import {
  AW_COPY,
  AW_KPI_TILES,
  AW_PIPELINE_STEPS,
  AW_SQL_GITHUB_URL,
  AW_SQL_IMAGE,
  AW_SQL_SCRIPT,
} from "@/data/adventureworks-sql";
import { withBasePath } from "@/components/project-utils";
import { useLanguage } from "@/components/language-context";
import { cn } from "@/components/utils";

const SQL_KEYWORDS = new Set([
  "USE",
  "GO",
  "WITH",
  "AS",
  "SELECT",
  "FROM",
  "WHERE",
  "GROUP",
  "BY",
  "HAVING",
  "ORDER",
  "INNER",
  "LEFT",
  "JOIN",
  "ON",
  "AND",
  "OR",
  "NOT",
  "IS",
  "NULL",
  "CASE",
  "WHEN",
  "THEN",
  "ELSE",
  "END",
  "OVER",
  "PARTITION",
  "ROWS",
  "BETWEEN",
  "UNBOUNDED",
  "PRECEDING",
  "CURRENT",
  "ROW",
  "ASC",
  "DESC",
  "DISTINCT",
  "DECIMAL",
]);

const SQL_FUNCTIONS = new Set([
  "YEAR",
  "MONTH",
  "COUNT",
  "SUM",
  "ISNULL",
  "NULLIF",
  "CAST",
  "LAG",
  "DENSE_RANK",
]);

function renderHighlightedSqlLine(line: string, lineIdx: number) {
  const trimmed = line.trim();
  if (
    trimmed.startsWith("/*") ||
    trimmed.startsWith("*") ||
    trimmed.startsWith("*/") ||
    trimmed.startsWith("--")
  ) {
    return (
      <span key={lineIdx} className="text-slate-400 italic">
        {line || " "}
      </span>
    );
  }

  const tokens = line.split(
    /('[^']*'|\b[A-Za-z_][A-Za-z0-9_]*\b|\b\d+(?:\.\d+)?\b)/g
  );

  return (
    <span key={lineIdx}>
      {tokens.map((tok, i) => {
        if (!tok) return null;
        if (tok.startsWith("'") && tok.endsWith("'")) {
          return (
            <span key={i} className="text-amber-300">
              {tok}
            </span>
          );
        }
        const upper = tok.toUpperCase();
        if (SQL_KEYWORDS.has(upper)) {
          return (
            <span key={i} className="text-sky-300 font-semibold">
              {tok}
            </span>
          );
        }
        if (SQL_FUNCTIONS.has(upper)) {
          return (
            <span key={i} className="text-purple-300 font-semibold">
              {tok}
            </span>
          );
        }
        if (/^\d+(?:\.\d+)?$/.test(tok)) {
          return (
            <span key={i} className="text-emerald-300">
              {tok}
            </span>
          );
        }
        return (
          <span key={i} className="text-slate-100">
            {tok}
          </span>
        );
      })}
    </span>
  );
}

const KPI_ACCENT_STYLES = {
  sky: {
    border: "border-sky-400/30 hover:border-sky-400/60",
    bar: "from-sky-400 to-cyan-300",
    val: "text-sky-300",
  },
  emerald: {
    border: "border-emerald-400/30 hover:border-emerald-400/60",
    bar: "from-emerald-400 to-teal-300",
    val: "text-emerald-300",
  },
  teal: {
    border: "border-teal-400/30 hover:border-teal-400/60",
    bar: "from-teal-400 to-cyan-300",
    val: "text-teal-300",
  },
  amber: {
    border: "border-amber-400/30 hover:border-amber-400/60",
    bar: "from-amber-400 to-orange-300",
    val: "text-amber-300",
  },
} as const;

export function AdventureWorksCaseStudy() {
  const { lang, t } = useLanguage();
  const [sqlExpanded, setSqlExpanded] = useState(false);
  const [copied, setCopied] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const imageSrc = withBasePath(AW_SQL_IMAGE);
  const sqlLines = useMemo(() => AW_SQL_SCRIPT.split("\n"), []);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        setLightboxOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [lightboxOpen]);

  const handleCopySql = async () => {
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(AW_SQL_SCRIPT);
      } else {
        const el = document.createElement("textarea");
        el.value = AW_SQL_SCRIPT;
        el.style.position = "fixed";
        el.style.opacity = "0";
        document.body.appendChild(el);
        el.select();
        document.execCommand("copy");
        document.body.removeChild(el);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      dir={lang === "ar" ? "rtl" : "ltr"}
      className={cn(
        "space-y-6",
        lang === "ar" ? "text-right" : "text-left"
      )}
    >
      {/* 1. SSMS Preview Window Frame (Click to Zoom) */}
      <div className="overflow-hidden rounded-2xl border border-sky-400/30 bg-[#0b101b] shadow-2xl">
        <div
          dir="ltr"
          className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#121a2b] px-4 py-2.5"
        >
          <div className="flex items-center gap-2 min-w-0">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
            <span className="ml-2 font-mono text-[11px] font-semibold text-slate-300 truncate">
              SSMS · AdventureWorks2022 — Query &amp; Output
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/40 bg-sky-400/10 px-2.5 py-0.5 font-mono text-[10px] font-bold text-sky-300">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-400" />
            </span>
            <span>T-SQL OUTPUT</span>
          </span>
        </div>

        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          className="group relative block w-full overflow-hidden bg-[#070b12] cursor-zoom-in focus:outline-none focus:ring-2 focus:ring-sky-400/60"
          aria-label={t(
            "تكبير لقطة SSMS بدقة كاملة",
            "Zoom SSMS screenshot to full resolution"
          )}
        >
          <img
            src={imageSrc}
            alt={t(
              "نتائج واستعلام T-SQL في SQL Server Management Studio لقاعدة AdventureWorks2022",
              "T-SQL query and validated 2013 results in SQL Server Management Studio for AdventureWorks2022"
            )}
            className="w-full h-auto block transition duration-300 group-hover:scale-[1.01]"
          />
          <span className="absolute bottom-3 end-3 inline-flex items-center gap-1.5 rounded-full border border-sky-400/40 bg-slate-950/90 px-3 py-1.5 text-xs font-mono font-semibold text-sky-300 backdrop-blur-md shadow-lg">
            <ZoomIn className="h-3.5 w-3.5" />
            <span>{t("اضغط للتكبير", "Click to zoom")}</span>
          </span>
        </button>
      </div>

      {/* 2. Concise Overview */}
      <div className="rounded-2xl border border-white/10 bg-[#111827]/80 p-4 sm:p-5">
        <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
          {t(AW_COPY.overviewAr, AW_COPY.overviewEn)}
        </p>
      </div>

      {/* 3. 4 Overlap-Proof Responsive KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {AW_KPI_TILES.map((kpi) => {
          const style = KPI_ACCENT_STYLES[kpi.accent];
          return (
            <div
              key={kpi.id}
              className={cn(
                "relative overflow-hidden rounded-2xl border bg-[#121826]/95 p-4 flex flex-col justify-between min-w-0 transition-colors shadow-lg",
                style.border
              )}
            >
              <div
                className={cn(
                  "absolute inset-x-0 top-0 h-1 bg-gradient-to-r",
                  style.bar
                )}
              />
              <span className="block text-xs font-medium text-slate-300 leading-snug">
                {t(kpi.labelAr, kpi.labelEn)}
              </span>
              <span
                className={cn(
                  "mt-2 block font-mono text-2xl font-extrabold tracking-tight leading-none",
                  style.val
                )}
                dir="ltr"
              >
                {kpi.value}
              </span>
              <span className="mt-2 inline-block text-[11px] font-mono text-slate-400 leading-snug">
                {t(kpi.subAr, kpi.subEn)}
              </span>
            </div>
          );
        })}
      </div>

      {/* 4. 4-Stage SQL Architecture Strip */}
      <div className="rounded-2xl border border-sky-400/20 bg-[#0f1624]/90 p-4 sm:p-5 space-y-3.5">
        <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-sky-300">
          <Layers className="h-4 w-4 shrink-0" />
          <span>{t("بنية الاستعلام (4 طبقات CTE)", "Query Architecture (4-Layer CTE Pipeline)")}</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {AW_PIPELINE_STEPS.map((stage) => (
            <div
              key={stage.step}
              className="rounded-xl border border-white/10 bg-slate-950/70 p-3.5 flex flex-col gap-1.5 min-w-0"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-md bg-sky-400/15 px-2 py-0.5 font-mono text-[10px] font-bold text-sky-300">
                  {stage.step}
                </span>
                <span className="font-mono text-[11px] font-semibold text-white truncate" dir="ltr">
                  {stage.name}
                </span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {t(stage.descAr, stage.descEn)}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 5. 3 Executive Insight Cards */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-emerald-300">
          <TrendingUp className="h-4 w-4 shrink-0" />
          <span>{t("أبرز الرؤى التنفيذية من النتائج", "Key Executive Insights")}</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          <div className="rounded-2xl border border-sky-400/20 bg-[#121826]/85 p-4 space-y-2">
            <span className="inline-block rounded-full border border-sky-400/30 bg-sky-400/10 px-2.5 py-0.5 text-[11px] font-mono font-bold text-sky-300">
              {t("أعلى إيراد", "Revenue Leader")}
            </span>
            <p className="text-xs sm:text-sm text-slate-100 leading-relaxed">
              {lang === "ar" ? (
                <>
                  دراجات أمريكا الشمالية حققت أعلى إيراد (
                  <bdi dir="ltr" className="font-mono font-semibold text-sky-300">
                    $23.90M
                  </bdi>
                  ) لكن بهامش ربح ضعيف (
                  <bdi dir="ltr" className="font-mono font-semibold text-amber-300">
                    2.03%
                  </bdi>
                  ).
                </>
              ) : (
                "North America Bikes generated the highest revenue ($23.90M) at a thin 2.03% margin."
              )}
            </p>
          </div>

          <div className="rounded-2xl border border-emerald-400/20 bg-[#121826]/85 p-4 space-y-2">
            <span className="inline-block rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 text-[11px] font-mono font-bold text-emerald-300">
              {t("أعلى ربحية", "Margin Champion")}
            </span>
            <p className="text-xs sm:text-sm text-slate-100 leading-relaxed">
              {lang === "ar" ? (
                <>
                  فئة الإكسسوارات سجلت أعلى هامش ربح (
                  <bdi dir="ltr" className="font-mono font-semibold text-emerald-300">
                    47%–50%
                  </bdi>
                  ) مع قفزة قوية في النمو السنوي.
                </>
              ) : (
                "Accessories delivered the highest profit margins (47%–50%) alongside strong YoY growth."
              )}
            </p>
          </div>

          <div className="rounded-2xl border border-purple-400/20 bg-[#121826]/85 p-4 space-y-2">
            <span className="inline-block rounded-full border border-purple-400/30 bg-purple-400/10 px-2.5 py-0.5 text-[11px] font-mono font-bold text-purple-300">
              {t("كفاءة صافي الربح", "Profit Efficiency")}
            </span>
            <p className="text-xs sm:text-sm text-slate-100 leading-relaxed">
              {lang === "ar" ? (
                <>
                  دراجات Pacific حققت صافي ربح (
                  <bdi dir="ltr" className="font-mono font-semibold text-sky-300">
                    $1.09M
                  </bdi>
                  ) أعلى من أمريكا الشمالية بفضل هامش{" "}
                  <bdi dir="ltr" className="font-mono font-semibold text-emerald-300">
                    27.57%
                  </bdi>
                  .
                </>
              ) : (
                "Pacific Bikes produced higher net profit ($1.09M) than North America via a 27.57% margin."
              )}
            </p>
          </div>
        </div>
      </div>

      {/* 6. Collapsible SQL Code Viewer */}
      <div className="overflow-hidden rounded-2xl border border-sky-400/30 bg-[#0a101c] shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#121826] px-4 py-3">
          <div className="flex items-center gap-2 min-w-0">
            <Terminal className="h-4 w-4 text-sky-300 shrink-0" />
            <Database className="h-4 w-4 text-slate-400 shrink-0 hidden sm:block" />
            <span className="font-mono text-xs text-slate-100 truncate" dir="ltr">
              sales_profitability_yoy_analysis.sql
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopySql}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-mono font-semibold text-sky-300 hover:bg-sky-400 hover:text-slate-950 transition cursor-pointer"
            >
              {copied ? (
                <Check className="h-3.5 w-3.5" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              <span>{copied ? t("تم النسخ", "Copied") : t("نسخ الكود", "Copy SQL")}</span>
            </button>

            <a
              href={AW_SQL_GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-mono font-semibold text-slate-100 hover:border-sky-400/40 hover:text-sky-300 transition"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>{t("عرض على GitHub", "View on GitHub")}</span>
            </a>

            <button
              type="button"
              onClick={() => setSqlExpanded((prev) => !prev)}
              aria-expanded={sqlExpanded}
              className="inline-flex items-center gap-1.5 rounded-lg border border-sky-400/40 bg-sky-400/15 px-3 py-1.5 text-xs font-mono font-semibold text-sky-200 hover:bg-sky-400 hover:text-slate-950 transition cursor-pointer"
            >
              <Code2 className="h-3.5 w-3.5" />
              {sqlExpanded ? (
                <>
                  <span>{t("إخفاء كود SQL", "Hide SQL")}</span>
                  <ChevronUp className="h-3.5 w-3.5" />
                </>
              ) : (
                <>
                  <span>{t("عرض كود SQL", "Show SQL")}</span>
                  <ChevronDown className="h-3.5 w-3.5" />
                </>
              )}
            </button>
          </div>
        </div>

        {sqlExpanded && (
          <div
            className="max-h-[440px] overflow-auto bg-[#070b12] p-4 font-mono text-xs leading-relaxed text-left"
            dir="ltr"
          >
            <table className="w-full border-collapse">
              <tbody>
                {sqlLines.map((line, idx) => (
                  <tr key={idx} className="hover:bg-white/[0.03]">
                    <td className="select-none pr-3 text-right text-slate-500 w-9 align-top">
                      {idx + 1}
                    </td>
                    <td className="whitespace-pre align-top">
                      {renderHighlightedSqlLine(line, idx)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Full-Resolution Lightbox via Portal */}
      {lightboxOpen &&
        mounted &&
        createPortal(
          <div
            className="fixed inset-0 z-[10000] flex items-center justify-center bg-slate-950/95 p-4 backdrop-blur-md"
            onClick={() => setLightboxOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label={t("عرض مكبّر لنتائج SQL", "Zoomed SQL Preview")}
          >
            <div
              className="relative max-w-[96vw] max-h-[92vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                className="absolute -top-3 -right-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-slate-900 text-white hover:bg-slate-800 transition cursor-pointer"
                aria-label={t("إغلاق التكبير", "Close Zoom")}
              >
                <X className="h-4 w-4" />
              </button>
              <img
                src={imageSrc}
                alt={t(
                  "عرض مكبّر لنتائج AdventureWorks2022 في SSMS",
                  "Zoomed AdventureWorks2022 SSMS query and results"
                )}
                className="max-w-full max-h-[88vh] rounded-xl border border-white/15 object-contain shadow-2xl"
              />
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
