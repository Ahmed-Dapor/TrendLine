'use client'

import { createContext, useState } from "react";


export let UserContext = createContext()

export default function UserContextProvider({ children }) {

    const [registerToken, setRegisterToken] = useState(null);
    const [userToken, setUserToken] = useState(null);
    const [userName, setUserName] = useState(null);


    const logout = () => {
        localStorage.removeItem("userToken");
        setUserToken(null);
    };




    return <>
        <UserContext.Provider value={{logout , userName, setUserName, userToken, setUserToken, registerToken, setRegisterToken }}>
            {children}
        </UserContext.Provider>
    </>
}