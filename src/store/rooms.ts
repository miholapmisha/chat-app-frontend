import { create } from 'zustand'
import { isPrivateRoom, type ChatRoom, type PrivateRoom } from '@/types/room';
import type { User } from '@/types/user';

interface RoomsState {
    rooms: ChatRoom[] | undefined;
    setRooms: (rooms: ChatRoom[]) => void;
    addRoom: (room: ChatRoom) => void;
    removeRoom: (roomId: string) => void;
    updateRoom: (roomId: string, updates: Partial<ChatRoom>) => void;
    updateUserInRoom: (userId: string, updates: Partial<User>) => void;
}

const useRoomsStore = create<RoomsState>((set) => ({
    rooms: [],
    setRooms: (rooms) => set({ rooms }),
    addRoom: (room) => set((state) => ({ rooms: state.rooms && [...state.rooms, room] })),
    removeRoom: (roomId) => set((state) => ({
        rooms: state.rooms?.filter((room: ChatRoom) => room._id !== roomId)
    })),
    updateRoom: (roomId, updates) => set((state) => ({
        rooms: state.rooms?.map((room: ChatRoom) =>
            room._id === roomId ? { ...room, ...updates } as ChatRoom : room
        )
    })),
    updateUserInRoom: (userId: string, updates) => set((state) => ({
        rooms: state.rooms?.map((room: ChatRoom) => {
            if (isPrivateRoom(room)) {
                return {
                    ...room,
                    members: room.members
                        .filter(member => member._id === userId)
                        .map(member => ({ ...member, ...updates }))
                } as PrivateRoom;
            }

            return room;
        })
    }))
}));

export default useRoomsStore;