/**
 * 企業基本資料
 * ------------------------------------------------------------------
 * 值為 null 的欄位代表「尚未由業主提供」，畫面會以 <Pending /> 標示。
 * 請勿在此填入未經業主確認的數字（成立年資、工程數量、員工數、設備規格等）。
 */

export const site = {
  nameZh: "亞鉅工程有限公司",
  nameShort: "亞鉅工程",
  /** 暫定英文識別，非正式註冊英文名稱 */
  nameEn: "YA JU ENGINEERING",
  positioning: "Architectural Metalwork & Engineering Solutions.",
  description:
    "亞鉅工程有限公司承接鋁格柵、鋁包板、白鐵欄杆、玻璃欄杆、採光罩、廠房夾層、彩色浪板與金屬加工等建築金屬工程。",

  /*
   * 以下標註「登記資料」之欄位已於 2026-12-21 依經濟部商工登記公示資料核對：
   *   https://findbiz.nat.gov.tw/fts/company/00038473
   *   （登記現況：核准設立；最後核准變更日期：民國 115 年 03 月 13 日）
   * 公司登記地址不一定是實際營業或工廠地址，上線前仍請業主確認。
   * 網路上查無公司官網、電話、Email 或社群帳號，相關欄位維持 null。
   */
  contact: {
    phone: null as string | null,
    fax: null as string | null,
    email: null as string | null,
    /** 登記資料：公司所在地 */
    address: "新北市樹林區三俊街255巷2弄5號" as string | null,
    workshopAddress: null as string | null,
    hours: null as string | null,
    line: null as string | null,
  },

  company: {
    /** 登記資料：核准設立日期 民國 113 年 08 月 21 日（2024-08-21） */
    founded: "2024 年 8 月" as string | null,
    /** 登記資料：統一編號 */
    taxId: "00038473" as string | null,
    /** 登記資料：代表人姓名 */
    representative: "蘇孝庭" as string | null,
    /** 登記資料：資本總額 5,000,000 元 */
    capital: "新臺幣 500 萬元" as string | null,
    workshopArea: null as string | null,
    mainEquipment: null as string | null,
  },
};

/**
 * 業務範圍：依專案簡報原文整理。
 * 實際承接項目仍需業主確認。
 */
export const businessScope = [
  "鋁格柵製作與組裝",
  "鋁包板工程",
  "白鐵欄杆",
  "玻璃欄杆組裝安裝",
  "金屬加工與組裝",
  "採光罩規劃設計與安裝",
  "彩色浪板工程",
  "廠房夾層規劃與安裝",
  "鋼材二次加工",
  "金屬結構與建築組件製造",
  "電焊工程",
] as const;

export const navigation = [
  { href: "/about", zh: "關於亞鉅", en: "About" },
  { href: "/services", zh: "服務項目", en: "Services" },
  { href: "/projects", zh: "工程實績", en: "Projects" },
  { href: "/contact", zh: "聯絡我們", en: "Contact" },
] as const;
