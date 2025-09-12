import type { User } from "./user";

export interface BaseRoom {
    _id: string;
    members: User[];
    name?: string;
}

export interface PrivateRoom extends BaseRoom {
    type: 'private';
}

export interface PublicRoom extends BaseRoom {
    type: 'public';
}

export const isPrivateRoom = (room: ChatRoom): room is PrivateRoom => {
    return room.type === 'private';
};

export const isPublicRoom = (room: ChatRoom): room is PublicRoom => {
    return room.type === 'public';
};


export type ChatRoom = PrivateRoom | PublicRoom