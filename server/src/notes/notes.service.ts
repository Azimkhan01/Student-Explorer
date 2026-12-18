import { Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';

import {
    Note,
    NoteStatus,
} from '../entity/note.entity.js';

import {
    NoteAudience,
    NoteAudienceType,
    NoteAudienceRole,
} from '../entity/note-audience.entity.js';

import { CreateNoteDto } from './dto/create-note.dto.js';
import { UpdateNoteDto } from './dto/update-note.dto.js';

@Injectable()
export class NotesService {
    constructor(
        private readonly dataSource: DataSource,

        @InjectRepository(Note)
        private readonly noteRepository: Repository<Note>,

        @InjectRepository(NoteAudience)
        private readonly audienceRepository: Repository<NoteAudience>,
    ) { }

    // CREATE NOTE
    async createNote(
        dto: CreateNoteDto,
        user: {
            id: string;
            email: string;
            role: string;
        },
    ) {

        if (user.role.toLowerCase() !== 'admin') {
            const userId = Number(user.id);

            if (!Number.isInteger(userId) || userId <= 0) {
                throw new UnauthorizedException('Invalid user ID');
            }
        }
        return this.dataSource.transaction(async (manager) => {
            const noteRepo = manager.getRepository(Note);
            const audienceRepo = manager.getRepository(NoteAudience);

            const note = noteRepo.create({
                title: dto.title,
                content: dto.content,

                createdById:
                    user.role.toLowerCase() === 'admin'
                        ? null
                        : Number(user.id),

                createdByRole: user.role.toLowerCase(),
                status: NoteStatus.PUBLISHED,
            });

            const savedNote = await noteRepo.save(note);

            // Default audience: all students
            const audiences = dto.audiences?.length
                ? dto.audiences
                : [
                    {
                        audienceType: NoteAudienceType.ROLE,
                        role: NoteAudienceRole.STUDENT,
                    },
                ];

            const audienceEntities = audiences.map((audience) =>
                audienceRepo.create({
                    ...audience,
                    note: savedNote,
                }),
            );

            await audienceRepo.save(audienceEntities);

            return {
                message: 'Note created successfully',
                note: savedNote,
                audiences: audienceEntities,
            };
        });
    }

    // GET NOTES VISIBLE TO THE LOGGED-IN USER
    async getMyNotes(user: {
        id: string;
        email: string;
        role: string;
    }) {
        const query = this.noteRepository
            .createQueryBuilder('note')
            .where('note.status = :status', {
                status: NoteStatus.PUBLISHED,
            })
            .andWhere(
                '(note.expiresAt IS NULL OR note.expiresAt > :now)',
                { now: new Date() },
            );

        // Admin can view all published notes.
        if (user.role.toLowerCase() === 'admin') {
            return query
                .orderBy('note.createdAt', 'DESC')
                .getMany();
        }

        const userId = Number(user.id);

        if (!Number.isInteger(userId) || userId <= 0) {
            throw new UnauthorizedException('Invalid user ID');
        }

        query.innerJoin('note.audiences', 'audience');

        query.andWhere(`(
        audience.audienceType = :all
        OR (
            audience.audienceType = :roleType
            AND audience.role = :role
        )
        OR (
            audience.audienceType = :studentType
            AND audience.studentId = :userId
        )
        OR (
            audience.audienceType = :teacherType
            AND audience.teacherId = :userId
        )
    )`, {
            all: NoteAudienceType.ALL,
            roleType: NoteAudienceType.ROLE,
            role: user.role.toUpperCase(),
            studentType: NoteAudienceType.STUDENT,
            teacherType: NoteAudienceType.TEACHER,
            userId,
        });

        return query
            .distinct(true)
            .orderBy('note.createdAt', 'DESC')
            .getMany();
    }

    // GET ONE NOTE
    async getNoteById(id: number) {
        const note = await this.noteRepository.findOne({
            where: {
                id,
                status: NoteStatus.PUBLISHED,
            },
            relations: { audiences: true },
        });

        if (!note) {
            throw new NotFoundException('Note not found');
        }

        return note;
    }

    async deleteNote(id: number) {
        const note = await this.noteRepository.findOne({
            where: { id },
        });

        if (!note) {
            throw new NotFoundException('Note not found');
        }

        await this.noteRepository.remove(note);

        return {
            success: true,
            message: 'Note deleted successfully',
        };
    }

    async updateNote(id: number, dto: UpdateNoteDto) {
        return this.dataSource.transaction(async (manager) => {
            const noteRepo = manager.getRepository(Note);
            const audienceRepo = manager.getRepository(NoteAudience);

            const note = await noteRepo.findOne({
                where: { id },
            });

            if (!note) {
                throw new NotFoundException('Note not found');
            }

            // Update basic note fields
            if (dto.title !== undefined) {
                note.title = dto.title;
            }

            if (dto.content !== undefined) {
                note.content = dto.content;
            }

            const updatedNote = await noteRepo.save(note);

            // Update audiences only if audiences were provided
            if (dto.audiences !== undefined) {
                await audienceRepo.delete({ noteId: id });

                if (dto.audiences.length > 0) {
                    const audiences = dto.audiences.map((audience) =>
                        audienceRepo.create({
                            ...audience,
                            note: updatedNote,
                        }),
                    );

                    await audienceRepo.save(audiences);
                }
            }

            return {
                success: true,
                message: 'Note updated successfully',
                note: updatedNote,
            };
        });
    }

}