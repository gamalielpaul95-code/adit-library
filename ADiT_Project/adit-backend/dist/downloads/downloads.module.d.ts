import { DatabaseService } from '../database/database.service';
export declare class DownloadsService {
    private db;
    constructor(db: DatabaseService);
    history(userId: number): Record<string, import("node:sqlite").SQLOutputValue>[];
    perDay(days?: number): Record<string, import("node:sqlite").SQLOutputValue>[];
    total(): number;
}
export declare class DownloadsController {
    private downloadsService;
    constructor(downloadsService: DownloadsService);
    history(req: any): Record<string, import("node:sqlite").SQLOutputValue>[];
}
export declare class DownloadsModule {
}
