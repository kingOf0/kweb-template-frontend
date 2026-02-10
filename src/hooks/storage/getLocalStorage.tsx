import {getLocalAuthStorage} from "@/hooks/storage/getLocalAuthStorage.tsx";

export function getLocalStorage() {

    const auth = getLocalAuthStorage();

    return {
        auth
    }
}