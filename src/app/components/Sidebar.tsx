
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Suspense } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHouse,
  faClipboardCheck,
  faTruck,
  faBoxOpen,
  faLayerGroup,
  faRobot,
  faBoxesStacked,
  faIndustry,
  faFlask,
  faRoute,
  faBook,
  faShoppingCart,
  faBrain,
  faGear,
  faRightFromBracket,
} from "@fortawesome/free-solid-svg-icons";

const links = [
  { name: "Dashboard", href: "/", icon: faHouse },
  { name: "Approvals", href: "/approvals", icon: faClipboardCheck },
  { name: "Suppliers", href: "/suppliers", icon: faTruck },
  { name: "Shell Intake", href: "/intake/new", icon: faBoxOpen },
  { name: "Batch Details", href: "/batches/CL-001", icon: faLayerGroup },
  { name: "AI QA Checker", href: "/qa-checker", icon: faRobot },
  { name: "Inventory", href: "/inventory", icon: faBoxesStacked },
  { name: "Processing", href: "/processing", icon: faIndustry },
  { name: "Lab", href: "/lab", icon: faFlask },
  { name: "Lot Traceability", href: "/trace/LOT-001", icon: faRoute },
  { name: "Catalogue", href: "/catalogue", icon: faBook },
  { name: "Orders", href: "/orders", icon: faShoppingCart },
  { name: "Models", href: "/models", icon: faBrain },
  { name: "Admin", href: "/admin", icon: faGear },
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
            className={`flex items-center gap-3 rounded-lg p-3 text-sm transition ${
              active
                ? "bg-[#E8DCC5] font-bold text-[#173B63]"
                : "text-[#F5F0E6] hover:bg-[#315579]"
            }`}
          >
            <FontAwesomeIcon icon={link.icon} className="w-5" />
            {link.name}
          </Link>
        );
      })}
    </nav>
  );
}

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  if (pathname === "/login") return null;

  function handleSignOut() {
    sessionStorage.removeItem("chitinloop-demo-session");
    router.replace("/login");
  }

  return (
    <aside className="flex min-h-screen w-64 shrink-0 flex-col bg-[#173B63] p-5 text-white">
      <h1 className="mb-8 text-2xl font-bold text-[#E8DCC5]">
        ChitinLoop
      </h1>

      <Suspense fallback={<p className="text-sm">Loading menu...</p>}>
        <SidebarLinks />
      </Suspense>

      <div className="mt-auto pt-6">
        <button
          onClick={handleSignOut}
          className="flex w-full items-center justify-center gap-3 rounded-lg bg-[#315579] p-3 text-sm font-semibold text-white hover:bg-[#41698F]"
        >
          <FontAwesomeIcon icon={faRightFromBracket} />
          Sign Out
        </button>
      </div>
    </aside>
  );
}
