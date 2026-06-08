import { expect, Locator, Page } from '@playwright/test';

export class TodoPage {
  readonly page: Page;
  readonly taskInput: Locator;
  readonly addButton: Locator;
  readonly allFilter: Locator;
  readonly activeFilter: Locator;
  readonly completedFilter: Locator;

  constructor(page: Page) {
    this.page = page;

    this.taskInput = page.getByPlaceholder('What needs to be done?');
    this.addButton = page.getByRole('button', { name: 'Add' });

    this.allFilter = page.getByRole('button', { name: 'All' });
    this.activeFilter = page.getByRole('button', { name: 'Active' });
    this.completedFilter = page.getByRole('button', { name: 'Completed' });
  }

  async open() {
    await this.page.goto('/');
  }

  async addTask(text: string) {
    await this.taskInput.fill(text);
    await this.addButton.click();
  }

  taskByText(text: string): Locator {
    return this.page.getByText(text, { exact: true });
  }

  taskRowByText(text: string): Locator {
    return this.page.locator('.task-content').filter({
    hasText: text,
  });
  }

  async expectTaskVisible(text: string) {
    await expect(this.taskByText(text)).toBeVisible();
  }

  async expectTaskNotVisible(text: string) {
    await expect(this.taskByText(text)).not.toBeVisible();
  }

  async completeTask(text: string) {
    const row = this.taskRowByText(text);
    await row.getByRole('checkbox').check();
  }

  async expectTaskCompleted(text: string) {
    const task = this.taskByText(text);
    await expect(task).toHaveCSS('text-decoration', /line-through/);
  }

  async deleteTask(text: string) {
    const row = this.taskRowByText(text);
    await row.getByRole('button', { name: 'Delete' }).click();
  }

  async editTask(text: string, newText: string) {
    const row = this.taskRowByText(text);

    await row.getByRole('button', { name: 'Edit' }).click();

    const editInput = row.getByRole('textbox');
    await editInput.fill(newText);

    await row.getByRole('button', { name: 'Save' }).click();
  }

  async clickAllFilter() {
    await this.allFilter.click();
  }

  async clickActiveFilter() {
    await this.activeFilter.click();
  }

  async clickCompletedFilter() {
    await this.completedFilter.click();
  }

  async expectInputEmpty() {
    await expect(this.taskInput).toHaveValue('');
  }
}