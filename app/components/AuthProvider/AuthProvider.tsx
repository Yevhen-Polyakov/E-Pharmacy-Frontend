'use client'


import { checkSession, getMe } from "@/lib/clientApi";
import { useAuthstore } from "@/lib/store/authStore";
import { useEffect } from "react";

type Props = {
    children: React.ReactNode;
}
const AuthProvider = ({children}: Props)=> {
    const setUser = useAuthstore((state) => state.setUser)
    const clearIsAuthenticated = useAuthstore((state)=> state.clearIsAuthenticated) 

    useEffect(() => {
        const fetchUser = async()=> {
            try {
                const isAuthenticated = await checkSession()
                if(isAuthenticated){
                    const user = await getMe()
                    if(user) setUser(user)
                } else {
                    clearIsAuthenticated()
                }
            
            } catch (error) {
                clearIsAuthenticated()
            }
         }

         fetchUser()
    }, [setUser, clearIsAuthenticated])

    return children
}

export default AuthProvider