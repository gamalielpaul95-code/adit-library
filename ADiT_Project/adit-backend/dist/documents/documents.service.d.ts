import { DatabaseService } from '../database/database.service';
import { CreateDocumentDto, UpdateDocumentDto, QueryDocumentsDto } from './dto/document.dto';
export declare class DocumentsService {
    private db;
    constructor(db: DatabaseService);
    private nextCatalogNo;
    search(query: QueryDocumentsDto): {
        items: Record<string, import("node:sqlite").SQLOutputValue>[];
        total: any;
        page: number;
        limit: number;
        totalPages: number;
    };
    findOne(id: number): Record<string, import("node:sqlite").SQLOutputValue>;
    create(dto: CreateDocumentDto, uploadedBy: number): Record<string, import("node:sqlite").SQLOutputValue>;
    update(id: number, dto: UpdateDocumentDto): Record<string, import("node:sqlite").SQLOutputValue>;
    remove(id: number): {
        success: boolean;
    };
    registerDownload(documentId: number, userId: number): Record<string, import("node:sqlite").SQLOutputValue>;
    mostDownloaded(limit?: number): Record<string, import("node:sqlite").SQLOutputValue>[];
    totalCount(): number;
    setFilePath(id: number, relativePath: string): Record<string, import("node:sqlite").SQLOutputValue>;
    setCoverPath(id: number, relativePath: string): Record<string, import("node:sqlite").SQLOutputValue>;
}
