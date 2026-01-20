import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcryptjs';
import { LoginDto } from './dto/login.dto';
import * as jwt from 'jsonwebtoken';
import { RegisterDto } from './dto/register.dto';

@Injectable()
export class AuthService {
    constructor(
        private prisma: PrismaService,
        private jwtService: JwtService,
    ) { }

    async register(registerDto: RegisterDto) {
        const { nombre, email, password } = registerDto;

        // Verificar si el email ya existe
        const existingEmail = await this.prisma.user.findUnique({
            where: { email },
        });

        if (existingEmail) {
            throw new ConflictException('El email ya está registrado');
        }

        // Hash de la contraseña
        const hashedPassword = await bcrypt.hash(password, 12);

        // Crear usuario
        const user = await this.prisma.user.create({
            data: {
                nombre,
                email,
                password: hashedPassword,
            },
        });

        // Generar JWT válido por 24 horas
        const payload = { sub: user.id, email: user.email };
        const access_token = this.jwtService.sign(payload);

        return {
            access_token,
            user: {
                id: user.id,
                nombre: user.nombre,
                email: user.email,
            },
        };
    }

    async login(loginDto: LoginDto) {

        const { email, password } = loginDto;
        // Buscar usuario
        const user = await this.prisma.user.findUnique({
            where: { email },
        });

        if (!user || !await bcrypt.compare(password, user.password)) {
            throw new UnauthorizedException('Credenciales inválidas');
        }

        const payload = { sub: user.id, email: user.email, nombre: user.nombre };
        const access_token = this.jwtService.sign(payload);

        return {
            access_token,
            user: { id: user.id, email: user.email, nombre: user.nombre },
        };
    }




}
