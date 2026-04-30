import { create } from 'zustand';
import type { Transaction } from '@/types/transaction';
import type { Budget } from '@/types/budget';
import type { Category } from '@/types/category';
import type { RecurringRule } from '@/types/recurring';

import {
    placeholderBudgets,
    placeholderCategories,
    placeholderRecurringRules,
    placeholderTransactions,
} from '@/data/placeholder';

interface AppState {
    transactions: Transaction[];
    budgets: Budget[];
    categories: Category[];
    recurringRules: RecurringRule[];
    auth: { isVerified: Boolean };

    addTransaction: (t: Transaction) => void;
    addBudget: (b: Budget) => void;
    addCategory: (c: Category) => void;
    addRecurring: (r: RecurringRule) => void;
    loadPlaceholderData: () => void;
}

export const useAppStore = create<AppState>((set, get) => ({
    transactions:[],
    budgets: [],
    categories: [],
    recurringRules: [],
    auth: { isVerified: false },
    addTransaction: (tx) => {
        const currentTxs = get().transactions;

        set({ transactions: [tx, ...currentTxs] });
    },
    addBudget: (b) => {
        const currentBudgets = get().budgets;
        set({ budgets: [b, ...currentBudgets] });
    },
    addCategory: (c) => {
        const currentCategories = get().categories;
        set({ categories: [c, ...currentCategories] });
    },
    addRecurring: (r) => {
        const currentRules = get().recurringRules;
        set({ recurringRules: [r, ...currentRules] });
    },
    loadPlaceholderData: () => {
        set({
            transactions: placeholderTransactions,
            budgets: placeholderBudgets,
            categories: placeholderCategories,
            recurringRules: placeholderRecurringRules,
        });
    },
    }))