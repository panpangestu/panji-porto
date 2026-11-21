import { X } from 'lucide-react';
import { useEffect } from 'react';
import type { DesignWorkItem } from '../data/cvData';

interface DesignLightboxModalProps {
  work: DesignWorkItem | null;
  onClose: () => void;
}

export function DesignLightboxModal({ work, onClose }: DesignLightboxModalProps) {
  useEffect(() => {
    if (!work) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [work, onClose]);

  if (!work) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="design-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A1D24]/80 p-4 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-lg border-2 border-[#1A1D24] bg-[#F6F4EF] p-5 shadow-[6px_6px_0px_#1A1D24] sm:p-7">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close design preview"
          className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-md border-2 border-[#1A1D24] bg-[#EAE7DF] text-[#1A1D24] hover:bg-[#F2B705] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4FA8]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="pr-12">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#475569]">
            <span className="font-bold text-[#C62828]">{work.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular font-semibold">{work.year}</span>
          </div>
          <h2 id="design-modal-title" className="mt-2 font-display text-2xl font-extrabold text-[#1A1D24]">
            {work.title}
          </h2>
          <p className="mt-1 text-xs font-bold text-[#1D4FA8]">{work.deliverables}</p>
        </div>

        <div className="mt-5 overflow-hidden rounded-md border-2 border-[#1A1D24] bg-[#EAE7DF]">
          <img
            src={work.imageUrl}
            alt={work.title}
            referrerPolicy="no-referrer"
            className="mx-auto max-h-[55vh] w-auto object-contain"
          />
        </div>

        <div className="mt-5 flex flex-col justify-between gap-4 border-t-2 border-[#1A1D24]/15 pt-4 sm:flex-row sm:items-center">
          <p className="text-sm leading-relaxed text-[#2D333F]">{work.summary}</p>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[42px] items-center justify-center rounded-md border-2 border-[#1A1D24] bg-[#F2B705] px-4 py-2 text-xs font-bold text-[#1A1D24] shadow-[2px_2px_0px_#1A1D24] hover:bg-[#DDA604] whitespace-nowrap shrink-0"
          >
            Done Viewing
          </button>
        </div>
      </div>
    </div>
  );
}
