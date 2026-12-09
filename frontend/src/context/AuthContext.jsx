import { useState, createContext , useContext } from "react";


export const AuthContext = createContext();

export const AuthProv = ({ children }) => {
    const [user, setUser] = useState(()=>{
        const saveUser = localStorage.getItem("user")
        return saveUser ? JSON.parse(saveUser) : null
    })
    const [token, setToken] = useState(()=> {
        return localStorage.getItem("token") || null 
    })

    const logout = ()=> {
        setUser(null)
        setToken(null)

        localStorage.removeItem('user')
        localStorage.removeItem('token')
    }

    return (
        <AuthContext value={{ user, setUser , token , setToken , logout}}>
            {children}
        </AuthContext>
    )
}

export const useAuth = ()=>{
    return useContext(AuthContext)
}
