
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
    <main className="min-h-screen bg-gray-100 p-8 text-black">
      <h1 className="text-3xl font-bold">Product Catalogue</h1>
      <p className="mb-8 mt-2 text-gray-700">
        Browse available released chitosan lots.
      </p>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <div key={product.id} className="rounded-lg bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold">{product.name}</h2>
            <p className="mt-3">Lot ID: {product.id}</p>
            <p>Quantity: {product.quantity}</p>
            <p>Purity: {product.purity}</p>
            <p className="mt-3 font-semibold">{product.status}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
