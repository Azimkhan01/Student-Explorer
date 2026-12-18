
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  type Relation,
} from 'typeorm';
import { Student } from './student.entity.js';
import { Teacher } from './teacher.entity.js';
import { Class } from './class.entity.js';
import { AcademicYear } from './academic-year.entity.js';
import { Note } from './note.entity.js';


export enum NoteAudienceType {
  ALL = 'ALL',
  ROLE = 'ROLE',
  STUDENT = 'STUDENT',
  TEACHER = 'TEACHER',
  CLASS_STUDENTS = 'CLASS_STUDENTS',
}

export enum NoteAudienceRole {
  ACADEMIC = 'ACADEMIC',
  STUDENT = 'STUDENT',
  TEACHER = 'TEACHER',
}

@Entity('note_audiences')
export class NoteAudience {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'note_id' })
  noteId: number;

  @ManyToOne(
    () => Note,
    (note) => note.audiences,
    { onDelete: 'CASCADE' },
  )
  @JoinColumn({ name: 'note_id' })
  note: Relation<Note>;

  @Column({
    name: 'audience_type',
    type: 'enum',
    enum: NoteAudienceType,
  })
  audienceType: NoteAudienceType;

  @Column({
    type: 'enum',
    enum: NoteAudienceRole,
    nullable: true,
  })
  role: NoteAudienceRole | null;

  @Column({ name: 'student_id', nullable: true })
  studentId: number | null;

  @ManyToOne(() => Student, { nullable: true, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'student_id' })
  student: Relation<Student | null>;

  @Column({ name: 'teacher_id', nullable: true })
  teacherId: number | null;

  @ManyToOne(() => Teacher, { nullable: true, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'teacher_id' })
  teacher: Relation<Teacher | null>;

  @Column({ name: 'class_id', nullable: true })
  classId: number | null;

  @ManyToOne(() => Class, { nullable: true, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'class_id' })
  class: Relation<Class | null>;

  @Column({ name: 'academic_year_id', nullable: true })
  academicYearId: number | null;

  @ManyToOne(() => AcademicYear, { nullable: true, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'academic_year_id' })
  academicYear: Relation<AcademicYear | null>;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
