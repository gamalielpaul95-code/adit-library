import { Injectable, NotFoundException } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { CreateDocumentDto, UpdateDocumentDto, QueryDocumentsDto } from './dto/document.dto';

@Injectable()
export class DocumentsService {
  constructor(private db: DatabaseService) {}

  private nextCatalogNo(): string {
    const row = this.db.db.prepare('SELECT COUNT(*) as c FROM documents').get() as any;
    const n = (row.c as number) + 1 + 1000;
    return `ADiT-${String(n).padStart(4, '0')}`;
  }

  search(query: QueryDocumentsDto) {
    const page = Math.max(1, parseInt(query.page || '1', 10));
    const limit = Math.min(50, Math.max(1, parseInt(query.limit || '12', 10)));
    const offset = (page - 1) * limit;

    const where: string[] = [];
    const params: any[] = [];

    if (query.q) {
      where.push('(d.title LIKE ? OR d.author LIKE ? OR d.description LIKE ?)');
      const like = `%${query.q}%`;
      params.push(like, like, like);
    }
    if (query.category) {
      where.push('c.name = ?');
      params.push(query.category);
    }
    if (query.language) {
      where.push('d.language = ?');
      params.push(query.language);
    }
    if (query.author) {
      where.push('d.author LIKE ?');
      params.push(`%${query.author}%`);
    }

    const whereSql = where.length ? `WHERE ${where.join(' AND ')}` : '';

    const baseSelect = `
      SELECT d.id, d.catalog_no as catalogNo, d.title, d.author, d.language,
             d.publisher, d.year, d.pages, d.download_count as downloadCount,
             d.description, d.tags, d.created_at as createdAt,
             c.name as category, c.id as categoryId
      FROM documents d
      LEFT JOIN categories c ON c.id = d.category_id
      ${whereSql}
      ORDER BY d.created_at DESC
      LIMIT ? OFFSET ?
    `;
    const items = this.db.db.prepare(baseSelect).all(...params, limit, offset);

    const countSql = `
      SELECT COUNT(*) as c
      FROM documents d
      LEFT JOIN categories c ON c.id = d.category_id
      ${whereSql}
    `;
    const total = (this.db.db.prepare(countSql).get(...params) as any).c;

    return { items, total, page, limit, totalPages: Math.ceil(total / limit) };
  }

  findOne(id: number) {
    const doc = this.db.db
      .prepare(
        `SELECT d.id, d.catalog_no as catalogNo, d.title, d.author, d.language,
                d.publisher, d.year, d.pages, d.download_count as downloadCount,
                d.description, d.tags, d.file_path as filePath, d.cover_path as coverPath,
                d.created_at as createdAt, c.name as category, c.id as categoryId
         FROM documents d
         LEFT JOIN categories c ON c.id = d.category_id
         WHERE d.id = ?`,
      )
      .get(id);
    if (!doc) throw new NotFoundException('Hati haikupatikana.');
    return doc;
  }

  create(dto: CreateDocumentDto, uploadedBy: number) {
    const stmt = this.db.db.prepare(`
      INSERT INTO documents
        (catalog_no, title, author, language, publisher, year, category_id, description, tags, pages, uploaded_by)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    const result = stmt.run(
      this.nextCatalogNo(),
      dto.title,
      dto.author ?? null,
      dto.language ?? 'Kiswahili',
      dto.publisher ?? null,
      dto.year ?? null,
      dto.categoryId ?? null,
      dto.description ?? null,
      dto.tags ?? null,
      dto.pages ?? 0,
      uploadedBy,
    );
    return this.findOne(Number(result.lastInsertRowid));
  }

  update(id: number, dto: UpdateDocumentDto) {
    this.findOne(id); // throws if missing
    this.db.db
      .prepare(
        `UPDATE documents SET
          title = COALESCE(?, title),
          author = COALESCE(?, author),
          language = COALESCE(?, language),
          publisher = COALESCE(?, publisher),
          year = COALESCE(?, year),
          category_id = COALESCE(?, category_id),
          description = COALESCE(?, description),
          tags = COALESCE(?, tags),
          pages = COALESCE(?, pages)
         WHERE id = ?`,
      )
      .run(
        dto.title ?? null,
        dto.author ?? null,
        dto.language ?? null,
        dto.publisher ?? null,
        dto.year ?? null,
        dto.categoryId ?? null,
        dto.description ?? null,
        dto.tags ?? null,
        dto.pages ?? null,
        id,
      );
    return this.findOne(id);
  }

  remove(id: number) {
    this.findOne(id);
    this.db.db.prepare('DELETE FROM favorites WHERE document_id = ?').run(id);
    this.db.db.prepare('DELETE FROM downloads WHERE document_id = ?').run(id);
    this.db.db.prepare('DELETE FROM documents WHERE id = ?').run(id);
    return { success: true };
  }

  registerDownload(documentId: number, userId: number) {
    this.findOne(documentId);
    this.db.db
      .prepare('INSERT INTO downloads (user_id, document_id) VALUES (?, ?)')
      .run(userId, documentId);
    this.db.db
      .prepare('UPDATE documents SET download_count = download_count + 1 WHERE id = ?')
      .run(documentId);
    return this.findOne(documentId);
  }

  mostDownloaded(limit = 5) {
    return this.db.db
      .prepare(
        `SELECT id, catalog_no as catalogNo, title, download_count as downloadCount
         FROM documents ORDER BY download_count DESC LIMIT ?`,
      )
      .all(limit);
  }

  totalCount(): number {
    return (this.db.db.prepare('SELECT COUNT(*) as c FROM documents').get() as any).c;
  }

  setFilePath(id: number, relativePath: string) {
    this.findOne(id);
    this.db.db.prepare('UPDATE documents SET file_path = ? WHERE id = ?').run(relativePath, id);
    return this.findOne(id);
  }

  setCoverPath(id: number, relativePath: string) {
    this.findOne(id);
    this.db.db.prepare('UPDATE documents SET cover_path = ? WHERE id = ?').run(relativePath, id);
    return this.findOne(id);
  }
}
