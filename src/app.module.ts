import 'dotenv/config';

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Role } from './entities/role.entity';
import { User } from './entities/user.entity';
import { Ticket } from './entities/ticket.entity';
import { TicketComment } from './entities/ticket-comment.entity';
import { TicketStatusLog } from './entities/ticket-status-log.entity';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { TicketsModule } from './tickets/tickets.module';
import { CommentsModule } from './comments/comments.module';
import { SeederService } from './seeder.service';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DB_HOST || 'localhost',
      port: Number(process.env.DB_PORT || 3306),
      username: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || 'root1234',
      database: process.env.DB_NAME || 'STM_DB',
      entities: [Role, User, Ticket, TicketComment, TicketStatusLog],
      // Use DB_SYNC=true only if TypeORM should create/update tables automatically.
      // If you already created tables via SQL, keep this false.
      synchronize: process.env.DB_SYNC === 'true',
    }),
    TypeOrmModule.forFeature([User, Role]),
    AuthModule,
    UsersModule,
    TicketsModule,
    CommentsModule,
  ],
  providers: [SeederService],
})
export class AppModule { }
