import { Controller, Get, Module } from '@nestjs/common';
import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { DatabaseModule } from '../database/database.module';

@Injectable()
export class CategoriesService {
  constructor(private db: DatabaseService) {}

  findAll() {
    return this.db.db
      .prepare(
        `SELECT c.id, c.name, c.slug, c.description,
                COUNT(d.id) as documentCount
         FROM categories c
         LEFT JOIN documents d ON d.category_id = c.id
         GROUP BY c.id
         ORDER BY c.name ASC`,
      )
      .all();
  }
}

@Controller('categories')
export class CategoriesController {
  constructor(private categoriesService: CategoriesService) {}

  @Get()
  findAll() {
    return this.categoriesService.findAll();
  }
}

@Module({
  imports: [DatabaseModule],
  controllers: [CategoriesController],
  providers: [CategoriesService],
})
export class CategoriesModule {}
