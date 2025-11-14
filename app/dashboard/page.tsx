import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import AnalyticsCard from "../components/AnalyticsCard";
import ChartCard from "../components/ChartCard";
import stats from "./data/stats";
import charts from "./data/charts";

export default function DashboardPage() {
  return (
    <div className="flex h-screen bg-gray-950 text-white">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <Navbar />

        <main className="p-6 grid grid-cols-4 gap-6">
          {stats.map((item) => (
            <AnalyticsCard key={item.id} item={item} />
          ))}

          <div className="col-span-4 grid grid-cols-2 gap-6">
            {charts.map((chart) => (
              <ChartCard key={chart.id} chart={chart} />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
