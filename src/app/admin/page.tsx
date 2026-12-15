
const users = [
  {
    id: 1,
    name: "Admin User",
    email: "admin@chitinloop.com",
    role: "Administrator",
  },
  {
    id: 2,
    name: "QA Operator",
    email: "qa@chitinloop.com",
    role: "AI QA Operator",
  },
  {
    id: 3,
    name: "Lab Technician",
    email: "lab@chitinloop.com",
    role: "Lab Technician",
  },
];

export default function AdminPage() {
  return (
    <main className="min-h-screen bg-gray-100 p-8 text-black">
      <h1 className="text-3xl font-bold">Administration</h1>
      <p className="mb-8 mt-2 text-gray-700">
        Manage system users and their roles.
      </p>

      <div className="rounded-lg bg-white p-6 shadow-sm">
        <h2 className="mb-5 text-xl font-bold">Registered Users</h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b text-gray-700">
                <th className="p-3">Name</th>
                <th className="p-3">Email</th>
                <th className="p-3">Role</th>
              </tr>
            </thead>

            <tbody>
              {users.map((user) => (
                <tr key={user.id} className="border-b">
                  <td className="p-3 font-medium">{user.name}</td>
                  <td className="p-3">{user.email}</td>
                  <td className="p-3">{user.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
