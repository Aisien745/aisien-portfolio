import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import { programs, projects, type Project } from "@/data/content";
import { getChapters, slugify } from "@/lib/projects";

const groups = Array.from(new Set(projects.map((p: Project) => p.group)));

export const metadata = { title: "Projects | Aisien Solovev" };

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Projects"
        title="What I built, and what stayed with me."
        intro="A collection of entrepreneurial projects, business models, and automated solutions. Open a project to read the documentation or download full reports and financial models."
      />
      <div className="mx-auto max-w-6xl px-6 py-20">
        {groups.map((g, gi) => {
          const program = programs[g];
          return (
            <section key={g} className="mb-20 last:mb-0">
              <Reveal>
                <div className="mb-8 flex items-end gap-4 border-b border-neutral-200 pb-4">
                  <span className="text-6xl font-extrabold leading-none tracking-tighter text-bain">
                    {String(gi + 1).padStart(2, "0")}
                  </span>
                  <span className="pb-1 text-sm font-bold uppercase tracking-[0.2em] text-neutral-500">
                    {g}
                  </span>
                </div>
                {program && (
                  <div className="mb-8 border-l-4 border-bain bg-bain-tint p-6">
                    <div className="flex flex-wrap items-center gap-3">
                      <h2 className="text-lg font-extrabold tracking-tight">
                        {program.title}
                      </h2>
                      <span className="bg-bain px-2 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                        {program.code}
                      </span>
                      {program.ects > 0 && (
                        <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                          {program.ects} ECTS
                        </span>
                      )}
                    </div>
                    <p className="mt-2 max-w-3xl text-sm leading-relaxed text-neutral-700">
                      {program.text}
                    </p>
                  </div>
                )}
              </Reveal>

              <div className="grid gap-6 md:grid-cols-2">
                {projects
                  .filter((p: Project) => p.group === g)
                  .map((p: Project, i: number) => {
                    const slug = p.slug ?? slugify(p.name);
                    const count = getChapters(slug).length;
                    const hasFiles = Boolean(p.files && p.files.length > 0);

                    return (
                      <Reveal
                        key={p.name}
                        delay={i * 0.08}
                        className={hasFiles ? "md:col-span-2" : undefined}
                      >
                        <article className="group flex h-full flex-col rounded-3xl border border-neutral-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                          {/* Top metadata row */}
                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="bg-bain-tint px-2 py-1 text-[11px] font-bold uppercase tracking-wider text-bain">
                                {p.area}
                              </span>
                              {p.code && (
                                <span className="border border-neutral-300 px-2 py-1 text-[11px] font-bold uppercase tracking-wider text-neutral-600">
                                  {p.code}
                                </span>
                              )}
                              {p.ects && p.ects > 0 && (
                                <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-500">
                                  {p.ects} ECTS
                                </span>
                              )}
                            </div>

                            {p.liveUrl && (
                              <a
                                href={p.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 rounded-full border border-neutral-300 px-3 py-1 text-xs font-bold text-neutral-800 transition hover:border-bain hover:text-bain"
                              >
                                Live Prototype ↗
                              </a>
                            )}
                          </div>

                          {/* Title */}
                          {count > 0 ? (
                            <Link href={`/projects/${slug}`}>
                              <h3 className="mt-4 text-xl font-extrabold tracking-tight transition-colors group-hover:text-bain">
                                {p.name}
                              </h3>
                            </Link>
                          ) : (
                            <h3 className="mt-4 text-xl font-extrabold tracking-tight">
                              {p.name}
                            </h3>
                          )}

                          {/* Summary blurb */}
                          <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                            {p.blurb}
                          </p>

                          {/* Key takeaway callout */}
                          {p.takeaway && (
                            <p className="mt-5 border-l-4 border-bain pl-4 text-sm font-semibold italic text-neutral-800">
                              {p.takeaway}
                            </p>
                          )}

                          {/* Downloadable deliverables */}
                          {hasFiles && p.files && (
                            <div className="mt-6 border-t border-neutral-200 pt-6">
                              <p className="mb-3 text-xs font-bold uppercase tracking-[0.15em] text-neutral-500">
                                Deliverables &amp; Downloads ({p.files.length})
                              </p>
                              <div className="grid gap-3 sm:grid-cols-2">
                                {p.files.map((file) => (
                                  <a
                                    key={file.fileUrl}
                                    href={file.fileUrl}
                                    download
                                    className="group/file flex flex-col justify-between rounded-2xl border border-neutral-200 bg-neutral-50/60 p-4 transition hover:border-bain hover:bg-white hover:shadow-sm"
                                  >
                                    <div>
                                      <div className="flex items-start justify-between gap-2">
                                        <span className="text-sm font-bold text-neutral-900 transition-colors group-hover/file:text-bain">
                                          {file.title}
                                        </span>
                                        <span className="shrink-0 rounded bg-white px-2 py-0.5 font-mono text-[11px] font-semibold text-neutral-600 border border-neutral-200">
                                          {file.format} · {file.size}
                                        </span>
                                      </div>
                                      <p className="mt-2 text-xs leading-relaxed text-neutral-600">
                                        {file.description}
                                      </p>
                                    </div>
                                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-bain">
                                      Download {file.format} ↓
                                    </span>
                                  </a>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Card footer */}
                          <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-6">
                            {count > 0 ? (
                              <Link
                                href={`/projects/${slug}`}
                                className="text-sm font-bold text-bain hover:underline"
                              >
                                {count} chapters →
                              </Link>
                            ) : hasFiles ? (
                              <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                                {p.files!.length} files available for direct download
                              </span>
                            ) : (
                              <span className="text-sm font-bold text-neutral-400">
                                Details coming soon
                              </span>
                            )}

                            {p.liveUrl && (
                              <a
                                href={p.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-sm font-bold text-bain hover:underline"
                              >
                                {p.liveUrl.replace("https://", "")} ↗
                              </a>
                            )}
                          </div>
                        </article>
                      </Reveal>
                    );
                  })}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}