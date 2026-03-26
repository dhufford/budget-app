import { useState } from 'react';

interface SettingsModalProps {
  owners: string[];
  onUpdateOwners: (owners: string[]) => void;
  onClose: () => void;
}

export default function SettingsModal({ owners, onUpdateOwners, onClose }: SettingsModalProps) {
  const [newOwner, setNewOwner] = useState('');

  function handleAdd() {
    const trimmed = newOwner.trim();
    if (trimmed && !owners.includes(trimmed)) {
      onUpdateOwners([...owners, trimmed]);
      setNewOwner('');
    }
  }

  function handleRemove(owner: string) {
    onUpdateOwners(owners.filter((o) => o !== owner));
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Enter') handleAdd();
    if (e.key === 'Escape') onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl w-full max-w-md mx-4 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Account Owners</h2>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
          Manage the list of account owners available in the credit card dropdown.
        </p>

        <div className="flex gap-2 mb-4">
          <input
            type="text"
            value={newOwner}
            onChange={(e) => setNewOwner(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Owner name"
            className="flex-1 px-3 py-2 text-sm rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={handleAdd}
            disabled={!newOwner.trim()}
            className="px-4 py-2 text-sm font-medium bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 dark:disabled:bg-blue-800 text-white rounded-lg transition-colors"
          >
            Add
          </button>
        </div>

        <ul className="space-y-2 max-h-64 overflow-y-auto">
          {owners.length === 0 && (
            <li className="text-sm text-gray-400 dark:text-gray-500 italic text-center py-4">No owners yet</li>
          )}
          {owners.map((owner) => (
            <li key={owner} className="flex items-center justify-between px-3 py-2 rounded-lg bg-gray-50 dark:bg-gray-700">
              <span className="text-sm text-gray-800 dark:text-gray-200">{owner}</span>
              <button
                onClick={() => handleRemove(owner)}
                className="p-1 text-gray-400 hover:text-red-500 transition-colors"
                title={`Remove ${owner}`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
