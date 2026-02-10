import {useMutation} from '@tanstack/react-query';
import {useService} from "@/hooks/api/service/useService.ts";

export function useAuthMutations() {
    const {auth} = useService();

    const login = useMutation({
        mutationKey: ['auth', 'login'],
        mutationFn: ({email, password}: { email: string; password: string }) => auth.login({email, password})
    });

    const register = useMutation({
        mutationKey: ['auth', 'register'],
        mutationFn: ({email, password}: { email: string; password: string }) => auth.register({email, password})
    });

    return {
        login,
        register
    };
}



