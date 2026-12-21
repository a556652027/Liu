import { ArrowLink } from "@/components/ui/ArrowLink";

export default function NotFound() {
  return (
    <section className="frame flex min-h-[80svh] flex-col justify-end pt-32 pb-24">
      <p className="label tabular">404</p>
      <h1 className="mt-6 text-[clamp(2.25rem,1.5rem+3vw,4.5rem)] leading-[1.15] font-medium tracking-[0.02em]">找不到這個頁面</h1>
      <p className="lead mt-4 max-w-md">頁面可能已移動或不存在。</p>
      <div className="mt-10 flex flex-wrap gap-8">
        <ArrowLink href="/" variant="solid">
          回到首頁
        </ArrowLink>
        <ArrowLink href="/#projects">工程實績</ArrowLink>
      </div>
    </section>
  );
}
