import type { CreditCard } from '../types';
import { formatCurrency, generateId } from '../utils/format';
import CurrencyInput from './CurrencyInput';

interface CreditCardSectionProps {
  cards: CreditCard[];
  owners: string[];
  onChange: (cards: CreditCard[]) => void;
}

const inputClass =
  'w-full px-2 py-1.5 text-sm rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500';

const currencyInputClass =
  'w-full px-2 py-1.5 text-sm rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500';

function emptyCard(): CreditCard {
  return {
    id: generateId(),
    owner: '',
    account: '',
    balance: 0,
    currentMonthDue: '',
    nextMonthDue: '',
    minPayment: 0,
    whatIPay: 0,
  };
}

export default function CreditCardSection({ cards, owners, onChange }: CreditCardSectionProps) {
  function updateCard(id: string, field: keyof CreditCard, value: string | number) {
    onChange(cards.map((c) => (c.id === id ? { ...c, [field]: value } : c)));
  }

  function removeCard(id: string) {
    onChange(cards.filter((c) => c.id !== id));
  }

  function addCard() {
    onChange([...cards, emptyCard()]);
  }

  const totalBalance = cards.reduce((s, c) => s + c.balance, 0);
  const totalMin = cards.reduce((s, c) => s + c.minPayment, 0);
  const totalPay = cards.reduce((s, c) => s + c.whatIPay, 0);

  return (
    <section className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
      <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
        <h2 className="text-base font-semibold text-gray-900 dark:text-gray-100">
          Current Credit Card Balances and Payments
        </h2>
        <button
          onClick={addCard}
          className="flex items-center gap-1 px-3 py-1.5 text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add Card
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 dark:bg-gray-700/50 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
              <th className="px-3 py-2 text-left">Owner</th>
              <th className="px-3 py-2 text-left">Account</th>
              <th className="px-3 py-2 text-right">Balance</th>
              <th className="px-3 py-2 text-left">Current Month Due</th>
              <th className="px-3 py-2 text-left">Next Month Due</th>
              <th className="px-3 py-2 text-right">Min Payment</th>
              <th className="px-3 py-2 text-right">What I Pay</th>
              <th className="px-3 py-2"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
            {cards.length === 0 && (
              <tr>
                <td colSpan={8} className="px-3 py-6 text-center text-sm text-gray-400 dark:text-gray-500 italic">
                  No credit cards added yet
                </td>
              </tr>
            )}
            {cards.map((card) => (
              <tr key={card.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors">
                <td className="px-2 py-1.5 min-w-[120px]">
                  <select
                    value={card.owner}
                    onChange={(e) => updateCard(card.id, 'owner', e.target.value)}
                    className={inputClass}
                  >
                    <option value="">Select owner</option>
                    {owners.map((o) => (
                      <option key={o} value={o}>{o}</option>
                    ))}
                  </select>
                </td>
                <td className="px-2 py-1.5 min-w-[140px]">
                  <input
                    type="text"
                    value={card.account}
                    onChange={(e) => updateCard(card.id, 'account', e.target.value)}
                    placeholder="Account name"
                    className={inputClass}
                  />
                </td>
                <td className="px-2 py-1.5 min-w-[110px]">
                  <CurrencyInput
                    value={card.balance}
                    onChange={(v) => updateCard(card.id, 'balance', v)}
                    className={currencyInputClass}
                  />
                </td>
                <td className="px-2 py-1.5 min-w-[140px]">
                  <input
                    type="date"
                    value={card.currentMonthDue}
                    onChange={(e) => updateCard(card.id, 'currentMonthDue', e.target.value)}
                    className={inputClass}
                  />
                </td>
                <td className="px-2 py-1.5 min-w-[140px]">
                  <input
                    type="date"
                    value={card.nextMonthDue}
                    onChange={(e) => updateCard(card.id, 'nextMonthDue', e.target.value)}
                    className={inputClass}
                  />
                </td>
                <td className="px-2 py-1.5 min-w-[110px]">
                  <CurrencyInput
                    value={card.minPayment}
                    onChange={(v) => updateCard(card.id, 'minPayment', v)}
                    className={currencyInputClass}
                  />
                </td>
                <td className="px-2 py-1.5 min-w-[110px]">
                  <CurrencyInput
                    value={card.whatIPay}
                    onChange={(v) => updateCard(card.id, 'whatIPay', v)}
                    className={currencyInputClass}
                  />
                </td>
                <td className="px-2 py-1.5">
                  <button
                    onClick={() => removeCard(card.id)}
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
          {cards.length > 0 && (
            <tfoot>
              <tr className="bg-gray-50 dark:bg-gray-700/50 font-semibold text-gray-700 dark:text-gray-300 border-t-2 border-gray-200 dark:border-gray-600">
                <td colSpan={2} className="px-3 py-2 text-sm">Totals</td>
                <td className="px-3 py-2 text-right text-sm">{formatCurrency(totalBalance)}</td>
                <td colSpan={2}></td>
                <td className="px-3 py-2 text-right text-sm">{formatCurrency(totalMin)}</td>
                <td className="px-3 py-2 text-right text-sm">{formatCurrency(totalPay)}</td>
                <td></td>
              </tr>
            </tfoot>
          )}
        </table>
      </div>
    </section>
  );
}
