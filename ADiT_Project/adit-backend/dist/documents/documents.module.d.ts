import { DocumentsService } from './documents.service';
import { CreateDocumentDto, UpdateDocumentDto, QueryDocumentsDto } from './dto/document.dto';
export declare class DocumentsController {
    private documentsService;
    constructor(documentsService: DocumentsService);
    search(query: QueryDocumentsDto): {
        items: Record<string, import("node:sqlite").SQLOutputValue>[];
        total: any;
        page: number;
        limit: number;
        totalPages: number;
    };
    findOne(id: number): Record<string, import("node:sqlite").SQLOutputValue>;
    download(id: number, req: any): Record<string, import("node:sqlite").SQLOutputValue>;
    create(dto: CreateDocumentDto, req: any): Record<string, import("node:sqlite").SQLOutputValue>;
    update(id: number, dto: UpdateDocumentDto): Record<string, import("node:sqlite").SQLOutputValue>;
    remove(id: number): {
        success: boolean;
    };
    uploadFile(id: number, file: Express.Multer.File): Record<string, import("node:sqlite").SQLOutputValue>;
    uploadCover(id: number, file: Express.Multer.File): Record<string, import("node:sqlite").SQLOutputValue>;
}
export declare class DocumentsModule {
}
