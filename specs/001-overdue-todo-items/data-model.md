# Data Model: Support for Overdue Todo Items

## Todo

Existing persisted entity; no schema changes.

| Field | Existing shape | Role in this feature | Rules |
|---|---|---|---|
| `id` | Numeric identifier | React list identity | Unchanged |
| `title` | Required string | Displayed todo content | Unchanged |
| `dueDate` | Optional date-only string or null | Input to derived status | Valid past local date is required for overdue; null and invalid values are not overdue |
| `completed` | Numeric completion flag | Input to derived status | Only incomplete todos can be overdue |
| `createdAt` | Creation timestamp | Existing list ordering | Unchanged |

## Overdue Status

Derived presentation state; it is not persisted or sent through the API.

```text
overdue = validDueDate
  AND dueDateCalendarDay < userLocalCalendarDay
  AND completed is false
```

The calculation treats a date equal to the user's local calendar date as not overdue,
and it treats missing or invalid dates as not overdue.

## State Transitions

- Incomplete + past due date -> overdue.
- Incomplete + today/future/missing/invalid due date -> not overdue.
- Overdue + mark complete -> not overdue.
- Completed + past due date -> not overdue.
- Completed + mark incomplete with past due date -> overdue.
- Editing the due date recalculates the derived state without changing persisted schema.