import { Download, Printer, X } from 'lucide-react';
import { useEffect } from 'react';
import {
  CERTIFICATIONS,
  CV_PDF_FILENAME,
  CV_PDF_URL,
  EDUCATION,
  ORGANIZATIONAL_ACTIVITIES,
  PORTRAIT_URL,
  PROFILE,
  PROJECTS,
  WORK_EXPERIENCE,
} from '../data/cvData';

interface CvPreviewModalProps {
  open: boolean;
  onClose: () => void;
}

export function CvPreviewModal({ open, onClose }: CvPreviewModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-preview-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A1D24]/75 p-3 backdrop-blur-xs sm:p-5"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-lg border-2 border-[#1A1D24] bg-[#F6F4EF] shadow-[6px_6px_0px_#1A1D24]">
        {/* Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#1A1D24] bg-[#EAE7DF] px-5 py-3.5">
          <div>
            <h2 id="cv-preview-title" className="font-display text-base font-extrabold text-[#1A1D24]">
              {PROFILE.fullName} — Curriculum Vitae
            </h2>
            <p className="text-xs font-medium text-[#475569]">
              October 2026 English Edition · Ready for PDF download or print
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border-2 border-[#1A1D24] bg-[#F6F4EF] px-3 py-2 text-xs font-bold text-[#1A1D24] hover:bg-[#F2B705] whitespace-nowrap shrink-0"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Print CV</span>
            </button>

            <a
              href={CV_PDF_URL}
              download={CV_PDF_FILENAME}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border-2 border-[#1A1D24] bg-[#1D4FA8] px-3.5 py-2 text-xs font-bold text-[#F6F4EF] hover:bg-[#163D85] whitespace-nowrap shrink-0"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download PDF</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close CV preview"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border-2 border-[#1A1D24] bg-[#F6F4EF] text-[#1A1D24] hover:bg-[#C62828] hover:text-[#F6F4EF]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Structured Printable CV Document Preview */}
        <div className="flex-1 overflow-y-auto bg-[#DCD8CE] p-4 sm:p-8">
          <div className="mx-auto max-w-3xl rounded-md border-2 border-[#1A1D24] bg-white p-6 text-slate-900 shadow-sm sm:p-10">
            {/* CV Header */}
            <div className="flex flex-col gap-5 border-b border-slate-200 pb-6 sm:flex-row sm:items-center">
              <img
                src={PORTRAIT_URL}
                alt={PROFILE.fullName}
                referrerPolicy="no-referrer"
                className="h-24 w-20 shrink-0 rounded border border-slate-300 object-cover object-top"
              />
              <div>
                <h3 className="font-display text-2xl font-bold text-slate-900">
                  {PROFILE.fullName}
                </h3>
                <p className="mt-1 text-sm font-semibold text-slate-700">
                  {PROFILE.rolesLine}
                </p>
                <p className="mt-1.5 text-xs text-slate-600">
                  {PROFILE.location} · {PROFILE.phone} · {PROFILE.email} · {PROFILE.linkedinDisplay}
                </p>
              </div>
            </div>

            {/* Summary */}
            <div className="mt-5">
              <h4 className="font-display text-xs font-bold tracking-wide text-[#1D4FA8]">
                Professional Summary
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-700">{PROFILE.summary}</p>
            </div>

            {/* Work Experience */}
            <div className="mt-6">
              <h4 className="font-display text-xs font-bold tracking-wide text-[#1D4FA8]">
                Work Experience
              </h4>
              {WORK_EXPERIENCE.map((exp) => (
                <div key={exp.id} className="mt-2">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="text-sm font-bold text-slate-900">
                      {exp.role} — {exp.organization}
                    </span>
                    <span className="font-mono-tabular text-xs text-slate-500">{exp.period}</span>
                  </div>
                  <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs leading-relaxed text-slate-700">
                    {exp.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Key Projects (Tech + R&D) */}
            <div className="mt-6">
              <h4 className="font-display text-xs font-bold tracking-wide text-[#1D4FA8]">
                Technology &amp; Product Formulation Projects
              </h4>
              <div className="mt-2 space-y-3">
                {PROJECTS.filter((p) => p.id !== 'production-turnaround').map((proj) => (
                  <div key={proj.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="text-xs font-bold text-slate-900">
                        {proj.title} ({proj.organization})
                      </span>
                      <span className="font-mono-tabular text-xs text-slate-500">{proj.period}</span>
                    </div>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-600">{proj.summary}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Education & Certifications */}
            <div className="mt-6 grid grid-cols-1 gap-6 border-t border-slate-200 pt-5 sm:grid-cols-2">
              <div>
                <h4 className="font-display text-xs font-bold tracking-wide text-[#1D4FA8]">
                  Education
                </h4>
                <div className="mt-2 space-y-2.5">
                  {EDUCATION.map((edu) => (
                    <div key={edu.id} className="text-xs">
                      <div className="font-bold text-slate-900">{edu.degree}</div>
                      <div className="text-slate-600">
                        {edu.institution} · {edu.period}
                      </div>
                      <div className="font-mono-tabular text-slate-700">
                        {edu.gpa} · {edu.focus}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-display text-xs font-bold tracking-wide text-[#1D4FA8]">
                  Certifications &amp; Languages
                </h4>
                <ul className="mt-2 space-y-1 text-xs text-slate-700">
                  {CERTIFICATIONS.map((c) => (
                    <li key={c.id}>
                      <span className="font-semibold text-slate-900">{c.title}</span> ({c.date})
                    </li>
                  ))}
                </ul>
                <p className="mt-2.5 text-xs text-slate-600">
                  Languages: Indonesian (Fluent) · English (TOEFL ITP 580)
                </p>
              </div>
            </div>

            {/* Organizational Activities */}
            <div className="mt-5 border-t border-slate-200 pt-4">
              <h4 className="font-display text-xs font-bold tracking-wide text-[#1D4FA8]">
                Organizational &amp; Academic Activities
              </h4>
              <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {ORGANIZATIONAL_ACTIVITIES.map((act) => (
                  <div key={act.id} className="text-xs">
                    <div className="font-semibold text-slate-900">
                      {act.role}, {act.organization}
                    </div>
                    <div className="font-mono-tabular text-slate-500">{act.period}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
