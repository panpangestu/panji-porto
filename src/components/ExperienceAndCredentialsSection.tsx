import { Award, Briefcase, Camera, GraduationCap, Users } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  FIELD_PHOTOS,
  ORGANIZATIONAL_ACTIVITIES,
  WORK_EXPERIENCE,
} from '../data/cvData';

export function ExperienceAndCredentialsSection() {
  return (
    <section id="experience" className="border-b-2 border-[#1A1D24] bg-[#EAE7DF] py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Column: Work Experience & Education */}
          <div className="space-y-10 lg:col-span-6">
            <div>
              <div className="flex items-center gap-2 font-mono-tabular text-xs font-bold uppercase tracking-wider text-[#C62828]">
                <Briefcase className="h-4 w-4" aria-hidden="true" />
                <span>Work Experience</span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#1A1D24]">
                Production &amp; R&amp;D Leadership
              </h2>

              <div className="mt-6 space-y-6">
                {WORK_EXPERIENCE.map((exp) => (
                  <article
                    key={exp.id}
                    className="rounded-lg border-2 border-[#1A1D24] bg-[#F6F4EF] p-6 shadow-[4px_4px_0px_#1A1D24]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#475569]">
                      <span className="font-bold text-[#1A1D24]">{exp.organization}</span>
                      <span className="font-mono-tabular font-bold text-[#C62828]">
                        {exp.period}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-lg font-extrabold text-[#1A1D24]">
                      {exp.role}
                    </h3>
                    <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#2D333F]">
                      {exp.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5">
                          <span
                            className="mt-2 h-2 w-2 shrink-0 bg-[#C62828]"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>

            {/* Education */}
            <div>
              <div className="flex items-center gap-2 font-mono-tabular text-xs font-bold uppercase tracking-wider text-[#1D4FA8]">
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
                <span>Academic Foundation</span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#1A1D24]">
                Education
              </h2>

              <div className="mt-6 divide-y-2 divide-[#1A1D24]/15 rounded-lg border-2 border-[#1A1D24] bg-[#F6F4EF] shadow-[4px_4px_0px_#1A1D24]">
                {EDUCATION.map((edu) => (
                  <div key={edu.id} className="p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#475569]">
                      <span className="font-semibold text-[#1A1D24]">{edu.institution}</span>
                      <span className="font-mono-tabular">{edu.period}</span>
                    </div>
                    <h3 className="mt-1.5 font-display text-base font-extrabold text-[#1A1D24]">
                      {edu.degree}
                    </h3>
                    <div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#2D333F]">
                      <span className="font-mono-tabular font-bold text-[#1D4FA8]">
                        {edu.gpa}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>Focus: {edu.focus}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Certifications & Organizational Activities */}
          <div id="credentials" className="space-y-10 lg:col-span-6">
            <div>
              <div className="flex items-center gap-2 font-mono-tabular text-xs font-bold uppercase tracking-wider text-[#C62828]">
                <Award className="h-4 w-4" aria-hidden="true" />
                <span>Standards &amp; Licensing</span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#1A1D24]">
                Certifications ({CERTIFICATIONS.length})
              </h2>

              <div className="mt-6 divide-y-2 divide-[#1A1D24]/15 rounded-lg border-2 border-[#1A1D24] bg-[#F6F4EF] shadow-[4px_4px_0px_#1A1D24]">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.id}
                    className="flex flex-col justify-between gap-1 p-4 sm:flex-row sm:items-center sm:gap-4"
                  >
                    <div>
                      <div className="text-sm font-bold text-[#1A1D24]">{cert.title}</div>
                      <div className="text-xs text-[#475569]">{cert.issuer}</div>
                    </div>
                    <div className="font-mono-tabular text-xs font-bold text-[#1D4FA8] whitespace-nowrap shrink-0">
                      {cert.date}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 font-mono-tabular text-xs font-bold uppercase tracking-wider text-[#1D4FA8]">
                <Users className="h-4 w-4" aria-hidden="true" />
                <span>Community &amp; Field Leadership</span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#1A1D24]">
                Organizational &amp; Academic Activities
              </h2>

              <div className="mt-6 divide-y-2 divide-[#1A1D24]/15 rounded-lg border-2 border-[#1A1D24] bg-[#F6F4EF] shadow-[4px_4px_0px_#1A1D24]">
                {ORGANIZATIONAL_ACTIVITIES.map((act) => (
                  <div key={act.id} className="p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#475569]">
                      <span className="font-bold text-[#1A1D24]">{act.organization}</span>
                      <span className="font-mono-tabular">{act.period}</span>
                    </div>
                    <h3 className="mt-1 font-display text-sm font-extrabold text-[#1D4FA8]">
                      {act.role}
                    </h3>
                    <ul className="mt-2 space-y-1 text-xs leading-relaxed text-[#2D333F]">
                      {act.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Beyond the Bench: Lab, Field & Healthier Routine (1:1 Grid) */}
        <div className="mt-14 border-t-2 border-[#1A1D24]/20 pt-10">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <div className="flex items-center gap-2 font-mono-tabular text-xs font-bold uppercase tracking-wider text-[#C62828]">
                <Camera className="h-4 w-4" aria-hidden="true" />
                <span>Life, Lab &amp; Healthy Routine</span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#1A1D24]">
                In the Lab, Field &amp; Staying Active
              </h2>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-[#334155]">
              Hands-on meat formulation trials and UGM community work balanced with cycling and
              regular gym sessions as I work toward a healthier daily routine.
            </p>
          </div>

          <div
            data-testid="field-photos-grid"
            className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {FIELD_PHOTOS.map((photo) => (
              <figure
                key={photo.id}
                className="flex flex-col justify-between overflow-hidden rounded-lg border-2 border-[#1A1D24] bg-[#F6F4EF] shadow-[4px_4px_0px_#1A1D24]"
              >
                <div className="aspect-square w-full overflow-hidden border-b-2 border-[#1A1D24] bg-[#EAE7DF]">
                  <img
                    src={photo.imageUrl}
                    alt={photo.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <figcaption className="p-4">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-[#1D4FA8]">{photo.title}</span>
                    <span className="font-mono-tabular font-semibold text-[#475569]">
                      {photo.year}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#334155]">
                    {photo.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
