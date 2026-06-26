import { Controller, Get, Module, Req, UseGuards } from '@nestjs/common';
import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { DatabaseModule } from '../database/database.module';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Injectable()
export class DownloadsService {
  constructor(private db: DatabaseService) {}

  history(userId: number) {
    return this.db.db
      .prepare(
        `SELECT dl.id, d.id as documentId, d.catalog_no as catalogNo, d.title,
                c.name as category, dl.downloaded_at as downloadedAt
         FROM downloads dl
         JOIN documents d ON d.id = dl.document_id
         LEFT JOIN categories c ON c.id = d.category_id
         WHERE dl.user_id = ?
         ORDER BY dl.downloaded_at DESC`,
      )
      .all(userId);
  }

  perDay(days = 14) {
    return this.db.db
      .prepare(
        `SELECT date(downloaded_at) as day, COUNT(*) as count
         FROM downloads
         WHERE downloaded_at >= datetime('now', ?)
         GROUP BY day ORDER BY day ASC`,
      )
      .all(`-${days} days`);
  }

  total(): number {
    return (this.db.db.prepare('SELECT COUNT(*) as c FROM downloads').get() as any).c;
  }
}

@Controller('downloads')
@UseGuards(JwtAuthGuard)
export class DownloadsController {
  constructor(private downloadsService: DownloadsService) {}

  @Get('history')
  history(@Req() req: any) {
    return this.downloadsService.history(req.user.userId);
  }
}

@Module({
  imports: [DatabaseModule],
  controllers: [DownloadsController],
  providers: [DownloadsService],
  exports: [DownloadsService],
})
export class DownloadsModule {}
