import React, { createContext, useState } from 'react';

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [userId, setUserId] = useState(null);

  const setUserID = (id) => {
    setUserId(id);
  };

  const setUserName = (id) => {
    setUser(id);
  };

  return (
    <UserContext.Provider value={{ user, setUserName, userId, setUserID }}>
      {children}
    </UserContext.Provider>
  );
};