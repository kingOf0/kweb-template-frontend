import {BASE_URL} from "@/config/config";
import type {InternalAxiosRequestConfig} from 'axios';
import axios from 'axios';
import {getLocalStorage} from "@/hooks/storage/getLocalStorage.tsx";

axios.defaults.baseURL = BASE_URL;
axios.interceptors.request.use(tokenInterceptor, onFetchError);

export const apiClient = axios.create({
    baseURL: BASE_URL,
    timeout: 5000,
    headers: {
        'Content-Type': 'application/json',
    },
});

apiClient.interceptors.request.use(tokenInterceptor, onFetchError);

function tokenInterceptor(config: InternalAxiosRequestConfig): InternalAxiosRequestConfig {
    const {
        auth: {
            getToken,
        }
    } = getLocalStorage()

    const token = getToken()
    if (token) {
        config.headers['Authorization'] = `Bearer ${token}`
    }

    config.baseURL = BASE_URL;

    return config
}

export function onFetchError(error: any) {
    console.log("An error occurred while fetching data:", error);
    return Promise.reject(error);
}