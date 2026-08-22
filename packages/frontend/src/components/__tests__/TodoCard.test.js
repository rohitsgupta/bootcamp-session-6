import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import TodoCard from '../TodoCard';

describe('TodoCard Component', () => {
  const mockTodo = {
    id: 1,
    title: 'Test Todo',
    dueDate: '2025-12-25',
    completed: 0,
    createdAt: '2025-11-01T00:00:00Z'
  };

  const mockHandlers = {
    onToggle: jest.fn(),
    onEdit: jest.fn(),
    onDelete: jest.fn()
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render todo title and due date', () => {
    render(<TodoCard todo={mockTodo} {...mockHandlers} isLoading={false} />);
    
    expect(screen.getByText('Test Todo')).toBeInTheDocument();
    expect(screen.getByText(/December 25, 2025/)).toBeInTheDocument();
  });

  it('should render unchecked checkbox when todo is incomplete', () => {
    render(<TodoCard todo={mockTodo} {...mockHandlers} isLoading={false} />);
    
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).not.toBeChecked();
  });

  it('should render checked checkbox when todo is complete', () => {
    const completedTodo = { ...mockTodo, completed: 1 };
    render(<TodoCard todo={completedTodo} {...mockHandlers} isLoading={false} />);
    
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toBeChecked();
  });

  it('should call onToggle when checkbox is clicked', () => {
    render(<TodoCard todo={mockTodo} {...mockHandlers} isLoading={false} />);
    
    const checkbox = screen.getByRole('checkbox');
    fireEvent.click(checkbox);
    
    expect(mockHandlers.onToggle).toHaveBeenCalledWith(mockTodo.id);
  });

  it('should show edit button', () => {
    render(<TodoCard todo={mockTodo} {...mockHandlers} isLoading={false} />);
    
    const editButton = screen.getByLabelText(/Edit/);
    expect(editButton).toBeInTheDocument();
  });

  it('should show delete button', () => {
    render(<TodoCard todo={mockTodo} {...mockHandlers} isLoading={false} />);
    
    const deleteButton = screen.getByLabelText(/Delete/);
    expect(deleteButton).toBeInTheDocument();
  });

  describe('TodoCard - Overdue Status Display', () => {
    const MOCK_TODAY = new Date('2026-08-22');
    const MOCK_PAST = new Date('2026-08-15');
    const MOCK_TOMORROW = new Date('2026-08-23');
    const mockHandlers = { onToggle: jest.fn(), onEdit: jest.fn(), onDelete: jest.fn() };

    beforeEach(() => {
      jest.useFakeTimers();
      jest.setSystemTime(MOCK_TODAY);
      jest.clearAllMocks();
    });

    afterEach(() => jest.useRealTimers());

    const renderTodoCard = (todo) => render(
      <TodoCard todo={todo} {...mockHandlers} isLoading={false} />
    );

    const expectOverdueState = (isOverdue) => {
      const card = document.querySelector('.todo-card');
      const indicator = screen.queryByText('Overdue');

      if (isOverdue) {
        expect(indicator).toBeInTheDocument();
        expect(screen.getByLabelText('Overdue')).toBe(indicator);
        expect(card).toHaveClass('overdue');
      } else {
        expect(indicator).not.toBeInTheDocument();
        expect(card).not.toHaveClass('overdue');
      }
    };

    it.each([
      ['past', MOCK_PAST.toISOString(), 0, true],
      ['today', MOCK_TODAY.toISOString(), 0, false],
      ['future', MOCK_TOMORROW.toISOString(), 0, false],
      ['missing', null, 0, false],
      ['invalid', 'not-a-date', 0, false],
      ['completed past', MOCK_PAST.toISOString(), 1, false],
    ])('renders the correct observable state for a %s todo', (label, dueDate, completed, overdue) => {
      renderTodoCard({ id: 1, title: label, dueDate, completed });

      expectOverdueState(overdue);
    });

    it('preserves the overdue indicator through incomplete and completed transitions', () => {
      const { rerender } = renderTodoCard({ id: 2, title: 'Transition', dueDate: '2026-08-15', completed: 0 });
      expectOverdueState(true);

      rerender(<TodoCard todo={{ id: 2, title: 'Transition', dueDate: '2026-08-15', completed: 1 }} {...mockHandlers} isLoading={false} />);
      expectOverdueState(false);

      rerender(<TodoCard todo={{ id: 2, title: 'Transition', dueDate: '2026-08-15', completed: 0 }} {...mockHandlers} isLoading={false} />);
      expectOverdueState(true);
    });

    it.each([
      ['past', true],
      ['today', false],
      ['future', false],
    ])('recalculates when an incomplete due date changes to %s', (dateType, overdue) => {
      const dates = { past: '2026-08-15', today: '2026-08-22', future: '2026-08-23' };
      const { rerender } = renderTodoCard({ id: 3, title: 'Date transition', dueDate: '2026-08-23', completed: 0 });

      rerender(<TodoCard todo={{ id: 3, title: 'Date transition', dueDate: dates[dateType], completed: 0 }} {...mockHandlers} isLoading={false} />);
      expectOverdueState(overdue);
    });
  });
  });
