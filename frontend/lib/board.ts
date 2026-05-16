import { useReducer } from "react";
import type { Board, Card } from "./types";
import { initialBoard } from "./dummy-data";

export type BoardAction =
  | { type: "RENAME_COLUMN"; columnId: string; title: string }
  | {
      type: "ADD_CARD";
      columnId: string;
      card: Card;
    }
  | { type: "DELETE_CARD"; columnId: string; cardId: string }
  | {
      type: "MOVE_CARD";
      cardId: string;
      fromColumnId: string;
      toColumnId: string;
      toIndex: number;
    };

function removeCardId(cardIds: string[], cardId: string): string[] {
  return cardIds.filter((id) => id !== cardId);
}

function insertAt(cardIds: string[], cardId: string, index: number): string[] {
  const next = [...cardIds];
  next.splice(index, 0, cardId);
  return next;
}

export function boardReducer(state: Board, action: BoardAction): Board {
  switch (action.type) {
    case "RENAME_COLUMN":
      return {
        ...state,
        columns: state.columns.map((col) =>
          col.id === action.columnId ? { ...col, title: action.title } : col,
        ),
      };
    case "ADD_CARD":
      return {
        ...state,
        cards: { ...state.cards, [action.card.id]: action.card },
        columns: state.columns.map((col) =>
          col.id === action.columnId
            ? { ...col, cardIds: [...col.cardIds, action.card.id] }
            : col,
        ),
      };
    case "DELETE_CARD": {
      const { [action.cardId]: _, ...cards } = state.cards;
      return {
        cards,
        columns: state.columns.map((col) =>
          col.id === action.columnId
            ? { ...col, cardIds: removeCardId(col.cardIds, action.cardId) }
            : col,
        ),
      };
    }
    case "MOVE_CARD": {
      const fromColumn = state.columns.find((c) => c.id === action.fromColumnId);
      const toColumn = state.columns.find((c) => c.id === action.toColumnId);
      if (!fromColumn || !toColumn) return state;

      const fromIds = removeCardId(fromColumn.cardIds, action.cardId);
      let toIndex = action.toIndex;

      if (action.fromColumnId === action.toColumnId) {
        const without = fromIds;
        if (toIndex > without.length) toIndex = without.length;
        return {
          ...state,
          columns: state.columns.map((col) =>
            col.id === action.fromColumnId
              ? { ...col, cardIds: insertAt(without, action.cardId, toIndex) }
              : col,
          ),
        };
      }

      const toIds = insertAt(
        removeCardId(toColumn.cardIds, action.cardId),
        action.cardId,
        Math.min(toIndex, toColumn.cardIds.length),
      );

      return {
        ...state,
        columns: state.columns.map((col) => {
          if (col.id === action.fromColumnId) return { ...col, cardIds: fromIds };
          if (col.id === action.toColumnId) return { ...col, cardIds: toIds };
          return col;
        }),
      };
    }
    default:
      return state;
  }
}

export function useBoard() {
  return useReducer(boardReducer, initialBoard);
}

export function createCard(title: string, details: string): Card {
  return {
    id: crypto.randomUUID(),
    title: title.trim(),
    details: details.trim(),
  };
}
