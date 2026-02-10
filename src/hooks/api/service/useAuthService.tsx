import {apiClient} from "@/hooks/api/client.ts";
import type {ServiceResponse} from "@/hooks/api/service/useService.ts";

export type LoginResponseType = {
    email: string;
    token: string;
    authorities: string[];
}

export function useAuthService() {

    return {
        login: async ({email, password}: { email: string, password: string }) => {
            const response = await apiClient.post('/auth/login', {
                email,
                password
            });

            return {
                data: response.data,
                status: response.status
            } as ServiceResponse<LoginResponseType>;
        },
        register: async ({email, password}: { email: string, password: string }) => {
            const response = await apiClient.post('/auth/register', {
                email,
                password
            });

            return {
                data: response.data,
                status: response.status
            } as ServiceResponse<LoginResponseType>;
        }
    }
}