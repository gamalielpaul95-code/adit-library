import { DatabaseService } from '../database/database.service';
export declare class NotificationsService {
    private db;
    constructor(db: DatabaseService);
    list(limit?: number): Record<string, import("node:sqlite").SQLOutputValue>[];
    create(title: string, message: string): Record<string, import("node:sqlite").SQLOutputValue> | undefined;
    delete(id: number): {
        success: boolean;
    };
    count(): number;
}
export declare class NotificationsController {
    private notificationsService;
    constructor(notificationsService: NotificationsService);
    list(): Record<string, import("node:sqlite").SQLOutputValue>[];
    create(body: {
        title: string;
        message: string;
    }): Record<string, import("node:sqlite").SQLOutputValue> | undefined;
    delete(id: number): {
        success: boolean;
    };
}
export declare class NotificationsModule {
}
