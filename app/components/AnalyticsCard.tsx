interface AnalyticsItem {
  id: number;
  title: string;
  value: string;
  change: string;
}

export default function AnalyticsCard({ item }: { item: AnalyticsItem }) {
  return (
    <div className="bg-gray-900 p-5 rounded-lg border border-gray-800 hover:border-gray-600 transition">
      <h3 className="text-gray-400 text-sm">{item.title}</h3>
      <p className="text-2xl font-bold mt-2">{item.value}</p>
      <p className="text-xs mt-1 text-green-400">{item.change}</p>
    </div>
  );
}
