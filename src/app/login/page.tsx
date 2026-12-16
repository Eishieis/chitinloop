
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBoxesStacked } from "@fortawesome/free-solid-svg-icons";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();

    sessionStorage.setItem("chitinloop-demo-session", "true");

    router.push("/");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F5F0E6] p-6 text-[#173B63]">
      <div className="w-full max-w-md rounded-2xl border border-[#E8DCC5] bg-white p-8 shadow-lg">
        <div className="mb-6 text-center">
          <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#E8DCC5] text-[#173B63]">
            <FontAwesomeIcon icon={faBoxesStacked} className="text-3xl" />
          </div>

          <h1 className="mb-2 text-3xl font-bold">
            ChitinLoop
          </h1>

          <p className="text-sm text-[#64748B]">
            Chitin Inventory Management System
          </p>

          <p className="mt-5 font-semibold text-[#315579]">
            Login
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-semibold">
              Email Address
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full rounded-lg border border-[#D8CBB5] p-3 outline-none focus:border-[#315579] focus:ring-2 focus:ring-[#315579]/20"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Password
            </label>

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full rounded-lg border border-[#D8CBB5] p-3 outline-none focus:border-[#315579] focus:ring-2 focus:ring-[#315579]/20"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-[#173B63] p-3 font-semibold text-white transition hover:bg-[#315579]"
          >
            Enter
          </button>
        </form>
      </div>
    </main>
  );
}
