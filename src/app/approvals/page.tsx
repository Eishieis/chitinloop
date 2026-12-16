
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
    <main className="min-h-screen bg-[#F5F0E6] p-8 text-[#173B63]">
      <h1 className="text-3xl font-bold">Approvals</h1>
      <p className="mb-8 mt-2 text-[#64748B]">
        Review and manage batch approval requests.
      </p>

      <div className="rounded-lg bg-white p-6 shadow-sm">
        <h2 className="mb-5 text-xl font-bold">Approval Requests</h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#173B63] text-white">
              <tr>
                <th className="p-3">Request ID</th>
                <th className="p-3">Batch</th>
                <th className="p-3">Action</th>
                <th className="p-3">Requested By</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>

            <tbody>
              {approvals.map((approval) => (
                <tr key={approval.id} className="border-b border-[#E8DCC5]">
                  <td className="p-3">{approval.id}</td>
                  <td className="p-3">{approval.batch}</td>
                  <td className="p-3">{approval.action}</td>
                  <td className="p-3">{approval.requestedBy}</td>
                  <td className="p-3">
                    <span
                      className={`rounded-[10px] px-3 py-1 text-xs font-semibold ${
                        approval.status === "Approved"
                          ? "bg-green-100 text-green-800"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {approval.status}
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
