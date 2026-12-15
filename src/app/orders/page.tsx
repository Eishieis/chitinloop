
const orders = [
  {
    id: "ORD-001",
    buyer: "Nova Materials",
    lot: "LOT-001",
    quantity: "50 kg",
    status: "Pending",
  },
  {
    id: "ORD-002",
    buyer: "GreenTech Industries",
    lot: "LOT-002",
    quantity: "75 kg",
    status: "Shipped",
  },
  {
    id: "ORD-003",
    buyer: "Atlantic Biotech",
    lot: "LOT-003",
    quantity: "30 kg",
    status: "Received",
  },
];

export default function OrdersPage() {
  return (
    <main className="min-h-screen bg-gray-100 p-8 text-black">
      <h1 className="text-3xl font-bold">Orders</h1>
      <p className="mb-8 mt-2 text-gray-700">
        Manage buyer orders and shipments.
      </p>

      <div className="rounded-lg bg-white p-6 shadow-sm">
        <h2 className="mb-5 text-xl font-bold">Order List</h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b text-gray-700">
                <th className="p-3">Order ID</th>
                <th className="p-3">Buyer</th>
                <th className="p-3">Lot</th>
                <th className="p-3">Quantity</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>

            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-b">
                  <td className="p-3 font-medium">{order.id}</td>
                  <td className="p-3">{order.buyer}</td>
                  <td className="p-3">{order.lot}</td>
                  <td className="p-3">{order.quantity}</td>
                  <td className="p-3">{order.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
