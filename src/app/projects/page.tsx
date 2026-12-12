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
        intro="A collection of entrepreneurial projects, business models, and automated solutions. Open a project to read the documentation chapter by chapter."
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
                    const fileCount = p.files?.length ?? 0;

                    const footerLabel =
                      count > 0 && fileCount > 0
                        ? `${count} ${count === 1 ? "chapter" : "chapters"} & ${fileCount} files →`
                        : count > 0
                        ? `${count} ${count === 1 ? "chapter" : "chapters"} →`
                        : fileCount > 0
                        ? `${fileCount} deliverables →`
                        : "Details coming soon";

                    return (
                      <Reveal key={p.name} delay={i * 0.08}>
                        <Link
                          href={`/projects/${slug}`}
                          className="group flex h-full flex-col rounded-3xl border border-neutral-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                        >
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
                          <h3 className="mt-4 text-xl font-extrabold tracking-tight transition-colors group-hover:text-bain">
                            {p.name}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                            {p.blurb}
                          </p>
                          <span className="mt-auto pt-6 text-sm font-bold text-bain">
                            {footerLabel}
                          </span>
                        </Link>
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