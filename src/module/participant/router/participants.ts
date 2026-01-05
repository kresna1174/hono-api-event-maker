import { Hono } from 'hono'
import { prisma } from '../../../utils/prisma.js'
import { zValidator } from '@hono/zod-validator'
import { createOrUpdateParticipant } from '../validation/createOrUpdateParticipant.js'
import { PartcipantHandler } from '../handler/participant.js'

export const participantsRouter = new Hono().get('/', async (c) => {
    return PartcipantHandler({ prisma }).get(c)
}).get('/:id', async (c) => {
    return PartcipantHandler({ prisma }).show(c)
}).post('/', zValidator('json', createOrUpdateParticipant), async (c) => {
    return PartcipantHandler({ prisma }).create(c)
}).put('/:id', zValidator('json', createOrUpdateParticipant), async (c) => {
    return PartcipantHandler({ prisma }).update(c)
}).delete('/:id', async (c) => {
    return PartcipantHandler({ prisma }).deleteParticipant(c)
})
