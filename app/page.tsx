import AnalyticsCard from "./components/AnalyticsCard";
import ChartCard from "./components/ChartCard";
import UserTable from "./components/UserTable";
import HeroBanner from "./components/HeroBanner";
import MovieRow from "./components/MovieRow";
import { getPopularMovies } from "../lib/tmdb";

export default async function DashboardPage() {
  const analytics = [
    { id: 1, title: "Total Users", value: "1500", change: "+12% from last month" },
    { id: 2, title: "Active Users", value: "800", change: "+8% from last month" },
    { id: 3, title: "New Signups", value: "120", change: "+5% from last month" },
  ];

  const users = [
    { id: 1, name: "John Doe", email: "john@example.com", role: "Admin" },
    { id: 2, name: "Jane Smith", email: "jane@example.com", role: "User" },
    { id: 3, name: "Bob Johnson", email: "bob@example.com", role: "User" },
  ];

  const charts = [
    { id: 1, title: "Monthly Views", data: [120, 200, 150, 180, 220, 210] },
    { id: 2, title: "User Growth", data: [80, 120, 160, 200, 240, 280] },
  ];

  const movies = await getPopularMovies();

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Dashboard Overview</h1>

      {/* Hero Banner (popular movie) */}
      <HeroBanner />

      {/* Movie rows */}
      <MovieRow movies={movies} categoryTitle="Popular Now" />

      {/* Analytics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {analytics.map((stat) => (
          <AnalyticsCard key={stat.id} item={stat} />
        ))}
      </div>

      {/* Chart */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {charts.map((chart) => (
          <ChartCard key={chart.id} chart={chart} />
        ))}
      </div>

      {/* User Table */}
      <UserTable users={users} />
    </div>
  );
}
