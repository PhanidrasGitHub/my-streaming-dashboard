interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

export default function UserTable({ users }: { users: User[] }) {
  return (
    <div className="bg-gray-900 p-5 rounded-lg border border-gray-800">
      <h3 className="text-gray-400 mb-4">Recent Users</h3>

      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="text-gray-400 text-sm border-b border-gray-700">
            <th className="py-2">Name</th>
            <th className="py-2">Email</th>
            <th className="py-2">Role</th>
          </tr>
        </thead>

        <tbody>
          {users.map((u) => (
            <tr
              key={u.id}
              className="border-b border-gray-800 hover:bg-gray-800/60 transition"
            >
              <td className="py-2">{u.name}</td>
              <td className="py-2 text-gray-400">{u.email}</td>
              <td className="py-2">
                <span className="px-2 py-1 rounded-md bg-indigo-600 text-xs">
                  {u.role}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
