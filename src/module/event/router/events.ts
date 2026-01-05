import { Hono } from 'hono'
import { prisma } from '../../../utils/prisma.js'
import { createOrUpdateEventValidation } from '../validation/createOrUpdateEventValidation.js'
import { zValidator } from '@hono/zod-validator'
import { EventHandler } from '../handler/event.js'

export const eventsRouter = new Hono().get('/', async (c) => {
    return EventHandler({ prisma }).get(c)
}).get('/:id', async (c) => {
    return EventHandler({ prisma }).show(c)
}).post('/', zValidator('json', createOrUpdateEventValidation), async (c) => {
    return EventHandler({ prisma }).create(c)
}).put('/:id', zValidator('json', createOrUpdateEventValidation), async (c) => {
    return EventHandler({ prisma }).update(c)
}).delete('/:id', async (c) => {
    return EventHandler({ prisma }).deleteEvent(c)
})
