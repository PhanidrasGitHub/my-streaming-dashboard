interface AnalyticsItem {
  id: number;
  title: string;
  value: string;
  change: string;
}

const stats: AnalyticsItem[] = [
  { id: 1, title: "Total Users", value: "1500", change: "+12% from last month" },
  { id: 2, title: "Active Users", value: "800", change: "+8% from last month" },
  { id: 3, title: "New Signups", value: "120", change: "+5% from last month" },
  { id: 4, title: "Revenue", value: "$15,000", change: "+25% from last month" },
];

export default stats;
