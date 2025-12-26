import { RoomService } from "./room.service";
interface TokenRequest {
    roomName: string;
    userName: string;
}
interface TokenResponse {
    token: string;
    url: string;
}
export declare class RoomController {
    private readonly roomService;
    constructor(roomService: RoomService);
    getToken(body: TokenRequest): Promise<TokenResponse>;
    health(): {
        status: string;
        timestamp: string;
    };
    createRoom(body: {
        userName: string;
    }): Promise<{
        roomId: string;
        roomUrl: string;
        userName: string;
    }>;
}
export {};
