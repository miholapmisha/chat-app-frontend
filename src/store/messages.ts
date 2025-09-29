import type { Message } from "@/types/message";
import { create } from "zustand";

interface MessageState {
    messages: Message[];
    setMessages: (messages: Message[]) => void;
    addMessage: (message: Message) => void;
    clearMessages: () => void;
}

const useMessagesStore = create<MessageState>((set) => ({
    messages: [],
    setMessages: (messages) => set(() => ({
        messages
    })),
    addMessage: (message) => set((state) => ({
        messages: [...state.messages, message]
    })),
    clearMessages: () => set(() => ({ messages: [] })),
}));

export default useMessagesStore;