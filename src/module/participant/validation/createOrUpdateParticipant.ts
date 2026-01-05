import { z } from 'zod'

export const createOrUpdateParticipant = z.object({
    name: z.string().min(1),
    email: z.string().email(),
    eventId: z.string().min(1),
})
