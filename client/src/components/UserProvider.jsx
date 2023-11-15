import React, { createContext, useContext, useState } from 'react';

const UserContext = createContext();

export const UserProvider = ({ children }) => {

    const [userProfile, setUserProfile] = useState({});

    const updateUserProfile = (newProfile) => {
        setUserProfile(newProfile);
        console.log(newProfile)
    };
    return (
        <UserContext.Provider value={{ userProfile, updateUserProfile }}>
            {children}
        </UserContext.Provider>
    )
}


export const useUser = () => useContext(UserContext);