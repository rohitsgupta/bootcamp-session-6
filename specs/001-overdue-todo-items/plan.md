# Implementation Plan: Support for Overdue Todo Items

**Branch**: `001-overdue-todo-items` | **Date**: 2026-08-20 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `/specs/001-overdue-todo-items/spec.md`

**Note**: This template is filled in by the `/speckit-plan` command; its definition describes the execution workflow.

## Summary

Add a derived overdue state to the existing todo card presentation. A todo is overdue
when it has a valid due date before the user's local calendar date and is incomplete.
The state will be calculated at render time, exposed through visible non-color text and
styling, and covered by focused logic and component tests. No persisted field or API
change is required.

## Technical Context

<!--
  ACTION REQUIRED: Replace the content in this section with the technical details
  for the project. The structure here is presented in advisory capacity to guide
  the iteration process.
-->

**Language/Version**: JavaScript, React 18.2

**Primary Dependencies**: React, React Testing Library, Jest, existing CSS theme tokens

**Storage**: Existing Express API persistence; no storage change

**Testing**: Jest with React Testing Library and `@testing-library/jest-dom`

**Target Platform**: Browser-based desktop-focused React application

**Project Type**: Full-stack web application; this feature changes the frontend only

**Performance Goals**: Derive status during normal todo-card rendering with no additional
  network request or persisted computation.

**Constraints**: Use the user's local calendar date; due-today is not overdue; missing,
  invalid, and completed dates are not overdue; preserve existing todo workflows and
  themes.

**Scale/Scope**: Single-user todo list; one derived status per visible todo; no new
  route, data field, backend endpoint, or list view.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- **Focused Architecture**: PASS. The change remains in the existing frontend card
  presentation boundary and does not introduce a new cross-package abstraction.
- **Requirements Traceability**: PASS. The design maps to FR-001 through FR-010 and
  preserves existing persistence and CRUD behavior.
- **Accessible and Consistent Interface**: PASS. Overdue state uses existing theme
  tokens plus a non-color indicator and preserves keyboard-accessible controls.
- **Test-First Quality**: PASS. Date logic and card display behavior will receive
  isolated Jest/Testing Library coverage, including all specified edge cases.
- **Simplicity and Maintainability**: PASS. Overdue status remains derived state and
  avoids schema, API, or state-management complexity.

## Project Structure

### Documentation (this feature)

```text
specs/[###-feature]/
├── plan.md              # This file (/speckit-plan command output)
├── research.md          # Phase 0 output (/speckit-plan command)
├── data-model.md        # Phase 1 output (/speckit-plan command)
├── quickstart.md        # Phase 1 output (/speckit-plan command)
├── contracts/           # Phase 1 output (/speckit-plan command)
└── tasks.md             # Phase 2 output (/speckit-tasks command - NOT created by /speckit-plan)
```

### Source Code (repository root)
<!--
  ACTION REQUIRED: Replace the placeholder tree below with the concrete layout
  for this feature. Delete unused options and expand the chosen structure with
  real paths (e.g., apps/admin, packages/something). The delivered plan must
  not include Option labels.
-->

```text
packages/
├── frontend/
│   └── src/
│       ├── components/
│       │   ├── TodoCard.js
│       │   └── __tests__/TodoCard.test.js
│       └── App.css
└── backend/
  └── src/              # unchanged by this feature
```

**Structure Decision**: Keep the existing npm-workspace monorepo. Add the derived
overdue calculation at the TodoCard presentation boundary, add focused tests beside
the component, and extend the existing stylesheet with overdue state rules. The
backend and service contract remain unchanged. No `contracts/` artifact is generated
because this feature changes no external interface.

## Post-Design Constitution Check

- **Focused Architecture**: PASS. The design uses one pure date-calculation boundary,
  the existing `TodoCard` presentation component, and colocated frontend tests.
- **Requirements Traceability**: PASS. Research decisions and data rules cover every
  overdue requirement without expanding the approved scope.
- **Accessible and Consistent Interface**: PASS. The design combines visible `Overdue`
  text with existing danger theme tokens and keeps all existing controls unchanged.
- **Test-First Quality**: PASS. The quickstart names focused and full test commands;
  the planned cases cover date boundaries, completion, invalid data, and display.
- **Simplicity and Maintainability**: PASS. No backend endpoint, persistence field,
  route, filter, or global state is introduced.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| None | N/A | The design stays within the existing frontend component and test boundaries. |
