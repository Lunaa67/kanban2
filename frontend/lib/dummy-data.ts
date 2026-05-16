import type { Board } from "./types";

export const initialBoard: Board = {
  columns: [
    { id: "backlog", title: "Backlog", cardIds: ["c1", "c2"] },
    { id: "todo", title: "To Do", cardIds: ["c3", "c4"] },
    { id: "in-progress", title: "In Progress", cardIds: ["c5", "c6"] },
    { id: "review", title: "Review", cardIds: ["c7"] },
    { id: "done", title: "Done", cardIds: ["c8", "c9"] },
  ],
  cards: {
    c1: {
      id: "c1",
      title: "Research competitors",
      details: "Review three similar Kanban tools and note UX patterns.",
    },
    c2: {
      id: "c2",
      title: "Draft user stories",
      details: "Capture add, move, and delete card flows.",
    },
    c3: {
      id: "c3",
      title: "Design board layout",
      details: "Five fixed columns with renameable headers.",
    },
    c4: {
      id: "c4",
      title: "Set up project",
      details: "Next.js app in frontend with Tailwind.",
    },
    c5: {
      id: "c5",
      title: "Build card components",
      details: "Title, details, and delete action on each card.",
    },
    c6: {
      id: "c6",
      title: "Implement drag and drop",
      details: "Move cards within and across columns.",
    },
    c7: {
      id: "c7",
      title: "Polish visual design",
      details: "Apply brand colors and spacing.",
    },
    c8: {
      id: "c8",
      title: "Write unit tests",
      details: "Cover reducer and key UI interactions.",
    },
    c9: {
      id: "c9",
      title: "Run Playwright suite",
      details: "End-to-end checks for core flows.",
    },
  },
};
