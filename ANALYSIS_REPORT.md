# SpecKit Analysis Report: 001-Overdue-Todo-Items

**Analysis Date**: 2026-08-22
**Artifacts Analyzed**: `spec.md`, `plan.md`, `tasks.md`, `constitution.md`
**Branch**: `001-overdue-todo-items`

---

## Findings Summary

| Category | Count | Severity | Status |
|----------|-------|----------|--------|
| **Coverage Gaps** | 3 | MODERATE-HIGH | Requires Action |
| **Duplication** | 1 | LOW | Reference Only |
| **Ambiguity** | 2 | LOW-MODERATE | Reference Only |
| **Constitution Conflicts** | 0 | — | PASS ✓ |

---

## Detailed Findings

### 🔴 COVERAGE GAPS (High Priority)

#### **Gap 1: Invalid Date Edge Case Not Explicitly Tested**
- **Requirement**: FR-009 requires "automated tests covering date-boundary logic, completion status, **missing dates, invalid dates**, and overdue status display"
- **SC-001**: "100% of overdue determination cases correctly classify past, current, future, missing, **invalid**, and completed-date scenarios"
- **Spec Edge Case**: "If the due date cannot be interpreted as a valid calendar date, the todo is not labeled overdue and the existing date/error handling remains in effect."
- **Artifact Status**:
  - ✓ T002/T003: Date utils and edge cases (implied coverage)
  - ✓ T004: "past, today, future, missing, and invalid due dates" (mentioned in test description)
  - ❌ **Gap**: No explicit separate task for testing invalid-date handling
- **Impact**: MODERATE-HIGH — This is a mandatory SC-001 requirement but implicitly bundled with T004
- **Recommendation**: Either explicitly call out invalid-date cases in T004 description, or create T004.5 as a dedicated invalid-date test task.

**Status**: ACTIONABLE before `/speckit-implement`

---

#### **Gap 2: Due Date Change Recalculation Not Explicitly Tested**
- **Requirement**: FR-007: "The system MUST **recalculate** overdue treatment when a todo's completion status or due date changes."
- **Spec Edge Cases**:
  - "A todo whose due date is changed from past to current or future stops being overdue"
  - "A todo whose due date is changed from current or future to past becomes overdue when it remains incomplete"
- **Artifact Status**:
  - ✓ T009: "Verify the completed flag suppresses overdue treatment" (completion change ✓)
  - ❌ **Gap**: No explicit test for **due date edit** recalculation
  - ❌ **Gap**: No task covers the "edit due date" interaction flow
- **Impact**: MODERATE — Required by spec and FR-007, but may be implicitly covered by React re-render on prop change
- **Recommendation**: Add T009.5: "Test that editing a todo's due date (past→future, future→past) recalculates overdue status in `packages/frontend/src/components/__tests__/TodoCard.test.js`"

**Status**: ACTIONABLE before `/speckit-implement`

---

#### **Gap 3: Persistence Reload Only Validated Manually**
- **Requirement**: FR-008: "The system MUST **preserve** overdue treatment after todos are reloaded from the existing todo storage."
- **SC-004**: "Overdue status **remains correct after a page refresh** for 100% of persisted incomplete todos with valid past due dates"
- **Artifact Status**:
  - ❌ T015: "Run... manual validation for refresh behavior" (manual only, not automated)
  - ❌ **Gap**: No automated integration test for reload persistence
- **Impact**: MODERATE — Success criterion explicitly requires verification after reload, but only manual validation is planned
- **Recommendation**: Add T014.5: "Add automated integration test simulating page refresh/localStorage reload with overdue todos in `packages/frontend/src/components/__tests__/App.test.js` or App integration suite"

**Status**: ACTIONABLE before `/speckit-implement`

---

### 🟡 DUPLICATION (Low Priority)

#### **Duplication 1: Overdue Determination Rule Repeated Multiple Times**
- **Spec Locations**:
  - FR-001: "The system MUST determine a todo to be overdue only when it has a valid due date before today's calendar date and its completion status is incomplete."
  - Acceptance Scenario 1 (US1): Restates the same rule as acceptance criteria
  - Assumption section: "Today's date is evaluated using the user's local calendar date in the browser..."
- **Impact**: LOW — This is intentional (requirement → acceptance scenario → assumption) and provides clarity at multiple levels
- **Recommendation**: No action required. The duplication reinforces a critical safety assumption and is appropriate for spec clarity.

**Status**: NO ACTION NEEDED

---

### 🟡 AMBIGUITY (Low-Moderate Priority)

#### **Ambiguity 1: Accessible Treatment Strategy Not Specified**
- **Requirement**: FR-006: "The overdue treatment MUST communicate status through a non-color indicator, such as **visible text or an equivalent accessible label**."
- **Artifact Status**:
  - ✓ Plan: "Combines visible `Overdue` text with existing danger theme tokens"
  - ✓ T011: "Add an accessible overdue status element or label" (vague on mechanism)
  - ❌ **Missing**: No specification of ARIA attributes (aria-label, aria-live region, role, etc.)
- **Constitution Check**: Principle III (Accessible and Consistent Interface) requires "icon controls MUST have descriptive accessible names" and "form labels MUST be associated with their inputs"
- **Impact**: LOW-MODERATE — The requirement is clear (non-color + accessible), but the ARIA implementation strategy is undefined
- **Recommendation**: Add clarification to T011 or plan: "Use aria-label='Overdue' or equivalent ARIA attribute on the overdue status element to ensure screen reader users perceive the status"

**Status**: REFERENCE ONLY — Can be resolved during task implementation with minimal impact

---

#### **Ambiguity 2: "Distinct Overdue Treatment" Visual Specifics Undefined**
- **Requirement**: FR-005: "The system MUST display a **distinct** overdue treatment for each todo that meets the overdue determination rules."
- **Artifact Status**:
  - ✓ Plan: References "existing danger theme tokens"
  - ✓ SC-002: Users can identify overdue todos in 5 seconds (behavioral, not prescriptive)
  - ❌ **Missing**: Exact visual specification (icon, background color, border, badge, etc.)
- **Impact**: LOW — Implementation can proceed with "danger theme tokens" from the design system and be refined if needed
- **Recommendation**: Plan should specify the exact treatment (e.g., "Overdue text in danger color + visible Overdue badge"), or this should be resolved in `/speckit-plan` if not already done. Current plan assumes existing theme tokens are sufficient.

**Status**: REFERENCE ONLY — Can be clarified in task review or accepted as plan guidance

---

### ✅ CONSTITUTION COMPLIANCE

All five core principles are **PASS**:

| Principle | Status | Findings |
|-----------|--------|----------|
| **I. Focused Architecture** | ✓ PASS | Feature is frontend-only, confined to TodoCard component and utilities; no cross-boundary abstraction or backend API change |
| **II. Requirements Traceability** | ✓ PASS | Every requirement (FR-001 through FR-010) is mapped to spec, plan, and task phases; no out-of-scope features (auth, collab, filtering) attempted |
| **III. Accessible & Consistent Interface** | ✓ PASS | Plan commits to existing theme tokens, single-column layout, keyboard navigation, and non-color accessibility (visible text + ARIA); no new layout or responsive pattern introduced |
| **IV. Test-First Quality** | ⚠️ MINOR | Spec requires 100% edge-case coverage (SC-001); tasks bundle some cases implicitly (T004 mentions "invalid dates" but not explicitly taskified). Resolving Gap 1 above strengthens this to full PASS |
| **V. Simplicity & Maintainability** | ✓ PASS | Derived state, no persisted field, no schema change, no new route or state-management complexity; uses React render-time calculation and existing theme tokens |

---

## Recommended Actions (Before `/speckit-implement`)

### Priority: MUST FIX (Blocks Implementation)

1. **Explicitly Task Invalid Date Testing** (Resolves Gap 1)
   - **Action**: Edit `tasks.md` T004 description or create T004.5
   - **Change**: Add explicit test case for invalid date handling (e.g., `due_date: "not-a-date"`)
   - **Rationale**: SC-001 explicitly requires it; currently implicit

2. **Add Due-Date Edit Recalculation Test** (Resolves Gap 2)
   - **Action**: Edit `tasks.md` T009 description or create T009.5
   - **Change**: Add test case changing a todo's due date in both directions (past→future, future→past)
   - **Rationale**: FR-007 explicitly requires recalculation on due-date change

### Priority: SHOULD FIX (Improves Quality)

3. **Add Reload/Refresh Automated Test** (Resolves Gap 3)
   - **Action**: Create T014.5 or update T013 to include integration test
   - **Change**: Mock localStorage and simulate page refresh; verify overdue status persists
   - **Rationale**: SC-004 requires verification; manual validation alone is insufficient

4. **Clarify ARIA Implementation Strategy** (Resolves Ambiguity 1)
   - **Action**: Add implementation note to T011 or update plan
   - **Change**: Specify aria-label or ARIA live region strategy
   - **Rationale**: Constitution Principle III requires descriptive accessible names

### Priority: OPTIONAL (Reference)

5. **Confirm Visual Treatment Specification**
   - **Action**: Verify the design system's "danger theme tokens" include the exact visual treatment
   - **Change**: None needed if plan guidance is sufficient
   - **Rationale**: Low risk; existing theme tokens should suffice

---

## Conclusion

**Overall Assessment**: PROCEED WITH CONDITIONS

- **Constitution Status**: ✓ Full compliance
- **Coverage Status**: ⚠️ 3 gaps identified; 2 are critical for SC-001/FR-007/FR-008 compliance
- **Quality Status**: Most tasks are well-defined; edge-case coverage needs explicit taskification
- **Risk Level**: LOW-MODERATE; gaps are fixable with targeted task clarifications

**Next Steps**:
1. ✏️ **Edit `tasks.md`** to resolve Gaps 1, 2, and optionally Gap 3 (estimated: 5 min)
2. ✅ **Re-verify** with `/speckit-converge` after implementation (not before)
3. 🚀 **Proceed to `/speckit-implement`** once gaps are addressed

---

## Implementation Approach

Given the low-moderate risk, you have two paths:

**Path A: Conservative** (Recommended for teaching)
- Fix all 3 gaps explicitly in `tasks.md` before starting implementation
- Ensures 100% spec-to-task traceability
- Time: ~30 min planning, ~2 weeks implementation

**Path B: Pragmatic**
- Proceed with Gap 1 & 2 fixes only; handle Gap 3 (reload testing) during `/speckit-implement`
- Assumes React prop updates trigger re-renders correctly
- Time: ~10 min planning, ~2 weeks implementation
- Risk: Missing integration test for reload scenario (mitigated by T015 manual validation)

**Recommendation**: Path A for this bootcamp, to demonstrate spec-driven discipline.
