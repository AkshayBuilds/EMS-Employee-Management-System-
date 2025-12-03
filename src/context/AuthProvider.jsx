import React, { useEffect, useState } from 'react'
import { createContext } from 'react'
import { getlocalstorage, setlocalstorage } from '../utils/LocalStorage'

export const AuthContext = createContext()

const AuthProvider = ({children}) => {
    const [userData, setuserData] = useState(null)
    useEffect(() => {
        setlocalstorage()
        const {employees} = getlocalstorage()
        setuserData(employees)
    }, [])
    

  return (
    <div>
        <AuthContext.Provider value={[userData, setuserData]}>
            {children}
        </AuthContext.Provider>
    </div>
  )
}

export default AuthProvider