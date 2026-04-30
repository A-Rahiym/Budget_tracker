import { getBudgetProgress } from '@/entities/budget/selector';
import {
  getBalance,
  getRecentTransactions,
  getTotalExpenses,
  getTotalIncome,
  getWeeklyTrendPoints,
} from '@/entities/transaction/selector';

import { useAppStore } from '@/store/AppStore';

export type OverviewBudgetCard = {
  id: string;
  title: string;
  amount: number;
  limit: number;
  left: number;
  progress: number;
  isCritical: boolean;
};

export type OverviewLedgerItem = {
  id: string;
  title: string;
  category: string;
  amount: number;
  dateLabel: string;
  type: 'income' | 'expense';
};

export type OverviewSavingsItem = {
  id: string;
  label: string;
  percent: number;
};

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

export const useOverviewData = () => {
  const transactions = useAppStore(state => state.transactions);
  const budgets = useAppStore(state => state.budgets);
  const categories = useAppStore(state => state.categories);

  const categoryNameById = new Map(categories.map(category => [category.id, category.name]));

  const balance = getBalance(transactions);
  const totalIncome = getTotalIncome(transactions);
  const totalExpenses = getTotalExpenses(transactions);

  const portfolioChangePercent = totalIncome > 0
    ? Number((((totalIncome - totalExpenses) / totalIncome) * 100).toFixed(1))
    : 0;

  const budgetCards: OverviewBudgetCard[] = budgets.map(budget => {
    const progress = getBudgetProgress(budget, transactions);
    return {
      id: budget.id,
      title: categoryNameById.get(budget.categoryId) ?? 'Uncategorized',
      amount: progress.spent,
      limit: budget.limit,
      left: Math.max(0, progress.reItemPropmaining),
      progress: progress.percentage,
      isCritical: progress.remaining < budget.limit * 0.2,
    };
  });

  const trendPoints = getWeeklyTrendPoints(transactions);

  const recentLedgerItems: OverviewLedgerItem[] = getRecentTransactions(transactions, 4).map(tx => ({
    id: tx.id,
    title: tx.note ? String(tx.note) : categoryNameById.get(tx.categoryId) ?? 'Transaction',
    category: categoryNameById.get(tx.categoryId) ?? tx.categoryId,
    amount: tx.amount,
    dateLabel: new Date(tx.date).toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
    }),
    type: tx.type,
  }));

  const savingsRatio = totalIncome > 0 ? ((totalIncome - totalExpenses) / totalIncome) * 100 : 0;
  const investments = clamp(Math.round(savingsRatio), 10, 70);
  const cashSavings = clamp(Math.round(investments * 0.4), 15, 30);
  const cryptoVault = Math.max(5, 100 - investments - cashSavings);
  const savings: OverviewSavingsItem[] = [
    { id: 'investments', label: 'INVESTMENTS', percent: investments },
    { id: 'cash', label: 'CASH SAVINGS', percent: cashSavings },
    { id: 'crypto', label: 'CRYPTO VAULT', percent: cryptoVault },
  ];
  return {
    balance,
    portfolioChangePercent,
    budgetCards,
    trendPoints,
    recentLedgerItems,
    savings,
  };
};
