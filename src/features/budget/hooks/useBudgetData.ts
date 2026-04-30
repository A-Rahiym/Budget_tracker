import { useAppStore } from '@/store/AppStore';
import { getBudgetProgress } from '@/entities/budget/selector';

export function useBudgetData() {
    const budgets = useAppStore(state => state.budgets);
    const transactions = useAppStore(state => state.transactions);
    const categories = useAppStore(state => state.categories);

    const categoryNameById = new Map(
        categories.map(category => [category.id, category.name])
    );

    const budgetCards = budgets
        .map(budget => {
            const progress = getBudgetProgress(budget, transactions);

            return {
                id: budget.id,
                title: categoryNameById.get(budget.categoryId) ?? 'Uncategorized',
                limit: budget.limit,
                spent: progress.spent,
                remaining: progress.remaining,
                percentage: progress.percentage,
                isCritical: progress.remaining < budget.limit * 0.2,
            };
        })
        .sort((left, right) => right.percentage - left.percentage);

    const totalLimit = budgets.reduce((sum, budget) => sum + budget.limit, 0);
    const totalSpent = budgetCards.reduce((sum, card) => sum + card.spent, 0);
    const totalRemaining = Math.max(0, totalLimit - totalSpent);
    const totalProgress =
        totalLimit > 0 ? Math.min(100, (totalSpent / totalLimit) * 100) : 0;

    const isOnTrack = totalRemaining >= totalLimit * 0.2;

    const categoryTiles = categories.filter(category => category.type === 'expense');

    const getCategoryIcon = (categoryName: string) => {
        const name = categoryName.toLowerCase();

        if (name.includes('food') || name.includes('grocery')) return '🍴';
        if (name.includes('travel') || name.includes('transport')) return '🚗';
        if (name.includes('salary') || name.includes('income')) return '💵';
        if (name.includes('shop')) return '🛍';
        if (name.includes('home')) return '⌂';
        if (name.includes('entertain')) return '✦';

        return '◉';
    };

    return {
        categoryTiles,
        getCategoryIcon,
        budgetCards,
        totalLimit,
        totalSpent,
        totalRemaining,
        totalProgress,
        isOnTrack,
    };
}