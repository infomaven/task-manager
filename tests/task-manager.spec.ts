import { test, expect } from "@playwright/test";

test.describe("Task Manager", () => {
  test("can load, add, complete, edit, and delete a task", async ({ page }) => {
    await page.goto("/");

    // Heading is visible
    await expect(page.getByRole("heading", { name: "Task Manager" })).toBeVisible();

    // Add a task
    const input = page.getByRole("textbox", { name: /add a new task/i });
    const addButton = page.getByRole("button", { name: /add task/i });

    await input.fill("Buy milk");
    await addButton.click();

    // Task appears in list
    const taskItem = page.getByRole("button", { name: /buy milk/i });
    await expect(taskItem).toBeVisible();

    // Complete the task
    const checkbox = page
      .getByRole("checkbox", { name: /mark "buy milk" as complete/i })
      .first();
    await checkbox.check();

    // Enter edit mode via Edit button
    const editButton = page.getByRole("button", { name: /edit task "buy milk"/i });
    await editButton.click();

    const editInput = page.getByRole("textbox", { name: /edit task "buy milk"/i });
    await editInput.fill("Buy oat milk");

    const saveButton = page.getByRole("button", { name: /save edited task/i });
    await saveButton.click();

    await expect(
      page.getByRole("button", { name: /edit task "buy oat milk"/i }),
    ).toBeVisible();

    // Delete the task (confirm dialog)
    page.once("dialog", (dialog) => dialog.accept());
    const deleteButton = page.getByRole("button", { name: /delete task "buy oat milk"/i });
    await deleteButton.click();

    await expect(
      page.getByRole("button", { name: /edit task "buy oat milk"/i }),
    ).not.toBeVisible();
  });
});

