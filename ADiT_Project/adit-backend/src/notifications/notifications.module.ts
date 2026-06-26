import { Body, Controller, Delete, Get, Module, Param, ParseIntPipe, Post, UseGuards } from '@nestjs/common';
import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { DatabaseModule } from '../database/database.module';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Roles, RolesGuard } from '../auth/roles.guard';

@Injectable()
export class NotificationsService {
  constructor(private db: DatabaseService) {}

  list(limit = 20) {
    return this.db.db
      .prepare(`SELECT * FROM notifications ORDER BY created_at DESC LIMIT ?`)
      .all(limit);
  }

  create(title: string, message: string) {
    const result = this.db.db
      .prepare(`INSERT INTO notifications (title, message) VALUES (?, ?)`)
      .run(title, message);
    return this.db.db
      .prepare(`SELECT * FROM notifications WHERE id = ?`)
      .get(result.lastInsertRowid);
  }

  delete(id: number) {
    this.db.db.prepare(`DELETE FROM notifications WHERE id = ?`).run(id);
    return { success: true };
  }

  count(): number {
    return (this.db.db.prepare('SELECT COUNT(*) as c FROM notifications').get() as any).c;
  }
}

@Controller('notifications')
export class NotificationsController {
  constructor(private notificationsService: NotificationsService) {}

  // All authenticated users can see notifications
  @UseGuards(JwtAuthGuard)
  @Get()
  list() {
    return this.notificationsService.list();
  }

  // Admin only: create notification
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @Post()
  create(@Body() body: { title: string; message: string }) {
    return this.notificationsService.create(body.title, body.message);
  }

  // Admin only: delete notification
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @Delete(':id')
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.notificationsService.delete(id);
  }
}

@Module({
  imports: [DatabaseModule],
  controllers: [NotificationsController],
  providers: [NotificationsService],
  exports: [NotificationsService],
})
export class NotificationsModule {}
