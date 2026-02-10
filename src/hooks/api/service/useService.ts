import {useAuthService} from "@/hooks/api/service/useAuthService.tsx";
import {useFileService} from "@/hooks/api/service/useFileService.ts";

export function useService() {

    const auth = useAuthService()
    const file = useFileService()

    return {
        auth,
        file,
    }
}

export type ServiceResponse<T> = {
    data: T;
    status: number;
}