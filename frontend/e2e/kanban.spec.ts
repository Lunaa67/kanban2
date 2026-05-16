import { expect, test } from "@playwright/test";

test("loads dummy data", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Project Board" })).toBeVisible({
    timeout: 15000,
  });
  await expect(page.getByText("Research competitors")).toBeVisible();
});

test("adds a card to a column", async ({ page }) => {
  await page.goto("/");
  const column = page.getByTestId("column-backlog");
  await column.getByRole("button", { name: /add card/i }).click();
  await column.getByLabel("Card title").fill("E2E Task");
  await column.getByLabel("Card details").fill("Created in Playwright");
  await column.getByRole("button", { name: /^add$/i }).click();
  await expect(page.getByText("E2E Task")).toBeVisible();
});

test("deletes a card", async ({ page }) => {
  await page.goto("/");
  const card = page.getByTestId("card-c1");
  await card.hover();
  await card.getByRole("button", { name: /delete research competitors/i }).click();
  await expect(page.getByText("Research competitors")).not.toBeVisible();
});

test("renames a column", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Backlog" }).click();
  const input = page.getByLabel("Column title");
  await input.fill("Ideas");
  await input.press("Enter");
  await expect(page.getByRole("button", { name: "Ideas" })).toBeVisible();
});

test("drags a card to another column", async ({ page }) => {
  await page.goto("/");
  const card = page.getByTestId("card-c3");
  const targetColumn = page.getByTestId("column-done");

  const cardBox = await card.boundingBox();
  const columnBox = await targetColumn.boundingBox();
  if (!cardBox || !columnBox) throw new Error("drag targets not found");

  const startX = cardBox.x + cardBox.width / 2;
  const startY = cardBox.y + cardBox.height / 2;
  const endX = columnBox.x + columnBox.width / 2;
  const endY = columnBox.y + 120;

  await page.mouse.move(startX, startY);
  await page.mouse.down();
  await page.mouse.move(startX + 20, startY + 20, { steps: 5 });
  await page.mouse.move(endX, endY, { steps: 15 });
  await page.mouse.up();

  await expect(targetColumn.getByText("Design board layout")).toBeVisible();
});
