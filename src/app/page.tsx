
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
    <main className="min-h-screen bg-gray-100 p-8 text-black">
      <h1 className="text-3xl font-bold">Dashboard</h1>

      <p className="mt-2 text-gray-600">
        ChitinLoop Inventory Management System
      </p>

      <section className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.title}
            className="rounded-xl bg-white p-6 shadow"
          >
            <p className="text-gray-600">{stat.title}</p>
            <h2 className="mt-2 text-3xl font-bold">
              {stat.value}
            </h2>
          </div>
        ))}
      </section>

      <section className="mt-10 rounded-xl bg-white p-6 shadow">
        <h2 className="mb-5 text-xl font-bold">
          Recent Shell Batches
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b text-gray-600">
                <th className="p-3">Batch ID</th>
                <th className="p-3">Supplier</th>
                <th className="p-3">Weight</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>

            <tbody>
              {batches.map((batch) => (
                <tr key={batch.id} className="border-b">
                  <td className="p-3 font-medium">{batch.id}</td>
                  <td className="p-3">{batch.supplier}</td>
                  <td className="p-3">{batch.weight} kg</td>
                  <td className="p-3">{batch.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
