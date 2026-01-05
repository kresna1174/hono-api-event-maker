import type { Context } from "hono";
import type { PrismaClient } from "../../../generated/prisma/client.js";
import { ResponseUtil } from "../../../utils/response.js";

interface PartcipantHandlerDependencies {
    prisma: PrismaClient;
}
export const PartcipantHandler = (deps: PartcipantHandlerDependencies) => {
    const get = async (c: Context) => {
        const participants = await deps.prisma.participant.findMany({
            include: {
                event: false,
            }
        })

        return ResponseUtil.success(c, participants);
    }

    const show = async (c: Context) => {
        const id = c.req.param('id');
        const participant = await deps.prisma.participant.findFirst({
            where: {
                id: id,
            },
            include: {
                event: true,
            }
        })

        if (!participant) {
            return ResponseUtil.notFound(c, 'Participant not found');
        }
        
        return ResponseUtil.success(c, participant)
    }

    const create = async (c: Context) => {
        const data = c.req.valid('json');
        const event = await deps.prisma.event.findFirst({
            where: {
                id: data.eventId,
            }
        })

        if (!event) {
            return ResponseUtil.notFound(c, 'Event not found');
        }
        const participant = await deps.prisma.participant.create({
            data: {
                ...data,
                createdBy: 1,
                createdAt: new Date(),
            },
        })

        return ResponseUtil.success(c, participant);
    }

    const update = async (c: Context) => {
        const id = c.req.param('id');
        const data = c.req.valid('json');
        const event = await deps.prisma.event.findFirst({
            where: {
                id: data.eventId,
            }
        })

        if (!event) {
            return ResponseUtil.notFound(c, 'Event not found');
        }
        const participant = await deps.prisma.participant.update({
            where: {
                id,
            },
            data: {
                ...data,
                updatedBy: 1,
                updatedAt: new Date(),
            },
        })

        return ResponseUtil.success(c, participant);
    }

    const deleteParticipant = async (c: Context) => {
        const id = c.req.param('id');
        await deps.prisma.participant.delete({
            where: {
                id,
            },
        })
        
        return ResponseUtil.success(c, {
            message: 'Participant deleted successfully',
        });
    }

    return {
        get,
        show,
        create,
        update, 
        deleteParticipant,
    };
}
