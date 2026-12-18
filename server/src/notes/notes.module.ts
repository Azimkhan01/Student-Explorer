import { Module } from '@nestjs/common';
import { NotesController } from './notes.controller.js';
import { NotesService } from './notes.service.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Note } from '../entity/note.entity.js';
import { NoteAudience } from '../entity/note-audience.entity.js';

@Module({
  imports:[
    TypeOrmModule.forFeature([Note,NoteAudience])
  ],
  controllers: [NotesController],
  providers: [NotesService]
})
export class NotesModule {}
