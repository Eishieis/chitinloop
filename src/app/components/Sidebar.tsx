
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Suspense } from "react";

const links = [
  { name: "Dashboard", href: "/" },
  { name: "Approvals", href: "/approvals" },
  { name: "Suppliers", href: "/suppliers" },
  { name: "Shell Intake", href: "/intake/new" },
  { name: "Batch Details", href: "/batches/CL-001" },
  { name: "AI QA Checker", href: "/qa-checker" },
  { name: "Inventory", href: "/inventory" },
  { name: "Processing", href: "/processing" },
  { name: "Lab", href: "/lab" },
  { name: "Lot Traceability", href: "/trace/LOT-001" },
  { name: "Catalogue", href: "/catalogue" },
  { name: "Orders", href: "/orders" },
  { name: "Models", href: "/models" },
  { name: "Admin", href: "/admin" },
];

function SidebarLinks() {
  const pathname = usePathname();

  return (
    <nav className="space-y-2">
      {links.map((link) => {
        const active = pathname === link.href;

        return (
          <Link
            key={link.href}
            href={link.href}
            className={`block rounded-lg p-3 text-sm ${
              active ? "bg-green-800 font-bold" : "hover:bg-green-900"
            }`}
          >
            {link.name}
          </Link>
        );
      })}
    </nav>
  );
}

export default function Sidebar() {
  const router = useRouter();

  function handleSignOut() {
    sessionStorage.removeItem("chitinloop-demo-session");
    router.replace("/login");
  }

  return (
    <aside className="flex min-h-screen w-64 shrink-0 flex-col bg-green-950 p-5 text-white">
      <h1 className="mb-8 text-2xl font-bold">ChitinLoop</h1>

      <Suspense fallback={<p className="text-sm">Loading menu...</p>}>
        <SidebarLinks />
      </Suspense>

      <div className="mt-auto pt-6">
        <button
          onClick={handleSignOut}
          className="w-full rounded-lg bg-red-700 p-3 text-sm font-semibold hover:bg-red-800"
        >
          Sign Out
        </button>
      </div>
    </aside>
  );
}
