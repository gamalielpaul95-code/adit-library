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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DownloadsModule = exports.DownloadsController = exports.DownloadsService = void 0;
const common_1 = require("@nestjs/common");
const common_2 = require("@nestjs/common");
const database_service_1 = require("../database/database.service");
const database_module_1 = require("../database/database.module");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
let DownloadsService = class DownloadsService {
    db;
    constructor(db) {
        this.db = db;
    }
    history(userId) {
        return this.db.db
            .prepare(`SELECT dl.id, d.id as documentId, d.catalog_no as catalogNo, d.title,
                c.name as category, dl.downloaded_at as downloadedAt
         FROM downloads dl
         JOIN documents d ON d.id = dl.document_id
         LEFT JOIN categories c ON c.id = d.category_id
         WHERE dl.user_id = ?
         ORDER BY dl.downloaded_at DESC`)
            .all(userId);
    }
    perDay(days = 14) {
        return this.db.db
            .prepare(`SELECT date(downloaded_at) as day, COUNT(*) as count
         FROM downloads
         WHERE downloaded_at >= datetime('now', ?)
         GROUP BY day ORDER BY day ASC`)
            .all(`-${days} days`);
    }
    total() {
        return this.db.db.prepare('SELECT COUNT(*) as c FROM downloads').get().c;
    }
};
exports.DownloadsService = DownloadsService;
exports.DownloadsService = DownloadsService = __decorate([
    (0, common_2.Injectable)(),
    __metadata("design:paramtypes", [database_service_1.DatabaseService])
], DownloadsService);
let DownloadsController = class DownloadsController {
    downloadsService;
    constructor(downloadsService) {
        this.downloadsService = downloadsService;
    }
    history(req) {
        return this.downloadsService.history(req.user.userId);
    }
};
exports.DownloadsController = DownloadsController;
__decorate([
    (0, common_1.Get)('history'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], DownloadsController.prototype, "history", null);
exports.DownloadsController = DownloadsController = __decorate([
    (0, common_1.Controller)('downloads'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __metadata("design:paramtypes", [DownloadsService])
], DownloadsController);
let DownloadsModule = class DownloadsModule {
};
exports.DownloadsModule = DownloadsModule;
exports.DownloadsModule = DownloadsModule = __decorate([
    (0, common_1.Module)({
        imports: [database_module_1.DatabaseModule],
        controllers: [DownloadsController],
        providers: [DownloadsService],
        exports: [DownloadsService],
    })
], DownloadsModule);
//# sourceMappingURL=downloads.module.js.map