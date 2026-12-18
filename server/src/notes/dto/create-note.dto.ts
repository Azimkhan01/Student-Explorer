import {
    IsString,
    IsNotEmpty,
    IsOptional,
    IsArray,
    IsEnum,
    IsInt,
    ValidateNested,
} from 'class-validator';

import { Type } from 'class-transformer';

import {
    NoteAudienceType,
    NoteAudienceRole,
} from '../../entity/note-audience.entity.js';

export class CreateNoteAudienceDto {

    @IsEnum(NoteAudienceType)
    audienceType: NoteAudienceType;

    @IsOptional()
    @IsEnum(NoteAudienceRole)
    role?: NoteAudienceRole;

    @IsOptional()
    @IsInt()
    studentId?: number;

    @IsOptional()
    @IsInt()
    teacherId?: number;

    @IsOptional()
    @IsInt()
    classId?: number;

    @IsOptional()
    @IsInt()
    academicYearId?: number;
}

export class CreateNoteDto {

    @IsString()
    @IsNotEmpty()
    title: string;

    @IsString()
    @IsNotEmpty()
    content: string;

    @IsOptional()
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => CreateNoteAudienceDto)
    audiences?: CreateNoteAudienceDto[];
}