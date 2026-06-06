# Kanban Board Mistakes

This file lists the main mistakes in the Kanban code and what they caused.

## Mistakes in the original code

1. The HTML had one extra closing `</div>` inside the board layout.
   - This pushed `In Progress` and `Done` outside the main board section.
   - Result: the columns did not display correctly.

2. The local storage logic was hardcoded for only three columns.
   - The code used `todo`, `progress`, and `done` directly.
   - Result: new columns added later would not be saved or restored automatically.

3. The save logic used an undefined variable `col`.
   - This line was inside the add task handler, but `col` was never declared there.
   - Result: localStorage saving was broken.

4. The app only saved tasks from the To Do column.
   - `taskData[todo.id]` was the only column being serialized.
   - Result: tasks moved to other columns were not stored.

5. The page did not rebuild all columns from localStorage on load.
   - It read the saved data, but did not recreate tasks for each column.
   - Result: refreshing the page lost the visible board state.

6. Column counts were updated in a hardcoded way.
   - The code called `updateColumnCount(todo)`, `updateColumnCount(inProgress)`, and `updateColumnCount(done)` everywhere.
   - Result: future dynamic columns would not be counted automatically.

7. The script queried existing tasks too early.
   - `document.querySelectorAll('.task')` runs before new tasks are created from storage.
   - Result: drag listeners would not be attached to restored tasks unless they were created through the helper.

8. The `taskData` variable was unnecessary after the refactor.
   - It was declared but not used in the final save flow.
   - Result: extra code that can confuse maintenance.

## What was fixed

- Removed the broken extra closing tag in the HTML.
- Replaced hardcoded column handling with DOM-based column discovery.
- Added reusable helpers for creating tasks, saving tasks, and loading tasks.
- Made drag/drop updates save the current board state after moving a task.
- Made counts refresh for every `.task-column` on the page.

## Important note for future Add Column work

If you add new columns dynamically, make sure each new column:

- has class `task-column`
- has a unique `id`
- contains a `.hding ea.right` element for the count display
- gets the same drag/drop listeners attached when it is created

Without those, the new column may appear in the DOM but not behave like the existing ones.
