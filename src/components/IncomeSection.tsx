import type { IncomeSource } from '../types';
import { formatCurrency, generateId } from '../utils/format';
import CurrencyInput from './CurrencyInput';

interface IncomeSectionProps {
  items: IncomeSource[];
  onChange: (items: IncomeSource[]) => void;
}

const inputClass =
  'w-full px-2 py-1.5 text-sm rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500';

const currencyInputClass =
  'w-full px-2 py-1.5 text-sm rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500';

function emptyItem(): IncomeSource {
  return { id: generateId(), source: '', amount: 0 };
}

export default function IncomeSection({ items, onChange }: IncomeSectionProps) {
  function updateItem(id: string, field: keyof IncomeSource, value: string | number) {
    onChange(items.map((i) => (i.id === id ? { ...i, [field]: value } : i)));
  }

  function removeItem(id: string) {
    onChange(items.filter((i) => i.id !== id));
  }

  const total = items.reduce((s, i) => s + i.amount, 0);

  return (
    <section className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
      <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
        <h2 className="text-base font-semibold text-gray-900 dark:text-gray-100">Monthly Income</h2>
        <button
          onClick={() => onChange([...items, emptyItem()])}
          className="flex items-center gap-1 px-3 py-1.5 text-sm font-medium bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add Source
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 dark:bg-gray-700/50 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
              <th className="px-3 py-2 text-left">Source</th>
              <th className="px-3 py-2 text-right">Amount</th>
              <th className="px-3 py-2"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
            {items.length === 0 && (
              <tr>
                <td colSpan={3} className="px-3 py-6 text-center text-sm text-gray-400 dark:text-gray-500 italic">
                  No income sources added yet
                </td>
              </tr>
            )}
            {items.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors">
                <td className="px-2 py-1.5">
                  <input
                    type="text"
                    value={item.source}
                    onChange={(e) => updateItem(item.id, 'source', e.target.value)}
                    placeholder="e.g. Salary, Freelance"
                    className={inputClass}
                  />
                </td>
                <td className="px-2 py-1.5 min-w-[130px]">
                  <CurrencyInput
                    value={item.amount}
                    onChange={(v) => updateItem(item.id, 'amount', v)}
                    className={currencyInputClass}
                  />
                </td>
                <td className="px-2 py-1.5">
                  <button
                    onClick={() => removeItem(item.id)}
                    title="Remove row"
                    className="p-1.5 rounded text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
          {items.length > 0 && (
            <tfoot>
              <tr className="bg-gray-50 dark:bg-gray-700/50 font-semibold text-gray-700 dark:text-gray-300 border-t-2 border-gray-200 dark:border-gray-600">
                <td className="px-3 py-2 text-sm">Total Monthly Income</td>
                <td className="px-3 py-2 text-right text-sm text-green-600 dark:text-green-400">{formatCurrency(total)}</td>
                <td></td>
              </tr>
            </tfoot>
          )}
        </table>
      </div>
    </section>
  );
}
