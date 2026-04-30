import type { Transaction } from '@/types/transaction';

export type TrendPoint = {
    label: string;
    value: number;
};

export const getBalance = (transactions: Transaction[]) => {
    return transactions.reduce(
        (acc, tx) => (tx.type === 'income' ? acc + tx.amount : acc - tx.amount),
        0
    );
};

export const getTransactionsByCategory = (transactions: Transaction[], categoryId: string) => {
    return transactions.filter(tx => tx.categoryId === categoryId);
};

export const getRecentTransactions = (transactions: Transaction[], limit = 4) => {
    return [...transactions]
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        .slice(0, limit);
};

export const getTotalIncome = (transactions: Transaction[]) => {
    return transactions
        .filter(tx => tx.type === 'income')
        .reduce((sum, tx) => sum + tx.amount, 0);
};

export const getTotalExpenses = (transactions: Transaction[]) => {
    return transactions
        .filter(tx => tx.type === 'expense')
        .reduce((sum, tx) => sum + tx.amount, 0);
};

export const getWeeklyTrendPoints = (transactions: Transaction[]): TrendPoint[] => {
    const buckets = [0, 0, 0, 0];

    const now = new Date();
    const msPerDay = 24 * 60 * 60 * 1000;

    transactions.forEach(tx => {
        if (tx.type !== 'expense') {
            return;
        }

        const txDate = new Date(tx.date);
        const daysAgo = Math.floor((now.getTime() - txDate.getTime()) / msPerDay);

        if (daysAgo < 0 || daysAgo > 27) {
            return;
        }

        const bucketIndex = Math.min(3, Math.floor(daysAgo / 7));
        buckets[3 - bucketIndex] += tx.amount;
    });

    if (buckets.every(value => value === 0)) {
        return [
            { label: 'W1', value: 40 },
            { label: 'W2', value: 55 },
            { label: 'W3', value: 45 },
            { label: 'W4', value: 65 },
        ];
    }

    return buckets.map((value, index) => ({
        label: `W${index + 1}`,
        value,
    }));
};

