import { IsString, IsEnum, IsOptional, IsBoolean } from 'class-validator';
import { Prioridad } from '@prisma/client';

export class CreateTodoDto {
    @IsString()
    nombre: string;

    @IsEnum(Prioridad)
    prioridad: Prioridad;

    @IsOptional()
    @IsBoolean()
    finalizada?: boolean;
}
