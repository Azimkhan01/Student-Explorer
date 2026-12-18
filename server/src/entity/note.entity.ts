
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
  Index,
  type Relation,
} from 'typeorm';
import { NoteAudience } from './note-audience.entity.js';


export enum NoteStatus {
  DRAFT = 'draft',
  PUBLISHED = 'published',
  ARCHIVED = 'archived',
}

@Entity('notes')
export class Note {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 255 })
  title: string;

  @Column({ type: 'text' })
  content: string;

  // ID of the user who created this note.
  // Can represent a teacher or admin.
  @Column({
    name: 'created_by_id',
    type: 'int',
    nullable: true,
})
createdById: number | null;

  @Column({ name: 'created_by_role', length: 30 })
  createdByRole: string;

  @Column({
    type: 'enum',
    enum: NoteStatus,
    default: NoteStatus.DRAFT,
  })
  status: NoteStatus;

  // Null means the note never expires.
  @Index()
  @Column({
    name: 'expires_at',
    type: 'timestamp',
    nullable: true,
  })
  expiresAt: Date | null;

  @OneToMany(
    () => NoteAudience,
    (audience) => audience.note,
    { cascade: true },
  )
  audiences: Relation<NoteAudience[]>;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
