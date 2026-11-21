import { ArrowUpRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  DESIGN_WORKS,
  type DesignCategory,
  type DesignWorkItem,
} from '../data/cvData';
import { filterDesignWorksByCategory } from '../utils/portfolioFilters';

interface DesignPortfolioSectionProps {
  onOpenDesignWork: (work: DesignWorkItem) => void;
}

export function DesignPortfolioSection({ onOpenDesignWork }: DesignPortfolioSectionProps) {
  const [category, setCategory] = useState<DesignCategory>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleWorks = useMemo(
    () => filterDesignWorksByCategory(DESIGN_WORKS, category),
    [category]
  );

  const tabs: { id: DesignCategory; label: string; count: number }[] = [
    { id: 'all', label: 'All Design', count: DESIGN_WORKS.length },
    { id: 'Print Media', label: 'Print Media', count: 2 },
    { id: 'T-Shirt', label: 'T-Shirt', count: 1 },
    { id: 'Logo', label: 'Logo', count: 1 },
  ];

  return (
    <section id="design" className="border-b-2 border-[#1A1D24] bg-[#DCD8CE] py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono-tabular text-xs font-bold uppercase tracking-wider text-[#C62828]">
              Earlier Creative Background
            </p>
            <h2
              className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#1A1D24] sm:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              Graphic Design &amp; Brand Visuals
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#2D333F]">
              Selected print media, apparel graphics, and brand identity projects from my earlier
              days as a graphic designer—creative instincts I now channel into food packaging and
              product labels.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              role="group"
              aria-label="Filter design works by category"
              className="inline-flex flex-wrap items-center gap-1 rounded-md border-2 border-[#1A1D24] bg-[#F6F4EF] p-1 shadow-[2px_2px_0px_#1A1D24]"
            >
              {tabs.map((tab) => {
                const isActive = category === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setCategory(tab.id)}
                    aria-pressed={isActive}
                    className={`min-h-[36px] rounded px-3 py-1.5 text-xs font-bold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4FA8] ${
                      isActive
                        ? 'bg-[#C62828] text-[#F6F4EF]'
                        : 'text-[#1A1D24] hover:bg-[#EAE7DF]'
                    }`}
                  >
                    {tab.label} ({tab.count})
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 4-Column / 2-Column Editorial Design Showcase Grid */}
        <div
          data-testid="design-grid"
          className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {visibleWorks.map((work) => (
            <article
              key={work.id}
              className="flex flex-col justify-between overflow-hidden rounded-lg border-2 border-[#1A1D24] bg-[#F6F4EF] shadow-[4px_4px_0px_#1A1D24]"
            >
              <div>
                <div className="relative aspect-square w-full overflow-hidden border-b-2 border-[#1A1D24] bg-[#DCD8CE]">
                  {!failedImages[work.id] ? (
                    <img
                      src={work.imageUrl}
                      alt={work.title}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [work.id]: true }))
                      }
                      className="h-full w-full object-cover object-center transition-transform duration-200 hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center p-4 text-center text-xs font-bold text-[#475569]">
                      {work.title}
                    </div>
                  )}
                </div>

                <div className="p-5">
                  <div className="flex items-center gap-2 text-xs text-[#475569]">
                    <span className="font-bold text-[#1D4FA8]">{work.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-tabular font-semibold">{work.year}</span>
                  </div>

                  <h3 className="mt-2 font-display text-lg font-extrabold text-[#1A1D24]">
                    {work.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#334155]">
                    {work.summary}
                  </p>
                </div>
              </div>

              <div className="border-t-2 border-[#1A1D24]/15 bg-[#EAE7DF]/70 px-5 py-3">
                <button
                  type="button"
                  onClick={() => onOpenDesignWork(work)}
                  aria-label={`View artwork for ${work.title}`}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded px-1 text-xs font-bold text-[#1A1D24] hover:text-[#1D4FA8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4FA8] whitespace-nowrap"
                >
                  <span>Inspect Work</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
