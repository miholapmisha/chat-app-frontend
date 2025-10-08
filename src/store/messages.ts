import type { Message } from "@/types/message";
import { create } from "zustand";

interface MessageState {
    messagesByRoom: Record<string, Message[]>;
    setMessages: (roomId: string, messages: Message[]) => void;
    addMessage: (roomId: string, message: Message) => void;
    updateMessage: (roomId: string, messageId: string, updates: Partial<Message>) => void;
    removeMessage: (roomId: string, messageId: string) => void;
    clearMessages: (roomId: string) => void;
    getMessages: (roomId: string) => Message[];
}

const useMessagesStore = create<MessageState>((set, get) => ({
    messagesByRoom: {},
    
    setMessages: (roomId, messages) => set((state) => ({
        messagesByRoom: {
            ...state.messagesByRoom,
            [roomId]: messages
        }
    })),
    
    addMessage: (roomId, message) => set((state) => ({
        messagesByRoom: {
            ...state.messagesByRoom,
            [roomId]: [...(state.messagesByRoom[roomId] || []), message]
        }
    })),
    
    updateMessage: (roomId, messageId, updates) => set((state) => ({
        messagesByRoom: {
            ...state.messagesByRoom,
            [roomId]: (state.messagesByRoom[roomId] || []).map(message =>
                message._id === messageId ? { ...message, ...updates } : message
            )
        }
    })),
    
    removeMessage: (roomId, messageId) => set((state) => ({
        messagesByRoom: {
            ...state.messagesByRoom,
            [roomId]: (state.messagesByRoom[roomId] || []).filter(
                message => message._id !== messageId
            )
        }
    })),
    
    clearMessages: (roomId) => set((state) => ({
        messagesByRoom: {
            ...state.messagesByRoom,
            [roomId]: []
        }
    })),
    
    getMessages: (roomId) => {
        return get().messagesByRoom[roomId] || [];
    }
}));

export default useMessagesStore;