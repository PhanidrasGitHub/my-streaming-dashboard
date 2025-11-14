interface ChartItem {
  id: number;
  title: string;
  data: number[];
}

export default function ChartCard({ chart }: { chart: ChartItem }) {
  return (
    <div className="bg-gray-900 p-5 rounded-lg border border-gray-800">
      <h3 className="text-gray-400 mb-4">{chart.title}</h3>

      {/* Placeholder chart area */}
      <div className="h-40 bg-gray-800 rounded-md flex items-center justify-center text-gray-500">
        Chart Placeholder
      </div>
    </div>
  );
}
