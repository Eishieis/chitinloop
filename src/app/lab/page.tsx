
const tests = [
  { lot: "LOT-001", test: "Purity", result: "92%", status: "Passed" },
  { lot: "LOT-002", test: "Moisture", result: "8%", status: "Passed" },
  { lot: "LOT-003", test: "Purity", result: "78%", status: "Pending" },
];

export default function LabPage() {
  return (
    <main className="min-h-screen bg-[#F5F0E6] p-8 text-[#173B63]">
      <h1 className="text-3xl font-bold">Lab & Testing</h1>

      <p className="mb-8 mt-2 text-[#64748B]">
        Record and review laboratory test results.
      </p>

      <div className="rounded-lg bg-white p-6 shadow-sm">
        <h2 className="mb-5 text-xl font-bold">Laboratory Records</h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#173B63] text-white">
              <tr>
                <th className="p-3">Lot ID</th>
                <th className="p-3">Test</th>
                <th className="p-3">Result</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>

            <tbody>
              {tests.map((item) => (
                <tr key={item.lot} className="border-b border-[#E8DCC5]">
                  <td className="p-3 font-medium">{item.lot}</td>
                  <td className="p-3">{item.test}</td>
                  <td className="p-3">{item.result}</td>
                  <td className="p-3">
                    <span
                      className={`rounded-[10px] px-3 py-1 text-xs font-semibold ${
                        item.status === "Passed"
                          ? "bg-green-100 text-green-800"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {item.status}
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
