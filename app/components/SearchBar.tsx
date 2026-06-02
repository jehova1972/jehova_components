// app/components/SearchBar.tsx

import React from 'react';
import './Search.css';

export default function SearchBar() {
  return (
    <div className="search-wrapper">
      <input
        type="text"
        placeholder="Buscar..."
        className="search-input neumo text-accent-blue"
        autoComplete="off"
      />
    </div>
  );
}
