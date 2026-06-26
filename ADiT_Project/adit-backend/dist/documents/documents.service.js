"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DocumentsService = void 0;
const common_1 = require("@nestjs/common");
const database_service_1 = require("../database/database.service");
let DocumentsService = class DocumentsService {
    db;
    constructor(db) {
        this.db = db;
    }
    nextCatalogNo() {
        const row = this.db.db.prepare('SELECT COUNT(*) as c FROM documents').get();
        const n = row.c + 1 + 1000;
        return `ADiT-${String(n).padStart(4, '0')}`;
    }
    search(query) {
        const page = Math.max(1, parseInt(query.page || '1', 10));
        const limit = Math.min(50, Math.max(1, parseInt(query.limit || '12', 10)));
        const offset = (page - 1) * limit;
        const where = [];
        const params = [];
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
        const total = this.db.db.prepare(countSql).get(...params).c;
        return { items, total, page, limit, totalPages: Math.ceil(total / limit) };
    }
    findOne(id) {
        const doc = this.db.db
            .prepare(`SELECT d.id, d.catalog_no as catalogNo, d.title, d.author, d.language,
                d.publisher, d.year, d.pages, d.download_count as downloadCount,
                d.description, d.tags, d.file_path as filePath, d.cover_path as coverPath,
                d.created_at as createdAt, c.name as category, c.id as categoryId
         FROM documents d
         LEFT JOIN categories c ON c.id = d.category_id
         WHERE d.id = ?`)
            .get(id);
        if (!doc)
            throw new common_1.NotFoundException('Hati haikupatikana.');
        return doc;
    }
    create(dto, uploadedBy) {
        const stmt = this.db.db.prepare(`
      INSERT INTO documents
        (catalog_no, title, author, language, publisher, year, category_id, description, tags, pages, uploaded_by)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
        const result = stmt.run(this.nextCatalogNo(), dto.title, dto.author ?? null, dto.language ?? 'Kiswahili', dto.publisher ?? null, dto.year ?? null, dto.categoryId ?? null, dto.description ?? null, dto.tags ?? null, dto.pages ?? 0, uploadedBy);
        return this.findOne(Number(result.lastInsertRowid));
    }
    update(id, dto) {
        this.findOne(id);
        this.db.db
            .prepare(`UPDATE documents SET
          title = COALESCE(?, title),
          author = COALESCE(?, author),
          language = COALESCE(?, language),
          publisher = COALESCE(?, publisher),
          year = COALESCE(?, year),
          category_id = COALESCE(?, category_id),
          description = COALESCE(?, description),
          tags = COALESCE(?, tags),
          pages = COALESCE(?, pages)
         WHERE id = ?`)
            .run(dto.title ?? null, dto.author ?? null, dto.language ?? null, dto.publisher ?? null, dto.year ?? null, dto.categoryId ?? null, dto.description ?? null, dto.tags ?? null, dto.pages ?? null, id);
        return this.findOne(id);
    }
    remove(id) {
        this.findOne(id);
        this.db.db.prepare('DELETE FROM favorites WHERE document_id = ?').run(id);
        this.db.db.prepare('DELETE FROM downloads WHERE document_id = ?').run(id);
        this.db.db.prepare('DELETE FROM documents WHERE id = ?').run(id);
        return { success: true };
    }
    registerDownload(documentId, userId) {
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
            .prepare(`SELECT id, catalog_no as catalogNo, title, download_count as downloadCount
         FROM documents ORDER BY download_count DESC LIMIT ?`)
            .all(limit);
    }
    totalCount() {
        return this.db.db.prepare('SELECT COUNT(*) as c FROM documents').get().c;
    }
    setFilePath(id, relativePath) {
        this.findOne(id);
        this.db.db.prepare('UPDATE documents SET file_path = ? WHERE id = ?').run(relativePath, id);
        return this.findOne(id);
    }
    setCoverPath(id, relativePath) {
        this.findOne(id);
        this.db.db.prepare('UPDATE documents SET cover_path = ? WHERE id = ?').run(relativePath, id);
        return this.findOne(id);
    }
};
exports.DocumentsService = DocumentsService;
exports.DocumentsService = DocumentsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [database_service_1.DatabaseService])
], DocumentsService);
//# sourceMappingURL=documents.service.js.map