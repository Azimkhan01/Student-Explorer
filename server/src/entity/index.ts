import { AcademicYear } from './academic-year.entity.js';
import { Class } from './class.entity.js';
import { Student } from './student.entity.js';
import { StudentEnrollment } from './student-enrollment.entity.js';
import { Teacher } from './teacher.entity.js';
import { Subject } from './subject.entity.js';
import { ClassSubject } from './class-subject.entity.js';
import { Attendance } from './attendance.entity.js';
import { Exam } from './exam.entity.js';
import { ExamResult } from './exam-result.entity.js';
import { AttendanceSession } from './attendance-session.entity.js';
import { QnA } from './qna.entity.js';
import { Quickzy } from './quickzy.entity.js';
import { Note } from './note.entity.js';
import { NoteAudience } from './note-audience.entity.js';

export * from './academic-year.entity.js';
export * from './class.entity.js';
export * from './student.entity.js';
export * from './student-enrollment.entity.js';
export * from './teacher.entity.js';
export * from './subject.entity.js';
export * from './class-subject.entity.js';
export * from './attendance.entity.js';
export * from './exam.entity.js';
export * from './exam-result.entity.js';
export * from './attendance-session.entity.js';
export * from './qna.entity.js';
export * from './quickzy.entity.js';
export * from './note.entity.js';
export * from './note-audience.entity.js';

export const Entities = [
  AcademicYear,
  Class,
  Student,
  StudentEnrollment,
  Teacher,
  Subject,
  ClassSubject,
  Attendance,
  Exam,
  ExamResult,
  AttendanceSession,
  QnA,
  Quickzy,
  Note,
  NoteAudience,
];