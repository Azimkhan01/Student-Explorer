
import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { SocketModule } from './socket/socket.module.js';
import { AuthModule } from './auth/auth.module.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StudentModule } from './student/student.module.js';
import { ConfigModule } from '@nestjs/config';
import { TeacherModule } from './teacher/teacher.module.js';
import { AcademicModule } from './academic/academic.module.js';
import { StudentEnrollmentModule } from './student-enrollment/student-enrollment.module.js';
import { AttendanceModule } from './attendance/attendance.module.js';
import { ExamModule } from './exam/exam.module.js';
import { ExamResultModule } from './exam-result/exam-result.module.js';
import { StudentExamResultModule } from './student-exam-result/student-exam-result.module.js';
import { QuickzyModule } from './quickzy/quickzy.module.js';
import { Entities } from './entity/index.js';
import { RedisModule } from './utils/redis/redis.module.js';
import { NotesModule } from './notes/notes.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5431,
      username: 'postgres',
      password: 'admin',
      database: 'learning',
      entities: Entities,
      synchronize: true,
    }),
    SocketModule,
    AuthModule,
    StudentModule,
    TeacherModule,
    AcademicModule,
    StudentEnrollmentModule,
    AttendanceModule,
    ExamModule,
    ExamResultModule,
    StudentExamResultModule,
    QuickzyModule,
    RedisModule,
    NotesModule
  ],

  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
