import type { Message } from "./message";
import type { User } from "./user";

export interface BaseRoom {
    _id: string;
    members: User[];
    name?: string;
    lastMessage?: Message;
    newMessages?: number;
}

export interface PrivateRoom extends BaseRoom {
    isOptimistic?: boolean;
    type: 'private';
}

export interface PublicRoom extends BaseRoom {
    type: 'public';
}

export const isPrivateRoom = (room: ChatRoom | undefined): room is PrivateRoom => {
    return room?.type === 'private';
};

export const isPublicRoom = (room: ChatRoom | undefined): room is PublicRoom => {
    return room?.type === 'public';
};

export type ChatRoom = PrivateRoom | PublicRoom

export type ChatRoomPayload = {
    [K in keyof ChatRoom]: ChatRoom[K] extends User[] ? string[] : ChatRoom[K];
};