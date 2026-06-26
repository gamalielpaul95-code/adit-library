import { DatabaseService } from '../database/database.service';
export declare class FavoritesService {
    private db;
    constructor(db: DatabaseService);
    list(userId: number): Record<string, import("node:sqlite").SQLOutputValue>[];
    add(userId: number, documentId: number): {
        success: boolean;
    };
    remove(userId: number, documentId: number): {
        success: boolean;
    };
}
export declare class FavoritesController {
    private favoritesService;
    constructor(favoritesService: FavoritesService);
    list(req: any): Record<string, import("node:sqlite").SQLOutputValue>[];
    add(documentId: number, req: any): {
        success: boolean;
    };
    remove(documentId: number, req: any): {
        success: boolean;
    };
}
export declare class FavoritesModule {
}
