export interface Budget {
    id: string;
    categoryId: string;
    limit: number;
    period: 'weekly' | 'monthly';
    startDate: string;
}