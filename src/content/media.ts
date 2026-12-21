/**
 * 示意素材集中管理 / Placeholder media registry
 * ------------------------------------------------------------------
 * 目前所有照片皆為 Unsplash 授權之建築攝影素材，僅作版面示意用途，
 * 並非亞鉅工程之實際施工成果。取得業主實拍照片後，
 * 只需替換 public/images/ 內檔案並更新此處的 src / alt / credit。
 *
 * All photos below are Unsplash-licensed stock used as layout placeholders.
 * They are NOT YA JU Engineering project records.
 */

export type Media = {
  src: string;
  width: number;
  height: number;
  alt: string;
  credit: string;
  sourceUrl: string;
  /** true = 業主提供之實際照片 */
  isOwnerPhoto?: boolean;
};

export const media = {
  heroFacade: {
    src: "/images/placeholder/hero-facade.jpg",
    width: 2200,
    height: 1467,
    alt: "建築立面上的水平金屬格柵（黑白）",
    credit: "Aleksandrs Zeltisevs / Unsplash",
    sourceUrl: "https://unsplash.com/photos/HsAu_cl7M9Y",
  },
  facadeAngular: {
    src: "/images/placeholder/facade-angular.jpg",
    width: 2200,
    height: 3300,
    alt: "金屬板與格柵組成的建築立面（黑白）",
    credit: "lost voyager / Unsplash",
    sourceUrl: "https://unsplash.com/photos/fLRxmmDFjW0",
  },
  louverHorizontal: {
    src: "/images/placeholder/louver-horizontal.jpg",
    width: 2200,
    height: 3300,
    alt: "水平鋁格柵建築外牆",
    credit: "Tobias Hedtke / Unsplash",
    sourceUrl: "https://unsplash.com/photos/VE8Fl4lDyaw",
  },
  louverDiagonal: {
    src: "/images/placeholder/louver-diagonal.jpg",
    width: 2200,
    height: 2933,
    alt: "斜向金屬格柵與玻璃帷幕細部",
    credit: "Weijia Di / Unsplash",
    sourceUrl: "https://unsplash.com/photos/fff5simb7Zk",
  },
  louverPerforated: {
    src: "/images/placeholder/louver-perforated.jpg",
    width: 2200,
    height: 1467,
    alt: "垂直沖孔鋁格柵立面",
    credit: "Allen Y / Unsplash",
    sourceUrl: "https://unsplash.com/photos/MZ98tn5BZSA",
  },
  louverCopper: {
    src: "/images/placeholder/louver-copper.jpg",
    width: 2200,
    height: 3300,
    alt: "金屬色系斜向百葉細部",
    credit: "Scott Rodgerson / Unsplash",
    sourceUrl: "https://unsplash.com/photos/4Exf--khlJI",
  },
  claddingPanelWall: {
    src: "/images/placeholder/cladding-panel-wall.jpg",
    width: 2200,
    height: 1467,
    alt: "鋁包板外牆與轉角收邊",
    credit: "Neeqolah Creative Works / Unsplash",
    sourceUrl: "https://unsplash.com/photos/aIkyFifS6hU",
  },
  claddingRibbed: {
    src: "/images/placeholder/cladding-ribbed.jpg",
    width: 2200,
    height: 1467,
    alt: "直紋金屬外牆與女兒牆",
    credit: "Neeqolah Creative Works / Unsplash",
    sourceUrl: "https://unsplash.com/photos/jl9eB-XnZ1s",
  },
  claddingCorner: {
    src: "/images/placeholder/cladding-corner.jpg",
    width: 2200,
    height: 1467,
    alt: "金屬板外牆轉角細部",
    credit: "Lance Anderson / Unsplash",
    sourceUrl: "https://unsplash.com/photos/vwwZOoYFCHc",
  },
  claddingFaceted: {
    src: "/images/placeholder/cladding-faceted.jpg",
    width: 2200,
    height: 1467,
    alt: "多角度金屬板與玻璃立面",
    credit: "Robert Keane / Unsplash",
    sourceUrl: "https://unsplash.com/photos/3e_gky_Toag",
  },
  perforatedPanels: {
    src: "/images/placeholder/perforated-panels.jpg",
    width: 2200,
    height: 2933,
    alt: "沖孔金屬板立面",
    credit: "Allen Y / Unsplash",
    sourceUrl: "https://unsplash.com/photos/g45PdjBNzbw",
  },
  perforatedCurve: {
    src: "/images/placeholder/perforated-curve.jpg",
    width: 2200,
    height: 3300,
    alt: "弧形沖孔金屬立面",
    credit: "laura adai / Unsplash",
    sourceUrl: "https://unsplash.com/photos/Dk8Jp2sh3fo",
  },
  aluminumFins: {
    src: "/images/placeholder/aluminum-fins.jpg",
    width: 2200,
    height: 1467,
    alt: "建築立面上的鋁鰭片",
    credit: "Anders Jildén / Unsplash",
    sourceUrl: "https://unsplash.com/photos/Sc5RKXLBjGg",
  },
  railingStair: {
    src: "/images/placeholder/railing-stair.jpg",
    width: 2200,
    height: 1679,
    alt: "樓梯不鏽鋼欄杆",
    credit: "Artur Zhadan / Unsplash",
    sourceUrl: "https://unsplash.com/photos/wf4dtkIQOco",
  },
  railingDetail: {
    src: "/images/placeholder/railing-detail.jpg",
    width: 2200,
    height: 3300,
    alt: "不鏽鋼扶手彎管細部",
    credit: "H&CO / Unsplash",
    sourceUrl: "https://unsplash.com/photos/RDZ1MrGXgvM",
  },
  railingSteps: {
    src: "/images/placeholder/railing-steps.jpg",
    width: 2200,
    height: 3080,
    alt: "戶外階梯欄杆",
    credit: "Alex Rodríguez Santibáñez / Unsplash",
    sourceUrl: "https://unsplash.com/photos/AIvKJfwMcd8",
  },
  glassBalcony: {
    src: "/images/placeholder/glass-balcony.jpg",
    width: 2200,
    height: 1464,
    alt: "建築外牆玻璃欄杆",
    credit: "Turquo Cabbit / Unsplash",
    sourceUrl: "https://unsplash.com/photos/TDP60dC388E",
  },
  glassAtrium: {
    src: "/images/placeholder/glass-atrium.jpg",
    width: 2200,
    height: 2933,
    alt: "室內挑空玻璃欄杆",
    credit: "Ray Fragapane / Unsplash",
    sourceUrl: "https://unsplash.com/photos/lXr-7P95HSQ",
  },
  glassUrban: {
    src: "/images/placeholder/glass-urban.jpg",
    width: 2200,
    height: 1346,
    alt: "金屬扶手與玻璃護欄",
    credit: "Heng Chiu / Unsplash",
    sourceUrl: "https://unsplash.com/photos/NUm6u-1k4aM",
  },
  fabWeldingTable: {
    src: "/images/placeholder/fab-welding-table.jpg",
    width: 2200,
    height: 1238,
    alt: "工作台上的金屬焊接作業",
    credit: "Cemrecan Yurtman / Unsplash",
    sourceUrl: "https://unsplash.com/photos/JpzMc-FMUes",
  },
  fabGrinding: {
    src: "/images/placeholder/fab-grinding.jpg",
    width: 2200,
    height: 2750,
    alt: "砂輪機切削金屬火花",
    credit: "Spencer Davis / Unsplash",
    sourceUrl: "https://unsplash.com/photos/8DQz9z99GjU",
  },
  fabTools: {
    src: "/images/placeholder/fab-tools.jpg",
    width: 2200,
    height: 1456,
    alt: "工作台上的加工工具（黑白）",
    credit: "Ben Spray / Unsplash",
    sourceUrl: "https://unsplash.com/photos/f0T-eGanP_4",
  },
  fabWelder: {
    src: "/images/placeholder/fab-welder.jpg",
    width: 2200,
    height: 1467,
    alt: "電焊作業",
    credit: "Christopher Burns / Unsplash",
    sourceUrl: "https://unsplash.com/photos/Wiu3w-99tNg",
  },
  workshopFloor: {
    src: "/images/placeholder/workshop-floor.jpg",
    width: 2200,
    height: 1525,
    alt: "金屬加工廠房內部",
    credit: "Zoshua Colah / Unsplash",
    sourceUrl: "https://unsplash.com/photos/MkkKNtS8fYQ",
  },
  workshopHall: {
    src: "/images/placeholder/workshop-hall.jpg",
    width: 2200,
    height: 1462,
    alt: "工業廠房內部",
    credit: "Ant Rozetsky / Unsplash",
    sourceUrl: "https://unsplash.com/photos/SLIFI67jv5k",
  },
  skylightFrame: {
    src: "/images/placeholder/skylight-frame.jpg",
    width: 2200,
    height: 1571,
    alt: "鋼構採光罩骨架",
    credit: "Flanker Lee / Unsplash",
    sourceUrl: "https://unsplash.com/photos/1cdtE_xP2aQ",
  },
  skylightArched: {
    src: "/images/placeholder/skylight-arched.jpg",
    width: 2200,
    height: 1467,
    alt: "弧形鋼構採光屋頂",
    credit: "Ian Talmacs / Unsplash",
    sourceUrl: "https://unsplash.com/photos/SKR557m6CGM",
  },
  steelRoofBeams: {
    src: "/images/placeholder/steel-roof-beams.jpg",
    width: 2200,
    height: 2334,
    alt: "鋼構屋架與走道欄杆",
    credit: "Hasnan Monir / Unsplash",
    sourceUrl: "https://unsplash.com/photos/7UqBA8aBf2E",
  },
  corrugatedShadow: {
    src: "/images/placeholder/corrugated-shadow.jpg",
    width: 2200,
    height: 2999,
    alt: "浪板外牆與屋簷陰影",
    credit: "Declan Sun / Unsplash",
    sourceUrl: "https://unsplash.com/photos/6SzH6-v2pC4",
  },
  corrugatedWall: {
    src: "/images/placeholder/corrugated-wall.jpg",
    width: 2200,
    height: 2200,
    alt: "垂直浪板牆面",
    credit: "Richard Williams / Unsplash",
    sourceUrl: "https://unsplash.com/photos/v5XK242_M0U",
  },
  mezzanineRacking: {
    src: "/images/placeholder/mezzanine-racking.jpg",
    width: 2200,
    height: 1467,
    alt: "廠房內鋼構層架",
    credit: "Petr / Unsplash",
    sourceUrl: "https://unsplash.com/photos/hgBbLfOWowQ",
  },
  steelShed: {
    src: "/images/placeholder/steel-shed.jpg",
    width: 2200,
    height: 1468,
    alt: "鋼構廠房內部空間",
    credit: "Brian Wangenheim / Unsplash",
    sourceUrl: "https://unsplash.com/photos/D7A6CiIFVk8",
  },
  steelNode: {
    src: "/images/placeholder/steel-node.jpg",
    width: 2200,
    height: 3298,
    alt: "鋼構節點仰視",
    credit: "Florian Olivo / Unsplash",
    sourceUrl: "https://unsplash.com/photos/eGyJOBsE4ME",
  },
  steelGridRoof: {
    src: "/images/placeholder/steel-grid-roof.jpg",
    width: 2200,
    height: 1238,
    alt: "鋼構格狀屋頂",
    credit: "Roman Serdyuk / Unsplash",
    sourceUrl: "https://unsplash.com/photos/wFFw_xUTXOY",
  },
  /** 由 heroFacade 以邊緣偵測轉繪之示意線稿（非施工圖），供 Blueprint to Reality 互動使用 */
  heroFacadeLinework: {
    src: "/images/placeholder/hero-facade-linework.jpg",
    width: 1800,
    height: 1200,
    alt: "水平金屬格柵立面之示意線稿",
    credit: "由 Aleksandrs Zeltisevs / Unsplash 照片轉繪",
    sourceUrl: "https://unsplash.com/photos/HsAu_cl7M9Y",
  },
} satisfies Record<string, Media>;

export type MediaKey = keyof typeof media;
