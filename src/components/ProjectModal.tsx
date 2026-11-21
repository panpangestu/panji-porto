import { X } from 'lucide-react';
import { useEffect } from 'react';
import type { ProjectItem } from '../data/cvData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A1D24]/75 p-4 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg border-2 border-[#1A1D24] bg-[#F6F4EF] p-6 shadow-[6px_6px_0px_#1A1D24] sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-md border-2 border-[#1A1D24] bg-[#EAE7DF] text-[#1A1D24] hover:bg-[#F2B705] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4FA8]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="pr-12">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#475569]">
            <span className="font-bold text-[#1A1D24]">{project.organization}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular">{project.period}</span>
            <span aria-hidden="true">·</span>
            <span>{project.categoryLabel}</span>
          </div>

          <h2
            id="project-modal-title"
            className="mt-3 font-display text-2xl font-extrabold text-[#1A1D24]"
          >
            {project.title}
          </h2>
          <p className="mt-1 text-sm font-bold text-[#1D4FA8]">{project.subtitle}</p>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[#2D333F]">{project.summary}</p>

        {/* Measurable Outcome Callout */}
        <div className="mt-5 rounded-md border-2 border-[#1A1D24] bg-[#EAE7DF] p-4">
          <div className="text-xs font-bold uppercase tracking-wide text-[#475569]">
            Measured Outcome
          </div>
          <div className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="font-display font-mono-tabular text-xl font-extrabold text-[#C62828]">
              {project.impactMetric}
            </span>
            <span className="text-xs font-medium text-[#1A1D24]">{project.impactContext}</span>
          </div>
        </div>

        {/* Detailed Highlights */}
        <div className="mt-6">
          <h3 className="font-display text-sm font-extrabold text-[#1A1D24]">
            Execution &amp; System Breakdown
          </h3>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#2D333F]">
            {project.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span
                  className="mt-2 h-2 w-2 shrink-0 bg-[#1D4FA8]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Methods / Stack */}
        <div className="mt-6 border-t-2 border-[#1A1D24]/15 pt-5">
          <h3 className="font-display text-sm font-extrabold text-[#1A1D24]">
            Methods, Standards &amp; Tooling
          </h3>
          <p className="mt-2 text-xs font-medium leading-relaxed text-[#475569]">
            {project.methodologyOrStack.join(' · ')}
          </p>
        </div>
      </div>
    </div>
  );
}
