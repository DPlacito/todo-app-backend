import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';

@Injectable()
export class TodoService {
    constructor(private prisma: PrismaService) { }

    async create(createTodoDto: CreateTodoDto, userId: string) {
        return this.prisma.task.create({
            data: {
                ...createTodoDto,
                userId,
            },
        });
    }

    async findAll(userId: string, page: number = 1, limit: number = 10, prioridad?: string, finalizada?: boolean) {
        const skip = (page - 1) * limit;

        const where: any = { userId };

        if (prioridad) {
            where.prioridad = prioridad;
        }

        if (finalizada !== undefined) {
            where.finalizada = finalizada;
        }

        const [tasks, total] = await Promise.all([
            this.prisma.task.findMany({
                where,
                skip,
                take: limit,
                orderBy: { fechaCreacion: 'desc' },
            }),
            this.prisma.task.count({ where }),
        ]);

        return {
            tasks,
            meta: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit),
            },
        };
    }

    async findOne(id: string, userId: string) {
        const task = await this.prisma.task.findUnique({
            where: { id },
        });

        if (!task) {
            throw new NotFoundException('Tarea no encontrada');
        }

        if (task.userId !== userId) {
            throw new ForbiddenException('No tienes permiso para acceder a esta tarea');
        }

        return task;
    }

    async update(id: string, updateTodoDto: UpdateTodoDto, userId: string) {
        // Verificar que la tarea existe y pertenece al usuario
        await this.findOne(id, userId);

        return this.prisma.task.update({
            where: { id },
            data: { ...updateTodoDto },
        });
    }

    async remove(id: string, userId: string) {
        // Verificar que la tarea existe y pertenece al usuario
        await this.findOne(id, userId);

        await this.prisma.task.delete({
            where: { id },
        });

        return { message: 'Tarea eliminada correctamente' };
    }
}
