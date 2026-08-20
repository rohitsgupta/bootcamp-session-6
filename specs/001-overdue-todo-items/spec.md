# Feature Specification: Support for Overdue Todo Items

**Feature Branch**: `001-overdue-todo-items`

**Created**: 2026-08-20

**Status**: Draft

**Input**: User description: "Support for Overdue Todo Items"

## Clarifications

### Session 2026-08-20

- Q: Should overdue status use the todo user's local calendar date in the browser, rather than the backend or server calendar date? -> A: Use the user's local calendar date in the browser.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Identify overdue todos (Priority: P1)

As a todo application user, I want to quickly identify incomplete todos whose due
dates have passed so that I can prioritize my work without manually comparing dates.

**Why this priority**: Clear overdue status is the core value of this feature and
directly supports prioritization.

**Independent Test**: Create an incomplete todo with a due date before today and
verify that its overdue status and visual treatment are distinguishable from a
non-overdue todo.

**Acceptance Scenarios**:

1. **Given** an incomplete todo with a due date before today, **When** the todo list
   is displayed, **Then** the todo is identified as overdue with a distinct visual
   treatment.
2. **Given** an incomplete todo with a due date equal to today, **When** the todo list
   is displayed, **Then** the todo is not identified as overdue.
3. **Given** an incomplete todo with a due date after today, **When** the todo list is
   displayed, **Then** the todo is not identified as overdue.

---

### User Story 2 - Preserve completed todo status (Priority: P2)

As a todo application user, I want completed todos to remain non-overdue even when
their due dates have passed so that the list reflects what still needs attention.

**Why this priority**: Completion status changes the meaning of a past due date and
prevents completed work from competing with unfinished work.

**Independent Test**: Create a completed todo with a due date before today and verify
that it does not receive overdue treatment.

**Acceptance Scenarios**:

1. **Given** a completed todo with a due date before today, **When** the todo list is
   displayed, **Then** it is not identified as overdue.
2. **Given** an overdue incomplete todo, **When** the user marks it complete, **Then**
   the overdue treatment is removed from that todo.
3. **Given** a completed todo with a past due date, **When** the user marks it
   incomplete, **Then** it is identified as overdue.

---

### User Story 3 - Understand overdue status accessibly (Priority: P3)

As a todo application user, including users who rely on keyboard navigation or assistive
technology, I want overdue status communicated through more than color alone so that I
can understand which todos need attention.

**Why this priority**: The status is only useful when every supported user can perceive
and interpret it.

**Independent Test**: Navigate to an overdue todo using the keyboard and inspect its
accessible content to verify that its overdue state is available without relying on
color perception.

**Acceptance Scenarios**:

1. **Given** an overdue todo, **When** the user views or navigates to it, **Then** the
   overdue state is conveyed by text, an accessible name, or an equivalent non-color
   indicator.
2. **Given** a todo without a due date, **When** the todo list is displayed, **Then**
   no overdue status is shown and the existing todo information remains unchanged.

### Edge Cases

- A due date equal to the current calendar date is not overdue, regardless of the
  current time of day.
- A todo without a due date is never overdue.
- A completed todo with any due date, including a past due date, is never overdue.
- A todo whose due date is changed from past to current or future stops being overdue.
- A todo whose due date is changed from current or future to past becomes overdue when
  it remains incomplete.
- If the due date cannot be interpreted as a valid calendar date, the todo is not
  labeled overdue and the existing date/error handling remains in effect.
- Overdue treatment remains correct after the list is refreshed or revisited.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The system MUST determine a todo to be overdue only when it has a valid
  due date before today's calendar date and its completion status is incomplete.
- **FR-002**: The system MUST treat a due date equal to today's calendar date as not
  overdue.
- **FR-003**: The system MUST treat todos without a due date as not overdue.
- **FR-004**: The system MUST treat completed todos as not overdue regardless of their
  due date.
- **FR-005**: The system MUST display a distinct overdue treatment for each todo that
  meets the overdue determination rules.
- **FR-006**: The overdue treatment MUST communicate status through a non-color
  indicator, such as visible text or an equivalent accessible label.
- **FR-007**: The system MUST recalculate overdue treatment when a todo's completion
  status or due date changes.
- **FR-008**: The system MUST preserve overdue treatment after todos are reloaded from
  the existing todo storage.
- **FR-008a**: The system MUST compare due dates with the user's local calendar date
  when determining overdue status.
- **FR-009**: The feature MUST include automated tests covering date-boundary logic,
  completion status, missing dates, invalid dates, and overdue status display.
- **FR-010**: The feature MUST preserve existing todo creation, editing, deletion,
  persistence, theme, and list-order behavior.

### Key Entities *(include if feature involves data)*

- **Todo**: An existing task with a title, optional due date, completion status, and
  creation information.
- **Overdue Status**: A derived state indicating that an incomplete todo has a valid
  due date before today's calendar date; it is not stored as independent todo data.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: In automated verification, 100% of overdue determination cases correctly
  classify past, current, future, missing, invalid, and completed-date scenarios.
- **SC-002**: Users can identify every overdue todo in the visible list within 5 seconds
  without manually comparing its date to today's date.
- **SC-003**: 100% of overdue todos expose a non-color status indicator perceivable by
  keyboard and assistive-technology users.
- **SC-004**: Overdue status remains correct after a page refresh for 100% of persisted
  incomplete todos with valid past due dates.
- **SC-005**: Existing todo workflow tests continue to pass with no regression in
  creation, editing, completion, deletion, or persistence behavior.

## Assumptions

- Today's date is evaluated using the user's local calendar date in the browser, not an
  exact time threshold or the backend/server calendar date, so a todo due today is not
  overdue throughout that calendar day.
- Existing todo records expose an optional due date and a completion status that can be
  read when the list is displayed.
- Overdue status is derived at display and interaction time rather than persisted as a
  separate field, so it naturally stays current as the calendar date changes.
- The existing desktop-focused responsive layout and light/dark themes remain in scope;
  this feature adds status communication without introducing a new list view.
- The repository's existing automated test patterns are sufficient for the required
  logic and display coverage.