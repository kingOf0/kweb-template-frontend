import {z} from 'zod'

// Shared search schema for list routes
export const searchSchema = z.object({
    page: z.coerce.number().int().positive().default(1),
    perPage: z.coerce.number().int().positive().max(100).default(10),
    q: z.string().trim().optional().default(''),
})

export const defaultSearchParams = {
    page: 1,
    perPage: 10,
    q: '',
}

export type SearchParams = z.infer<typeof searchSchema>

