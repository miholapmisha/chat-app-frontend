import { create } from 'zustand'
import type { User } from '../types/user';

interface UsersState {
    users: User[];
    setUsers: (users: User[]) => void;
    addUser: (user: User) => void;
    removeUser: (userId: string) => void;
    updateUser: (userId: string, updates: Partial<User>) => void;
}

const useUserStore = create<UsersState>((set) => ({
    users: [],
    setUsers: (users) => set({ users }),
    addUser: (user) => set((state) => ({ users: [...state.users, user] })),
    removeUser: (userId) => set((state) => ({
        users: state.users.filter(user => user._id !== userId)
    })),
    updateUser: (userId, updates) => set((state) => ({
        users: state.users.map(user => user._id === userId ? { ...user, ...updates } : user)
    })),
}));

export default useUserStore;