import {
    Controller,
    Get,
    Post,
    Body,
    Patch,
    Param,
    Delete,
    UseGuards,
    Request,
    Query,
    ParseIntPipe,
    ValidationPipe,
} from '@nestjs/common';
import { TodoService } from './todo.service';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('v1/todo')
@UseGuards(JwtAuthGuard)
export class TodoController {
    constructor(private readonly todoService: TodoService) { }

    @Post('create')
    create(@Body(ValidationPipe) createTodoDto: CreateTodoDto, @Request() req) {
        return this.todoService.create(createTodoDto, req.user.sub);
    }

    @Get('list')
    findAll(
        @Request() req,
        @Query('page', new ParseIntPipe({ optional: true })) page?: number,
        @Query('limit', new ParseIntPipe({ optional: true })) limit?: number,
        @Query('prioridad') prioridad?: string,
        @Query('finalizada') finalizada?: string,
    ) {
        const finalizadaBool = finalizada === 'true' ? true : finalizada === 'false' ? false : undefined;
        return this.todoService.findAll(req.user.sub, page, limit, prioridad, finalizadaBool);
    }

    @Get('list/:id')
    findOne(@Param('id') id: string, @Request() req) {
        return this.todoService.findOne(id, req.user.sub);
    }

    @Patch('update/:id')
    update(@Param('id') id: string, @Body(ValidationPipe) updateTodoDto: UpdateTodoDto, @Request() req) {
        return this.todoService.update(id, updateTodoDto, req.user.sub);
    }

    @Delete('list/:id')
    remove(@Param('id') id: string, @Request() req) {
        return this.todoService.remove(id, req.user.sub);
    }
}
