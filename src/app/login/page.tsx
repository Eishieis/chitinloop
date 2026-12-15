
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();

    // Save a temporary demo login
    sessionStorage.setItem("chitinloop-demo-session", "true");

    router.push("/");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-100 p-6 text-black">
      <div className="w-full max-w-md rounded-lg bg-white p-8 shadow-sm">
        <h1 className="mb-2 text-center text-3xl font-bold">
          ChitinLoop
        </h1>

        <p className="mb-3 text-center text-gray-600">
          Chitin Inventory Management System
        </p>

        <p className="mb-8 text-center text-sm text-green-800">
            Login
        </p>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="mb-2 block font-medium">
              Email Address
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full rounded border border-gray-300 p-3"
              required
            />
          </div>

          <div>
            <label className="mb-2 block font-medium">
              Password
            </label>

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full rounded border border-gray-300 p-3"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full rounded bg-green-800 p-3 font-semibold text-white hover:bg-green-900"
          >
            Enter
          </button>

        
        </form>
      </div>
    </main>
  );
}
