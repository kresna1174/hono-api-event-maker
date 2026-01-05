import { z } from 'zod'

export const createOrUpdateEventValidation = z.object({
    name: z.string().min(1),
    description: z.string().min(1),
    location: z.string().min(1),
    dateTime: z.string().min(1)
})
