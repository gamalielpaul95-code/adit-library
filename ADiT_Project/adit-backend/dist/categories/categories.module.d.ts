import { DatabaseService } from '../database/database.service';
export declare class CategoriesService {
    private db;
    constructor(db: DatabaseService);
    findAll(): Record<string, import("node:sqlite").SQLOutputValue>[];
}
export declare class CategoriesController {
    private categoriesService;
    constructor(categoriesService: CategoriesService);
    findAll(): Record<string, import("node:sqlite").SQLOutputValue>[];
}
export declare class CategoriesModule {
}
