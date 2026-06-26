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
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const bcrypt = __importStar(require("bcryptjs"));
const users_service_1 = require("../users/users.service");
const roleNames = {
    1: 'admin',
    2: 'registered_user',
    3: 'librarian',
    4: 'guest',
};
let AuthService = class AuthService {
    usersService;
    jwtService;
    constructor(usersService, jwtService) {
        this.usersService = usersService;
        this.jwtService = jwtService;
    }
    issueToken(user) {
        const payload = { sub: user.id, email: user.email, role: roleNames[user.role_id] };
        return this.jwtService.sign(payload);
    }
    async register(dto) {
        const existing = this.usersService.findByEmail(dto.email);
        if (existing)
            throw new common_1.ConflictException('Email hii tayari imesajiliwa.');
        const hashed = await bcrypt.hash(dto.password, 10);
        const user = this.usersService.create({
            name: dto.name,
            email: dto.email,
            password: hashed,
            isVerified: false,
        });
        return {
            accessToken: this.issueToken(user),
            user: this.usersService.toPublic(user),
        };
    }
    async login(dto) {
        const user = this.usersService.findByEmail(dto.email);
        if (!user || !user.password) {
            throw new common_1.UnauthorizedException('Email au nenosiri sio sahihi.');
        }
        const valid = await bcrypt.compare(dto.password, user.password);
        if (!valid)
            throw new common_1.UnauthorizedException('Email au nenosiri sio sahihi.');
        return {
            accessToken: this.issueToken(user),
            user: this.usersService.toPublic(user),
        };
    }
    async googleSignIn(dto) {
        if (!dto.email || !dto.googleId) {
            throw new common_1.UnauthorizedException('Taarifa za Google hazijakamilika.');
        }
        let user = this.usersService.findByGoogleId(dto.googleId);
        if (!user) {
            user = this.usersService.findByEmail(dto.email);
        }
        if (!user) {
            user = this.usersService.create({
                name: dto.name || dto.email.split('@')[0],
                email: dto.email,
                googleId: dto.googleId,
                avatarUrl: dto.avatarUrl,
                isVerified: true,
            });
        }
        return {
            accessToken: this.issueToken(user),
            user: this.usersService.toPublic(user),
        };
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [users_service_1.UsersService,
        jwt_1.JwtService])
], AuthService);
//# sourceMappingURL=auth.service.js.map