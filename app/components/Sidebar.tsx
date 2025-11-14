export default function Sidebar() {
  return (
    <aside className="w-64 h-full bg-gray-900 p-6 flex flex-col gap-6">
      <h1 className="text-xl font-bold">StreamDash</h1>

      <nav className="flex flex-col gap-4">
        <a className="text-gray-300 hover:text-white transition">Dashboard</a>
        <a className="text-gray-300 hover:text-white transition">Analytics</a>
        <a className="text-gray-300 hover:text-white transition">Revenue</a>
        <a className="text-gray-300 hover:text-white transition">Settings</a>
      </nav>
    </aside>
  );
}
