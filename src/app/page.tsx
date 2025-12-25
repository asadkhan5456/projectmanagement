"use client";

import dynamic from "next/dynamic";

// Dynamic import to avoid SSR issues with localStorage
const Dashboard = dynamic(
  () => import("@/components/Dashboard").then((mod) => mod.Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="h-screen flex items-center justify-center bg-background-primary">
        <div className="text-zinc-500 text-sm">Loading...</div>
      </div>
    ),
  }
);

export default function Home() {
  return <Dashboard />;
}
