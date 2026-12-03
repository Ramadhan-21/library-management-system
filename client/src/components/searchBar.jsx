import { useState, useEffect } from 'react';

function SearchBar({ onSearch }) {
  const [inputValue, setInputValue] = useState('');

  useEffect(() => {
    // 1. Set a timer to wait 500ms after the user stops typing
    const timer = setTimeout(() => {
      onSearch(inputValue);
    }, 500);

    // 2. CLEANUP FUNCTION: If the user types again before 500ms, clear the timer
    return () => clearTimeout(timer);
  }, [inputValue, onSearch]); // Runs every time inputValue changes

  return (
    <div style={{ marginBottom: '20px' }}>
      <input
        type="text"
        placeholder="Search by title or author..."
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        style={{ padding: '10px', width: '300px', fontSize: '16px' }}
      />
    </div>
  );
}

export default SearchBar;