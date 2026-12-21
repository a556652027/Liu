import type { MediaKey } from "./media";

/**
 * 工程實績
 * ------------------------------------------------------------------
 * ⚠ 目前全部為「示範案例（DEMO）」：
 *   - 圖片為 Unsplash 建築攝影素材，並非亞鉅工程施工成果
 *   - 名稱、說明僅用於呈現版面，地點、業主、工期等皆未提供
 * 取得業主實際工程資料後，將 isDemo 改為 false 並替換內容。
 */

export type ProjectCategory =
  | "aluminum-cladding"
  | "aluminum-louvers"
  | "metal-railings"
  | "glass-railings"
  | "skylights"
  | "mezzanine"
  | "corrugated-sheets"
  | "metal-fabrication";

export const categoryLabels: Record<ProjectCategory, string> = {
  "aluminum-cladding": "鋁包板",
  "aluminum-louvers": "鋁格柵",
  "metal-railings": "金屬欄杆",
  "glass-railings": "玻璃欄杆",
  skylights: "採光罩",
  mezzanine: "廠房夾層",
  "corrugated-sheets": "彩色浪板",
  "metal-fabrication": "金屬加工",
};

export type Project = {
  slug: string;
  isDemo: boolean;
  title: string;
  category: ProjectCategory;
  /** null = 待業主提供 */
  location: string | null;
  year: string | null;
  client: string | null;
  cover: MediaKey;
  gallery: MediaKey[];
  summary: string;
  description: string;
  details: { label: string; value: string | null }[];
};

const demoNote =
  "此為示範案例，用於呈現工程實績頁的版面與資訊架構。圖片為示意素材，並非亞鉅工程施工成果；正式上線前將替換為業主提供之實際工程資料。";

export const projects: Project[] = [
  {
    slug: "demo-louver-facade",
    isDemo: true,
    title: "辦公建築鋁格柵立面",
    category: "aluminum-louvers",
    location: null,
    year: null,
    client: null,
    cover: "louverHorizontal",
    gallery: ["louverDiagonal", "aluminumFins"],
    summary: "以水平鋁格柵構成建築立面的遮陽層。",
    description: demoNote,
    details: [
      { label: "工程範圍", value: "鋁格柵製作、組裝與安裝（示範）" },
      { label: "格柵形式", value: null },
      { label: "表面處理", value: null },
      { label: "施工期間", value: null },
    ],
  },
  {
    slug: "demo-cladding-facade",
    isDemo: true,
    title: "商業建築鋁包板外牆",
    category: "aluminum-cladding",
    location: null,
    year: null,
    client: null,
    cover: "claddingPanelWall",
    gallery: ["claddingCorner", "claddingRibbed"],
    summary: "外牆鋁板包覆與轉角收邊。",
    description: demoNote,
    details: [
      { label: "工程範圍", value: "骨架施作、鋁板安裝與收邊（示範）" },
      { label: "板材規格", value: null },
      { label: "施作面積", value: null },
      { label: "施工期間", value: null },
    ],
  },
  {
    slug: "demo-stair-railing",
    isDemo: true,
    title: "戶外階梯不鏽鋼欄杆",
    category: "metal-railings",
    location: null,
    year: null,
    client: null,
    cover: "railingSteps",
    gallery: ["railingDetail", "railingStair"],
    summary: "階梯欄杆與扶手的製作及安裝。",
    description: demoNote,
    details: [
      { label: "工程範圍", value: "欄杆放樣、焊接與安裝（示範）" },
      { label: "材質", value: null },
      { label: "施作長度", value: null },
      { label: "施工期間", value: null },
    ],
  },
  {
    slug: "demo-glass-balcony",
    isDemo: true,
    title: "住宅陽台玻璃欄杆",
    category: "glass-railings",
    location: null,
    year: null,
    client: null,
    cover: "glassBalcony",
    gallery: ["glassAtrium", "glassUrban"],
    summary: "陽台玻璃欄杆組裝與安裝。",
    description: demoNote,
    details: [
      { label: "工程範圍", value: "金屬構件製作、玻璃欄杆組裝安裝（示範）" },
      { label: "玻璃規格", value: null },
      { label: "固定方式", value: null },
      { label: "施工期間", value: null },
    ],
  },
  {
    slug: "demo-skylight",
    isDemo: true,
    title: "鋼構採光屋頂",
    category: "skylights",
    location: null,
    year: null,
    client: null,
    cover: "skylightArched",
    gallery: ["skylightFrame", "steelGridRoof"],
    summary: "弧形骨架採光罩的規劃與安裝。",
    description: demoNote,
    details: [
      { label: "工程範圍", value: "採光罩規劃設計、骨架製作與安裝（示範）" },
      { label: "覆蓋材料", value: null },
      { label: "施作面積", value: null },
      { label: "施工期間", value: null },
    ],
  },
  {
    slug: "demo-mezzanine",
    isDemo: true,
    title: "倉儲廠房鋼構夾層",
    category: "mezzanine",
    location: null,
    year: null,
    client: null,
    cover: "mezzanineRacking",
    gallery: ["steelShed", "steelRoofBeams"],
    summary: "既有廠房內增設鋼構夾層與樓梯。",
    description: demoNote,
    details: [
      { label: "工程範圍", value: "夾層規劃、鋼構製作與安裝（示範）" },
      { label: "夾層面積", value: null },
      { label: "設計載重", value: null },
      { label: "施工期間", value: null },
    ],
  },
  {
    slug: "demo-corrugated-roof",
    isDemo: true,
    title: "廠房彩色浪板外牆",
    category: "corrugated-sheets",
    location: null,
    year: null,
    client: null,
    cover: "corrugatedWall",
    gallery: ["corrugatedShadow", "steelShed"],
    summary: "廠房牆面浪板鋪設與收邊防水。",
    description: demoNote,
    details: [
      { label: "工程範圍", value: "骨架施作、浪板鋪設與收邊（示範）" },
      { label: "浪板規格", value: null },
      { label: "施作面積", value: null },
      { label: "施工期間", value: null },
    ],
  },
  {
    slug: "demo-perforated-facade",
    isDemo: true,
    title: "沖孔金屬板弧形立面",
    category: "aluminum-cladding",
    location: null,
    year: null,
    client: null,
    cover: "perforatedCurve",
    gallery: ["perforatedPanels", "facadeAngular"],
    summary: "弧形量體的沖孔金屬板包覆。",
    description: demoNote,
    details: [
      { label: "工程範圍", value: "沖孔板加工與立面安裝（示範）" },
      { label: "孔型與開孔率", value: null },
      { label: "施作面積", value: null },
      { label: "施工期間", value: null },
    ],
  },
  {
    slug: "demo-custom-fabrication",
    isDemo: true,
    title: "客製金屬構件加工",
    category: "metal-fabrication",
    location: null,
    year: null,
    client: null,
    cover: "fabGrinding",
    gallery: ["fabTools", "workshopFloor"],
    summary: "依圖面進行鋼材二次加工與焊接。",
    description: demoNote,
    details: [
      { label: "工程範圍", value: "鋼材裁切、鑽孔、焊接與組裝（示範）" },
      { label: "材質", value: null },
      { label: "數量", value: null },
      { label: "交期", value: null },
    ],
  },
];

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);

/** 首頁精選 */
export const featuredProjects = ["demo-louver-facade", "demo-stair-railing", "demo-skylight"]
  .map(projectBySlug)
  .filter((p): p is Project => Boolean(p));
