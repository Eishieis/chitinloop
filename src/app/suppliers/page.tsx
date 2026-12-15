
const suppliers = [
  { id: 1, name: "Atlantic Lobster Co.", location: "Nova Scotia", batches: 12 },
  { id: 2, name: "Harbour Seafood", location: "Halifax", batches: 8 },
  { id: 3, name: "North Shore Fisheries", location: "Nova Scotia", batches: 10 },
];

export default function SuppliersPage() {
  return (
    <main className="min-h-screen bg-gray-100 p-8 text-black">
      <h1 className="text-3xl font-bold">Suppliers</h1>
      <p className="mb-8 mt-2 text-gray-700">
        Manage registered lobster shell suppliers.
      </p>

      <div className="rounded-lg bg-white p-6 shadow-sm">
        <h2 className="mb-5 text-xl font-bold">Supplier List</h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b text-gray-700">
                <th className="p-3">Supplier</th>
                <th className="p-3">Location</th>
                <th className="p-3">Shell Batches</th>
              </tr>
            </thead>
            <tbody>
              {suppliers.map((supplier) => (
                <tr key={supplier.id} className="border-b">
                  <td className="p-3 font-medium">{supplier.name}</td>
                  <td className="p-3">{supplier.location}</td>
                  <td className="p-3">{supplier.batches}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
