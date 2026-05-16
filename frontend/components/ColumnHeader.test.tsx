import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";

afterEach(() => cleanup());
import { ColumnHeader } from "./ColumnHeader";

describe("ColumnHeader", () => {
  it("renames on blur", async () => {
    const user = userEvent.setup();
    const onRename = vi.fn();
    render(<ColumnHeader title="Backlog" onRename={onRename} />);

    await user.click(screen.getByRole("button", { name: "Backlog" }));
    const input = screen.getByLabelText("Column title");
    await user.clear(input);
    await user.type(input, "Ideas");
    await user.tab();

    expect(onRename).toHaveBeenCalledWith("Ideas");
  });

  it("reverts empty name to previous title", async () => {
    const user = userEvent.setup();
    const onRename = vi.fn();
    render(<ColumnHeader title="Backlog" onRename={onRename} />);

    await user.click(screen.getByRole("button", { name: "Backlog" }));
    const input = screen.getByLabelText("Column title");
    await user.clear(input);
    await user.tab();

    expect(onRename).toHaveBeenCalledWith("Backlog");
  });
});
