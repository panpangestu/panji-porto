import { ArrowDownRight, Download, FileText, Mail, MapPin } from 'lucide-react';
import { useState } from 'react';
import {
  CV_PDF_FILENAME,
  CV_PDF_URL,
  HERO_METRICS,
  PORTRAIT_URL,
  PROFILE,
} from '../data/cvData';

interface HeroSectionProps {
  onOpenCvPreview: () => void;
}

export function HeroSection({ onOpenCvPreview }: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="top" className="border-b-2 border-[#1A1D24] bg-[#EAE7DF]">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-9 lg:px-8 lg:py-10">
        {/* 2-Column Split Hero */}
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-stretch lg:gap-9">
          {/* Left Column: Typographic Hierarchy & Actions */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              {/* Mobile-only compact portrait + identity bar */}
              <div className="mb-4 flex items-center gap-3.5 lg:hidden">
                <div className="aspect-square h-16 w-16 shrink-0 overflow-hidden rounded-md border-2 border-[#1A1D24] bg-[#F6F4EF] shadow-[2px_2px_0px_#1A1D24]">
                  {!imageError ? (
                    <img
                      src={PORTRAIT_URL}
                      alt="Portrait of Panji Pangestu, S.Pt., M.Sc."
                      referrerPolicy="no-referrer"
                      onError={() => setImageError(true)}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-sm font-bold text-[#1A1D24]">
                      PP
                    </div>
                  )}
                </div>
                <div>
                  <p className="font-display text-base font-extrabold text-[#1A1D24]">
                    {PROFILE.fullName}
                  </p>
                  <p className="text-xs font-medium text-[#475569]">{PROFILE.location}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold text-[#1A1D24]">
                <span className="inline-flex items-center gap-1 whitespace-nowrap">
                  <MapPin className="h-3.5 w-3.5 text-[#C62828]" aria-hidden="true" />
                  {PROFILE.location}
                </span>
                <span aria-hidden="true" className="hidden sm:inline text-[#64748B]">·</span>
                <span className="whitespace-nowrap">Food Technologist</span>
                <span aria-hidden="true" className="hidden sm:inline text-[#64748B]">·</span>
                <span className="whitespace-nowrap">Head of Production</span>
              </div>

              <h1
                className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#1A1D24] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.1]"
                style={{ textWrap: 'balance' }}
              >
                Formulating food products. Vibe-coding the systems that run them.
              </h1>

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#2D333F] sm:text-[15px]">
                {PROFILE.summary}
              </p>
            </div>

            <div className="mt-6 border-t-2 border-[#1A1D24]/20 pt-5">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={CV_PDF_URL}
                  download={CV_PDF_FILENAME}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border-2 border-[#1A1D24] bg-[#1D4FA8] px-5 py-2.5 text-sm font-bold text-[#F6F4EF] shadow-[3px_3px_0px_#1A1D24] transition-colors duration-150 hover:bg-[#163D85] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4FA8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#EAE7DF] whitespace-nowrap shrink-0"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download CV (PDF)</span>
                </a>

                <button
                  type="button"
                  onClick={onOpenCvPreview}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border-2 border-[#1A1D24] bg-[#F2B705] px-4 py-2.5 text-sm font-bold text-[#1A1D24] shadow-[3px_3px_0px_#1A1D24] transition-colors duration-150 hover:bg-[#DDA604] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4FA8] whitespace-nowrap shrink-0"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>Preview CV</span>
                </button>

                <a
                  href="#projects"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border-2 border-[#1A1D24] bg-[#C62828] px-4 py-2.5 text-sm font-bold text-[#F6F4EF] shadow-[3px_3px_0px_#1A1D24] transition-colors duration-150 hover:bg-[#A51F1F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4FA8] whitespace-nowrap shrink-0"
                >
                  <span>Explore Projects</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-medium text-[#334155]">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-1.5 text-[#1A1D24] hover:text-[#1D4FA8] hover:underline underline-offset-2 whitespace-nowrap"
                >
                  <Mail className="h-3.5 w-3.5 text-[#C62828]" aria-hidden="true" />
                  <span>{PROFILE.email}</span>
                </a>
                <span aria-hidden="true" className="hidden sm:inline text-[#64748B]">·</span>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#1A1D24] hover:text-[#1D4FA8] hover:underline underline-offset-2 whitespace-nowrap"
                >
                  {PROFILE.linkedinDisplay}
                </a>
                <span aria-hidden="true" className="hidden sm:inline text-[#64748B]">·</span>
                <span className="font-mono-tabular text-[#334155] whitespace-nowrap">
                  {PROFILE.phone}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: RX-78-2 Armor Plate Portrait Card (1:1 Frame on Desktop) */}
          <div className="hidden lg:block lg:col-span-5">
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-lg border-2 border-[#1A1D24] bg-[#F6F4EF] p-4 shadow-[4px_4px_0px_#1A1D24]">
              <div className="relative mx-auto aspect-square w-full max-w-[300px] overflow-hidden rounded-md border-2 border-[#1A1D24] bg-[#DCD8CE]">
                {!imageError ? (
                  <img
                    src={PORTRAIT_URL}
                    alt="Portrait of Panji Pangestu, S.Pt., M.Sc."
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-[#DCD8CE] p-6 text-center">
                    <span className="font-display text-3xl font-extrabold text-[#1A1D24]">PP</span>
                    <span className="mt-2 text-sm font-semibold text-[#334155]">{PROFILE.fullName}</span>
                  </div>
                )}
              </div>

              <div className="mt-3.5 border-t-2 border-[#1A1D24] pt-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-display text-base font-extrabold text-[#1A1D24]">
                    {PROFILE.fullName}
                  </p>
                  <span className="font-mono-tabular text-xs font-bold text-[#1D4FA8]">
                    TOEFL 580
                  </span>
                </div>
                <p className="mt-1 text-xs font-medium leading-relaxed text-[#334155]">
                  M.Sc. Animal Science (UGM) · Head of Production ·{' '}
                  <span className="whitespace-nowrap">In-House ERP Builder</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Metric Proof Strip Below Hero Split */}
        <div className="mt-7 grid grid-cols-1 gap-3.5 border-t-2 border-[#1A1D24]/20 pt-6 sm:grid-cols-2 lg:grid-cols-4">
          {HERO_METRICS.map((metric, idx) => {
            const topBars = [
              'bg-[#1D4FA8]',
              'bg-[#C62828]',
              'bg-[#F2B705]',
              'bg-[#1A1D24]',
            ];
            const valueColors = [
              'text-[#1D4FA8]',
              'text-[#C62828]',
              'text-[#1A1D24]',
              'text-[#1D4FA8]',
            ];
            return (
              <div
                key={metric.label}
                className="overflow-hidden rounded-md border-2 border-[#1A1D24] bg-[#F6F4EF] shadow-[3px_3px_0px_#1A1D24]"
              >
                <div className={`h-1.5 w-full ${topBars[idx % topBars.length]}`} aria-hidden="true" />
                <div className="p-3.5">
                  <div
                    className={`font-display font-mono-tabular text-xl font-extrabold tracking-tight sm:text-2xl ${
                      valueColors[idx % valueColors.length]
                    }`}
                  >
                    {metric.value}
                  </div>
                  <div className="mt-1 text-xs font-bold text-[#1A1D24]">{metric.label}</div>
                  <div className="mt-0.5 text-xs text-[#475569]">{metric.detail}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
