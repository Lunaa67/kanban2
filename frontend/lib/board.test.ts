import { describe, expect, it } from "vitest";
import { boardReducer } from "./board";
import { initialBoard } from "./dummy-data";

describe("boardReducer", () => {
  it("renames a column", () => {
    const next = boardReducer(initialBoard, {
      type: "RENAME_COLUMN",
      columnId: "todo",
      title: "Ready",
    });
    expect(next.columns.find((c) => c.id === "todo")?.title).toBe("Ready");
  });

  it("adds a card to a column", () => {
    const card = { id: "new1", title: "New", details: "Details" };
    const next = boardReducer(initialBoard, {
      type: "ADD_CARD",
      columnId: "backlog",
      card,
    });
    expect(next.cards.new1).toEqual(card);
    expect(next.columns.find((c) => c.id === "backlog")?.cardIds).toContain(
      "new1",
    );
  });

  it("deletes a card from a column", () => {
    const next = boardReducer(initialBoard, {
      type: "DELETE_CARD",
      columnId: "backlog",
      cardId: "c1",
    });
    expect(next.cards.c1).toBeUndefined();
    expect(
      next.columns.find((c) => c.id === "backlog")?.cardIds,
    ).not.toContain("c1");
  });

  it("moves a card within the same column", () => {
    const next = boardReducer(initialBoard, {
      type: "MOVE_CARD",
      cardId: "c1",
      fromColumnId: "backlog",
      toColumnId: "backlog",
      toIndex: 1,
    });
    const ids = next.columns.find((c) => c.id === "backlog")?.cardIds;
    expect(ids).toEqual(["c2", "c1"]);
  });

  it("moves a card to another column", () => {
    const next = boardReducer(initialBoard, {
      type: "MOVE_CARD",
      cardId: "c1",
      fromColumnId: "backlog",
      toColumnId: "done",
      toIndex: 0,
    });
    expect(
      next.columns.find((c) => c.id === "backlog")?.cardIds,
    ).not.toContain("c1");
    expect(next.columns.find((c) => c.id === "done")?.cardIds[0]).toBe("c1");
  });
});
