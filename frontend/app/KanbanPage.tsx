"use client";

import dynamic from "next/dynamic";

const Board = dynamic(
  () => import("@/components/Board").then((mod) => mod.Board),
  {
    ssr: false,
    loading: () => (
      <div className="flex min-h-screen items-center justify-center text-gray-text">
        Loading board...
      </div>
    ),
  },
);

export function KanbanPage() {
  return <Board />;
}
