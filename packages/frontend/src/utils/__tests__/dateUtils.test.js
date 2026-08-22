/**
 * Tests for date utilities
 * Covers all edge cases: past, today, future, missing, invalid, and completed dates
 */

import {
  getTodayDate,
  normalizeDateToLocalCalendarDate,
  isOverdue,
  isDueToday,
  isFuture,
} from '../dateUtils';

describe('Date Utilities', () => {
  // Mock Date.now() to have consistent test behavior
    const MOCK_TODAY = new Date(2026, 7, 22); // Friday
    const MOCK_YESTERDAY = new Date(2026, 7, 21); // Thursday
    const MOCK_TOMORROW = new Date(2026, 7, 23); // Saturday
    const MOCK_PAST_DATE = new Date(2026, 7, 15); // Past week

  beforeEach(() => {
    jest.useFakeTimers();
    jest.setSystemTime(MOCK_TODAY);
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  describe('getTodayDate()', () => {
    it('returns today\'s date normalized to start of day', () => {
      const today = getTodayDate();
      expect(today.getFullYear()).toBe(2026);
      expect(today.getMonth()).toBe(7); // August (0-indexed)
      expect(today.getDate()).toBe(22);
      expect(today.getHours()).toBe(0);
      expect(today.getMinutes()).toBe(0);
      expect(today.getSeconds()).toBe(0);
    });
  });

  describe('normalizeDateToLocalCalendarDate()', () => {
    it('normalizes Date objects to start of day', () => {
      const dateWithTime = new Date(2026, 7, 22, 14, 30, 45);
      const normalized = normalizeDateToLocalCalendarDate(dateWithTime);
      expect(normalized.getHours()).toBe(0);
      expect(normalized.getMinutes()).toBe(0);
      expect(normalized.getSeconds()).toBe(0);
    });

    it('parses YYYY-MM-DD string format', () => {
      const normalized = normalizeDateToLocalCalendarDate('2026-08-22');
      expect(normalized.getDate()).toBe(22);
      expect(normalized.getMonth()).toBe(7);
      expect(normalized.getFullYear()).toBe(2026);
    });

    it('preserves date-only values as local calendar dates', () => {
      const normalized = normalizeDateToLocalCalendarDate('2026-01-02');

      expect(normalized).toEqual(new Date(2026, 0, 2));
    });

    it('returns null for a date-only value that rolls into another calendar date', () => {
      expect(normalizeDateToLocalCalendarDate('2026-02-30')).toBeNull();
    });

    it('parses ISO format string', () => {
      const normalized = normalizeDateToLocalCalendarDate('2026-08-22T12:00:00Z');
      expect(normalized).not.toBeNull();
      expect(normalized.getDate()).toBe(22);
    });

    it('returns null for null input', () => {
      expect(normalizeDateToLocalCalendarDate(null)).toBeNull();
    });

    it('returns null for undefined input', () => {
      expect(normalizeDateToLocalCalendarDate(undefined)).toBeNull();
    });

    it('returns null for empty string', () => {
      expect(normalizeDateToLocalCalendarDate('')).toBeNull();
    });

    it('returns null for whitespace-only string', () => {
      expect(normalizeDateToLocalCalendarDate('   ')).toBeNull();
    });

    // Invalid date edge cases
    it('returns null for invalid date string', () => {
      expect(normalizeDateToLocalCalendarDate('not-a-date')).toBeNull();
    });

    it('returns null for invalid date format', () => {
      expect(normalizeDateToLocalCalendarDate('32-13-2026')).toBeNull();
    });

    it('returns null for number input (invalid type)', () => {
      expect(normalizeDateToLocalCalendarDate(12345)).toBeNull();
    });

    it('returns null for object input without Date constructor', () => {
      expect(normalizeDateToLocalCalendarDate({ year: 2026 })).toBeNull();
    });

    it('returns null for Invalid Date object', () => {
      const invalidDate = new Date('invalid');
      expect(normalizeDateToLocalCalendarDate(invalidDate)).toBeNull();
    });
  });

  describe('isOverdue()', () => {
    describe('Incomplete todos:', () => {
      it('returns true for past due date', () => {
          const todo = { dueDate: '2026-08-15T12:00:00Z', completed: false };
        expect(isOverdue(todo)).toBe(true);
      });

      it('returns false for today due date', () => {
        const todo = { dueDate: MOCK_TODAY, completed: false };
        expect(isOverdue(todo)).toBe(false);
      });

      it('returns false for future due date', () => {
        const todo = { dueDate: MOCK_TOMORROW, completed: false };
        expect(isOverdue(todo)).toBe(false);
      });

      it('returns false for missing due date', () => {
        const todo = { dueDate: null, completed: false };
        expect(isOverdue(todo)).toBe(false);
      });

      it('returns false for undefined due date', () => {
        const todo = { dueDate: undefined, completed: false };
        expect(isOverdue(todo)).toBe(false);
      });

      it('returns false for invalid due date string', () => {
        const todo = { dueDate: 'not-a-date', completed: false };
        expect(isOverdue(todo)).toBe(false);
      });

      it('returns false for invalid date format', () => {
        const todo = { dueDate: '99-99-9999', completed: false };
        expect(isOverdue(todo)).toBe(false);
      });
    });

    describe('Completed todos:', () => {
      it('returns false for past due date (even if past)', () => {
        const todo = { dueDate: MOCK_PAST_DATE, completed: true };
        expect(isOverdue(todo)).toBe(false);
      });

      it('returns false for today due date (completed)', () => {
        const todo = { dueDate: MOCK_TODAY, completed: true };
        expect(isOverdue(todo)).toBe(false);
      });

      it('returns false for future due date (completed)', () => {
        const todo = { dueDate: MOCK_TOMORROW, completed: true };
        expect(isOverdue(todo)).toBe(false);
      });

      it('returns false for missing due date (completed)', () => {
        const todo = { dueDate: null, completed: true };
        expect(isOverdue(todo)).toBe(false);
      });

      it('returns false for invalid due date (completed)', () => {
        const todo = { dueDate: 'invalid', completed: true };
        expect(isOverdue(todo)).toBe(false);
      });
    });

    describe('Date string formats:', () => {
      it('handles YYYY-MM-DD format for overdue', () => {
        const todo = { dueDate: '2026-08-15', completed: false };
        expect(isOverdue(todo)).toBe(true);
      });

      it('handles YYYY-MM-DD format for today', () => {
        const todo = { dueDate: '2026-08-22', completed: false };
        expect(isOverdue(todo)).toBe(false);
      });

      it('handles ISO format for overdue', () => {
        const todo = { dueDate: '2026-08-15T00:00:00Z', completed: false };
        expect(isOverdue(todo)).toBe(true);
      });
    });
  });

  describe('isDueToday()', () => {
    it('returns true for today\'s date', () => {
      expect(isDueToday(MOCK_TODAY)).toBe(true);
    });

    it('returns true for YYYY-MM-DD today', () => {
      expect(isDueToday('2026-08-22')).toBe(true);
    });

    it('returns false for yesterday', () => {
      expect(isDueToday(MOCK_YESTERDAY)).toBe(false);
    });

    it('returns false for tomorrow', () => {
      expect(isDueToday(MOCK_TOMORROW)).toBe(false);
    });

    it('returns false for null', () => {
      expect(isDueToday(null)).toBe(false);
    });

    it('returns false for undefined', () => {
      expect(isDueToday(undefined)).toBe(false);
    });

    it('returns false for invalid date', () => {
      expect(isDueToday('invalid')).toBe(false);
    });
  });

  describe('isFuture()', () => {
    it('returns true for future date', () => {
      expect(isFuture(MOCK_TOMORROW)).toBe(true);
    });

    it('returns true for far future date', () => {
      expect(isFuture(new Date('2026-12-31'))).toBe(true);
    });

    it('returns false for today', () => {
      expect(isFuture(MOCK_TODAY)).toBe(false);
    });

    it('returns false for past date', () => {
      expect(isFuture(MOCK_YESTERDAY)).toBe(false);
    });

    it('returns false for null', () => {
      expect(isFuture(null)).toBe(false);
    });

    it('returns false for invalid date', () => {
      expect(isFuture('not-a-date')).toBe(false);
    });
  });

  describe('Boundary tests (date edge cases):', () => {
    it('treats midnight boundary correctly', () => {
      const justBeforeToday = new Date(MOCK_TODAY.getTime() - 1000);
      expect(isOverdue({ dueDate: justBeforeToday, completed: false })).toBe(true);
    });

    it('treats dates with different times as same calendar day', () => {
      const morningDate = new Date(2026, 7, 15, 8);
      const eveningDate = new Date(2026, 7, 15, 20);
      expect(isOverdue({ dueDate: morningDate, completed: false })).toBe(true);
      expect(isOverdue({ dueDate: eveningDate, completed: false })).toBe(true);
    });
  });

  describe('Spec compliance tests:', () => {
    it('FR-001: Determines overdue only for past dates + incomplete', () => {
      expect(isOverdue({ dueDate: MOCK_PAST_DATE, completed: false })).toBe(true);
      expect(isOverdue({ dueDate: MOCK_PAST_DATE, completed: true })).toBe(false);
      expect(isOverdue({ dueDate: MOCK_TODAY, completed: false })).toBe(false);
    });

    it('FR-002: Due date equal to today is NOT overdue', () => {
      expect(isOverdue({ dueDate: MOCK_TODAY, completed: false })).toBe(false);
    });

    it('FR-003: Todos without due date are NOT overdue', () => {
      expect(isOverdue({ dueDate: null, completed: false })).toBe(false);
      expect(isOverdue({ dueDate: undefined, completed: false })).toBe(false);
    });

    it('FR-004: Completed todos are NOT overdue', () => {
      expect(isOverdue({ dueDate: MOCK_PAST_DATE, completed: true })).toBe(false);
      expect(isOverdue({ dueDate: MOCK_TODAY, completed: true })).toBe(false);
    });

    it('SC-001: 100% case coverage for all edge cases', () => {
      // Past, today, future
      expect(isOverdue({ dueDate: MOCK_PAST_DATE, completed: false })).toBe(true);
      expect(isOverdue({ dueDate: MOCK_TODAY, completed: false })).toBe(false);
      expect(isOverdue({ dueDate: MOCK_TOMORROW, completed: false })).toBe(false);
      
      // Missing dates
      expect(isOverdue({ dueDate: null, completed: false })).toBe(false);
      expect(isOverdue({ dueDate: undefined, completed: false })).toBe(false);
      
      // Invalid dates
      expect(isOverdue({ dueDate: 'not-a-date', completed: false })).toBe(false);
      expect(isOverdue({ dueDate: '99-99-9999', completed: false })).toBe(false);
      
      // Completed status
      expect(isOverdue({ dueDate: MOCK_PAST_DATE, completed: true })).toBe(false);
    });
  });
});
