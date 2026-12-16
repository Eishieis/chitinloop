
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
    <main className="min-h-screen bg-[#F5F0E6] p-8 text-[#173B63]">
      <h1 className="text-3xl font-bold">Orders</h1>
      <p className="mb-8 mt-2 text-[#64748B]">
        Manage buyer orders and shipments.
      </p>

      <div className="rounded-lg bg-white p-6 shadow-sm">
        <h2 className="mb-5 text-xl font-bold">Order List</h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#173B63] text-white">
              <tr>
                <th className="p-3">Order ID</th>
                <th className="p-3">Buyer</th>
                <th className="p-3">Lot</th>
                <th className="p-3">Quantity</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>

            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-b border-[#E8DCC5]">
                  <td className="p-3 font-medium">{order.id}</td>
                  <td className="p-3">{order.buyer}</td>
                  <td className="p-3">{order.lot}</td>
                  <td className="p-3">{order.quantity}</td>
                  <td className="p-3">
                    <span
                      className={`rounded-[10px] px-3 py-1 text-xs font-semibold ${
                        order.status === "Received"
                          ? "bg-green-100 text-green-800"
                          : order.status === "Shipped"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
