"use client";

import Link from "next/link";
import {
  BarChart3,
  Briefcase,
  CheckCircle2,
  Code2,
  Database,
  Layers,
  Sparkles,
  Terminal,
  ZoomIn,
} from "lucide-react";
import { useState } from "react";
import { categoryLabelsEn, projects } from "@/data/portfolio";
import { AW_COPY } from "@/data/adventureworks-sql";
import { getProjectImageUrl, withBasePath } from "@/components/project-utils";
import { AdventureWorksModal } from "@/components/adventureworks-modal";
import { useLanguage } from "@/components/language-context";

export { getProjectImageUrl };

type Project = (typeof projects)[number];

const SQL_PROJECT_SLUG = "adventureworks-executive-sql-yoy-analysis";

export function ProjectVisual({
  imageUrl,
  title,
  category,
  onZoom,
  onOpenModal,
  href,
}: {
  imageUrl?: string;
  title: string;
  category?: string;
  accent?: string;
  onZoom?: (imgUrl: string) => void;
  onOpenModal?: () => void;
  href?: string;
}) {
  const { lang, t } = useLanguage();
  const safeImageUrl = imageUrl ? encodeURI(imageUrl) : null;

  const content = (
    <div
      onClick={(e) => {
        if (onOpenModal) {
          e.preventDefault();
          onOpenModal();
          return;
        }
        if (safeImageUrl && onZoom && !href) {
          e.preventDefault();
          onZoom(safeImageUrl);
        }
      }}
      className="work-img-wrap relative aspect-[16/10] overflow-hidden rounded-t-2xl border-b border-white/10 bg-slate-950 group/img cursor-pointer"
    >
      {safeImageUrl ? (
        <img
          src={safeImageUrl}
          alt={`${title} preview`}
          className="h-full w-full object-cover object-top transition duration-500 ease-out group-hover/img:scale-105"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-[#121826] p-6">
          <Layers className="h-16 w-16 text-teal-400/40 animate-pulse" />
        </div>
      )}

      {/* Dark overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e16] via-[#0a0e16]/20 to-transparent opacity-70 group-hover/img:opacity-40 transition-opacity" />

      {/* Animated Pulsing Floating SQL Mini-Window Badge (distinguishes SQL from Power BI Dashboards) */}
      {onOpenModal ? (
        <div className="absolute top-3 inset-x-3 z-20 flex items-center justify-between gap-2 pointer-events-none">
          <div className="inline-flex items-center gap-2 rounded-xl border border-sky-400/70 bg-slate-950/95 px-3 py-1.5 backdrop-blur-md shadow-[0_0_24px_rgba(56,189,248,0.45)] animate-pulse">
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-90" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-sky-300 shadow-[0_0_8px_#38bdf8]" />
            </span>
            <Terminal className="h-3.5 w-3.5 text-sky-300 shrink-0" />
            <span className="font-mono text-xs font-extrabold tracking-wider text-white">
              SQL
            </span>
            <span className="h-3 w-px bg-sky-400/40" />
            <span className="text-[11px] font-bold text-sky-200 whitespace-nowrap">
              {t("كود وتحليل · ليس داشبورد", "T-SQL · Not a Dashboard")}
            </span>
          </div>
        </div>
      ) : (
        <div className="absolute top-3 inset-x-3 z-10 flex items-center justify-between gap-2 pointer-events-none">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-400/35 bg-slate-950/85 px-2.5 py-1 text-[11px] font-mono font-bold text-teal-300 backdrop-blur-md shadow-md">
            <BarChart3 className="h-3 w-3 shrink-0" />
            <span>{t("داشبورد Power BI", "Power BI Dashboard")}</span>
          </span>
          {category && (
            <span className="hidden sm:inline-flex rounded-full border border-white/15 bg-slate-950/80 px-2.5 py-1 text-[11px] font-semibold text-slate-200 backdrop-blur-md">
              {category}
            </span>
          )}
        </div>
      )}

      {/* Zoom or Open hint badge */}
      {onOpenModal ? (
        <div className="zoom-hint flex items-center gap-1.5">
          <Code2 className="h-3.5 w-3.5 text-sky-300" />
          <span>{t("عرض التحليل وكود SQL ←", "View SQL & Analysis →")}</span>
        </div>
      ) : onZoom && safeImageUrl ? (
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onZoom(safeImageUrl);
          }}
          className="zoom-hint flex items-center gap-1.5 z-20 cursor-zoom-in"
        >
          <ZoomIn className="h-3.5 w-3.5 text-teal-300" />
          <span>{t("تكبير اللوحة", "Zoom Dashboard")}</span>
        </button>
      ) : (
        <div className="zoom-hint flex items-center gap-1.5">
          <Sparkles className="h-3.5 w-3.5 text-teal-300" />
          <span>{t("فتح الداشبورد ←", "Open Dashboard →")}</span>
        </div>
      )}
    </div>
  );

  if (onOpenModal) {
    return (
      <button
        type="button"
        onClick={onOpenModal}
        className={`block w-full cursor-pointer ${lang === "ar" ? "text-right" : "text-left"}`}
      >
        {content}
      </button>
    );
  }

  if (href) {
    return (
      <Link href={href} className="block">
        {content}
      </Link>
    );
  }

  return content;
}

export function ProjectCard({
  project,
  index = 0,
  onZoom,
}: {
  project: Project;
  index?: number;
  onZoom?: (imgUrl: string) => void;
}) {
  const { lang, t } = useLanguage();
  const defaultImg = getProjectImageUrl(project);
  const [activeImage, setActiveImage] = useState<string>(defaultImg);
  const [modalOpen, setModalOpen] = useState(false);

  const isSqlCaseStudy = project.slug === SQL_PROJECT_SLUG;
  const displayCategory =
    lang === "ar"
      ? project.category
      : project.categoryEn || categoryLabelsEn[project.category] || project.category;
  const displayTitle = isSqlCaseStudy
    ? t(AW_COPY.titleAr, AW_COPY.titleEn)
    : t(project.title, project.titleEn || project.title);
  const displaySummary = isSqlCaseStudy
    ? t(AW_COPY.cardSummaryAr, AW_COPY.cardSummaryEn)
    : t(project.summary, project.summaryEn || project.summary);
  const displayImpact = t(project.impact, project.impactEn || project.impact);

  const galleryImages =
    project.gallery && project.gallery.length > 0
      ? project.gallery.map((img) => withBasePath(img))
      : [];

  const accentBorderClass = isSqlCaseStudy
    ? "border-t-[3px] border-t-sky-400 border-sky-400/35 hover:border-sky-400/75 shadow-[0_0_30px_rgba(56,189,248,0.12)]"
    : {
        teal: "border-t-[3px] border-t-teal-400 hover:border-teal-400/60",
        violet: "border-t-[3px] border-t-purple-400 hover:border-purple-400/60",
        amber: "border-t-[3px] border-t-amber-400 hover:border-amber-400/60",
        coral: "border-t-[3px] border-t-rose-400 hover:border-rose-400/60",
        pink: "border-t-[3px] border-t-pink-400 hover:border-pink-400/60",
      }[project.accent] || "border-t-[3px] border-t-teal-400";

  return (
    <article
      dir={lang === "ar" ? "rtl" : "ltr"}
      className={`ayman-work-card group flex flex-col justify-between h-full overflow-hidden rounded-2xl border border-white/10 bg-[#121826]/85 backdrop-blur-xl transition duration-300 hover:-translate-y-1.5 shadow-xl ${
        lang === "ar" ? "text-right" : "text-left"
      } ${accentBorderClass}`}
      data-accent={project.accent}
    >
      <div>
        <ProjectVisual
          imageUrl={activeImage || defaultImg}
          title={displayTitle}
          category={displayCategory}
          accent={project.accent}
          onZoom={onZoom}
          onOpenModal={isSqlCaseStudy ? () => setModalOpen(true) : undefined}
          href={isSqlCaseStudy ? undefined : `/projects/${project.slug}`}
        />

        {/* Multi-page Thumbnails Strip */}
        {galleryImages.length > 1 && (
          <div className="px-4 py-2.5 bg-slate-950/80 border-b border-white/10 flex items-center justify-between gap-2">
            <span className="text-[0.68rem] font-mono text-teal-300 whitespace-nowrap">
              {t(`صفحات اللوحة (${galleryImages.length}):`, `Report Pages (${galleryImages.length}):`)}
            </span>
            <div className="flex items-center gap-1.5 overflow-x-auto">
              {galleryImages.map((imgUrl, idx) => {
                const isSelected = (activeImage || defaultImg) === imgUrl;
                return (
                  <button
                    key={imgUrl}
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      setActiveImage(imgUrl);
                    }}
                    title={t(`عرض الصفحة ${idx + 1}`, `View page ${idx + 1}`)}
                    className={`relative h-9 w-14 rounded-md overflow-hidden border transition-all shrink-0 cursor-pointer ${
                      isSelected
                        ? "border-teal-400 ring-2 ring-teal-400/40 scale-105"
                        : "border-white/15 opacity-65 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={encodeURI(imgUrl)}
                      alt={t(`صفحة ${idx + 1}`, `Page ${idx + 1}`)}
                      className="h-full w-full object-cover object-top"
                    />
                    <span className="absolute bottom-0 right-0 bg-slate-950/85 px-1 text-[9px] font-mono font-bold text-teal-300">
                      {idx + 1}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div className="p-5 sm:p-6 space-y-4">
          {/* Header Tag + Title */}
          <div>
            <div className="work-kicker flex flex-wrap items-center justify-between gap-2 mb-2">
              {isSqlCaseStudy ? (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/40 bg-sky-400/15 px-3 py-1 font-mono text-[11.5px] font-bold text-sky-300">
                  <Database className="h-3 w-3 shrink-0" />
                  <span>{displayCategory}</span>
                </span>
              ) : (
                <span className={`tag tag-${project.accent}`}>
                  {displayCategory}
                </span>
              )}
              <span className="text-xs font-mono text-slate-400">
                {isSqlCaseStudy
                  ? "SSMS · AdventureWorks2022"
                  : t(
                      `مشروع #${String(index + 1).padStart(2, "0")}`,
                      `Project #${String(index + 1).padStart(2, "0")}`
                    )}
              </span>
            </div>

            {isSqlCaseStudy ? (
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="block w-full text-inherit cursor-pointer"
              >
                <h2 className="text-lg sm:text-xl font-bold text-white group-hover:text-sky-300 transition-colors leading-snug">
                  {displayTitle}
                </h2>
              </button>
            ) : (
              <Link href={`/projects/${project.slug}`}>
                <h2 className="text-lg sm:text-xl font-bold text-white group-hover:text-teal-300 transition-colors leading-snug">
                  {displayTitle}
                </h2>
              </Link>
            )}
          </div>

          {/* KPI Row */}
          {project.metrics && project.metrics.length > 0 && (
            <div className="grid grid-cols-3 gap-2 rounded-xl border border-white/10 bg-slate-950/60 p-2.5">
              {project.metrics.slice(0, 3).map((metric) => (
                <div
                  key={metric.label}
                  className="flex flex-col items-center justify-center text-center min-w-0 px-1"
                >
                  <span
                    dir="ltr"
                    className={`font-mono text-sm sm:text-base font-extrabold truncate max-w-full ${
                      isSqlCaseStudy ? "text-sky-300" : "text-teal-300"
                    }`}
                  >
                    {t(metric.value, metric.valueEn || metric.value)}
                  </span>
                  <span className="text-[10.5px] text-slate-300 truncate max-w-full mt-0.5">
                    {t(metric.label, metric.labelEn || metric.label)}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Summary */}
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed line-clamp-2">
            {displaySummary}
          </p>

          {/* Manager Value Box */}
          {!isSqlCaseStudy && (
            <div className="p-3 rounded-xl border border-teal-400/20 bg-teal-400/5 space-y-1">
              <div className="flex items-center gap-1.5 text-[0.7rem] font-mono font-bold text-teal-300">
                <Briefcase className="h-3.5 w-3.5 shrink-0" />
                <span>
                  {t("ماذا يستفيد المدير ومتخذ القرار؟", "Executive Value & Decision Impact")}
                </span>
              </div>
              <p className="text-xs text-slate-200 leading-relaxed line-clamp-2">
                {displayImpact}
              </p>
            </div>
          )}

          {/* Technologies Stack */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {project.technologies.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className={
                  isSqlCaseStudy
                    ? "rounded-md border border-sky-400/25 bg-sky-400/10 px-2.5 py-0.5 text-[0.7rem] font-mono text-sky-200"
                    : "rounded-md border border-white/10 bg-white/5 px-2.5 py-0.5 text-[0.7rem] font-mono text-slate-300"
                }
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Card Action Footer */}
      <div className="p-5 sm:p-6 pt-3 border-t border-white/10 flex items-center justify-between gap-2 text-xs font-mono">
        {isSqlCaseStudy ? (
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-1.5 font-bold text-sky-300 hover:text-white transition-colors cursor-pointer"
          >
            <span>{t("استعراض دراسة الحالة والكود ←", "View SQL Case Study →")}</span>
          </button>
        ) : (
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 font-bold text-teal-300 hover:text-white transition-colors"
          >
            <span>{t("استعراض اللوحة والتفاصيل ←", "View Dashboard Details →")}</span>
          </Link>
        )}

        {galleryImages.length > 1 ? (
          <span className="text-amber-300 font-semibold whitespace-nowrap">
            {t(`${galleryImages.length} صفحات تفاعلية`, `${galleryImages.length} Interactive Pages`)}
          </span>
        ) : (
          <span className="text-slate-400 flex items-center gap-1 whitespace-nowrap">
            {isSqlCaseStudy ? (
              <>
                <Code2 className="h-3.5 w-3.5 text-sky-400" />
                <span>T-SQL Script</span>
              </>
            ) : (
              <>
                <CheckCircle2 className="h-3.5 w-3.5 text-teal-400" />
                <span>{t("دراسة حالة", "Case Study")}</span>
              </>
            )}
          </span>
        )}
      </div>

      {isSqlCaseStudy && (
        <AdventureWorksModal
          open={modalOpen}
          onClose={() => setModalOpen(false)}
        />
      )}
    </article>
  );
}
