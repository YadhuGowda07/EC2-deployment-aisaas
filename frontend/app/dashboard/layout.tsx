"use client";

import Link from "next/link";
import { LayoutDashboard, MessageSquare, Upload } from "lucide-react";
import { useAuth } from "@/hooks/useAuth"; // ✅ IMPORT

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  useAuth(); // ✅ PROTECT ROUTES

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-black text-white p-5 flex flex-col justify-between">
        <div>
          <h2 className="text-xl font-bold mb-6">AI SaaS</h2>

          <nav className="flex flex-col gap-2">
            <Link
              href="/dashboard"
              className="flex items-center gap-2 p-2 rounded hover:bg-gray-800"
            >
              <LayoutDashboard size={18} />
              Dashboard
            </Link>

            <Link
              href="/dashboard/chat"
              className="flex items-center gap-2 p-2 rounded hover:bg-gray-800"
            >
              <MessageSquare size={18} />
              AI Chat
            </Link>

            <Link
              href="/dashboard/upload"
              className="flex items-center gap-2 p-2 rounded hover:bg-gray-800"
            >
              <Upload size={18} />
              Upload Docs
            </Link>
          </nav>
        </div>

        {/* 🔴 Logout Button */}
        <button
          onClick={() => {
            localStorage.removeItem("token");
            window.location.href = "/login";
          }}
          className="bg-red-500 hover:bg-red-600 p-2 rounded mt-6"
        >
          Logout
        </button>
      </aside>

      {/* Main */}
      <main className="flex-1 p-6 overflow-y-auto">{children}</main>
    </div>
  );
}