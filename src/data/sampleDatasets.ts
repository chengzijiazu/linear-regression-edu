export interface Dataset {
  name: string;
  description: string;
  xLabel: string;
  yLabel: string;
  data: Array<{ x: number; y: number; id: string }>;
}

export const sampleDatasets: Dataset[] = [
  {
    name: "气温与冰淇淋销量",
    description: "某冰淇淋店一周的销量数据",
    xLabel: "气温 (°C)",
    yLabel: "销量 (杯)",
    data: [
      { x: 15, y: 20, id: "temp-1" },
      { x: 18, y: 28, id: "temp-2" },
      { x: 22, y: 35, id: "temp-3" },
      { x: 25, y: 45, id: "temp-4" },
      { x: 28, y: 52, id: "temp-5" },
      { x: 32, y: 68, id: "temp-6" },
      { x: 35, y: 75, id: "temp-7" }
    ]
  },
  {
    name: "学习时间与考试成绩",
    description: "班级同学的学习数据",
    xLabel: "每日学习时间 (小时)",
    yLabel: "考试成绩 (分)",
    data: [
      { x: 1, y: 65, id: "study-1" },
      { x: 2, y: 70, id: "study-2" },
      { x: 3, y: 75, id: "study-3" },
      { x: 4, y: 82, id: "study-4" },
      { x: 5, y: 87, id: "study-5" },
      { x: 6, y: 92, id: "study-6" },
      { x: 7, y: 95, id: "study-7" }
    ]
  },
  {
    name: "身高与体重",
    description: "青少年身高体重关系",
    xLabel: "身高 (cm)",
    yLabel: "体重 (kg)",
    data: [
      { x: 150, y: 42, id: "height-1" },
      { x: 155, y: 45, id: "height-2" },
      { x: 160, y: 48, id: "height-3" },
      { x: 165, y: 52, id: "height-4" },
      { x: 170, y: 55, id: "height-5" },
      { x: 175, y: 60, id: "height-6" },
      { x: 180, y: 65, id: "height-7" }
    ]
  },
  {
    name: "广告支出与销售额",
    description: "公司营销数据分析",
    xLabel: "广告支出 (万元)",
    yLabel: "销售额 (万元)",
    data: [
      { x: 5, y: 25, id: "ad-1" },
      { x: 8, y: 32, id: "ad-2" },
      { x: 12, y: 38, id: "ad-3" },
      { x: 15, y: 45, id: "ad-4" },
      { x: 20, y: 52, id: "ad-5" },
      { x: 25, y: 60, id: "ad-6" },
      { x: 30, y: 68, id: "ad-7" }
    ]
  }
];

export const getRandomDataset = (): Dataset => {
  const randomIndex = Math.floor(Math.random() * sampleDatasets.length);
  return sampleDatasets[randomIndex];
};