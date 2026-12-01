"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Check,
  ChevronDown,
  ChevronUp,
  Code2,
  Copy,
  ExternalLink,
  X,
  ZoomIn,
} from "lucide-react";
import {
  AW_COPY,
  AW_INSIGHTS,
  AW_KPI_TILES,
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
            <span key={i} className="text-teal-300 font-semibold">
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

export function AdventureWorksCaseStudy() {
  const { lang, t } = useLanguage();
  const [sqlExpanded, setSqlExpanded] = useState(false);
  const [copied, setCopied] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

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
      className={cn(
        "space-y-6",
        lang === "ar" ? "text-right" : "text-left"
      )}
    >
      {/* 1. Cropped SSMS PNG Screenshot (Click to Zoom) */}
      <button
        type="button"
        onClick={() => setLightboxOpen(true)}
        className="group relative block w-full overflow-hidden rounded-xl border border-white/10 bg-[#0d1117] text-left cursor-zoom-in focus:outline-none focus:ring-2 focus:ring-teal-400/60"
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
        <span className="absolute bottom-3 inset-inline-end-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-slate-950/85 px-3 py-1.5 text-xs font-mono font-semibold text-teal-300 backdrop-blur-md transition group-hover:border-teal-400/50">
          <ZoomIn className="h-3.5 w-3.5" />
          <span>{t("اضغط للتكبير", "Click to zoom")}</span>
        </span>
      </button>

      {/* 2. Concise 2-Line Overview */}
      <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
        {t(AW_COPY.overviewAr, AW_COPY.overviewEn)}
      </p>

      {/* 3. 4 Compact KPI Tiles */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {AW_KPI_TILES.map((kpi) => (
          <div
            key={kpi.id}
            className="rounded-xl border border-white/10 bg-[#121826]/90 px-4 py-3.5"
          >
            <span className="block text-xs text-slate-300">
              {t(kpi.labelAr, kpi.labelEn)}
            </span>
            <span
              className="mt-1.5 block font-mono text-base sm:text-lg font-bold text-teal-300"
              dir="ltr"
            >
              {kpi.value}
            </span>
          </div>
        ))}
      </div>

      {/* 4. 3 Crisp Insights (1 line each) */}
      <ul className="space-y-2.5 rounded-xl border border-white/10 bg-[#121826]/75 p-4 sm:p-5">
        {AW_INSIGHTS.map((insight) => (
          <li
            key={insight.id}
            className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-100 leading-relaxed"
          >
            <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-400 shrink-0" />
            <span>{t(insight.ar, insight.en)}</span>
          </li>
        ))}
      </ul>

      {/* 5. Collapsible SQL Viewer (Collapsed by default) */}
      <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0d1320]">
        <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-white/10 bg-[#121826] px-4 py-3">
          <div className="flex items-center gap-2">
            <Code2 className="h-4 w-4 text-teal-300 shrink-0" />
            <span className="font-mono text-xs text-slate-200" dir="ltr">
              sales_profitability_yoy_analysis.sql
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopySql}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-mono font-semibold text-teal-300 hover:bg-teal-400 hover:text-slate-950 transition cursor-pointer"
            >
              {copied ? (
                <Check className="h-3.5 w-3.5" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              <span>{copied ? t("تم النسخ", "Copied") : "Copy SQL"}</span>
            </button>

            <a
              href={AW_SQL_GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-mono font-semibold text-slate-100 hover:border-teal-400/40 hover:text-teal-300 transition"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>View on GitHub</span>
            </a>

            <button
              type="button"
              onClick={() => setSqlExpanded((prev) => !prev)}
              aria-expanded={sqlExpanded}
              className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-slate-900 px-3 py-1.5 text-xs font-mono font-semibold text-slate-200 hover:border-white/30 transition cursor-pointer"
            >
              {sqlExpanded ? (
                <>
                  <ChevronUp className="h-3.5 w-3.5" />
                  <span>{t("إخفاء الكود", "Hide SQL")}</span>
                </>
              ) : (
                <>
                  <ChevronDown className="h-3.5 w-3.5" />
                  <span>{t("عرض الكود", "Show SQL")}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {sqlExpanded && (
          <div
            className="max-h-[420px] overflow-auto bg-[#070b12] p-4 font-mono text-xs leading-relaxed text-left"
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

      {/* Full-Resolution Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-[150] flex items-center justify-center bg-slate-950/95 p-4 backdrop-blur-md"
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
        </div>
      )}
    </div>
  );
}
