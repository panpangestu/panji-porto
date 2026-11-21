import { useMemo, useState } from 'react';
import { PROFILE, SKILL_GROUPS, type DisciplineTrack } from '../data/cvData';
import { filterSkillsByTrack } from '../utils/portfolioFilters';

export function SkillsSection() {
  const [skillTrack, setSkillTrack] = useState<DisciplineTrack>('all');

  const visibleGroups = useMemo(
    () => filterSkillsByTrack(SKILL_GROUPS, skillTrack),
    [skillTrack]
  );

  const tabs: { id: DisciplineTrack; label: string }[] = [
    { id: 'all', label: 'All Capabilities (6)' },
    { id: 'rnd', label: 'Food R&D & Safety (3)' },
    { id: 'tech', label: 'AI, Design & Ops (3)' },
  ];

  return (
    <section id="skills" className="border-b-2 border-[#1A1D24] bg-[#DCD8CE] py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono-tabular text-xs font-bold uppercase tracking-wider text-[#1D4FA8]">
              Technical Capabilities
            </p>
            <h2
              className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#1A1D24] sm:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              Multidisciplinary Skills Matrix
            </h2>
            <p className="mt-2 text-sm text-[#334155]">
              Combining food microbiology, GMP/HACCP/ISO 22000 governance, and industrial production
              control with AI-assisted full-stack engineering and 10+ years of graphic design.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter technical capabilities"
            className="inline-flex flex-wrap items-center gap-1 self-start rounded-md border-2 border-[#1A1D24] bg-[#F6F4EF] p-1 shadow-[2px_2px_0px_#1A1D24] sm:self-auto"
          >
            {tabs.map((tab) => {
              const isActive = skillTrack === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSkillTrack(tab.id)}
                  aria-pressed={isActive}
                  className={`min-h-[36px] rounded px-3 py-1.5 text-xs font-bold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4FA8] ${
                    isActive
                      ? 'bg-[#1D4FA8] text-[#F6F4EF]'
                      : 'text-[#1A1D24] hover:bg-[#DCD8CE]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Skill Matrix */}
        <div
          data-testid="skills-grid"
          className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {visibleGroups.map((group, index) => (
            <div
              key={group.id}
              className="flex flex-col justify-between overflow-hidden rounded-lg border-2 border-[#1A1D24] bg-[#F6F4EF] shadow-[4px_4px_0px_#1A1D24]"
            >
              <div>
                <div
                  className={`h-1.5 w-full ${
                    group.track === 'rnd' ? 'bg-[#C62828]' : 'bg-[#1D4FA8]'
                  }`}
                  aria-hidden="true"
                />
                <div className="p-6">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#475569]">
                    <span
                      className={`font-bold uppercase tracking-wide ${
                        group.track === 'rnd' ? 'text-[#C62828]' : 'text-[#1D4FA8]'
                      }`}
                    >
                      {group.categoryLabel}
                    </span>
                    <span className="font-mono-tabular font-bold text-[#1A1D24]">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-lg font-extrabold text-[#1A1D24]">
                    {group.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
                    {group.description}
                  </p>

                  <ul className="mt-4 space-y-2 border-t-2 border-[#1A1D24]/15 pt-4 text-xs text-[#1A1D24]">
                    {group.capabilities.map((cap) => (
                      <li key={cap} className="flex items-start gap-2">
                        <span
                          className={`mt-1.5 h-1.5 w-1.5 shrink-0 ${
                            group.track === 'rnd' ? 'bg-[#C62828]' : 'bg-[#1D4FA8]'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Soft Skills & Languages Mechanical Band */}
        <div className="mt-8 grid grid-cols-1 gap-5 rounded-lg border-2 border-[#1A1D24] bg-[#1A1D24] p-6 text-[#F6F4EF] shadow-[4px_4px_0px_#C62828] lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h3 className="font-display text-sm font-extrabold text-[#F2B705]">
              Core Leadership &amp; Learning Mindset
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#E2E8F0]">
              Leadership &amp; cross-functional coordination · Root-cause analytical problem solving ·
              B2B partner &amp; outlet collaboration · Target-driven project management · Adaptable,
              fast learner actively mastering emerging technologies with strict standards discipline.
            </p>
          </div>
          <div className="border-t border-[#334155] pt-4 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
            <h3 className="font-display text-sm font-extrabold text-[#F2B705]">Languages</h3>
            <div className="mt-2 space-y-1 text-xs text-[#E2E8F0]">
              {PROFILE.languages.map((lang) => (
                <div key={lang.language} className="flex items-center justify-between gap-4">
                  <span className="font-semibold text-[#F6F4EF]">{lang.language}</span>
                  <span className="font-mono-tabular font-bold text-[#F2B705]">{lang.level}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
