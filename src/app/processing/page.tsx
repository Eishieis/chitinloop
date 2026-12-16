
const stages = [
  { name: "Drying", batches: 8, status: "In Progress" },
  { name: "Demineralization", batches: 6, status: "In Progress" },
  { name: "Deproteinization", batches: 4, status: "Pending" },
  { name: "Chitosan Production", batches: 3, status: "Pending" },
];

export default function ProcessingPage() {
  return (
    <main className="min-h-screen bg-[#F5F0E6] p-8 text-[#173B63]">
      <h1 className="text-3xl font-bold">Processing</h1>

      <p className="mb-8 mt-2 text-[#64748B]">
        Monitor lobster shell production stages.
      </p>

      <div className="rounded-lg bg-white p-6 shadow-sm">
        <h2 className="mb-5 text-xl font-bold">Processing Stages</h2>

        <div className="space-y-4">
          {stages.map((stage) => (
            <div
              key={stage.name}
              className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E8DCC5] p-4"
            >
              <div>
                <h3 className="font-semibold">{stage.name}</h3>
                <p className="text-sm text-[#64748B]">
                  {stage.batches} batches
                </p>
              </div>

              <span
                className={`rounded-[10px] px-4 py-2 text-sm font-semibold ${
                  stage.status === "In Progress"
                    ? "bg-blue-100 text-blue-800"
                    : "bg-amber-100 text-amber-800"
                }`}
              >
                {stage.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
