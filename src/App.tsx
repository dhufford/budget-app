import { useEffect, useState } from 'react';
import type { AppState } from './types';
import { useLocalStorage } from './hooks/useLocalStorage';
import Header from './components/Header';
import SettingsModal from './components/SettingsModal';
import CreditCardSection from './components/CreditCardSection';
import IncomeSection from './components/IncomeSection';
import BillsSection from './components/BillsSection';
import SummarySection from './components/SummarySection';

const defaultState: AppState = {
  creditCards: [],
  incomeItems: [],
  bills: [],
  owners: [],
  theme: 'light',
};

export default function App() {
  const [state, setState] = useLocalStorage<AppState>('budget-app-state', defaultState);
  const [settingsOpen, setSettingsOpen] = useState(false);

  // Apply dark class to <html> element
  useEffect(() => {
    const html = document.documentElement;
    if (state.theme === 'dark') {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
  }, [state.theme]);

  function update<K extends keyof AppState>(key: K, value: AppState[K]) {
    setState((prev) => ({ ...prev, [key]: value }));
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <Header
        theme={state.theme}
        onToggleTheme={() => update('theme', state.theme === 'dark' ? 'light' : 'dark')}
        onOpenSettings={() => setSettingsOpen(true)}
      />

      <main className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        <CreditCardSection
          cards={state.creditCards}
          owners={state.owners}
          onChange={(cards) => update('creditCards', cards)}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <IncomeSection
            items={state.incomeItems}
            onChange={(items) => update('incomeItems', items)}
          />
          <BillsSection
            bills={state.bills}
            onChange={(bills) => update('bills', bills)}
          />
        </div>
        <SummarySection
          cards={state.creditCards}
          incomeItems={state.incomeItems}
          bills={state.bills}
        />
      </main>

      {settingsOpen && (
        <SettingsModal
          owners={state.owners}
          onUpdateOwners={(owners) => update('owners', owners)}
          onClose={() => setSettingsOpen(false)}
        />
      )}
    </div>
  );
}
