"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { Card } from "@/lib/types";

type KanbanCardProps = {
  card: Card;
  columnId: string;
  onDelete: () => void;
};

export function KanbanCard({ card, columnId, onDelete }: KanbanCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: card.id, data: { type: "card", columnId } });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <article
      ref={setNodeRef}
      style={style}
      data-testid={`card-${card.id}`}
      className={`group rounded-lg border border-card-border bg-white p-3 shadow-sm ${
        isDragging ? "opacity-40" : "hover:border-blue-primary/50 hover:shadow-md"
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div
          {...attributes}
          {...listeners}
          className="min-w-0 flex-1 cursor-grab active:cursor-grabbing"
        >
          <h3 className="text-sm font-semibold text-dark-navy">{card.title}</h3>
          {card.details ? (
            <p className="mt-1 text-xs leading-relaxed text-gray-text">{card.details}</p>
          ) : null}
        </div>
        <button
          type="button"
          onClick={onDelete}
          aria-label={`Delete ${card.title}`}
          className="shrink-0 rounded p-1 text-gray-text opacity-0 transition group-hover:opacity-100 hover:bg-red-50 hover:text-red-600 focus:opacity-100"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
            <path
              d="M2 4h10M5 4V2.5h4V4M5.5 11h3M4 4l.5 7h5L10 4"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </article>
  );
}
