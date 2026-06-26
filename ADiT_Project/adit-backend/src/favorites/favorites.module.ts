import {
  Controller, Delete, Get, Module, Param, ParseIntPipe, Post, Req, UseGuards,
} from '@nestjs/common';
import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { DatabaseModule } from '../database/database.module';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Injectable()
export class FavoritesService {
  constructor(private db: DatabaseService) {}

  list(userId: number) {
    return this.db.db
      .prepare(
        `SELECT d.id, d.catalog_no as catalogNo, d.title, d.author, d.language, d.year,
                c.name as category, f.created_at as savedAt
         FROM favorites f
         JOIN documents d ON d.id = f.document_id
         LEFT JOIN categories c ON c.id = d.category_id
         WHERE f.user_id = ?
         ORDER BY f.created_at DESC`,
      )
      .all(userId);
  }

  add(userId: number, documentId: number) {
    this.db.db
      .prepare('INSERT OR IGNORE INTO favorites (user_id, document_id) VALUES (?, ?)')
      .run(userId, documentId);
    return { success: true };
  }

  remove(userId: number, documentId: number) {
    this.db.db
      .prepare('DELETE FROM favorites WHERE user_id = ? AND document_id = ?')
      .run(userId, documentId);
    return { success: true };
  }
}

@Controller('favorites')
@UseGuards(JwtAuthGuard)
export class FavoritesController {
  constructor(private favoritesService: FavoritesService) {}

  @Get()
  list(@Req() req: any) {
    return this.favoritesService.list(req.user.userId);
  }

  @Post(':documentId')
  add(@Param('documentId', ParseIntPipe) documentId: number, @Req() req: any) {
    return this.favoritesService.add(req.user.userId, documentId);
  }

  @Delete(':documentId')
  remove(@Param('documentId', ParseIntPipe) documentId: number, @Req() req: any) {
    return this.favoritesService.remove(req.user.userId, documentId);
  }
}

@Module({
  imports: [DatabaseModule],
  controllers: [FavoritesController],
  providers: [FavoritesService],
})
export class FavoritesModule {}
