import { UsersService } from '../users/users.service';
import { DocumentsService } from '../documents/documents.service';
import { DownloadsService } from '../downloads/downloads.module';
export declare class ReportsController {
    private usersService;
    private documentsService;
    private downloadsService;
    constructor(usersService: UsersService, documentsService: DocumentsService, downloadsService: DownloadsService);
    overview(): {
        totalUsers: number;
        totalDocuments: number;
        totalDownloads: number;
        downloadsPerDay: Record<string, import("node:sqlite").SQLOutputValue>[];
        mostDownloaded: Record<string, import("node:sqlite").SQLOutputValue>[];
    };
}
export declare class ReportsModule {
}
