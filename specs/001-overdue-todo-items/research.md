# Research: Support for Overdue Todo Items

## Decision: Derive overdue status in the frontend at render time

**Rationale**: The status depends on the user's local calendar date and changes as the
calendar advances. Deriving it from the existing `dueDate` and `completed` fields
avoids stale persisted data and keeps the backend contract unchanged.

**Alternatives considered**:

- Persisting an `overdue` field: rejected because it would become stale at midnight
  and would require unnecessary schema and API changes.
- Computing status in the backend: rejected because server time zones do not represent
  the user's local calendar date.

## Decision: Compare normalized calendar dates, not timestamps

**Rationale**: The specification defines a due-today todo as not overdue for the whole
calendar day. A comparison based on local year, month, and day avoids time-of-day and
UTC conversion errors for date-only input values.

**Alternatives considered**:

- Comparing `Date` timestamps directly: rejected because date-only strings can be
  interpreted in UTC and produce incorrect results near local midnight.
- Comparing formatted display strings: rejected because localized text is not a
  reliable sortable representation.

## Decision: Keep the existing TodoCard boundary and add a small date utility

**Rationale**: `TodoCard` already owns due-date display and receives the complete todo
  record. A pure helper keeps date logic independently testable while the card owns
  the accessible label and visual state.

**Alternatives considered**:

- Adding overdue state to `TodoList`: rejected because the list only maps cards and
  would make presentation logic less local.
- Adding a new global state or service: rejected because overdue status is derived and
  does not need shared mutation or network access.

## Decision: Use text plus existing theme tokens for accessible distinction

**Rationale**: Visible `Overdue` text satisfies the non-color requirement, while a
  danger-color border/text treatment makes the state scannable for sighted users.
  Existing design tokens preserve light/dark theme consistency.

**Alternatives considered**:

- Color-only styling: rejected because it fails the accessibility requirement.
- A new list filter or sorting mode: rejected because filtering and advanced list
  operations are out of scope.