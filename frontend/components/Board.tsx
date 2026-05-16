"use client";

import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  closestCorners,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { useState } from "react";
import { createCard, useBoard } from "@/lib/board";
import type { Card } from "@/lib/types";
import { Column } from "./Column";

function findColumnId(
  columns: { id: string; cardIds: string[] }[],
  cardId: string,
): string | undefined {
  return columns.find((col) => col.cardIds.includes(cardId))?.id;
}

function KanbanCardPreview({ card }: { card: Card }) {
  return (
    <article className="w-64 rounded-lg border border-blue-primary bg-white p-3 shadow-lg">
      <h3 className="text-sm font-semibold text-dark-navy">{card.title}</h3>
      {card.details ? (
        <p className="mt-1 text-xs text-gray-text">{card.details}</p>
      ) : null}
    </article>
  );
}

export function Board() {
  const [board, dispatch] = useBoard();
  const [activeCard, setActiveCard] = useState<Card | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
  );

  function handleDragStart(event: DragStartEvent) {
    const card = board.cards[event.active.id as string];
    if (card) setActiveCard(card);
  }

  function handleDragEnd(event: DragEndEvent) {
    setActiveCard(null);
    const { active, over } = event;
    if (!over) return;

    const cardId = active.id as string;
    const fromColumnId =
      (active.data.current?.columnId as string) ??
      findColumnId(board.columns, cardId);
    if (!fromColumnId) return;

    let toColumnId: string;
    let toIndex: number;

    if (over.data.current?.type === "column") {
      toColumnId = over.id as string;
      const col = board.columns.find((c) => c.id === toColumnId);
      toIndex = col?.cardIds.length ?? 0;
    } else {
      toColumnId =
        (over.data.current?.columnId as string) ??
        findColumnId(board.columns, over.id as string) ??
        fromColumnId;
      const col = board.columns.find((c) => c.id === toColumnId);
      if (!col) return;
      const overIndex = col.cardIds.indexOf(over.id as string);
      toIndex = overIndex >= 0 ? overIndex : col.cardIds.length;
    }

    const fromCol = board.columns.find((c) => c.id === fromColumnId);
    const fromIndex = fromCol?.cardIds.indexOf(cardId) ?? -1;
    if (fromColumnId === toColumnId && fromIndex === toIndex) return;
    if (fromColumnId === toColumnId && fromIndex < toIndex) {
      toIndex -= 1;
    }

    dispatch({
      type: "MOVE_CARD",
      cardId,
      fromColumnId,
      toColumnId,
      toIndex,
    });
  }

  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b-4 border-accent-yellow bg-dark-navy px-6 py-5 shadow-md">
        <h1 className="text-2xl font-bold tracking-tight text-white">
          Project Board
        </h1>
        <p className="mt-1 text-sm text-blue-primary/90">
          Drag cards between columns to track progress
        </p>
      </header>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className="flex-1 overflow-x-auto p-6">
          <div className="flex gap-4">
            {board.columns.map((column) => (
                <Column
                  key={column.id}
                  column={column}
                  board={board}
                  onRename={(title) =>
                    dispatch({
                      type: "RENAME_COLUMN",
                      columnId: column.id,
                      title,
                    })
                  }
                  onAddCard={(title, details) => {
                    const card = createCard(title, details);
                    dispatch({
                      type: "ADD_CARD",
                      columnId: column.id,
                      card,
                    });
                  }}
                  onDeleteCard={(cardId) =>
                    dispatch({
                      type: "DELETE_CARD",
                      columnId: column.id,
                      cardId,
                    })
                  }
                />
              ))}
            </div>
        </div>
        <DragOverlay>
          {activeCard ? <KanbanCardPreview card={activeCard} /> : null}
        </DragOverlay>
      </DndContext>
    </div>
  );
}
