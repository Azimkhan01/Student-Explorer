import {
    Controller,
    Post,
    Get,
    Body,
    Req,
    UseGuards,
    Param,
    ParseIntPipe,
    Delete,
    Patch,
} from '@nestjs/common';

import { NotesService } from './notes.service.js';
import { CreateNoteDto } from './dto/create-note.dto.js';


import type { Request } from 'express';
import { JwtAuthGuard } from '../utils/guard/jwt-auth.guard.js';
import { RolesGuard } from '../utils/guard/roles.guard.js';
import { Roles } from '../utils/decorator/roles.decorator.js';
import { UpdateNoteDto } from './dto/update-note.dto.js';

@Controller('notes')
@UseGuards(JwtAuthGuard, RolesGuard)
export class NotesController {
    constructor(
        private readonly notesService: NotesService,
    ) { }

    // ADMIN AND TEACHER CAN CREATE NOTES
    @Post()
    @Roles('admin', 'teacher')
    createNote(
        @Body() dto: CreateNoteDto,
        @Req() req: Request,
    ) {
        return this.notesService.createNote(
            dto,
            (req as any).user,
        );
    }

    // ADMIN, TEACHER AND STUDENT CAN VIEW THEIR NOTES
    @Get()
    @Roles('admin', 'teacher', 'student')
    getMyNotes(@Req() req: Request) {
        return this.notesService.getMyNotes(
            (req as any).user,
        );
    }

    // GET A PARTICULAR NOTE
    @Get(':id')
    @Roles('admin', 'teacher', 'student')
    getNoteById(
        @Param('id', ParseIntPipe) id: number,
    ) {
        return this.notesService.getNoteById(id);
    }

    @Delete(':id')
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles('admin')
    async deleteNote(@Param('id', ParseIntPipe) id: number) {
        return this.notesService.deleteNote(id);
    }

    @Patch(':id')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('admin')
async updateNote(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateNoteDto,
) {
    return this.notesService.updateNote(id, dto);
}
}