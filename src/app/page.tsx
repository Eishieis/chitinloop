
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const stats = [
  { title: "Suppliers", value: 5 },
  { title: "Shell Batches", value: 3 },
  { title: "Chitin/Chitosan Lots", value: 0 },
  { title: "Pending Approvals", value: 2 },
];

const batches = [
  {
    id: "CL-001",
    supplier: "Atlantic Lobster Co.",
    weight: 25,
    status: "Intake",
  },
  {
    id: "CL-002",
    supplier: "Harbour Seafood",
    weight: 30,
    status: "Graded",
  },
  {
    id: "CL-003",
    supplier: "North Shore Fisheries",
    weight: 20,
    status: "Processing",
  },
];

function getStatusStyle(status: string) {
  switch (status) {
    case "Intake":
      return "bg-blue-100 text-blue-800";
    case "Graded":
      return "bg-amber-100 text-amber-800";
    case "Processing":
      return "bg-green-100 text-green-800";
    default:
      return "bg-gray-100 text-gray-700";
  }
}

export default function Home() {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    const demoSession = sessionStorage.getItem(
      "chitinloop-demo-session"
    );

    if (!demoSession) {
      router.replace("/login");
    } else {
      setAuthorized(true);
    }
  }, [router]);

  if (!authorized) {
    return (
      <p className="p-8 text-gray-600">Loading dashboard...</p>
    );
  }

  return (
    <main className="min-h-screen bg-[#F5F0E6] p-8 text-[#173B63]">
      <h1 className="text-3xl font-bold">Dashboard</h1>

      <p className="mt-2 text-[#64748B]">
        ChitinLoop Inventory Management System
      </p>

      <section className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.title}
            className="rounded-xl border border-[#E8DCC5] bg-white p-6 shadow-sm"
          >
            <p className="text-sm font-medium text-[#64748B]">
              {stat.title}
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[#173B63]">
              {stat.value}
            </h2>
          </div>
        ))}
      </section>

      <section className="mt-10 overflow-hidden rounded-xl border border-[#E8DCC5] bg-white shadow-sm">
        <div className="border-b border-[#E8DCC5] p-6">
          <h2 className="text-xl font-bold">
            Recent Shell Batches
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Overview of recently recorded shell batches.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#E8DCC5] text-[#173B63]">
              <tr>
                <th className="p-4">Batch ID</th>
                <th className="p-4">Supplier</th>
                <th className="p-4">Weight</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>

            <tbody>
              {batches.map((batch) => (
                <tr
                  key={batch.id}
                  className="border-b border-gray-100 hover:bg-[#FAF8F3]"
                >
                  <td className="p-4 font-semibold">{batch.id}</td>
                  <td className="p-4">{batch.supplier}</td>
                  <td className="p-4">{batch.weight} kg</td>
                  <td className="p-4">
                    <span
                      className={`inline-block rounded-[10px] px-3 py-1.5 text-xs font-semibold ${getStatusStyle(batch.status)}`}
                    >
                      {batch.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
