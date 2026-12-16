
const history = [
  { stage: "Shell Collection", location: "Nova Scotia", date: "December 10, 2026" },
  { stage: "Quality Grading", location: "Processing Plant", date: "December 11, 2026" },
  { stage: "Drying", location: "Processing Plant", date: "December 12, 2026" },
  { stage: "Chitosan Production", location: "Processing Plant", date: "December 13, 2026" },
  { stage: "Lot Released", location: "Laboratory", date: "December 14, 2026" },
];

export default function TracePage() {
  return (
    <main className="min-h-screen bg-[#F5F0E6] p-8 text-[#173B63]">
      <h1 className="text-3xl font-bold">Lot Traceability</h1>
      <p className="mb-8 mt-2 text-[#64748B]">
        Follow a chitosan lot from shell collection to release.
      </p>

      <div className="mb-6 rounded-lg bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold">LOT-001</h2>
        <p className="mt-2">Product: Chitosan</p>
        <p>Quantity: 50 kg</p>
        <p>Status: Released</p>
      </div>

      <div className="rounded-lg bg-white p-6 shadow-sm">
        <h2 className="mb-5 text-xl font-bold">Lot History</h2>

        <div className="space-y-5">
          {history.map((item, index) => (
            <div key={index} className="border-l-4 border-[#173B63] pl-4">
              <h3 className="font-bold">{item.stage}</h3>
              <p className="text-sm text-[#64748B]">{item.location}</p>
              <p className="text-sm text-[#64748B]">{item.date}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
