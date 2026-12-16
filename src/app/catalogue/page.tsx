
const products = [
  {
    id: "LOT-001",
    name: "Chitosan",
    quantity: "50 kg",
    purity: "92%",
    status: "Available",
  },
  {
    id: "LOT-002",
    name: "Chitosan",
    quantity: "75 kg",
    purity: "95%",
    status: "Available",
  },
  {
    id: "LOT-003",
    name: "Chitosan",
    quantity: "30 kg",
    purity: "90%",
    status: "Reserved",
  },
];

export default function CataloguePage() {
  return (
    <main className="min-h-screen bg-[#F5F0E6] p-8 text-[#173B63]">
      <h1 className="text-3xl font-bold">Product Catalogue</h1>
      <p className="mb-8 mt-2 text-[#64748B]">
        Browse available released chitosan lots.
      </p>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <div
            key={product.id}
            className="rounded-lg border border-[#E8DCC5] bg-white p-6 shadow-sm"
          >
            <h2 className="text-xl font-bold">{product.name}</h2>
            <p className="mt-3">Lot ID: {product.id}</p>
            <p>Quantity: {product.quantity}</p>
            <p>Purity: {product.purity}</p>

            <span
              className={`mt-3 inline-block rounded-[10px] px-3 py-1 text-xs font-semibold ${
                product.status === "Available"
                  ? "bg-blue-100 text-blue-800"
                  : "bg-amber-100 text-amber-800"
              }`}
            >
              {product.status}
            </span>
          </div>
        ))}
      </div>
    </main>
  );
}
