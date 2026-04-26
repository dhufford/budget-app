import { useState, useRef } from 'react';

interface CurrencyInputProps {
  value: number;
  onChange: (value: number) => void;
  className?: string;
  placeholder?: string;
}

export default function CurrencyInput({ value, onChange, className = '', placeholder = '0.00' }: CurrencyInputProps) {
  const [focused, setFocused] = useState(false);
  const [rawValue, setRawValue] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const displayValue = focused
    ? rawValue
    : value === 0 ? '' : value.toFixed(2);

  function handleFocus() {
    setRawValue(value === 0 ? '' : value.toString());
    setFocused(true);
  }

  function handleBlur() {
    setFocused(false);
    const parsed = parseFloat(rawValue.replace(/[^0-9.-]/g, ''));
    onChange(isNaN(parsed) ? 0 : Math.round(parsed * 100) / 100);
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setRawValue(e.target.value);
  }

  return (
    <div className="relative">
      {!focused && value !== 0 && (
        <span className="absolute left-2 top-1/2 -translate-y-1/2 text-sm pointer-events-none select-none text-gray-500 dark:text-gray-400">$</span>
      )}
      <input
        ref={inputRef}
        type="number"
        step="0.01"
        min="0"
        value={displayValue}
        placeholder={placeholder}
        onFocus={handleFocus}
        onBlur={handleBlur}
        onChange={handleChange}
        className={`${className} ${!focused && value !== 0 ? 'pl-5' : ''}`}
      />
    </div>
  );
}
