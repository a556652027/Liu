import { SectionLabel } from "@/components/ui/SectionLabel";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { featuredProjects } from "@/content/projects";
import { Pending } from "@/components/ui/Pending";

/** 不對稱三案例：大橫幅、右側錯位直幅、居中寬幅 */
export function SelectedProjects() {
  const [a, b, c] = featuredProjects;

  return (
    <section className="frame py-24 md:py-32 lg:py-44">
      <div className="grid-12 gap-y-6">
        <SectionLabel index="04" className="col-span-12 lg:col-span-3 lg:pt-3">
          精選案例
        </SectionLabel>
        <div className="col-span-12 lg:col-span-6">
          <h2 className="heading">工程實績</h2>
          <p className="mt-4 text-[0.875rem] leading-[1.8] text-mute-strong">
            <Pending>以下為示範案例</Pending>
            <span className="ml-2">待業主提供實際工程照片與資料後替換。</span>
          </p>
        </div>
        <div className="col-span-12 flex items-end lg:col-span-3 lg:justify-end">
          <ArrowLink href="/projects">全部案例</ArrowLink>
        </div>
      </div>

      <div className="mt-14 grid-12 gap-y-16 lg:mt-20">
        {/* 左欄：大橫幅 + 內縮寬幅；右欄：錯位直幅。兩欄各自堆疊，避免卡片互相重疊 */}
        <div className="contents md:col-span-7 md:flex md:flex-col md:gap-28">
          <div className="order-1 col-span-12 md:order-none">
            <ProjectCard project={a} index={0} ratio="aspect-[4/3]" sizes="(min-width: 768px) 56vw, 100vw" />
          </div>
          <div className="order-3 col-span-12 md:order-none md:ml-[18%]">
            <ProjectCard project={c} index={2} ratio="aspect-[3/2]" sizes="(min-width: 768px) 46vw, 100vw" />
          </div>
        </div>
        <div className="order-2 col-span-12 md:order-none md:col-span-4 md:col-start-9 md:mt-40">
          <ProjectCard project={b} index={1} ratio="aspect-[4/5]" sizes="(min-width: 768px) 32vw, 100vw" />
        </div>
      </div>
    </section>
  );
}
