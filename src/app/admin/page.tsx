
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
    <main className="min-h-screen bg-[#F5F0E6] p-8 text-[#173B63]">
      <h1 className="text-3xl font-bold">Administration</h1>
      <p className="mb-8 mt-2 text-[#64748B]">
        Manage system users and their roles.
      </p>

      <div className="rounded-lg bg-white p-6 shadow-sm">
        <h2 className="mb-5 text-xl font-bold">Registered Users</h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#173B63] text-white">
              <tr>
                <th className="p-3">Name</th>
                <th className="p-3">Email</th>
                <th className="p-3">Role</th>
              </tr>
            </thead>

            <tbody>
              {users.map((user) => (
                <tr key={user.id} className="border-b border-[#E8DCC5]">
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
