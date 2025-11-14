interface ChartItem {
  id: number;
  title: string;
  data: number[];
}

const charts: ChartItem[] = [
  { id: 1, title: "Monthly Views", data: [120, 200, 150, 180, 220, 210] },
  { id: 2, title: "User Growth", data: [80, 120, 160, 200, 240, 280] },
];

export default charts;
