export interface CreditCard {
  id: string;
  owner: string;
  account: string;
  balance: number;
  currentMonthDue: string; // "YYYY-MM-DD"
  nextMonthDue: string;    // "YYYY-MM-DD"
  minPayment: number;
  whatIPay: number;
}

export interface IncomeSource {
  id: string;
  source: string;
  amount: number;
}

export interface Bill {
  id: string;
  description: string;
  amount: number;
}

export interface AppState {
  creditCards: CreditCard[];
  incomeItems: IncomeSource[];
  bills: Bill[];
  owners: string[];
  theme: 'light' | 'dark';
}
