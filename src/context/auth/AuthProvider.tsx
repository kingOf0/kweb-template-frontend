import {type ReactNode, useState} from "react";
import {AuthContext} from "./AuthContext.tsx";
import type {LoginResponseType} from "@/hooks/api/service/useAuthService.tsx";

function checkToken() {
    try {
        const token = localStorage.getItem('auth_token')
        if (token === null) return 'token_not_found';

        return JSON.parse(atob(token.split('.')[1])).exp * 1000 >= new Date().getTime() ? 'valid' : 'expired';
    } catch (error) {
        // enqueueSnackbar(`Hata! ${error}`, {
        //     variant: 'error',
        //     autoHideDuration: 2000,
        //     anchorOrigin: {vertical: "top", horizontal: "center"}
        // })
        return 'error';
    }
}

export const AuthProvider = ({children}: { children: ReactNode }) => {
    const [loggedIn, setLoggedIn] = useState(checkToken() === 'valid')
    const authorities = JSON.parse(window.localStorage.getItem('roles') || '[]')

    //todo: use getLocalAuthStorage instead of direct localStorage access
    const login = (data: LoginResponseType) => {
        window.localStorage.setItem('auth_token', data.token)
        window.localStorage.setItem('roles', JSON.stringify(data.authorities))
        window.localStorage.setItem('email', data.email)
        setLoggedIn(true)
    }

    //todo: use getLocalAuthStorage instead of direct localStorage access
    const logout = () => {
        window.localStorage.removeItem('auth_token')
        window.localStorage.removeItem('roles')
        window.localStorage.removeItem('email')
        setLoggedIn(false)
    }

    console.log("AuthProvider: ", {loggedIn, authorities})

    const values = {
        loggedIn,
        login,
        logout,
        authorities,
        checkToken
    }

    return <AuthContext.Provider value={values}>
        {children}
    </AuthContext.Provider>
}