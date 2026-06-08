import { test, expect } from '@playwright/test';
import { TodoPage } from './pages/todo.page';

test.describe('Todo List', () => {
  let todoPage: TodoPage;

  test.beforeEach(async ({ page }) => {
    todoPage = new TodoPage(page);
    await todoPage.open();
  });

  test('1. Добавление новой задачи', async () => {
    const task = 'Buy chips';

    await todoPage.addTask(task);

    await todoPage.expectTaskVisible(task);
    await expect(todoPage.taskRowByText(task).getByRole('checkbox')).not.toBeChecked();
    await todoPage.expectInputEmpty();
  });

  test('2. Добавление задачи с пустым полем', async () => {
    const tasksBefore = await todoPage.page.locator('span').count();

    await todoPage.addButton.click();

    const tasksAfter = await todoPage.page.locator('span').count();
    expect(tasksAfter).toBe(tasksBefore);
  });

  test('3. Отметить задачу выполненной', async () => {
    const task = 'Complete task';

    await todoPage.addTask(task);
    await todoPage.completeTask(task);

    await expect(todoPage.taskRowByText(task).getByRole('checkbox')).toBeChecked();
    await todoPage.expectTaskCompleted(task);
  });

  test('4. Фильтр Active', async () => {
    const activeTask = 'Active task';
    const completedTask = 'Completed task';

    await todoPage.addTask(activeTask);
    await todoPage.addTask(completedTask);
    await todoPage.completeTask(completedTask);

    await todoPage.clickActiveFilter();

    await todoPage.expectTaskVisible(activeTask);
    await todoPage.expectTaskNotVisible(completedTask);
  });

  test('5. Фильтр Completed', async () => {
    const activeTask = 'Active task';
    const completedTask = 'Completed task';

    await todoPage.addTask(activeTask);
    await todoPage.addTask(completedTask);
    await todoPage.completeTask(completedTask);

    await todoPage.clickCompletedFilter();

    await todoPage.expectTaskVisible(completedTask);
    await todoPage.expectTaskNotVisible(activeTask);
  });

  test('6. Фильтр All', async () => {
    const activeTask = 'Active task';
    const completedTask = 'Completed task';

    await todoPage.addTask(activeTask);
    await todoPage.addTask(completedTask);
    await todoPage.completeTask(completedTask);

    await todoPage.clickAllFilter();

    await todoPage.expectTaskVisible(activeTask);
    await todoPage.expectTaskVisible(completedTask);
  });

  test('7. Удаление задачи', async () => {
    const task = 'Task for delete';

    await todoPage.addTask(task);
    await todoPage.deleteTask(task);

    await todoPage.expectTaskNotVisible(task);
  });

  test('8. Редактирование задачи на пустое значение', async () => {
    const task = 'Task for edit';

    await todoPage.addTask(task);
    await todoPage.editTask(task, '');

    await todoPage.expectTaskVisible(task);
  });

  test('9. Очень длинное название задачи', async () => {
    const longTask = 'A'.repeat(150);

    await todoPage.addTask(longTask);

    const taskText = todoPage.taskByText(longTask);

    await todoPage.expectTaskVisible(longTask);
    
    await expect(taskText).toHaveCSS('overflow-wrap', 'break-word');
  });
});