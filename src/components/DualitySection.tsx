import { ArrowRight, Code2, FlaskConical } from 'lucide-react';
import {
  DUALITY_PILLARS,
  LAB_ACTION_PHOTO_URL,
  type DisciplineTrack,
} from '../data/cvData';

interface DualitySectionProps {
  activeTrack: DisciplineTrack;
  onSelectTrack: (track: DisciplineTrack) => void;
}

const ERP_MODULES_PREVIEW = [
  { name: 'Production & Recipes', detail: 'Batch codes & scaling' },
  { name: 'Sales & Finance', detail: 'Invoices, COGS & margins' },
  { name: 'Supply Chain', detail: 'Stock & reorder alerts' },
  { name: 'R&D & Analytics', detail: 'Formulations & Excel' },
];

export function DualitySection({ activeTrack, onSelectTrack }: DualitySectionProps) {
  const handleJump = (track: DisciplineTrack) => {
    onSelectTrack(track);
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="duality" className="border-b-2 border-[#1A1D24] bg-[#DCD8CE] py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono-tabular text-xs font-bold uppercase tracking-wider text-[#C62828]">
            Dual Discipline
          </p>
          <h2
            className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#1A1D24] sm:text-3xl"
            style={{ textWrap: 'balance' }}
          >
            Lab-Bench Formulation Meets Rapid AI Software &amp; Product Craft
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#2D333F] sm:text-base">
            Most food production leaders rely solely on spreadsheets and legacy workflows. I pair
            rigorous food R&amp;D and microbiology standards with relentless curiosity for modern AI
            tooling—building custom software when operations need it.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Pillar 01: Food R&D with 1:1 Square Meat Processing Lab Photo */}
          <article
            className={`flex flex-col justify-between overflow-hidden rounded-lg border-2 border-[#1A1D24] bg-[#F6F4EF] shadow-[4px_4px_0px_#1A1D24] transition-transform duration-150 ${
              activeTrack === 'rnd' ? 'ring-2 ring-[#C62828] ring-offset-2 ring-offset-[#DCD8CE]' : ''
            }`}
          >
            <div>
              <div className="h-2 w-full bg-[#C62828]" aria-hidden="true" />

              <div className="p-6">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                  {/* Strict 1:1 Square Lab Photo Frame */}
                  <div className="aspect-square w-40 shrink-0 overflow-hidden rounded-md border-2 border-[#1A1D24] bg-[#EAE7DF] sm:w-44">
                    <img
                      src={LAB_ACTION_PHOTO_URL}
                      alt="Panji Pangestu in a white lab coat operating a meat cutter during sausage R&D formulation trials"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-[center_22%]"
                    />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-tabular text-xs font-bold text-[#C62828]">
                        {DUALITY_PILLARS.rnd.index} · FOOD R&amp;D
                      </span>
                      <FlaskConical className="h-5 w-5 text-[#C62828]" aria-hidden="true" />
                    </div>

                    <h3 className="mt-2 font-display text-xl font-extrabold text-[#1A1D24]">
                      {DUALITY_PILLARS.rnd.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#334155]">
                      {DUALITY_PILLARS.rnd.lead}
                    </p>
                  </div>
                </div>

                <ul className="mt-5 space-y-2.5 border-t-2 border-[#1A1D24]/15 pt-4 text-sm text-[#1A1D24]">
                  {DUALITY_PILLARS.rnd.principles.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-2 w-2 shrink-0 bg-[#C62828]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="border-t-2 border-[#1A1D24]/15 bg-[#EAE7DF]/60 px-6 py-3.5">
              <button
                type="button"
                onClick={() => handleJump('rnd')}
                className="inline-flex min-h-[40px] items-center gap-2 rounded px-1 text-sm font-bold text-[#C62828] hover:text-[#991B1B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4FA8]"
              >
                <span>View Food R&amp;D Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </article>

          {/* Pillar 02: AI Vibe Coder & Visual Designer */}
          <article
            className={`flex flex-col justify-between overflow-hidden rounded-lg border-2 border-[#1A1D24] bg-[#F6F4EF] shadow-[4px_4px_0px_#1A1D24] transition-transform duration-150 ${
              activeTrack === 'tech' ? 'ring-2 ring-[#1D4FA8] ring-offset-2 ring-offset-[#DCD8CE]' : ''
            }`}
          >
            <div>
              <div className="h-2 w-full bg-[#1D4FA8]" aria-hidden="true" />

              <div className="p-6">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                  {/* Matching 1:1 Square ERP Module Schematic Block */}
                  <div className="flex aspect-square w-40 shrink-0 flex-col justify-between rounded-md border-2 border-[#1A1D24] bg-[#1A1D24] p-3 text-[#F6F4EF] sm:w-44">
                    <div className="border-b border-[#334155] pb-1.5 font-mono-tabular text-[10px] font-bold text-[#F2B705]">
                      WEB ERP MODULES
                    </div>
                    <div className="grid grid-cols-1 gap-1.5">
                      {ERP_MODULES_PREVIEW.map((mod) => (
                        <div
                          key={mod.name}
                          className="rounded border border-[#334155] bg-[#242933] px-2 py-1"
                        >
                          <div className="text-[11px] font-bold leading-tight text-[#F6F4EF]">
                            {mod.name}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-tabular text-xs font-bold text-[#1D4FA8]">
                        {DUALITY_PILLARS.tech.index} · AI &amp; SYSTEMS
                      </span>
                      <Code2 className="h-5 w-5 text-[#1D4FA8]" aria-hidden="true" />
                    </div>

                    <h3 className="mt-2 font-display text-xl font-extrabold text-[#1A1D24]">
                      {DUALITY_PILLARS.tech.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#334155]">
                      {DUALITY_PILLARS.tech.lead}
                    </p>
                  </div>
                </div>

                <ul className="mt-5 space-y-2.5 border-t-2 border-[#1A1D24]/15 pt-4 text-sm text-[#1A1D24]">
                  {DUALITY_PILLARS.tech.principles.map((item) => (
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
            </div>

            <div className="border-t-2 border-[#1A1D24]/15 bg-[#EAE7DF]/60 px-6 py-3.5">
              <button
                type="button"
                onClick={() => handleJump('tech')}
                className="inline-flex min-h-[40px] items-center gap-2 rounded px-1 text-sm font-bold text-[#1D4FA8] hover:text-[#163D85] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4FA8]"
              >
                <span>View AI &amp; Vibe Coding Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
