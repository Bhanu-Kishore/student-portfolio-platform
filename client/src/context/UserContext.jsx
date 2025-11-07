import React, { createContext, useState, useEffect } from 'react';

// Create a new context
export const UserContext = createContext(null);

// Create the context provider component
export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // Check for stored user data on initial load
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
};