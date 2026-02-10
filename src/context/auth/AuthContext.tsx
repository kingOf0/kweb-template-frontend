import {redirect} from "@tanstack/react-router";
import {createContext, useContext} from "react"
import type {MyRouterContext} from "@/App.tsx";
import type {LoginResponseType} from "@/hooks/api/service/useAuthService.tsx";

export interface AuthContextType {
    loggedIn: boolean;
    login: (data: LoginResponseType) => void;
    logout: () => void;
    authorities: string[];
    checkToken: () => "token_not_found" | "valid" | "expired" | "error";
}

export function createDefaultAuthContext(): AuthContextType {
    return {
        loggedIn: false,
        login: () => {
            throw new Error("login function not implemented");
        },
        logout: () => {
            throw new Error("logout function not implemented");
        },
        authorities: [],
        checkToken: () => "token_not_found",
    }
}

export const AuthContext = createContext<AuthContextType>(createDefaultAuthContext())

export const redirectIfNotLoggedIn = ({context, location}: {
    context: MyRouterContext,
    location: { href: string }
}) => {
    const auth = context.auth

    if (!auth.loggedIn) {
        throw redirect({
            to: '/',
            search: {
                redirect: location.href,
            },
        })
    }
}
export const redirectIfLoggedIn = ({context, location}: {
    context: MyRouterContext,
    location: { href: string }
}) => {
    const auth = context.auth

    if (auth.loggedIn) {
        throw redirect({
            to: location.href,
        })
    }
}

export const useAuth = () => useContext(AuthContext)
