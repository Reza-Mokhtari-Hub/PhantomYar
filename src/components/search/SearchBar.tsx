import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X } from 'lucide-react';

interface SearchBarProps {
  initialValue?: string;
  placeholder?: string;
  onSearch?: (query: string) => void;
  navigateOnSubmit?: boolean;
  size?: 'md' | 'lg';
  autoFocus?: boolean;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  initialValue = '',
  placeholder = 'نام فانتوم، تمرین یا مهارت موردنظر را جستجو کن...',
  onSearch,
  navigateOnSubmit = true,
  size = 'md',
  autoFocus = false,
}) => {
  const [value, setValue] = useState(initialValue);
  const navigate = useNavigate();

  React.useEffect(() => {
    setValue(initialValue);
  }, [initialValue]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = value.trim();
    if (onSearch) {
      onSearch(trimmed);
    }
    if (navigateOnSubmit) {
      navigate(trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : '/search');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const next = e.target.value;
    setValue(next);
    if (onSearch && !navigateOnSubmit) {
      onSearch(next);
    }
  };

  const handleClear = () => {
    setValue('');
    if (onSearch) {
      onSearch('');
    }
  };

  const heightClass = size === 'lg' ? 'h-12 text-base' : 'h-11 text-sm';

  return (
    <form onSubmit={handleSubmit} className="relative w-full" role="search">
      <label htmlFor={`search-input-${size}`} className="sr-only">
        جستجو در فانتوم‌یار
      </label>
      <div className="relative flex items-center">
        <Search
          className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute start-3.5 pointer-events-none"
          aria-hidden="true"
        />
        <input
          id={`search-input-${size}`}
          type="search"
          value={value}
          onChange={handleChange}
          placeholder={placeholder}
          autoFocus={autoFocus}
          className={`w-full ${heightClass} ps-10 pe-20 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-[#101E33] text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-600/30 focus:border-teal-600 dark:focus:border-teal-400 transition-colors`}
        />
        {value && (
          <button
            type="button"
            onClick={handleClear}
            aria-label="پاک کردن عبارت جستجو"
            className="absolute end-12 min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
          >
            <X className="w-4 h-4" />
          </button>
        )}
        <button
          type="submit"
          aria-label="جستجو"
          className="absolute end-1.5 h-8 px-3 rounded-lg bg-[#0F2544] dark:bg-teal-600 text-white text-xs font-medium hover:bg-[#17345E] dark:hover:bg-teal-500 transition-colors whitespace-nowrap"
        >
          جستجو
        </button>
      </div>
    </form>
  );
};
