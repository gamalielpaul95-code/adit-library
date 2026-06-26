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
exports.FavoritesModule = exports.FavoritesController = exports.FavoritesService = void 0;
const common_1 = require("@nestjs/common");
const common_2 = require("@nestjs/common");
const database_service_1 = require("../database/database.service");
const database_module_1 = require("../database/database.module");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
let FavoritesService = class FavoritesService {
    db;
    constructor(db) {
        this.db = db;
    }
    list(userId) {
        return this.db.db
            .prepare(`SELECT d.id, d.catalog_no as catalogNo, d.title, d.author, d.language, d.year,
                c.name as category, f.created_at as savedAt
         FROM favorites f
         JOIN documents d ON d.id = f.document_id
         LEFT JOIN categories c ON c.id = d.category_id
         WHERE f.user_id = ?
         ORDER BY f.created_at DESC`)
            .all(userId);
    }
    add(userId, documentId) {
        this.db.db
            .prepare('INSERT OR IGNORE INTO favorites (user_id, document_id) VALUES (?, ?)')
            .run(userId, documentId);
        return { success: true };
    }
    remove(userId, documentId) {
        this.db.db
            .prepare('DELETE FROM favorites WHERE user_id = ? AND document_id = ?')
            .run(userId, documentId);
        return { success: true };
    }
};
exports.FavoritesService = FavoritesService;
exports.FavoritesService = FavoritesService = __decorate([
    (0, common_2.Injectable)(),
    __metadata("design:paramtypes", [database_service_1.DatabaseService])
], FavoritesService);
let FavoritesController = class FavoritesController {
    favoritesService;
    constructor(favoritesService) {
        this.favoritesService = favoritesService;
    }
    list(req) {
        return this.favoritesService.list(req.user.userId);
    }
    add(documentId, req) {
        return this.favoritesService.add(req.user.userId, documentId);
    }
    remove(documentId, req) {
        return this.favoritesService.remove(req.user.userId, documentId);
    }
};
exports.FavoritesController = FavoritesController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], FavoritesController.prototype, "list", null);
__decorate([
    (0, common_1.Post)(':documentId'),
    __param(0, (0, common_1.Param)('documentId', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", void 0)
], FavoritesController.prototype, "add", null);
__decorate([
    (0, common_1.Delete)(':documentId'),
    __param(0, (0, common_1.Param)('documentId', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", void 0)
], FavoritesController.prototype, "remove", null);
exports.FavoritesController = FavoritesController = __decorate([
    (0, common_1.Controller)('favorites'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __metadata("design:paramtypes", [FavoritesService])
], FavoritesController);
let FavoritesModule = class FavoritesModule {
};
exports.FavoritesModule = FavoritesModule;
exports.FavoritesModule = FavoritesModule = __decorate([
    (0, common_1.Module)({
        imports: [database_module_1.DatabaseModule],
        controllers: [FavoritesController],
        providers: [FavoritesService],
    })
], FavoritesModule);
//# sourceMappingURL=favorites.module.js.map