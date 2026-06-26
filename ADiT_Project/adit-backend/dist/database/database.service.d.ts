import { OnModuleInit } from '@nestjs/common';
import { DatabaseSync } from 'node:sqlite';
export declare class DatabaseService implements OnModuleInit {
    db: DatabaseSync;
    constructor();
    onModuleInit(): Promise<void>;
    private createSchema;
    private seed;
}
