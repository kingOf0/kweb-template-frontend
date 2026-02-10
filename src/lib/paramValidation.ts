import {z} from 'zod'

export const idParamSchema = z.object({
    id: z.string().min(1, 'id is required')
})

export type IdParam = z.infer<typeof idParamSchema>

