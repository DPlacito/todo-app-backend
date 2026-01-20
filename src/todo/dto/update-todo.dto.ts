import { IsString, IsEnum, IsBoolean, IsOptional } from 'class-validator';
import { Prioridad } from '@prisma/client';

export class UpdateTodoDto {
    @IsOptional()
    @IsString()
    nombre?: string;

    @IsOptional()
    @IsEnum(Prioridad)
    prioridad?: Prioridad;

    @IsOptional()
    @IsBoolean()
    finalizada?: boolean;
}
