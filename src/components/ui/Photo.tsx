import Image from "next/image";
import { media, type MediaKey } from "@/content/media";
import { cn } from "@/lib/cn";

type PhotoProps = {
  id: MediaKey;
  /** 外框 className：請指定比例（如 aspect-[4/5]）或高度 */
  className?: string;
  sizes: string;
  priority?: boolean;
  /** CSS object-position */
  position?: string;
  /** 內層包一層 .zoom，供 hover 放大使用 */
  zoom?: boolean;
  alt?: string;
};

/**
 * 所有照片的唯一出口：統一從 content/media.ts 取得 src / alt。
 * 替換為業主照片時，不需要修改元件。
 */
export function Photo({ id, className, sizes, priority, position, zoom, alt }: PhotoProps) {
  const m = media[id];
  const img = (
    <Image
      src={m.src}
      alt={alt ?? m.alt}
      fill
      sizes={sizes}
      priority={priority}
      quality={75}
      className="object-cover"
      style={position ? { objectPosition: position } : undefined}
    />
  );

  return (
    <div className={cn("relative overflow-hidden bg-stone", className)}>
      {zoom ? <div className="zoom absolute inset-0">{img}</div> : img}
    </div>
  );
}
