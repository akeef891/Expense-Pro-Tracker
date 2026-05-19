import { format, parseISO, isWithinInterval } from 'date-fns';
import { Transaction, FilterState, CategoryData, ChartData } from '../types';
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from './constants';

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

export const formatDate = (date: string): string => {
  return format(parseISO(date), 'MMM dd, yyyy');
};

export const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

export const getCategoryColor = (category: string, type: 'income' | 'expense'): string => {
  const categories = type === 'expense' ? EXPENSE_CATEGORIES : INCOME_CATEGORIES;
  const found = categories.find(cat => cat.name === category);
  return found?.color || '#B0B0B0';
};

export const getCategoryIcon = (category: string, type: 'income' | 'expense'): string => {
  const categories = type === 'expense' ? EXPENSE_CATEGORIES : INCOME_CATEGORIES;
  const found = categories.find(cat => cat.name === category);
  return found?.icon || '📦';
};

export const filterTransactions = (transactions: Transaction[], filters: FilterState): Transaction[] => {
  return transactions.filter(transaction => {
    // Search filter
    if (filters.search && !transaction.description.toLowerCase().includes(filters.search.toLowerCase()) &&
        !transaction.category.toLowerCase().includes(filters.search.toLowerCase())) {
      return false;
    }

    // Category filter
    if (filters.category && transaction.category !== filters.category) {
      return false;
    }

    // Type filter
    if (filters.type !== 'all' && transaction.type !== filters.type) {
      return false;
    }

    // Date range filter
    if (filters.dateRange.start && filters.dateRange.end) {
      const transactionDate = parseISO(transaction.date);
      const startDate = parseISO(filters.dateRange.start);
      const endDate = parseISO(filters.dateRange.end);
      
      if (!isWithinInterval(transactionDate, { start: startDate, end: endDate })) {
        return false;
      }
    }

    // Amount range filter
    if (filters.amountRange.min > 0 || filters.amountRange.max > 0) {
      if (transaction.amount < filters.amountRange.min || 
          (filters.amountRange.max > 0 && transaction.amount > filters.amountRange.max)) {
        return false;
      }
    }

    return true;
  });
};

export const calculateTotals = (transactions: Transaction[]) => {
  const income = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
  
  const expenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  return {
    income,
    expenses,
    balance: income - expenses,
  };
};

export const getCategoryData = (transactions: Transaction[]): CategoryData[] => {
  const categoryTotals = transactions.reduce((acc, transaction) => {
    const key = `${transaction.category}-${transaction.type}`;
    if (!acc[key]) {
      acc[key] = {
        name: transaction.category,
        value: 0,
        color: getCategoryColor(transaction.category, transaction.type),
        type: transaction.type,
      };
    }
    acc[key].value += transaction.amount;
    return acc;
  }, {} as Record<string, CategoryData>);

  return Object.values(categoryTotals).sort((a, b) => b.value - a.value);
};

export const getChartData = (transactions: Transaction[]): ChartData[] => {
  const dailyTotals = transactions.reduce((acc, transaction) => {
    const date = transaction.date;
    if (!acc[date]) {
      acc[date] = { date, income: 0, expense: 0, net: 0 };
    }
    
    if (transaction.type === 'income') {
      acc[date].income += transaction.amount;
    } else {
      acc[date].expense += transaction.amount;
    }
    
    acc[date].net = acc[date].income - acc[date].expense;
    return acc;
  }, {} as Record<string, ChartData>);

  return Object.values(dailyTotals).sort((a, b) => 
    new Date(a.date).getTime() - new Date(b.date).getTime()
  );
};

export const exportToCSV = (transactions: Transaction[]): void => {
  const headers = ['Date', 'Type', 'Category', 'Description', 'Amount'];
  const csvContent = [
    headers.join(','),
    ...transactions.map(t => [
      t.date,
      t.type,
      `"${t.category}"`,
      `"${t.description}"`,
      t.amount
    ].join(','))
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `expense-tracker-${format(new Date(), 'yyyy-MM-dd')}.csv`;
  link.click();
  URL.revokeObjectURL(url);
};

export const exportToJSON = (transactions: Transaction[]): void => {
  const jsonContent = JSON.stringify(transactions, null, 2);
  const blob = new Blob([jsonContent], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `expense-tracker-${format(new Date(), 'yyyy-MM-dd')}.json`;
  link.click();
  URL.revokeObjectURL(url);
};