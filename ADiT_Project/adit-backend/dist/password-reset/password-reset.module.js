"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PasswordResetModule = exports.PasswordResetController = exports.PasswordResetService = void 0;
const common_1 = require("@nestjs/common");
const common_2 = require("@nestjs/common");
const crypto_1 = require("crypto");
const bcrypt = __importStar(require("bcryptjs"));
const database_service_1 = require("../database/database.service");
const database_module_1 = require("../database/database.module");
const users_module_1 = require("../users/users.module");
const users_service_1 = require("../users/users.service");
let PasswordResetService = class PasswordResetService {
    db;
    usersService;
    constructor(db, usersService) {
        this.db = db;
        this.usersService = usersService;
        this.db.db.exec(`
      CREATE TABLE IF NOT EXISTS password_reset_tokens (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        token TEXT UNIQUE NOT NULL,
        expires_at TEXT NOT NULL,
        used INTEGER NOT NULL DEFAULT 0,
        created_at TEXT NOT NULL DEFAULT (datetime('now'))
      );
    `);
    }
    async requestReset(email) {
        const user = this.usersService.findByEmail(email);
        if (!user)
            return { message: 'Kama email ipo, ujumbe utumwe.' };
        this.db.db
            .prepare(`UPDATE password_reset_tokens SET used = 1 WHERE user_id = ?`)
            .run(user.id);
        const token = (0, crypto_1.randomBytes)(32).toString('hex');
        const expiresAt = new Date(Date.now() + 60 * 60 * 1000).toISOString();
        this.db.db
            .prepare(`INSERT INTO password_reset_tokens (user_id, token, expires_at) VALUES (?, ?, ?)`)
            .run(user.id, token, expiresAt);
        return {
            message: 'Kama email ipo, ujumbe utumwe. (Dev mode: token inaonyeshwa hapa)',
            token,
        };
    }
    async resetPassword(token, newPassword) {
        const record = this.db.db
            .prepare(`SELECT * FROM password_reset_tokens WHERE token = ? AND used = 0`)
            .get(token);
        if (!record)
            throw new common_1.BadRequestException('Token si sahihi au imetumika tayari.');
        if (new Date(record.expires_at) < new Date()) {
            throw new common_1.BadRequestException('Token imekwisha muda wake. Omba upya.');
        }
        const hashed = await bcrypt.hash(newPassword, 10);
        this.usersService.updatePassword(record.user_id, hashed);
        this.db.db
            .prepare(`UPDATE password_reset_tokens SET used = 1 WHERE id = ?`)
            .run(record.id);
        return { message: 'Nenosiri limebadilishwa. Unaweza kuingia sasa.' };
    }
};
exports.PasswordResetService = PasswordResetService;
exports.PasswordResetService = PasswordResetService = __decorate([
    (0, common_2.Injectable)(),
    __metadata("design:paramtypes", [database_service_1.DatabaseService,
        users_service_1.UsersService])
], PasswordResetService);
let PasswordResetController = class PasswordResetController {
    passwordResetService;
    constructor(passwordResetService) {
        this.passwordResetService = passwordResetService;
    }
    requestReset(body) {
        if (!body.email)
            throw new common_1.BadRequestException('Email inahitajika.');
        return this.passwordResetService.requestReset(body.email);
    }
    resetPassword(body) {
        if (!body.token || !body.password)
            throw new common_1.BadRequestException('Token na nenosiri vinahitajika.');
        if (body.password.length < 6)
            throw new common_1.BadRequestException('Nenosiri lazima liwe na herufi 6 au zaidi.');
        return this.passwordResetService.resetPassword(body.token, body.password);
    }
};
exports.PasswordResetController = PasswordResetController;
__decorate([
    (0, common_1.Post)('forgot-password'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], PasswordResetController.prototype, "requestReset", null);
__decorate([
    (0, common_1.Post)('reset-password'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], PasswordResetController.prototype, "resetPassword", null);
exports.PasswordResetController = PasswordResetController = __decorate([
    (0, common_1.Controller)('auth'),
    __metadata("design:paramtypes", [PasswordResetService])
], PasswordResetController);
let PasswordResetModule = class PasswordResetModule {
};
exports.PasswordResetModule = PasswordResetModule;
exports.PasswordResetModule = PasswordResetModule = __decorate([
    (0, common_1.Module)({
        imports: [database_module_1.DatabaseModule, users_module_1.UsersModule],
        controllers: [PasswordResetController],
        providers: [PasswordResetService],
    })
], PasswordResetModule);
//# sourceMappingURL=password-reset.module.js.map