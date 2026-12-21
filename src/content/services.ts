import type { MediaKey } from "./media";

/**
 * 服務項目
 * ------------------------------------------------------------------
 * 說明文字為依業務名稱撰寫之初稿，「加工與施工內容」列出該類工程常見作業，
 * 實際承接範圍與作業內容需由業主確認後修訂。
 */

export type Service = {
  slug: string;
  zh: string;
  en: string;
  image: MediaKey;
  /** 版面用：圖片比例 */
  ratio: "landscape" | "portrait" | "wide";
  summary: string;
  description: string;
  scope: string[];
  applications: string[];
};

export const services: Service[] = [
  {
    slug: "aluminum-cladding",
    zh: "鋁包板",
    en: "Aluminum Cladding",
    image: "claddingPanelWall",
    ratio: "landscape",
    summary: "建築外牆、柱體與雨遮的鋁板包覆。",
    description:
      "以鋁板包覆建築外牆、柱體、雨遮或簷口，整合立面外觀並提供耐候保護。施工前確認骨架位置、板材分割與收邊方式，讓完成面的線條與接縫維持一致。",
    scope: ["現場丈量與板材分割", "鋁板裁切與折邊", "骨架施作", "板材安裝與固定", "收邊與填縫"],
    applications: ["建築外牆", "柱體包覆", "雨遮與簷口", "店面立面"],
  },
  {
    slug: "aluminum-louvers",
    zh: "鋁格柵",
    en: "Aluminum Louvers",
    image: "louverPerforated",
    ratio: "wide",
    summary: "立面遮陽、視線與設備遮蔽。",
    description:
      "鋁格柵用於建築立面遮陽、視線遮蔽與屋頂設備遮蔽。可依立面需求調整格柵間距、角度與斷面，並於加工階段完成組裝，縮短現場施工時間。",
    scope: ["格柵構件製作", "骨架與框架組裝", "現場吊裝與固定", "收邊處理"],
    applications: ["建築立面", "陽台與梯間", "屋頂設備遮蔽", "停車場外牆"],
  },
  {
    slug: "metal-railings",
    zh: "金屬欄杆",
    en: "Stainless Steel Railings",
    image: "railingStair",
    ratio: "landscape",
    summary: "白鐵（不鏽鋼）樓梯、陽台與走道欄杆。",
    description:
      "以不鏽鋼（白鐵）製作樓梯、陽台、走道與平台的欄杆及扶手。依現場尺寸放樣，於廠內完成裁切、彎管與焊接，再至現場安裝固定。",
    scope: ["現場丈量與放樣", "管材裁切與彎管", "焊接與表面處理", "現場安裝固定"],
    applications: ["室內外樓梯", "陽台", "走道與平台", "廠房夾層"],
  },
  {
    slug: "glass-railings",
    zh: "玻璃欄杆",
    en: "Glass Railings",
    image: "glassBalcony",
    ratio: "landscape",
    summary: "保持視線通透的玻璃欄杆系統。",
    description:
      "以玻璃搭配金屬立柱、夾具或底座組成的欄杆系統，適合需要維持視線與採光的空間。負責金屬構件製作與玻璃欄杆的組裝、安裝與現場調整。",
    scope: ["金屬立柱與底座製作", "玻璃欄杆組裝", "現場安裝", "水平與收邊調整"],
    applications: ["陽台", "室內挑空", "樓梯", "景觀平台"],
  },
  {
    slug: "metal-fabrication",
    zh: "金屬加工",
    en: "Metal Fabrication",
    image: "fabWeldingTable",
    ratio: "wide",
    summary: "鋼材二次加工、構件製造與電焊工程。",
    description:
      "鋼材二次加工、金屬結構與建築組件製造，以及電焊工程。可配合各類建築與廠房工程需求，依圖面製作客製金屬構件。",
    scope: ["鋼材裁切", "鑽孔與折彎", "電焊", "構件組裝"],
    applications: ["建築金屬組件", "鋼構件", "設備支架", "客製構件"],
  },
  {
    slug: "skylights",
    zh: "採光罩",
    en: "Skylights & Canopies",
    image: "skylightFrame",
    ratio: "landscape",
    summary: "採光罩規劃設計與安裝。",
    description:
      "依建築條件與使用需求規劃採光罩的骨架形式與覆蓋材料，兼顧採光、遮雨與排水。從現場評估、骨架製作到覆蓋材料安裝一併處理。",
    scope: ["現場評估與規劃設計", "骨架製作", "覆蓋材料安裝", "排水與收邊"],
    applications: ["頂樓", "前後陽台", "車棚", "天井"],
  },
  {
    slug: "mezzanine",
    zh: "廠房夾層",
    en: "Mezzanine Floors",
    image: "steelRoofBeams",
    ratio: "portrait",
    summary: "既有廠房空間的夾層規劃與安裝。",
    description:
      "於既有廠房或倉庫空間增設鋼構夾層，增加可使用的樓地板面積。規劃階段確認使用用途、動線與載重需求，並配合樓梯、欄杆一併施作。",
    scope: ["用途、動線與載重需求確認", "鋼構規劃", "鋼構製作與安裝", "樓梯與欄杆施作"],
    applications: ["工廠", "倉庫", "物流空間", "辦公夾層"],
  },
  {
    slug: "corrugated-sheets",
    zh: "彩色浪板",
    en: "Corrugated Metal Sheets",
    image: "corrugatedShadow",
    ratio: "portrait",
    summary: "廠房、倉庫的屋頂與牆面浪板工程。",
    description:
      "彩色浪板屋頂與牆面工程，適用於廠房、倉庫及增建空間的遮蔽與防水需求。施工重點在於骨架間距、搭接方向與收邊防水處理。",
    scope: ["現場丈量", "鋼構骨架", "浪板鋪設", "收邊與防水處理"],
    applications: ["廠房屋頂", "倉庫外牆", "增建空間", "遮雨棚"],
  },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);

/** 首頁 Expertise：依簡報指定之六項 */
export const expertise: {
  en: string;
  zh: string;
  note: string;
  href: string;
  image: MediaKey;
}[] = [
  { en: "Aluminum Cladding", zh: "鋁包板", note: "外牆、柱體、雨遮包覆", href: "/services#aluminum-cladding", image: "claddingPanelWall" },
  { en: "Aluminum Louvers", zh: "鋁格柵", note: "立面遮陽與設備遮蔽", href: "/services#aluminum-louvers", image: "louverDiagonal" },
  { en: "Metal Fabrication", zh: "金屬加工", note: "鋼材二次加工、構件製造、電焊", href: "/services#metal-fabrication", image: "fabGrinding" },
  { en: "Stainless Steel Railings", zh: "白鐵欄杆", note: "樓梯、陽台、走道欄杆與扶手", href: "/services#metal-railings", image: "railingDetail" },
  { en: "Glass Railings", zh: "玻璃欄杆", note: "玻璃欄杆組裝與安裝", href: "/services#glass-railings", image: "glassAtrium" },
  { en: "Industrial Metalwork", zh: "廠房金屬工程", note: "採光罩、廠房夾層、彩色浪板", href: "/services#mezzanine", image: "skylightArched" },
];
