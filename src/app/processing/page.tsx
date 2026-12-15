
const stages = [
  { name: "Drying", batches: 8, status: "In Progress" },
  { name: "Demineralization", batches: 6, status: "In Progress" },
  { name: "Deproteinization", batches: 4, status: "Pending" },
  { name: "Chitosan Production", batches: 3, status: "Pending" },
];

export default function ProcessingPage() {
  return (
    <main className="min-h-screen bg-gray-100 p-8 text-black">
      <h1 className="text-3xl font-bold">Processing</h1>

      <p className="mb-8 mt-2 text-gray-700">
        Monitor lobster shell production stages.
      </p>

      <div className="rounded-lg bg-white p-6 shadow-sm">
        <h2 className="mb-5 text-xl font-bold">Processing Stages</h2>

        <div className="space-y-4">
          {stages.map((stage) => (
            <div
              key={stage.name}
              className="flex flex-wrap items-center justify-between gap-3 border-b p-4"
            >
              <div>
                <h3 className="font-semibold">{stage.name}</h3>
                <p className="text-sm text-gray-600">
                  {stage.batches} batches
                </p>
              </div>

              <span className="rounded-full bg-green-100 px-4 py-2 text-sm text-green-900">
                {stage.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
