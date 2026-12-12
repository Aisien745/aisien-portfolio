import Link from "next/link";
import { redirect } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import { projects } from "@/data/content";
import { getChapters, slugify } from "@/lib/projects";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => (p.slug ?? slugify(p.name)) === slug);
  return {
    title: project ? `${project.name} | Aisien Solovev` : "Project | Aisien Solovev",
  };
}

export default async function ProjectIndex({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const chapters = getChapters(slug);
  const project = projects.find((p) => (p.slug ?? slugify(p.name)) === slug);

  // 1. If the project has downloadable files or live demo metadata, render its page directly
  if (project && (project.files?.length || project.liveUrl || project.takeaway)) {
    return (
      <>
        <PageHeader
          eyebrow={`${project.group} · ${project.area}`}
          title={project.name}
          intro={project.blurb}
        />

        <div className="mx-auto max-w-5xl px-6 py-16">
          {/* Top navigation & Live Prototype CTA */}
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-6">
            <Link
              href="/projects"
              className="text-sm font-bold text-neutral-600 transition hover:text-bain"
            >
              ← Back to all projects
            </Link>

            <div className="flex flex-wrap items-center gap-3">
              {project.code && (
                <span className="border border-neutral-300 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-neutral-700">
                  {project.code}
                </span>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-bain px-5 py-2 text-xs font-bold uppercase tracking-wider text-white transition hover:opacity-90"
                >
                  Open Live Prototype ({project.liveUrl.replace("https://", "")}) ↗
                </a>
              )}
            </div>
          </div>

          {/* Key Takeaway callout */}
          {project.takeaway && (
            <div className="mb-12 border-l-4 border-bain bg-bain-tint p-6">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-bain">
                Key Strategic &amp; Financial Takeaway
              </p>
              <p className="mt-2 text-base font-semibold leading-relaxed text-neutral-900">
                {project.takeaway}
              </p>
            </div>
          )}

          {/* Deliverables & Downloads */}
          {project.files && project.files.length > 0 && (
            <section>
              <div className="mb-6 flex items-end gap-4 border-b border-neutral-200 pb-3">
                <span className="text-4xl font-extrabold leading-none tracking-tighter text-bain">
                  {String(project.files.length).padStart(2, "0")}
                </span>
                <h2 className="pb-0.5 text-sm font-bold uppercase tracking-[0.2em] text-neutral-600">
                  Project Deliverables &amp; Downloads
                </h2>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                {project.files.map((file) => (
                  <a
                    key={file.fileUrl}
                    href={file.fileUrl}
                    download
                    className="group flex flex-col justify-between rounded-3xl border border-neutral-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-bain hover:shadow-xl"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <span className="bg-bain-tint px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-bain">
                          {file.format} · {file.size}
                        </span>
                      </div>
                      <h3 className="mt-4 text-lg font-extrabold tracking-tight text-neutral-900 transition-colors group-hover:text-bain">
                        {file.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                        {file.description}
                      </p>
                    </div>

                    <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-bain">
                      Download {file.format} ↓
                    </span>
                  </a>
                ))}
              </div>
            </section>
          )}
        </div>
      </>
    );
  }

  // 2. Otherwise, redirect chapter-based projects (e.g. Business Process Analysis) to Chapter 1
  if (chapters.length > 0) {
    redirect(`/projects/${slug}/${chapters[0].slug}`);
  }

  // 3. Fallback for projects without files or chapters yet
  return (
    <div className="mx-auto max-w-3xl px-6 py-24">
      <div className="border-l-4 border-bain bg-bain-tint p-8">
        <h2 className="text-xl font-extrabold">Notes are coming soon.</h2>
        <p className="mt-2 text-neutral-700">
          Add the first chapter as{" "}
          <code className="bg-white px-1">content/projects/{slug}/01-intro.md</code>
        </p>
      </div>
    </div>
  );
}