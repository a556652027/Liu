/** 工程流程：一般金屬工程流程初稿，細節待業主確認 */
export const processSteps = [
  {
    n: "01",
    en: "Planning",
    zh: "規劃",
    text: "現場丈量與圖面確認，討論材料、工法與介面，確定尺寸與施工範圍。",
  },
  {
    n: "02",
    en: "Material Preparation",
    zh: "備料",
    text: "依圖面計算用料，準備鋁材、不鏽鋼、鋼材、玻璃與相關五金配件。",
  },
  {
    n: "03",
    en: "Fabrication",
    zh: "加工",
    text: "進行裁切、折彎、鑽孔與焊接等金屬加工作業。",
  },
  {
    n: "04",
    en: "Assembly",
    zh: "組裝",
    text: "構件預組並核對尺寸，確認接合方式與收邊細節。",
  },
  {
    n: "05",
    en: "Installation",
    zh: "安裝",
    text: "運送至現場，依施工計畫進行定位、固定與安裝。",
  },
  {
    n: "06",
    en: "Quality Inspection",
    zh: "檢查",
    text: "檢查固定、水平、收邊與表面狀況，與業主確認後完工。",
  },
] as const;
