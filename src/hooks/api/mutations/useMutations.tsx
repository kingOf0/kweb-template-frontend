import {useAuthMutations} from './useAuthMutations.ts';

export function useMutations() {
    const auth = useAuthMutations();


    return {
        auth,
    };
}