
const inventory = [
  { item: "Raw Lobster Shells", quantity: "1,250 kg", status: "Available" },
  { item: "Processed Shells", quantity: "450 kg", status: "Processing" },
  { item: "Chitosan", quantity: "180 kg", status: "Released" },
];

export default function InventoryPage() {
  return (
    <main className="min-h-screen bg-gray-100 p-8 text-black">
      <h1 className="text-3xl font-bold">Inventory</h1>
      <p className="mb-8 mt-2 text-gray-700">
        Monitor shell materials and chitosan inventory.
      </p>

      <div className="rounded-lg bg-white p-6 shadow-sm">
        <h2 className="mb-5 text-xl font-bold">Inventory Records</h2>

        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b text-gray-700">
              <th className="p-3">Material</th>
              <th className="p-3">Quantity</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {inventory.map((item) => (
              <tr key={item.item} className="border-b">
                <td className="p-3 font-medium">{item.item}</td>
                <td className="p-3">{item.quantity}</td>
                <td className="p-3">{item.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
