import type {ServiceResponse} from "@/hooks/api/service/useService.ts";
import type {ServedFile} from "@/hooks/api/types.ts";
import {apiClient} from "@/hooks/api/client.ts";

export function useFileService() {

    return {
        uploadImage: async (formData: FormData): Promise<ServiceResponse<ServedFile[]>> => {
            const response = await apiClient.post('/image', formData, {headers: {'Content-Type': 'multipart/form-data'}});
            return {data: response.data, status: response.status}
        },
        downloadImage: async (imageId: string | number): Promise<ServiceResponse<Blob>> => {
            const response = await apiClient.get(`/image/download/${imageId}`, {responseType: 'blob'});
            return {data: response.data, status: response.status}
        },
        getImage: async (imageId: string | number): Promise<ServiceResponse<ServedFile>> => {
            const response = await apiClient.get(`/image/byId/${imageId}`);
            return {data: response.data, status: response.status}
        },
        getImageUrl(id: string | number): string {
            return `${apiClient.defaults.baseURL}/image/download/${id}`;
        }
    }
}