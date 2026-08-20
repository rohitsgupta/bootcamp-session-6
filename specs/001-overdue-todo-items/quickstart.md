# Quickstart: Support for Overdue Todo Items

## Prerequisites

- Node.js 16 or newer
- npm 7 or newer
- Dependencies installed from the repository root

## Automated validation

Run the focused frontend test suite:

```bash
npm test --workspace=frontend -- --runInBand
```

Expected outcome: all existing frontend tests and the new overdue determination and
display tests pass.

Run the complete repository test suite:

```bash
npm test
```

Expected outcome: frontend and backend tests pass with no regression in CRUD or
persistence behavior.

## Manual validation

1. Start the application with `npm run start`.
2. Create an incomplete todo with a due date before the browser's local calendar date.
3. Confirm the card shows a visible `Overdue` indicator and distinct danger styling.
4. Create todos due today, in the future, and without a due date; confirm none show the
   overdue indicator.
5. Mark an overdue todo complete; confirm the overdue indicator disappears.
6. Mark that todo incomplete again; confirm the overdue indicator returns.
7. Edit an overdue todo's due date to today or a future date; confirm the indicator is
   removed, then edit it back to a past date and confirm it returns.
8. Refresh the page and confirm the derived status remains correct.
9. Navigate the card with the keyboard or inspect it with assistive technology; confirm
   the overdue state is available as text or an accessible label, not color alone.

## Related artifacts

- Requirements and acceptance scenarios: [spec.md](spec.md)
- Entity and state rules: [data-model.md](data-model.md)