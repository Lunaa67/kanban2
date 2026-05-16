"use client";

import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import type { Board, Column as ColumnType } from "@/lib/types";
import { AddCardForm } from "./AddCardForm";
import { ColumnHeader } from "./ColumnHeader";
import { KanbanCard } from "./KanbanCard";

type ColumnProps = {
  column: ColumnType;
  board: Board;
  onRename: (title: string) => void;
  onAddCard: (title: string, details: string) => void;
  onDeleteCard: (cardId: string) => void;
};

export function Column({
  column,
  board,
  onRename,
  onAddCard,
  onDeleteCard,
}: ColumnProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: column.id,
    data: { type: "column", columnId: column.id },
  });

  const cards = column.cardIds
    .map((id) => board.cards[id])
    .filter(Boolean);

  return (
    <section
      data-testid={`column-${column.id}`}
      className={`flex w-72 shrink-0 flex-col rounded-xl border bg-column-bg shadow-sm ${
        isOver ? "border-blue-primary ring-2 ring-blue-primary/20" : "border-card-border"
      }`}
    >
      <header className="border-b border-card-border px-4 py-3">
        <ColumnHeader title={column.title} onRename={onRename} />
        <p className="mt-1 text-xs text-gray-text">{cards.length} cards</p>
      </header>
      <div
        ref={setNodeRef}
        className="flex min-h-[120px] flex-1 flex-col overflow-y-auto px-3 py-3"
      >
        <SortableContext
          items={column.cardIds}
          strategy={verticalListSortingStrategy}
        >
          <div className="flex flex-col gap-2">
            {cards.map((card) => (
              <KanbanCard
                key={card.id}
                card={card}
                columnId={column.id}
                onDelete={() => onDeleteCard(card.id)}
              />
            ))}
          </div>
        </SortableContext>
        <AddCardForm onAdd={onAddCard} />
      </div>
    </section>
  );
}
