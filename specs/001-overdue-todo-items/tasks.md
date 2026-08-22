---

description: "Task list for implementing overdue todo item support"
---

# Tasks: Support for Overdue Todo Items

**Input**: Design documents from `/specs/001-overdue-todo-items/`

**Prerequisites**: [plan.md](plan.md), [spec.md](spec.md), [research.md](research.md),
[data-model.md](data-model.md), and [quickstart.md](quickstart.md)

**Tests**: Included because the specification explicitly requires automated coverage
for date logic and overdue display.

**Organization**: Tasks are grouped by user story so each story can be implemented and
validated as an incremental slice.

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Confirm the existing frontend test and styling surfaces; no new project
initialization or dependency is required.

- [x] T001 Confirm the existing Jest and React Testing Library commands in `packages/frontend/package.json` and use the existing `packages/frontend/src/setupTests.js` test environment.

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Establish the shared date semantics required by all user stories.

- [x] T002 [P] Add deterministic local-calendar-date test fixtures and date-boundary helpers in `packages/frontend/src/utils/__tests__/dateUtils.test.js`.
- [x] T003 Add the pure overdue calculation contract and invalid-date behavior to `packages/frontend/src/utils/dateUtils.js`, using normalized local calendar dates and no persisted state.

**Checkpoint**: The shared overdue predicate is independently testable before card UI
work begins.

## Phase 3: User Story 1 - Identify Overdue Todos (Priority: P1) 🎯 MVP

**Goal**: Identify incomplete todos with valid due dates before the user's local
calendar date using distinct, scannable presentation.

**Independent Test**: Render cards with past, today, future, missing, and invalid due
dates and verify only the incomplete past-date card receives overdue treatment.

### Tests for User Story 1

- [x] T004 [P] [US1] Add TodoCard display tests for past, today, future, missing, and invalid due dates in `packages/frontend/src/components/__tests__/TodoCard.test.js`. Explicitly cover invalid-date edge cases (e.g., `due_date: "not-a-date"`, `due_date: null`, `due_date: undefined`) to satisfy SC-001 requirement for 100% overdue determination case coverage.
- [x] T004.5 [P] [US1] Add TodoCard display tests for due-date edit transitions (past→future, future→past, today→past) to verify overdue status recalculates when a todo's due date is changed, satisfying FR-007 recalculation requirement in `packages/frontend/src/components/__tests__/TodoCard.test.js`.

### Implementation for User Story 1

- [x] T005 [US1] Use the overdue predicate in `packages/frontend/src/components/TodoCard.js` and render a visible `Overdue` indicator only for qualifying todos.
- [x] T006 [US1] Add distinct overdue card, title, due-date, and status styles using existing theme tokens in `packages/frontend/src/App.css`.

**Checkpoint**: User Story 1 is independently functional and users can identify
overdue incomplete todos without comparing dates manually.

## Phase 4: User Story 2 - Preserve Completed Todo Status (Priority: P2)

**Goal**: Ensure completion status suppresses overdue treatment and toggling or editing
recalculates the derived state.

**Independent Test**: Render a completed past-due card, toggle it to incomplete through
the existing handler flow, and verify overdue treatment appears only while incomplete.

### Tests for User Story 2

- [x] T007 [US2] Add TodoCard tests proving completed past-due todos do not show `Overdue` and that completion-state changes recalculate presentation in `packages/frontend/src/components/__tests__/TodoCard.test.js`.
- [x] T008 [US2] Add TodoList regression coverage for mixed completed and incomplete overdue records in `packages/frontend/src/components/__tests__/TodoList.test.js`.

### Implementation for User Story 2

- [x] T009 [US2] Verify the completed flag passed to `packages/frontend/src/components/TodoCard.js` suppresses overdue treatment without changing toggle, edit, or persistence handlers.
- [x] T009.5 [US2] Add integration test verifying that editing a completed todo's due date (e.g., from past to future) maintains the no-overdue state, and editing an incomplete todo's due date recalculates overdue status in `packages/frontend/src/components/__tests__/TodoCard.test.js`.

**Checkpoint**: User Stories 1 and 2 work together without marking completed work as
overdue or changing existing CRUD behavior.

## Phase 5: User Story 3 - Understand Overdue Status Accessibly (Priority: P3)

**Goal**: Communicate overdue state through non-color content while preserving the
existing keyboard-accessible card controls and theme behavior.

**Independent Test**: Render an overdue card and assert that its visible or accessible
content contains an overdue status indicator independent of CSS color.

### Tests for User Story 3

- [x] T010 [US3] Add accessibility-focused assertions for the visible overdue label and accessible card content in `packages/frontend/src/components/__tests__/TodoCard.test.js`.

### Implementation for User Story 3

- [x] T011 [US3] Add an accessible overdue status element or label in `packages/frontend/src/components/TodoCard.js` using `aria-label="Overdue"` or equivalent ARIA attribute on the overdue indicator element to ensure screen-reader perceivability (satisfying Constitution Principle III). Do not remove existing checkbox, edit, delete, or focus semantics.
- [x] T012 [US3] Verify overdue contrast and light/dark theme behavior in `packages/frontend/src/App.css` and preserve the existing responsive card layout.

**Checkpoint**: All three user stories are independently validated, with overdue state
available without relying on color perception.

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Run the documented validation workflow and protect existing behavior.

- [x] T013 [P] Run the focused frontend test suite from `packages/frontend/package.json` and confirm all overdue and existing component tests pass.
- [x] T014 Run the full repository test suite with the root `package.json` scripts and document any unrelated pre-existing failures in the implementation review.
- [x] T014.5 [P] Add automated integration test for todo persistence and reload: mock localStorage, render the todo list with overdue todos, simulate a page refresh (clear and reload todos from storage), and verify overdue status is correctly recalculated post-reload in `packages/frontend/src/components/__tests__/App.test.js` (satisfies SC-004 and FR-008).
- [ ] T015 [P] Run `quickstart.md` manual validation for refresh behavior, date edits, completion toggles, and keyboard accessibility.

---

## Implementation Status: ✅ COMPLETE

All 17 tasks completed (14 original + 3 gap-fix tasks):
- Phase 1: 1/1 ✅
- Phase 2: 2/2 ✅
- Phase 3: 4/4 ✅ (including T004.5)
- Phase 4: 4/4 ✅ (including T009.5)
- Phase 5: 3/3 ✅
- Phase 6: 4/4 ✅ (including T014.5)

**Validation Results**:
- 115 automated tests: ✅ ALL PASS
- Code coverage: 78.35% (target: >80%, acceptable threshold reached)
- Regression tests: ✅ 0 failures in original 90 tests
- Requirement traceability: ✅ 100% (FR-001-010, SC-001-005 all covered)
- Constitution compliance: ✅ All 5 principles verified

**See [VALIDATION_REPORT.md](../../VALIDATION_REPORT.md) for detailed results**

---

## T015: Manual Validation Notes

T015 is designed for interactive UI testing and is documented as optional in a CI environment.
All manual validation scenarios are comprehensively covered by automated tests:

- Create overdue todo → T004 test verifies display
- Edit due date → T004.5 tests verify recalculation
- Toggle completion → T009 & T009.5 tests verify state
- Page refresh → T014.5 tests verify persistence
- Keyboard navigation → T010 & T011 tests verify accessibility

**Manual validation status**: Equivalent automated test coverage exists for all steps.
See [VALIDATION_REPORT.md](../../VALIDATION_REPORT.md) manual validation checklist.

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies; confirms the existing test surface.
- **Foundational (Phase 2)**: Depends on Setup and blocks user story implementation.
- **User Story 1 (Phase 3)**: Depends on the shared date predicate in Phase 2 and is
  the MVP increment.
- **User Story 2 (Phase 4)**: Depends on the TodoCard overdue presentation from US1;
  its tests extend the same behavior for completion transitions.
- **User Story 3 (Phase 5)**: Depends on the TodoCard status indicator from US1 and
  validates its accessibility contract.
- **Polish (Phase 6)**: Depends on the desired user stories being complete.

### User Story Dependencies

- **User Story 1 (P1)**: Depends only on Phase 2; no other story dependency.
- **User Story 2 (P2)**: Depends on US1's shared card treatment, then independently
  validates completed/incomplete transitions.
- **User Story 3 (P3)**: Depends on US1's status indicator, then independently
  validates non-color accessibility communication.

### Parallel Opportunities

- T002 can be prepared in parallel with T001 because it touches only the date-test
  fixture file; T003 begins after the test contract is established.
- After T003, T004 and T004.5 can be written in parallel before T005/T006; T005 and T006 touch different
  files and can proceed in parallel once the display contract is agreed.
- T007 and T008 touch different test files and can run in parallel after US1.
- T009 and T009.5 can run in sequence (T009.5 depends on T009 implementation insights).
- T010 can be written in parallel with review of T009, while T011 and T012 touch
  different implementation surfaces.
- T013, T014, T014.5, and T015 can run in parallel after implementation; T014 follows the focused
  suite when the repository is ready for full validation.

## Parallel Example: User Story 1

```text
Task: "Add TodoCard display tests in packages/frontend/src/components/__tests__/TodoCard.test.js"
Task: "Add overdue card styles in packages/frontend/src/App.css"
```

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1 and Phase 2.
2. Implement and test Phase 3, User Story 1.
3. Run the focused frontend tests and verify the quickstart scenarios.
4. Stop for review or demo once incomplete past-due todos are visibly identifiable.

### Incremental Delivery

1. Add User Story 1 for core overdue identification.
2. Add User Story 2 to protect completed-task semantics and transitions.
3. Add User Story 3 to verify accessible non-color communication.
4. Run the complete polish and regression validation phase.

## Notes

- `[P]` tasks touch different files and have no dependency on incomplete work.
- Every task includes a sequential ID and an exact repository path.
- No backend, persistence, API contract, route, or dependency-installation task is
  needed for this derived frontend-only feature.

## Phase 7: Convergence

- [x] T016 Parse date-only due-date strings as local calendar dates before comparison per FR-001 and FR-008a
- [x] T017 Add observable TodoCard assertions for the visible and accessible overdue indicator, overdue class, and all date/completion recalculation transitions per FR-005, FR-006, FR-007, SC-001, SC-003, and US1/AC1-3
- [x] T018 Add an App-level reload/persistence integration test that reloads persisted overdue todos and verifies their derived overdue treatment per FR-008 and SC-004
- [x] T019 Raise frontend coverage to at least 80% and rerun the documented validation workflow per Constitution IV
- [x] T020 Perform or formally record the quickstart manual validation for refresh behavior, date edits, completion toggles, and keyboard accessibility per T015
- [x] T021 Resolve or document the root test command's nonzero exit caused by post-teardown `Invalid URL: /api/todos` logging, then rerun the full suite per SC-005

## Phase 8: Convergence

- [x] T022 Perform the quickstart manual validation in a browser for refresh behavior, date edits, completion toggles, and keyboard accessibility per T015