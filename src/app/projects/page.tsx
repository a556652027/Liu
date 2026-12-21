import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { Pending } from "@/components/ui/Pending";

export const metadata: Metadata = {
  title: "工程實績",
  description: "亞鉅工程實績展示（目前為示範案例）。",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        index="P"
        en="Projects"
        title="工程實績"
        lead="依工程類型瀏覽案例。每個案例包含工程名稱、類型、施工地點、照片、工程說明與施工細節。"
        aside={
          <p className="text-[0.8125rem] leading-[1.8] text-mute">
            <Pending>目前全部為示範案例</Pending>
            <span className="mt-1 block">照片為示意素材，並非亞鉅工程施工成果，待業主提供實際工程資料後替換。</span>
          </p>
        }
      />
      <ProjectGallery />
    </>
  );
}
