import type { Transaction } from "@/types/transaction";

export const getBalance = (transactions: Transaction[]) => {
    return transactions.reduce((acc, tx) => tx.type === 'income' ? acc + tx.amount : acc + tx.amount, 0);
} 

export const getTransactionsByCategory = (transactions: Transaction[], categoryId:string) => {
    return transactions.filter(tx => tx.categoryId === categoryId)
}

