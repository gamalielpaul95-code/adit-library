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
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReportsModule = exports.ReportsController = void 0;
const common_1 = require("@nestjs/common");
const database_module_1 = require("../database/database.module");
const users_module_1 = require("../users/users.module");
const documents_module_1 = require("../documents/documents.module");
const downloads_module_1 = require("../downloads/downloads.module");
const users_service_1 = require("../users/users.service");
const documents_service_1 = require("../documents/documents.service");
const downloads_module_2 = require("../downloads/downloads.module");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const roles_guard_1 = require("../auth/roles.guard");
let ReportsController = class ReportsController {
    usersService;
    documentsService;
    downloadsService;
    constructor(usersService, documentsService, downloadsService) {
        this.usersService = usersService;
        this.documentsService = documentsService;
        this.downloadsService = downloadsService;
    }
    overview() {
        return {
            totalUsers: this.usersService.count(),
            totalDocuments: this.documentsService.totalCount(),
            totalDownloads: this.downloadsService.total(),
            downloadsPerDay: this.downloadsService.perDay(14),
            mostDownloaded: this.documentsService.mostDownloaded(5),
        };
    }
};
exports.ReportsController = ReportsController;
__decorate([
    (0, common_1.Get)('overview'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ReportsController.prototype, "overview", null);
exports.ReportsController = ReportsController = __decorate([
    (0, common_1.Controller)('reports'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_guard_1.Roles)('admin'),
    __metadata("design:paramtypes", [users_service_1.UsersService,
        documents_service_1.DocumentsService,
        downloads_module_2.DownloadsService])
], ReportsController);
let ReportsModule = class ReportsModule {
};
exports.ReportsModule = ReportsModule;
exports.ReportsModule = ReportsModule = __decorate([
    (0, common_1.Module)({
        imports: [database_module_1.DatabaseModule, users_module_1.UsersModule, documents_module_1.DocumentsModule, downloads_module_1.DownloadsModule],
        controllers: [ReportsController],
    })
], ReportsModule);
//# sourceMappingURL=reports.module.js.map