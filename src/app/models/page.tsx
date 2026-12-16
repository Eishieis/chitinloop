
const models = [
  {
    id: "MODEL-001",
    name: "Chitin Grade Classifier",
    version: "1.0",
    accuracy: "92%",
    status: "Active",
  },
  {
    id: "MODEL-002",
    name: "Chitin Grade Classifier",
    version: "0.9",
    accuracy: "87%",
    status: "Previous",
  },
];

export default function ModelsPage() {
  return (
    <main className="min-h-screen bg-[#F5F0E6] p-8 text-[#173B63]">
      <h1 className="text-3xl font-bold">AI Models</h1>
      <p className="mb-8 mt-2 text-[#64748B]">
        View AI model versions and performance.
      </p>

      <div className="rounded-lg bg-white p-6 shadow-sm">
        <h2 className="mb-5 text-xl font-bold">Model Versions</h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#173B63] text-white">
              <tr>
                <th className="p-3">Model ID</th>
                <th className="p-3">Name</th>
                <th className="p-3">Version</th>
                <th className="p-3">Accuracy</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>

            <tbody>
              {models.map((model) => (
                <tr key={model.id} className="border-b border-[#E8DCC5]">
                  <td className="p-3">{model.id}</td>
                  <td className="p-3">{model.name}</td>
                  <td className="p-3">{model.version}</td>
                  <td className="p-3">{model.accuracy}</td>
                  <td className="p-3">
                    <span
                      className={`rounded-[10px] px-3 py-1 text-xs font-semibold ${
                        model.status === "Active"
                          ? "bg-green-100 text-green-800"
                          : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {model.status}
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
