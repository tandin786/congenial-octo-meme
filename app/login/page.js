"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Button from "../components/Button";

export default function Login() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    try {
      setLoading(true);

      const res = await fetch("/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      console.log("LOGIN RESPONSE:", data); // 🔍 debug

      if (data?.token) {
        // 🔥 SAVE TOKEN (THIS IS THE CORE FIX)
        localStorage.setItem("token", data.token);

        // 🚀 redirect to swipe
        router.push("/swipe");
      } else {
        alert(data?.error || "Login failed");
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex items-center justify-center h-screen bg-gradient-to-b from-pink-400 to-orange-300">
      <Button href="/" variant="outline" className="absolute top-5 right-5">
        ← Back
      </Button>

      <div className="bg-white p-8 rounded-3xl shadow-xl w-80 text-center hover:scale-105 transition-all duration-300">
        <h1 className="text-3xl font-bold mb-4">Welcome back 💕</h1>

        <p className="text-gray-500 mb-6">Log in to continue</p>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-3 px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-pink-400 text-black"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-4 px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-pink-400"
        />

        <button
          onClick={handleLogin}
          disabled={loading}
          className="w-full py-2 bg-pink-500 text-white rounded-lg font-semibold shadow-[0_4px_0_#be185d] hover:-translate-y-1 hover:shadow-[0_6px_0_#be185d] active:translate-y-[2px] active:shadow-[0_2px_0_#be185d] transition-all duration-150 disabled:opacity-50"
        >
          {loading ? "Logging in..." : "Login 💘"}
        </button>
      </div>
    </main>
  );
}