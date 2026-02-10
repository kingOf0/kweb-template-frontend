import type {GenericQueryResult} from "@/hooks/api/types.ts";

/**
 * Utility function to handle server-side pagination. It creates an array of a specified total length,
 * filling it with null values and then places the provided items at the correct offset based on the current page and items per page.
 */
export function serverSidePagination<T>(result?: GenericQueryResult<T>): T[] {
    const items = result?.page.content || []
    const currentPage = result?.meta.page || 1 // 1-based
    const itemsPerPage = result?.meta.perPage || 10
    const totalItems = result?.meta.totalElements || items.length

    if (items.length === 0) return items;
    const array: T[] = Array.from({length: totalItems}, () => null as unknown as T)

    const offset = (currentPage - 1) * itemsPerPage
    for (let i = 0; i < items.length; i++) {
        array[offset + i] = items[i]
    }

    return array
}