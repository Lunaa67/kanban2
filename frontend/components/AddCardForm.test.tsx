import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { AddCardForm } from "./AddCardForm";

describe("AddCardForm", () => {
  it("submits title and details", async () => {
    const user = userEvent.setup();
    const onAdd = vi.fn();
    render(<AddCardForm onAdd={onAdd} />);

    await user.click(screen.getByRole("button", { name: /add card/i }));
    await user.type(screen.getByLabelText("Card title"), "Task");
    await user.type(screen.getByLabelText("Card details"), "Notes");
    await user.click(screen.getByRole("button", { name: /^add$/i }));

    expect(onAdd).toHaveBeenCalledWith("Task", "Notes");
  });
});
