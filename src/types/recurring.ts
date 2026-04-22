export interface RecurringRule {
id: string;
amount: number;
categoryId: string;
frequency: 'daily' | 'weekly' | 'monthly';
lastExecuted: string;
}

