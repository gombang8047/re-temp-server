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
exports.RoomController = void 0;
const common_1 = require("@nestjs/common");
const room_service_1 = require("./room.service");
const crypto_1 = require("crypto");
let RoomController = class RoomController {
    constructor(roomService) {
        this.roomService = roomService;
    }
    async getToken(body) {
        const { roomName, userName } = body;
        if (!roomName || !userName) {
            throw new Error("roomName and userName are required");
        }
        const token = await this.roomService.createToken(roomName, userName);
        return {
            token,
            url: process.env.LIVEKIT_URL || "ws://localhost:7880",
        };
    }
    health() {
        return {
            status: "ok",
            timestamp: new Date().toISOString(),
        };
    }
    async createRoom(body) {
        const roomId = `room-${(0, crypto_1.randomUUID)()}`;
        const frontendUrl = process.env.FRONTEND_URL || "http://localhost:3000";
        return {
            roomId,
            roomUrl: `${frontendUrl}/room/${roomId}`,
            userName: body.userName,
        };
    }
};
exports.RoomController = RoomController;
__decorate([
    (0, common_1.Post)("token"),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], RoomController.prototype, "getToken", null);
__decorate([
    (0, common_1.Get)("health"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], RoomController.prototype, "health", null);
__decorate([
    (0, common_1.Post)("room/create"),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], RoomController.prototype, "createRoom", null);
exports.RoomController = RoomController = __decorate([
    (0, common_1.Controller)("api"),
    __metadata("design:paramtypes", [room_service_1.RoomService])
], RoomController);
//# sourceMappingURL=room.controller.js.map