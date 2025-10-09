import { create } from 'zustand'
import { type ChatRoom } from '@/types/room';
import type { User } from '@/types/user';

interface RoomsState {
    activeRoom: ChatRoom | null;
    rooms: ChatRoom[] | undefined;
    setRooms: (rooms: ChatRoom[]) => void;
    addRoom: (room: ChatRoom) => void;
    removeRoom: (roomId: string) => void;
    updateRoom: (roomId: string, updates: Partial<ChatRoom>) => void;
    replaceRoom: (oldRoomId: string, newRoom: ChatRoom) => void;
    updateUserInRoom: (userId: string, updates: Partial<User>) => void;
    setActiveRoom: (room: ChatRoom | null) => void;
}

const updateUserInMembers = (room: ChatRoom, userId: string, updates: Partial<User>): ChatRoom => {
    const hasMember = room.members.some(member => member._id === userId);
    if (!hasMember) return room;

    return {
        ...room,
        members: room.members.map(member =>
            member._id === userId ? { ...member, ...updates } : member
        )
    };
};

const useRoomsStore = create<RoomsState>((set) => ({
    activeRoom: null,
    rooms: [],
    setRooms: (rooms) => set({ rooms }),
    addRoom: (room) => set((state) => ({ rooms: state.rooms && [...state.rooms, room] })),
    removeRoom: (roomId) => set((state) => ({
        rooms: state.rooms?.filter((room: ChatRoom) => room._id !== roomId)
    })),
    updateRoom: (roomId, updates) => set((state) => ({
        rooms: state.rooms?.map((room: ChatRoom) =>
            room._id === roomId ? { ...room, ...updates } : room
        )
    })),
    updateUserInRoom: (userId, updates) => set((state) => ({
        rooms: state.rooms?.map(room => updateUserInMembers(room, userId, updates)),
        activeRoom: state.activeRoom
            ? updateUserInMembers(state.activeRoom, userId, updates)
            : null,
    })),
    replaceRoom: (oldRoomId, newRoom) => set((state) => ({
        rooms: state.rooms?.map((room) =>
            room._id === oldRoomId ? newRoom : room
        ),
        activeRoom: state.activeRoom?._id === oldRoomId 
            ? newRoom 
            : state.activeRoom
    })),
    setActiveRoom: (room) => set({ activeRoom: room }),
}));

export default useRoomsStore;