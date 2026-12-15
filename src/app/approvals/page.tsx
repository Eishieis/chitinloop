
const approvals = [
  {
    id: "APR-001",
    batch: "CL-001",
    action: "Shell Grading",
    requestedBy: "Harvester",
    status: "Pending",
  },
  {
    id: "APR-002",
    batch: "CL-002",
    action: "Quality Check",
    requestedBy: "QA Operator",
    status: "Pending",
  },
  {
    id: "APR-003",
    batch: "CL-003",
    action: "Processing",
    requestedBy: "Process Technician",
    status: "Approved",
  },
];

export default function ApprovalsPage() {
  return (
    <main className="min-h-screen bg-gray-100 p-8 text-black">
      <h1 className="text-3xl font-bold">Approvals</h1>
      <p className="mb-8 mt-2 text-gray-700">
        Review and manage batch approval requests.
      </p>

      <div className="rounded-lg bg-white p-6 shadow-sm">
        <h2 className="mb-5 text-xl font-bold">Approval Requests</h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b text-gray-700">
                <th className="p-3">Request ID</th>
                <th className="p-3">Batch</th>
                <th className="p-3">Action</th>
                <th className="p-3">Requested By</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>

            <tbody>
              {approvals.map((approval) => (
                <tr key={approval.id} className="border-b">
                  <td className="p-3">{approval.id}</td>
                  <td className="p-3">{approval.batch}</td>
                  <td className="p-3">{approval.action}</td>
                  <td className="p-3">{approval.requestedBy}</td>
                  <td className="p-3">{approval.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
