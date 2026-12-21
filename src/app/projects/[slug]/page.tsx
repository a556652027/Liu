import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { categoryLabels, projectBySlug, projects } from "@/content/projects";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { Value } from "@/components/ui/Pending";
import { ArrowLink } from "@/components/ui/ArrowLink";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return projects.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projectBySlug(slug);
  if (!p) return {};
  return { title: `${p.title}${p.isDemo ? "（示範案例）" : ""}`, description: p.summary };
}

export default async function ProjectDetailPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = projectBySlug(slug);
  if (!project) notFound();

  const idx = projects.findIndex((p) => p.slug === slug);
  const next = projects[(idx + 1) % projects.length];
  const cat = categoryLabels[project.category];

  return (
    <article>
      <header className="frame pt-24 md:pt-32 lg:pt-40">
        <Link
          href="/#projects"
          className="group inline-flex items-center gap-2 text-[0.8125rem] tracking-[0.06em] text-mute transition-colors hover:text-ink"
        >
          <ArrowLeft aria-hidden strokeWidth={1.5} className="size-4 transition-transform group-hover:-translate-x-0.5" />
          工程實績
        </Link>

        {project.isDemo && (
          <div className="mt-8 flex flex-col gap-1 border-l-2 border-accent bg-stone/60 px-4 py-3 text-[0.8125rem] leading-[1.7] sm:flex-row sm:gap-3">
            <span className="font-semibold tracking-[0.08em]">DEMO 示範案例</span>
            <span className="text-mute-strong">本頁內容與照片僅用於呈現版面，並非亞鉅工程施工成果。</span>
          </div>
        )}

        <div className="mt-10 grid-12 gap-y-8 pb-12 md:pb-16">
          <div className="col-span-12 lg:col-span-7">
            <p className="label">{cat}</p>
            <h1 className="mt-4 text-[clamp(2.25rem,1.5rem+3vw,4.5rem)] leading-[1.15] font-medium tracking-[0.03em] text-balance">
              {project.title}
            </h1>
          </div>
          <dl className="col-span-12 grid grid-cols-2 gap-x-6 self-end border-t border-ink text-[0.875rem] sm:grid-cols-4 lg:col-span-5 lg:grid-cols-2">
            {[
              ["工程類型", cat],
              ["施工地點", project.location],
              ["完工年份", project.year],
              ["業主／設計", project.client],
            ].map(([k, v]) => (
              <div key={k} className="border-b border-line py-3.5">
                <dt className="text-[0.75rem] text-mute">{k}</dt>
                <dd className="mt-1"><Value value={v} /></dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <div className="frame">
        <Photo
          id={project.cover}
          priority
          sizes="100vw"
          className="aspect-[4/5] bleed-l bleed-r sm:aspect-[16/10] lg:aspect-[2/1]"
        />
        <p className="mt-3 text-[0.75rem] tracking-[0.04em] text-mute">示意照片</p>
      </div>

      <section className="frame py-20 md:py-28">
        <div className="grid-12 gap-y-12">
          <div className="col-span-12 lg:col-span-3">
            <h2 className="label">工程說明</h2>
          </div>
          <div className="col-span-12 lg:col-span-5">
            <p className="text-[1.25rem] leading-[1.7] tracking-[0.01em]">{project.summary}</p>
            <p className="mt-6 text-[0.9375rem] leading-[2] text-mute-strong">{project.description}</p>
          </div>
          <div className="col-span-12 lg:col-span-3 lg:col-start-10">
            <h2 className="label mb-3">施工細節</h2>
            <dl className="border-t border-line-strong text-[0.875rem]">
              {project.details.map((d) => (
                <div key={d.label} className="border-b border-line py-3.5">
                  <dt className="text-[0.75rem] text-mute">{d.label}</dt>
                  <dd className="mt-1"><Value value={d.value} /></dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-20 grid-12 gap-y-10 md:mt-28">
          <figure className="col-span-12 md:col-span-5">
            <Reveal>
              <Photo id={project.gallery[0]} sizes="(min-width: 768px) 40vw, 100vw" className="aspect-[4/5]" />
            </Reveal>
            <figcaption className="mt-3 text-[0.75rem] text-mute">施工細節｜示意照片</figcaption>
          </figure>
          {project.gallery[1] && (
            <figure className="col-span-12 md:col-span-6 md:col-start-7 md:mt-40">
              <Reveal delay={120}>
                <Photo id={project.gallery[1]} sizes="(min-width: 768px) 48vw, 100vw" className="aspect-[4/3]" />
              </Reveal>
              <figcaption className="mt-3 text-[0.75rem] text-mute">完成面｜示意照片</figcaption>
            </figure>
          )}
        </div>
      </section>

      <nav aria-label="下一個案例" className="border-t border-line">
        <Link href={`/projects/${next.slug}`} className="group frame grid-12 items-center gap-y-6 py-14 md:py-20">
          <span className="label col-span-12 md:col-span-3">下一個案例</span>
          <span className="col-span-10 text-[clamp(1.5rem,1.1rem+1.6vw,2.5rem)] font-medium tracking-[0.03em] md:col-span-7">
            {next.title}
            <span className="ml-4 text-[0.875rem] font-normal text-mute">{categoryLabels[next.category]}</span>
          </span>
          <span className="col-span-2 flex justify-end">
            <ArrowRight
              aria-hidden
              strokeWidth={1.25}
              className="size-8 transition-transform duration-500 group-hover:translate-x-1.5 group-hover:text-accent"
            />
          </span>
        </Link>
      </nav>

      <div className="frame pb-20">
        <ArrowLink href={`/?type=${project.category}#contact`} variant="outline">
          詢問類似工程
        </ArrowLink>
      </div>
    </article>
  );
}
