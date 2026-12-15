
const tests = [
  { lot: "LOT-001", test: "Purity", result: "92%", status: "Passed" },
  { lot: "LOT-002", test: "Moisture", result: "8%", status: "Passed" },
  { lot: "LOT-003", test: "Purity", result: "78%", status: "Pending" },
];

export default function LabPage() {
  return (
    <main className="min-h-screen bg-gray-100 p-8 text-black">
      <h1 className="text-3xl font-bold">Lab & Testing</h1>

      <p className="mb-8 mt-2 text-gray-700">
        Record and review laboratory test results.
      </p>

      <div className="rounded-lg bg-white p-6 shadow-sm">
        <h2 className="mb-5 text-xl font-bold">Laboratory Records</h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b text-gray-700">
                <th className="p-3">Lot ID</th>
                <th className="p-3">Test</th>
                <th className="p-3">Result</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>

            <tbody>
              {tests.map((item) => (
                <tr key={item.lot} className="border-b">
                  <td className="p-3 font-medium">{item.lot}</td>
                  <td className="p-3">{item.test}</td>
                  <td className="p-3">{item.result}</td>
                  <td className="p-3">{item.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
