import type { Budget } from '@/types/budget';
import type { Transaction } from '@/types/transaction';

export const getBudgetProgress = (budget: Budget, transactions: Transaction[]) => {
    const spent = transactions
        .filter(
            tx =>
                tx.type === 'expense' &&
                tx.categoryId === budget.categoryId
        )
        .reduce((sum, tx) => sum + tx.amount, 0);

    const percentage = budget.limit > 0 ? (spent / budget.limit) * 100 : 0;

    return {
        spent,
        remaining: budget.limit - spent,
        percentage: Math.max(0, Math.min(100, percentage)),
    };
};