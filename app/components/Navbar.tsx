export default function Navbar() {
  return (
    <header className="w-full h-16 bg-gray-900 px-6 flex items-center justify-between border-b border-gray-800">
      <h2 className="text-lg font-semibold">Dashboard</h2>

      <div className="flex items-center gap-4">
        <input
          type="text"
          placeholder="Search..."
          className="bg-gray-800 px-3 py-1.5 rounded-md text-sm outline-none border border-gray-700 focus:border-gray-500"
        />

        <div className="w-9 h-9 rounded-full bg-gray-700 flex items-center justify-center text-sm font-semibold">
          P
        </div>
      </div>
    </header>
  );
}
