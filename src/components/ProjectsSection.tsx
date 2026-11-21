import { ArrowUpRight, Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { PROJECTS, type DisciplineTrack, type ProjectItem } from '../data/cvData';
import {
  filterProjectsByTrack,
  getTrackCounts,
  matchesProjectQuery,
} from '../utils/portfolioFilters';

interface ProjectsSectionProps {
  activeTrack: DisciplineTrack;
  onSelectTrack: (track: DisciplineTrack) => void;
  onOpenProject: (project: ProjectItem) => void;
}

export function ProjectsSection({
  activeTrack,
  onSelectTrack,
  onOpenProject,
}: ProjectsSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const counts = useMemo(() => getTrackCounts(PROJECTS), []);

  const visibleProjects = useMemo(() => {
    const byTrack = filterProjectsByTrack(PROJECTS, activeTrack);
    return byTrack.filter((project) => matchesProjectQuery(project, searchQuery));
  }, [activeTrack, searchQuery]);

  const filterTabs: { id: DisciplineTrack; label: string; count: number }[] = [
    { id: 'all', label: 'All Work', count: counts.all },
    { id: 'rnd', label: 'Food R&D & Formulation', count: counts.rnd },
    { id: 'tech', label: 'AI Vibe Coding & Systems', count: counts.tech },
  ];

  return (
    <section id="projects" className="border-b-2 border-[#1A1D24] bg-[#EAE7DF] py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header & Controls */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="font-mono-tabular text-xs font-bold uppercase tracking-wider text-[#1D4FA8]">
              Selected Work
            </p>
            <h2
              className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#1A1D24] sm:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              Professional Projects &amp; Product Formulations
            </h2>
            <p className="mt-2 text-sm text-[#334155]">
              Filter by discipline or inspect any project to view architecture, formulation process,
              and measurable outcomes.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            {/* Segmented Filter Control */}
            <div
              role="group"
              aria-label="Filter projects by discipline"
              className="inline-flex flex-wrap items-center gap-1 rounded-md border-2 border-[#1A1D24] bg-[#F6F4EF] p-1 shadow-[2px_2px_0px_#1A1D24]"
            >
              {filterTabs.map((tab) => {
                const isActive = activeTrack === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => onSelectTrack(tab.id)}
                    aria-pressed={isActive}
                    className={`min-h-[36px] rounded px-3 py-1.5 text-xs font-bold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4FA8] ${
                      isActive
                        ? 'bg-[#1D4FA8] text-[#F6F4EF]'
                        : 'text-[#1A1D24] hover:bg-[#DCD8CE]'
                    }`}
                  >
                    {tab.label} ({tab.count})
                  </button>
                );
              })}
            </div>

            {/* Search Filter */}
            <div className="relative">
              <label htmlFor="project-search" className="sr-only">
                Search projects
              </label>
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#475569]"
                aria-hidden="true"
              />
              <input
                id="project-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search ERP, probiotic, ice cream..."
                className="min-h-[44px] w-full rounded-md border-2 border-[#1A1D24] bg-[#F6F4EF] pl-9 pr-9 text-xs font-medium text-[#1A1D24] placeholder:text-[#64748B] shadow-[2px_2px_0px_#1A1D24] focus:border-[#1D4FA8] focus:outline-none sm:w-60"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear project search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-[#475569] hover:text-[#1A1D24]"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Project Grid */}
        {visibleProjects.length === 0 ? (
          <div className="mt-10 rounded-lg border-2 border-[#1A1D24] bg-[#F6F4EF] p-10 text-center shadow-[4px_4px_0px_#1A1D24]">
            <p className="font-display text-base font-bold text-[#1A1D24]">
              No projects match &quot;{searchQuery}&quot;
            </p>
            <p className="mt-1 text-sm text-[#475569]">
              Try clearing your search or switching back to all disciplines.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                onSelectTrack('all');
              }}
              className="mt-4 inline-flex min-h-[40px] items-center rounded-md border-2 border-[#1A1D24] bg-[#F2B705] px-4 py-2 text-xs font-bold text-[#1A1D24] shadow-[2px_2px_0px_#1A1D24] hover:bg-[#DDA604]"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div
            data-testid="projects-grid"
            className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2"
          >
            {visibleProjects.map((project) => {
              const stripeColor =
                project.track === 'rnd'
                  ? 'bg-[#C62828]'
                  : project.track === 'tech'
                  ? 'bg-[#1D4FA8]'
                  : 'bg-[#F2B705]';
              const subtitleColor =
                project.track === 'rnd'
                  ? 'text-[#C62828]'
                  : project.track === 'tech'
                  ? 'text-[#1D4FA8]'
                  : 'text-[#1A1D24]';
              const bulletColor =
                project.track === 'rnd'
                  ? 'bg-[#C62828]'
                  : project.track === 'tech'
                  ? 'bg-[#1D4FA8]'
                  : 'bg-[#1A1D24]';

              return (
                <article
                  key={project.id}
                  className="flex flex-col justify-between overflow-hidden rounded-lg border-2 border-[#1A1D24] bg-[#F6F4EF] shadow-[4px_4px_0px_#1A1D24]"
                >
                  <div>
                    <div className={`h-1.5 w-full ${stripeColor}`} aria-hidden="true" />
                    <div className="p-6">
                      {/* Unboxed Metadata Line */}
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#475569]">
                        <span className="font-bold text-[#1A1D24]">{project.organization}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono-tabular">{project.period}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.categoryLabel}</span>
                      </div>

                      <h3 className="mt-2.5 font-display text-xl font-extrabold text-[#1A1D24]">
                        {project.title}
                      </h3>
                      <p className={`mt-1 text-xs font-bold ${subtitleColor}`}>
                        {project.subtitle}
                      </p>

                      <p className="mt-3 text-sm leading-relaxed text-[#2D333F]">
                        {project.summary}
                      </p>

                      {/* Top 2 Highlights Preview */}
                      <ul className="mt-4 space-y-2 border-t-2 border-[#1A1D24]/15 pt-4 text-xs leading-relaxed text-[#2D333F]">
                        {project.highlights.slice(0, 2).map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2">
                            <span
                              className={`mt-1.5 h-1.5 w-1.5 shrink-0 ${bulletColor}`}
                              aria-hidden="true"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Card Footer: Proof Metric + Case Study Action */}
                  <div className="flex flex-wrap items-center justify-between gap-4 border-t-2 border-[#1A1D24]/15 bg-[#EAE7DF]/70 px-6 py-3.5">
                    <div>
                      <div className="font-mono-tabular text-sm font-extrabold text-[#1A1D24]">
                        {project.impactMetric}
                      </div>
                      <div className="text-xs text-[#475569]">{project.impactContext}</div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenProject(project)}
                      aria-label={`Inspect ${project.title}`}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border-2 border-[#1A1D24] bg-[#F6F4EF] px-3.5 py-2 text-xs font-bold text-[#1A1D24] shadow-[2px_2px_0px_#1A1D24] transition-colors duration-150 hover:bg-[#F2B705] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4FA8] whitespace-nowrap shrink-0"
                    >
                      <span>Inspect Details</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
