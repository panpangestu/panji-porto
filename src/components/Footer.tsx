import { Check, Copy, Download, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import { CV_PDF_FILENAME, CV_PDF_URL, PROFILE } from '../data/cvData';

export function Footer() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer className="bg-[#1A1D24] text-[#E2E8F0]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 border-b border-[#334155] pb-10 md:flex-row md:items-end">
          <div className="max-w-lg">
            <p className="font-mono-tabular text-xs font-bold uppercase tracking-wider text-[#F2B705]">
              Open to Opportunities
            </p>
            <h2
              className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#F6F4EF] sm:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              Seeking R&amp;D, Product Development, or QA/QC Roles in the Food Industry
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
              Ready to formulate next-generation food products, uphold ISO/HACCP quality systems,
              and build pragmatic digital tools and visual brand assets that elevate factory teams.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border-2 border-[#475569] bg-[#242933] px-4 py-2.5 text-xs font-bold text-[#F6F4EF] transition-colors hover:border-[#F2B705] hover:text-[#F2B705] whitespace-nowrap shrink-0"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[#F2B705]" aria-hidden="true" />
                  <span>Email Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-[#CBD5E1]" aria-hidden="true" />
                  <span>Copy {PROFILE.email}</span>
                </>
              )}
            </button>

            <a
              href={CV_PDF_URL}
              download={CV_PDF_FILENAME}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border-2 border-[#1A1D24] bg-[#F2B705] px-4 py-2.5 text-xs font-extrabold text-[#1A1D24] transition-colors hover:bg-[#DDA604] whitespace-nowrap shrink-0"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download PDF CV</span>
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-4 text-xs text-[#CBD5E1] sm:flex-row sm:items-center">
          <div>
            {PROFILE.fullName} · {PROFILE.location}
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a href={`mailto:${PROFILE.email}`} className="hover:text-[#F2B705]">
              {PROFILE.email}
            </a>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular">{PROFILE.phone}</span>
            <span aria-hidden="true">·</span>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#F2B705]"
            >
              <span>LinkedIn</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom RX-78-2 Tri-Color Stripe */}
      <div className="grid h-1.5 w-full grid-cols-[2fr_1fr_1fr]" aria-hidden="true">
        <div className="bg-[#1D4FA8]" />
        <div className="bg-[#C62828]" />
        <div className="bg-[#F2B705]" />
      </div>
    </footer>
  );
}
