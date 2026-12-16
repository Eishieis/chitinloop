
const stages = [
  "Intake",
  "Graded",
  "Endorsed",
  "QA Checked",
  "Drying",
  "Demineralized",
  "Deproteinized",
  "Chitosan Lot",
];

export default function BatchDetailsPage() {
  return (
    <main className="min-h-screen bg-[#F5F0E6] p-8 text-[#173B63]">
      <h1 className="text-3xl font-bold">Batch Details</h1>
      <p className="mb-8 mt-2 text-[#64748B]">
        View batch information and processing history.
      </p>

      <div className="mb-6 rounded-lg bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-xl font-bold">Batch CL-001</h2>

        <p><strong>Supplier:</strong> Atlantic Lobster Co.</p>
        <p><strong>Weight:</strong> 125 kg</p>
        <p><strong>Collection Date:</strong> December 10, 2026</p>
        <p><strong>Status:</strong> Processing</p>
      </div>

      <div className="rounded-lg bg-white p-6 shadow-sm">
        <h2 className="mb-5 text-xl font-bold">Processing Timeline</h2>

        <div className="space-y-4">
          {stages.map((stage, index) => (
            <div key={stage} className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#173B63] text-white">
                {index + 1}
              </span>
              <p className="font-medium">{stage}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
