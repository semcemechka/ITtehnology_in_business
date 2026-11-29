import React from 'react';

function SearchBar({ searchQuery, onSearchChange, selectedDate, onDateChange }) {
  return (
    <div className="search-bar">
      <div className="search-input-wrapper">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          className="search-input"
          placeholder="Поиск по транзакциям, категориям, магазинам..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        {searchQuery && (
          <button
            className="clear-search"
            onClick={() => onSearchChange('')}
          >
            ✕
          </button>
        )}
      </div>
      <div className="date-filter">
        <span className="date-icon">📅</span>
        <input
          type="month"
          className="date-input"
          value={selectedDate}
          onChange={(e) => onDateChange(e.target.value)}
        />
        {selectedDate && (
          <button
            className="clear-date"
            onClick={() => onDateChange('')}
          >
            ✕
          </button>
        )}
      </div>
    </div>
  );
}

export default SearchBar;