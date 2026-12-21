import { SectionLabel } from "./SectionLabel";

/** 內頁標頭：不對稱排版，大標在左、導言在右下 */
export function PageHeader({
  index,
  en,
  title,
  lead,
  aside,
  as: Heading = "h1",
}: {
  index?: string;
  en: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  aside?: React.ReactNode;
  /** 單頁式網站中各區塊用 h2，頁面主標題才用 h1 */
  as?: "h1" | "h2";
}) {
  return (
    <header className="frame pt-28 pb-14 md:pt-36 md:pb-20 lg:pt-44 lg:pb-24">
      <div className="grid-12 gap-y-8">
        <SectionLabel index={index} className="col-span-12">
          {en}
        </SectionLabel>
        <Heading className="col-span-12 text-[clamp(2.5rem,1.6rem+4.2vw,5.5rem)] leading-[1.12] font-medium tracking-[0.01em] text-balance lg:col-span-8">
          {title}
        </Heading>
        {lead && (
          <div className="col-span-12 md:col-span-8 md:col-start-5 lg:col-span-5 lg:col-start-8">
            <p className="lead">{lead}</p>
            {aside && <div className="mt-6">{aside}</div>}
          </div>
        )}
      </div>
    </header>
  );
}
