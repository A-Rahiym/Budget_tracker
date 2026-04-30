import type { Budget } from '@/types/budget';
import type { Category } from '@/types/category';
import type { RecurringRule } from '@/types/recurring';
import type { Transaction } from '@/types/transaction';

export const placeholderCategories: Category[] = [
    { id: 'cat-income-salary', name: 'Salary', type: 'income', isSystemCategory: true },
    { id: 'cat-expense-groceries', name: 'Groceries', type: 'expense', isSystemCategory: true },
    { id: 'cat-expense-transport', name: 'Transport', type: 'expense', isSystemCategory: true },
    { id: 'cat-expense-entertainment', name: 'Entertainment', type: 'expense', isSystemCategory: false },
];

export const placeholderBudgets: Budget[] = [
    {
        id: 'budget-groceries',
        categoryId: 'cat-expense-groceries',
        limit: 400,
        period: 'monthly',
        startDate: '2026-04-01',
    },
    {
        id: 'budget-transport',
        categoryId: 'cat-expense-transport',
        limit: 150,
        period: 'monthly',
        startDate: '2026-04-01',
    },
    {
        id: 'budget-entertainment',
        categoryId: 'cat-expense-entertainment',
        limit: 100,
        period: 'monthly',
        startDate: '2026-04-01',
    },
];

export const placeholderTransactions: Transaction[] = [
    {
        id: 'tx-salary-001',
        type: 'income',
        amount: 3200,
        categoryId: 'cat-income-salary',
        date: '2026-04-01',
        note: 'Monthly salary',
    },
    {
        id: 'tx-groceries-001',
        type: 'expense',
        amount: 84,
        categoryId: 'cat-expense-groceries',
        date: '2026-04-03',
        note: 'Weekly grocery run',
    },
    {
        id: 'tx-transport-001',
        type: 'expense',
        amount: 28,
        categoryId: 'cat-expense-transport',
        date: '2026-04-04',
        note: 'Bus pass top-up',
    },
    {
        id: 'tx-entertainment-001',
        type: 'expense',
        amount: 42,
        categoryId: 'cat-expense-entertainment',
        date: '2026-04-06',
        note: 'Movie night',
    },
];

export const placeholderRecurringRules: RecurringRule[] = [
    {
        id: 'rule-salary-monthly',
        amount: 3200,
        categoryId: 'cat-income-salary',
        frequency: 'monthly',
        lastExecuted: '2026-04-01',
    },
];