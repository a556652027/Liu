import { Hero } from "@/components/home/Hero";
import { BlueprintSection } from "@/components/home/BlueprintSection";
import { AboutSection } from "@/components/onepage/AboutSection";
import { ServicesSection } from "@/components/onepage/ServicesSection";
import { ProjectsSection } from "@/components/onepage/ProjectsSection";
import { InquirySection } from "@/components/onepage/InquirySection";

/**
 * 單頁式網站：原本的關於、服務、實績、詢價各頁依序排在同一頁，
 * 導覽列點選後平滑捲動到對應區塊（#about、#services、#projects、#contact）。
 * 舊網址由 next.config.ts 的 redirects 導向對應錨點。
 */
export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string | string[] }>;
}) {
  const { type } = await searchParams;
  const initialType = Array.isArray(type) ? type[0] : type;

  return (
    <>
      <Hero />
      <AboutSection />
      <BlueprintSection />
      <ServicesSection />
      <ProjectsSection />
      <InquirySection initialType={initialType} />
    </>
  );
}
