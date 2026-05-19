export interface Transaction {
  id: string;
  type: 'income' | 'expense';
  amount: number;
  category: string;
  description: string;
  date: string;
  createdAt: string;
}

export interface FilterState {
  search: string;
  category: string;
  type: 'all' | 'income' | 'expense';
  dateRange: {
    start: string;
    end: string;
  };
  amountRange: {
    min: number;
    max: number;
  };
}

export interface CategoryData {
  name: string;
  value: number;
  color: string;
  type: 'income' | 'expense';
}

export interface ChartData {
  date: string;
  income: number;
  expense: number;
  net: number;
}