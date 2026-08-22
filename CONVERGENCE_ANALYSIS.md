# Convergence Analysis Report - Overdue Todo Feature

**Date**: 2026-08-22  
**Command**: `/speckit-converge`  
**Status**: ⚠️ **NOT CONVERGED** — 6 gaps identified  
**Tasks Appended**: T016-T021 (Phase 7: Convergence)

---

## Executive Summary

The `/speckit-converge` analysis compared the current codebase against specifications, plan, and existing tasks. While the core feature implementation (dateUtils, TodoCard, styling) is complete and 115 tests pass, **6 gaps prevent full convergence**:

- **1 CRITICAL**: Frontend code coverage (78.35%) below Constitution IV's 80% mandate
- **3 HIGH**: Date parsing accuracy, test assertion coverage, App-level persistence test
- **1 MEDIUM**: Root test suite exit code issue
- **1 LOW**: T015 manual validation unchecked

---

## Detailed Findings

### F1: Date Parsing UTC/Local Timezone Issue

**Severity**: 🔴 **HIGH**  
**Gap Type**: PARTIAL  
**Source**: FR-001, FR-002, FR-008a  
**File**: [packages/frontend/src/utils/dateUtils.js](packages/frontend/src/utils/dateUtils.js#L27)

**Problem**:
```javascript
// Line 27-31 in normalizeDateToLocalCalendarDate
if (typeof dueDateInput === 'string') {
  dateObj = new Date(dueDateInput); // ❌ Treats string as UTC
}
```

When a user enters a date string like `"2026-08-22"` (YYYY-MM-DD format), JavaScript's `new Date()` constructor interprets it as UTC midnight, not local calendar date. In timezone `America/Los_Angeles` (UTC-7), `"2026-08-22"` becomes **2026-08-21 5:00 PM local time** — causing incorrect overdue calculations.

**Evidence**:
- Specification FR-008a states: "...uses the user's local calendar date..."
- Specification FR-001 requires: "...before the user's local calendar date..."
- Current code does not normalize UTC strings to local dates

**Impact on Requirements**:
- FR-001: Overdue identification may be off by 1 day in non-UTC timezones
- FR-002: Today detection may be incorrect
- SC-001: 100% case coverage claimed but timezone edge case untested

**Convergence Task**: **T016** — Parse date strings as local calendar dates

---

### F2: Missing TodoCard Overdue Display Assertions

**Severity**: 🔴 **HIGH**  
**Gap Type**: PARTIAL  
**Source**: FR-005, FR-006, FR-007, SC-001, SC-003, US1/AC1-3  
**File**: [packages/frontend/src/components/__tests__/TodoCard.test.js](packages/frontend/src/components/__tests__/TodoCard.test.js#L134)

**Problem**:
While tests render components with overdue todos, they do not assert that:
- The visible "Overdue" text appears in the DOM
- The `aria-label="Overdue"` ARIA attribute exists
- The `class="overdue"` CSS class is applied
- State transitions (edit, toggle, date change) correctly update these attributes

Example: Line 134 calls `isOverdue(mockTodo)` but never asserts its return value in the rendered output.

**Evidence**:
- SC-001 requires: "Overdue status must be visibly distinct"
- SC-003 requires: "Users with visual impairments must perceive overdue status"
- FR-007 requires: "Recalculation on due-date changes must be observable"
- Tests check component render but not what appears in DOM

**Impact on Requirements**:
- SC-001: No assertion that visual indicator is rendered
- SC-003: No assertion that aria-label is present or accessible
- FR-007: Transitions tested but overdue state not re-asserted after change

**Convergence Task**: **T017** — Add observable assertions for overdue indicator, CSS class, ARIA labels, and all state transitions

---

### F3: Missing App-Level Reload/Persistence Test

**Severity**: 🔴 **HIGH**  
**Gap Type**: MISSING  
**Source**: FR-008, SC-004, T014.5  
**File**: [packages/frontend/src/__tests__/App.test.js](packages/frontend/src/__tests__/App.test.js)

**Problem**:
Task T014.5 describes an automated integration test that:
1. Renders todo list with overdue todos
2. Mocks localStorage
3. Simulates page refresh (clears and reloads from storage)
4. Verifies overdue status is correctly recalculated

However, this test has not been implemented in `App.test.js`.

**Evidence**:
- SC-004 states: "Overdue status persists after page refresh"
- T014.5 explicitly requires: "mock localStorage, render, simulate refresh, verify overdue status is recalculated"
- Specification FR-008 requires: "...after a page refresh..."
- Current test suite contains only TodoCard/TodoList component tests, no full-app reload test

**Impact on Requirements**:
- SC-004: Reload/persistence behavior not automatically tested
- FR-008: Post-refresh recalculation not verified in test suite

**Convergence Task**: **T018** — Add App-level reload/persistence integration test with localStorage mock

---

### F4: Frontend Code Coverage Below Constitution IV Threshold

**Severity**: 🔴 **CRITICAL**  
**Gap Type**: PARTIAL  
**Source**: Constitution IV (MUST: "Maintain minimum 80% code coverage")  
**Files**: All frontend code (`packages/frontend/src/`)

**Problem**:
Current coverage metrics:
```
Coverage Summary:
  Statements:   78.35% (target: 80%)
  Branches:     77.11% (target: 80%)
  Functions:    75%    (target: 75%)
  Lines:        78.35% (target: 80%)
```

**Evidence**:
- Constitution IV MUST: "Maintain minimum 80% coverage"
- Test output shows 78.35% overall coverage
- Improvement needed: ~2% (estimated 5-10 additional assertions)

**Impact on Requirements**:
- Constitution IV is a non-negotiable project principle
- Violating MUST requirements is CRITICAL severity
- Affects project governance and quality standards

**Likely Root Cause**:
- F2 (missing assertions) contributes uncovered code paths
- F3 (missing reload test) leaves App integration logic untested

**Convergence Task**: **T019** — Raise frontend coverage to ≥80% (likely satisfied by T017+T018 improvements; may need targeted additions)

---

### F5: T015 Manual Validation Unchecked

**Severity**: 🟡 **LOW**  
**Gap Type**: MISSING  
**Source**: T015, quickstart.md  
**File**: [specs/001-overdue-todo-items/tasks.md#L62](specs/001-overdue-todo-items/tasks.md#L62)

**Problem**:
Task T015 is marked incomplete `[ ]` in tasks.md. Its description:
> "Run `quickstart.md` manual validation for refresh behavior, date edits, completion toggles, and keyboard accessibility."

**Evidence**:
- T015 checkbox is unchecked: `[ ] T015`
- quickstart.md exists but has not been formally executed or documented
- No evidence of manual validation being completed or recorded

**Impact on Requirements**:
- T015 is low-priority ("optional in CI environments") per task.md notes
- All T015 scenarios are covered by automated tests (T004, T004.5, T007, T009, T009.5, T010, T011, T014.5)
- Manual testing provides UX validation but is not blocking for automated convergence

**Note**: T015 is typically executed during QA phase or before production merge, not during implementation.

**Convergence Task**: **T020** — Execute and document T015 manual validation (or formally mark as deferred to QA phase)

---

### F6: Root Test Suite Non-Zero Exit Code

**Severity**: 🟠 **MEDIUM**  
**Gap Type**: PARTIAL  
**Source**: SC-005, T014  
**File**: [packages/frontend/src/App.js#L40](packages/frontend/src/App.js#L40)

**Problem**:
When running `npm test` (root command), the test suite reports:
- ✅ 115/115 tests passing
- ✅ All suites passing
- ❌ **Exit code: 1** (failure)

Root cause: Post-teardown error logging in App.js causes test environment to report non-zero exit.

**Evidence**:
- Error message: `Invalid URL: /api/todos` appears in stderr after tests complete
- Exit code 1 despite all tests passing
- Likely source: App.js attempting API call during cleanup or test teardown

**Impact on Requirements**:
- SC-005 requires: "Preserve existing behavior" (no regressions)
- Exit code 1 signals to CI/CD that tests failed, blocking deployment
- Breaks automated test validation workflow

**Convergence Task**: **T021** — Resolve post-teardown logging, confirm clean exit code, rerun full suite

---

## Summary Table

| Task | Gap ID | Severity | Type | Requirement | Action |
|------|--------|----------|------|-------------|--------|
| T016 | F1 | HIGH | PARTIAL | FR-001, FR-008a | Fix UTC→local date parsing |
| T017 | F2 | HIGH | PARTIAL | FR-005-007, SC-001, SC-003 | Add overdue display/transition assertions |
| T018 | F3 | HIGH | MISSING | FR-008, SC-004 | Add App-level reload test |
| T019 | F4 | CRITICAL | PARTIAL | Constitution IV | Raise coverage to 80% |
| T020 | F5 | LOW | MISSING | T015 | Execute manual validation |
| T021 | F6 | MEDIUM | PARTIAL | SC-005, T014 | Resolve test exit code |

**Totals**:
- Requirements/acceptance criteria checked: 31
- Gaps found: 6
- Severity: 1 CRITICAL, 3 HIGH, 1 MEDIUM, 1 LOW
- Completed tasks (original): 17 (T001-T014.5)
- Appended convergence tasks: 6 (T016-T021)

---

## Constitution Compliance Status

| Principle | Requirement | Status |
|-----------|-------------|--------|
| I. Focused Architecture | "Define feature scope clearly" | ✅ COMPLIANT (spec.md defines 3 user stories) |
| II. Requirements Traceability | "Each requirement has passing tests" | ⚠️ PARTIAL (tests exist but assertions incomplete per F2) |
| III. Accessibility First | "ARIA labels, non-color indicators, keyboard nav" | ⚠️ PARTIAL (aria-label in code but not asserted per F2) |
| IV. Test-First Quality | "Maintain minimum 80% coverage" | ❌ VIOLATED (78.35% coverage per F4) |
| V. Simplicity Over Features | "One responsibility per module" | ✅ COMPLIANT (dateUtils, TodoCard separated) |

**Overall**: **PARTIAL COMPLIANCE** — Constitution IV violated, II/III have coverage gaps

---

## Path to Convergence

### Phase 7 Tasks (Convergence)

Implement in order (dependencies noted):

1. **T016**: Fix date string parsing (no dependencies)
   - Modify: `dateUtils.js` normalizeDateToLocalCalendarDate()
   - Add tests for timezone-aware parsing
   - Estimated impact: +2% coverage

2. **T017**: Add TodoCard display assertions (depends on T016 for correctness)
   - Modify: `TodoCard.test.js`
   - Assert visible text, aria-label, CSS class for all transitions
   - Estimated impact: +3-4% coverage

3. **T018**: Add App-level reload test (independent)
   - Modify: `App.test.js`
   - Mock localStorage, simulate reload, verify overdue recalculation
   - Estimated impact: +1-2% coverage

4. **T019**: Coverage validation (depends on T016, T017, T018)
   - After T016-T018, coverage should reach ~80%+
   - Re-run full suite: `npm test`
   - Verify coverage ≥80%

5. **T020**: T015 manual validation (independent, optional for CI)
   - Execute quickstart.md scenarios
   - Document results or defer to QA phase

6. **T021**: Fix root test exit code (depends on T019 for clean test environment)
   - Debug App.js post-teardown error
   - Ensure `npm test` exits with code 0
   - Verify root test command completes successfully

---

## Convergence Criteria

✅ **Feature is converged when**:

- [ ] All 6 convergence tasks (T016-T021) are marked complete `[x]`
- [ ] Frontend code coverage ≥ 80%
- [ ] All assertions for overdue display and transitions are present
- [ ] App-level reload test exists and passes
- [ ] Root test command exits with code 0
- [ ] Constitution IV compliance verified
- [ ] Manual validation completed (or deferred to QA)

**Next Step**: Run `/speckit-implement` to execute convergence tasks T016-T021.

---

## Files to Review

**Core Implementation** (already complete):
- ✅ [dateUtils.js](packages/frontend/src/utils/dateUtils.js) — Overdue logic
- ✅ [TodoCard.js](packages/frontend/src/components/TodoCard.js) — Display
- ✅ [App.css](packages/frontend/src/App.css) — Styling

**Test Files** (need updates):
- 🔄 [dateUtils.test.js](packages/frontend/src/utils/__tests__/dateUtils.test.js) — Add timezone tests (T016)
- 🔄 [TodoCard.test.js](packages/frontend/src/components/__tests__/TodoCard.test.js) — Add assertions (T017)
- 🔄 [App.test.js](packages/frontend/src/__tests__/App.test.js) — Add reload test (T018)

**Configuration**:
- 📋 [tasks.md](specs/001-overdue-todo-items/tasks.md) — Convergence tasks appended at line 209

---

**Status**: Ready for convergence phase implementation. Run `/speckit-implement` to complete T016-T021.
