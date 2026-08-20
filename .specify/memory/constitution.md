<!--
Sync Impact Report
- Version change: placeholder -> 1.0.0
- Modified principles: placeholder principles -> focused architecture; requirements traceability;
	accessible and consistent UI; test-first quality; simplicity and maintainability
- Added sections: Technical Constraints; Development Workflow and Quality Gates; Governance
- Removed sections: placeholder-only sections
- Follow-up TODOs: TODO(RATIFICATION_DATE) requires the project's original adoption date
-->

# Todo App Constitution

## Core Principles

### I. Focused Architecture
The application MUST preserve the monorepo boundary between the React frontend in
`packages/frontend/` and the Express backend in `packages/backend/`. Each module,
component, route, service, or function MUST have one well-defined responsibility,
with imports organized as external libraries, internal modules, and styles. Shared
behavior MUST be extracted into reusable utilities or components rather than copied.

Rationale: Clear boundaries and single responsibility keep the full-stack starter
understandable, testable, and easy to extend.

### II. Requirements Traceability
Every feature change MUST trace to a documented functional requirement or an approved
specification. Todo behavior MUST preserve immediate backend persistence for creation,
status changes, edits, and deletion; deletion MUST require confirmation. Work outside
the documented scope, including authentication, collaboration, advanced filtering,
bulk operations, and notifications, MUST be explicitly approved before implementation.

Rationale: A small single-user todo application benefits from a stable scope and
predictable behavior more than from speculative features.

### III. Accessible and Consistent Interface
User-facing changes MUST follow the documented design system: the single-column todo
layout, 8px spacing grid, light and dark themes, responsive constraints, and existing
color and typography tokens. All interactive elements MUST be keyboard accessible,
form labels MUST be associated with their inputs, icon controls MUST have descriptive
accessible names, focus indicators MUST remain visible, and color contrast MUST meet
WCAG AA. UI states for loading, empty data, errors, completion, and confirmation MUST
provide clear user feedback.

Rationale: Consistent visual rules and accessibility requirements make core todo
workflows usable and predictable across supported screen sizes.

### IV. Test-First Quality
New behavior and bug fixes MUST have tests that describe observable behavior. Tests MUST
prefer user-visible outcomes over implementation details, use descriptive names and
Arrange-Act-Assert structure, isolate test data and external dependencies, and keep
tests colocated with the code they cover. Changes affecting frontend-backend contracts
MUST include integration coverage. The project MUST maintain at least 80% code coverage
and MUST provide complete coverage for critical user workflows where practical.

Rationale: Behavior-focused, isolated tests document the product contract while keeping
refactoring affordable.

### V. Simplicity and Maintainability
Implementations MUST favor the simplest readable solution that satisfies the approved
requirements. Developers MUST avoid premature optimization, circular dependencies,
unnecessary props, duplicated logic, and unexplained complexity. Naming MUST be
descriptive and follow the repository conventions; production code MUST handle errors
with actionable user feedback and MUST NOT use console statements except where
explicitly justified. Lint and formatting rules MUST be followed before review.

Rationale: The project is a teaching-oriented starter template, so clarity and
maintainability are more valuable than incidental abstraction or optimization.

## Technical Constraints

- The frontend MUST use React and communicate with the backend through its API.
- The backend MUST use Node.js and Express.js with the existing persistence mechanism.
- The project MUST use npm workspaces and preserve the existing package layout.
- Todo storage remains single-user and global; no user identification or isolation is
	required unless the requirements are amended.
- Changes MUST NOT introduce database schema changes beyond basic todo storage without
	an approved specification.

## Development Workflow and Quality Gates

1. Before implementation, document the behavior and acceptance criteria in the
	 appropriate SpecKit artifact when the change is more than a trivial correction.
2. Write or update tests before or alongside implementation, then run the affected
	 package tests and the full test suite when practical.
3. Run linting and formatting checks configured by the affected package before review.
4. Reviewers MUST verify requirements traceability, accessibility, persistence behavior,
	 test coverage, and scope compliance.
5. A change is ready for merge only when its tests pass, known failures are documented,
	 and any intentional constitution exception is recorded in the review.

## Governance

This constitution is the governing quality and scope agreement for the project. It
supersedes conflicting informal practices, while framework-specific implementation
details remain in `docs/`. Amendments MUST document the reason, affected principles,
compatibility impact, and any migration or follow-up work. A reviewer MUST approve
amendments before they are merged.

Versioning follows semantic versioning: MAJOR for incompatible principle removals or
redefinitions, MINOR for new or materially expanded principles or sections, and PATCH
for clarifications and non-semantic wording changes. Each change MUST update the
version and last-amended date and MUST include a Sync Impact Report at the top of this
file. Every feature review and SpecKit planning/review step MUST check compliance with
the current version.

**Version**: 1.0.0 | **Ratified**: TODO(RATIFICATION_DATE): original adoption date is not recorded | **Last Amended**: 2026-08-20
