import { Download, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { CV_PDF_FILENAME, CV_PDF_URL, PROFILE } from '../data/cvData';

const NAV_LINKS = [
  { href: '#duality', label: 'Duality' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#credentials', label: 'Credentials' },
  { href: '#design', label: 'Design' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b-2 border-[#1A1D24] bg-[#EAE7DF]/95 backdrop-blur-sm">
      {/* RX-78-2 Tri-Color Structural Stripe */}
      <div className="grid h-1.5 w-full grid-cols-[2fr_1fr_1fr]" aria-hidden="true">
        <div className="bg-[#1D4FA8]" />
        <div className="bg-[#C62828]" />
        <div className="bg-[#F2B705]" />
      </div>

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-display text-lg font-extrabold tracking-tight text-[#1A1D24] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4FA8] rounded-sm"
        >
          {PROFILE.shortName}
        </a>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-semibold text-[#1A1D24]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 py-1 text-[#1A1D24] transition-colors duration-150 hover:text-[#1D4FA8] hover:underline hover:decoration-2 hover:underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4FA8] rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={CV_PDF_URL}
            download={CV_PDF_FILENAME}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-md border-2 border-[#1A1D24] bg-[#1D4FA8] px-4 py-2 text-xs font-bold text-[#F6F4EF] shadow-[2px_2px_0px_#1A1D24] transition-colors duration-150 hover:bg-[#163D85] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4FA8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#EAE7DF] whitespace-nowrap shrink-0"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Download CV</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border-2 border-[#1A1D24] bg-[#F6F4EF] text-[#1A1D24] transition-colors hover:bg-[#DCD8CE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4FA8] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      {mobileOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="border-t-2 border-[#1A1D24] bg-[#F6F4EF] px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-md px-3 text-sm font-semibold text-[#1A1D24] hover:bg-[#EAE7DF] hover:text-[#1D4FA8]"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
