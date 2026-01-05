import type { Context } from "hono";
import type { PrismaClient } from "../../../generated/prisma/client.js";
import { ResponseUtil } from "../../../utils/response.js";

interface EventHandlerDependencies {
    prisma: PrismaClient;
}
export const EventHandler = (deps: EventHandlerDependencies) => {
    const get = async (c: Context) => {
        const events = await deps.prisma.event.findMany({
            include: {
                participants: false,
            }
        })

        return ResponseUtil.success(c, events);
    }

    const show = async (c: Context) => {
        const id = c.req.param('id');
        const event = await deps.prisma.event.findFirst({
            where: {
                id: id,
            },
            include: {
                participants: true,
            }
        })

        if (!event) {
            return ResponseUtil.notFound(c, 'Event not found');
        }
        
        return ResponseUtil.success(c, event)
    }

    const create = async (c: Context) => {
        const data = c.req.valid('json');
        const event = await deps.prisma.event.create({
            data: {
                ...data,
                createdBy: 1,
                createdAt: new Date(),
            },
        })

        return ResponseUtil.success(c, event);
    }

    const update = async (c: Context) => {
        const id = c.req.param('id');
        const data = c.req.valid('json');
        const event = await deps.prisma.event.update({
            where: {
                id,
            },
            data: {
                ...data,
                updatedBy: 1,
                updatedAt: new Date(),
            },
        })

        return ResponseUtil.success(c, event);
    }

    const deleteEvent = async (c: Context) => {
        const id = c.req.param('id');
        await deps.prisma.event.delete({
            where: {
                id,
            },
        })
        
        return ResponseUtil.success(c, {
            message: 'Event deleted successfully',
        });
    }

    return {
        get,
        show,
        create,
        update, 
        deleteEvent,
    };
}
