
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
    <main className="min-h-screen bg-gray-100 p-8 text-black">
      <h1 className="text-3xl font-bold">AI Models</h1>
      <p className="mb-8 mt-2 text-gray-700">
        View AI model versions and performance.
      </p>

      <div className="rounded-lg bg-white p-6 shadow-sm">
        <h2 className="mb-5 text-xl font-bold">Model Versions</h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b text-gray-700">
                <th className="p-3">Model ID</th>
                <th className="p-3">Name</th>
                <th className="p-3">Version</th>
                <th className="p-3">Accuracy</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>

            <tbody>
              {models.map((model) => (
                <tr key={model.id} className="border-b">
                  <td className="p-3">{model.id}</td>
                  <td className="p-3">{model.name}</td>
                  <td className="p-3">{model.version}</td>
                  <td className="p-3">{model.accuracy}</td>
                  <td className="p-3">{model.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
