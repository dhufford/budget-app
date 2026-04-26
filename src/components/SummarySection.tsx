import type { CreditCard, IncomeSource, Bill } from '../types';
import { formatCurrency } from '../utils/format';

interface SummarySectionProps {
  cards: CreditCard[];
  incomeItems: IncomeSource[];
  bills: Bill[];
}

function SummaryRow({ label, value, valueClass }: { label: string; value: number; valueClass?: string }) {
  return (
    <div className="flex items-center justify-between py-2">
      <span className="text-sm text-gray-600 dark:text-gray-400">{label}</span>
      <span className={`text-sm font-medium ${valueClass ?? 'text-gray-900 dark:text-gray-100'}`}>
        {formatCurrency(value)}
      </span>
    </div>
  );
}

function Divider() {
  return <hr className="border-gray-200 dark:border-gray-700" />;
}

export default function SummarySection({ cards, incomeItems, bills }: SummarySectionProps) {
  const totalMinPayments = cards.reduce((s, c) => s + c.minPayment, 0);
  const totalWhatIPay = cards.reduce((s, c) => s + c.whatIPay, 0);
  const totalBills = bills.reduce((s, b) => s + b.amount, 0);
  const totalPayout = totalMinPayments + totalWhatIPay + totalBills;
  const totalIncome = incomeItems.reduce((s, i) => s + i.amount, 0);
  const leftover = totalIncome - totalPayout;

  // Color logic: green > $200, yellow $0–$200, red < $0
  const leftoverColorClass =
    leftover > 200
      ? 'text-green-600 dark:text-green-400'
      : leftover >= 0
      ? 'text-yellow-500 dark:text-yellow-400'
      : 'text-red-600 dark:text-red-400';

  const leftoverBgClass =
    leftover > 200
      ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800'
      : leftover >= 0
      ? 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800'
      : 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800';

  return (
    <section className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
      <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-700">
        <h2 className="text-base font-semibold text-gray-900 dark:text-gray-100">Monthly Summary</h2>
      </div>

      <div className="p-4 space-y-1 max-w-md">
        <SummaryRow label="CC Min Payments" value={totalMinPayments} />
        <SummaryRow label="CC What I Pay" value={totalWhatIPay} />
        <SummaryRow label="Monthly Bills" value={totalBills} />
        <Divider />
        <div className="flex items-center justify-between py-2">
          <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">Total Payout</span>
          <span className="text-sm font-bold text-gray-900 dark:text-gray-100">{formatCurrency(totalPayout)}</span>
        </div>
        <Divider />
        <SummaryRow label="Total Monthly Income" value={totalIncome} valueClass="text-green-600 dark:text-green-400" />
        <Divider />

        {/* Leftover highlight card */}
        <div className={`mt-3 px-4 py-3 rounded-lg border ${leftoverBgClass} flex items-center justify-between`}>
          <div>
            <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">Leftover Monthly Money</p>
            <p className={`text-2xl font-bold mt-0.5 ${leftoverColorClass}`}>{formatCurrency(leftover)}</p>
          </div>
          <div className={`text-3xl ${leftoverColorClass}`}>
            {leftover > 200 ? (
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            ) : leftover >= 0 ? (
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            ) : (
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            )}
          </div>
        </div>
        {leftover >= 0 && leftover <= 200 && (
          <p className="text-xs text-yellow-600 dark:text-yellow-400 mt-1">
            Getting close — less than $200 remaining this month.
          </p>
        )}
        {leftover < 0 && (
          <p className="text-xs text-red-600 dark:text-red-400 mt-1">
            Over budget — expenses exceed income by {formatCurrency(Math.abs(leftover))}.
          </p>
        )}
      </div>
    </section>
  );
}
