import { createContext, useReducer, useEffect, useContext } from 'react';

// 1. Create the Context
const ReadingListContext = createContext();

// 2. Define the initial state
// We try to grab the saved list from localStorage, otherwise start with an empty array
const initialState = {
  readingList: JSON.parse(localStorage.getItem('readingList')) || []
};

// 3. The Reducer Function (Handles the actions)
function readingListReducer(state, action) {
  switch (action.type) {
    case 'ADD_BOOK':
      // Prevent adding the same book twice
      if (state.readingList.find((book) => book.id === action.payload.id)) {
        return state; 
      }
      return { ...state, readingList: [...state.readingList, action.payload] };
      
    case 'REMOVE_BOOK':
      return {
        ...state,
        readingList: state.readingList.filter((book) => book.id !== action.payload)
      };
      
    case 'CLEAR_LIST':
      return { ...state, readingList: [] };
      
    default:
      return state;
  }
}

// 4. Create the Provider Component
export function ReadingListProvider({ children }) {
  const [state, dispatch] = useReducer(readingListReducer, initialState);

  // 5. Persist to localStorage whenever the list changes
  useEffect(() => {
    localStorage.setItem('readingList', JSON.stringify(state.readingList));
  }, [state.readingList]);

  return (
    <ReadingListContext.Provider value={{ state, dispatch }}>
      {children}
    </ReadingListContext.Provider>
  );
}

// 6. Create a custom hook for easy access
export function useReadingList() {
  const context = useContext(ReadingListContext);
  if (!context) {
    throw new Error('useReadingList must be used within a ReadingListProvider');
  }
  return context;
}