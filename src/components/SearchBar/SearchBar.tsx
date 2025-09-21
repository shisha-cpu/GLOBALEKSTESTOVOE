import React from 'react';
import styles from './SearchBar.module.css';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChange,
  placeholder = 'Search users...'
}) => {
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.value);
  };

  return (
    <div className={styles.searchContainer}>
      <input
        type="text"
        value={value}
        onChange={handleChange}
   
        className={styles.searchInput}
      />
      <div className={styles.searchIcon}>
        <img 
          src="/search.svg" 
          alt="Search" 
          width={20} 
          height={20}
        />
      </div>
      {value && (
        <button
          className={styles.clearButton}
          onClick={() => onChange('')}
          aria-label="Clear search"
        >
          ×
        </button>
      )}
    </div>
  );
};