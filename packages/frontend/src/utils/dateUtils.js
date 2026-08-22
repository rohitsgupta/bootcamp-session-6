/**
 * Date utilities for overdue todo calculations
 * Uses the user's local calendar date (not server time or exact timestamps)
 */

/**
 * Get today's date in the user's local calendar (normalized to start of day)
 * @returns {Date} Today's date at 00:00:00 local time
 */
export const getTodayDate = () => {
  const today = new Date();
  return new Date(today.getFullYear(), today.getMonth(), today.getDate());
};

/**
 * Normalize a date string or Date object to local calendar date (start of day)
 * @param {string|Date|null|undefined} dueDateInput - The due date to normalize
 * @returns {Date|null} Normalized date at 00:00:00 local time, or null if invalid
 */
export const normalizeDateToLocalCalendarDate = (dueDateInput) => {
  if (!dueDateInput) {
    return null;
  }

  let dateObj;

  // Handle string dates (YYYY-MM-DD or ISO format)
  if (typeof dueDateInput === 'string') {
    const trimmed = dueDateInput.trim();
    if (!trimmed) {
      return null;
    }

    // Parse date-only values as local calendar dates; Date parses them as UTC.
    const dateOnlyMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
    const parsed = dateOnlyMatch
      ? new Date(
          Number(dateOnlyMatch[1]),
          Number(dateOnlyMatch[2]) - 1,
          Number(dateOnlyMatch[3])
        )
      : new Date(trimmed);
    if (isNaN(parsed.getTime())) {
      return null; // Invalid date string
    }

    if (dateOnlyMatch
      && (parsed.getFullYear() !== Number(dateOnlyMatch[1])
        || parsed.getMonth() !== Number(dateOnlyMatch[2]) - 1
        || parsed.getDate() !== Number(dateOnlyMatch[3]))) {
      return null;
    }

    dateObj = parsed;
  } else if (dueDateInput instanceof Date) {
    dateObj = dueDateInput;
  } else {
    return null; // Invalid input type
  }

  // Validate the date is a real date
  if (isNaN(dateObj.getTime())) {
    return null;
  }

  // Normalize to local calendar date (start of day)
  return new Date(dateObj.getFullYear(), dateObj.getMonth(), dateObj.getDate());
};

/**
 * Determine if a todo is overdue
 * A todo is overdue if:
 * 1. It has a valid due date before today's local calendar date
 * 2. It is incomplete (not completed)
 *
 * @param {Object} todo - The todo object
 * @param {string|Date|null} todo.dueDate - The due date to check
 * @param {boolean} todo.completed - Whether the todo is completed
 * @returns {boolean} True if the todo is overdue, false otherwise
 */
export const isOverdue = (todo) => {
  // Completed todos are never overdue
  if (todo.completed) {
    return false;
  }

  // Normalize the due date
  const normalizedDueDate = normalizeDateToLocalCalendarDate(todo.dueDate);

  // Invalid or missing dates are not overdue
  if (!normalizedDueDate) {
    return false;
  }

  // Get today's date for comparison
  const today = getTodayDate();

  // Overdue if due date is before today
  return normalizedDueDate < today;
};

/**
 * Check if a date equals today
 * @param {string|Date|null|undefined} dueDateInput - The date to check
 * @returns {boolean} True if the date equals today's local calendar date
 */
export const isDueToday = (dueDateInput) => {
  const normalizedDueDate = normalizeDateToLocalCalendarDate(dueDateInput);
  if (!normalizedDueDate) {
    return false;
  }

  const today = getTodayDate();
  return normalizedDueDate.getTime() === today.getTime();
};

/**
 * Check if a date is in the future (after today)
 * @param {string|Date|null|undefined} dueDateInput - The date to check
 * @returns {boolean} True if the date is after today's local calendar date
 */
export const isFuture = (dueDateInput) => {
  const normalizedDueDate = normalizeDateToLocalCalendarDate(dueDateInput);
  if (!normalizedDueDate) {
    return false;
  }

  const today = getTodayDate();
  return normalizedDueDate > today;
};
