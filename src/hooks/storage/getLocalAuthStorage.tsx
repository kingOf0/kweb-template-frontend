import {TOKEN_KEY} from "@/config/config.ts";

export function getLocalAuthStorage() {

    return {
        saveToken: (token: string) => {
            localStorage.setItem(TOKEN_KEY, token);
        },
        getToken: (): string | null => {
            return localStorage.getItem(TOKEN_KEY);
        },
        clearToken: () => {
            localStorage.removeItem(TOKEN_KEY);
        }
    }
}