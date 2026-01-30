import { useState, useCallback } from "react";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import type { Message } from "@/types/message";
import type { PrivateRoom } from "@/types/room";
import { UserChatHeader } from "./chat-header/userChatHeader";
import { Conversation } from "./conversation";
import { MessageInput } from "./messageInput";
import { getMessagesForRoom } from "@/data/mockData";

const PrivateRoomChat = ({ room }: { room: PrivateRoom }) => {

    const currentUser = useCurrentUser();

    // Local state for messages - replace with your state management later
    const [messages, setMessages] = useState<Message[]>(() => {
        // Load initial messages from mock data (or empty for optimistic rooms)
        return room.isOptimistic ? [] : getMessagesForRoom(room._id);
    });
    const [isLoading] = useState(false);

    if (!currentUser) return null;

    const anotherUser = room?.members.filter(member => member._id !== currentUser?._id)[0];

    const handleMessageSend = useCallback((value: string) => {
        const newMessage: Message = {
            _id: `temp-${Date.now()}`,
            type: 'text',
            roomId: room._id,
            status: 'sent',
            textOrPathToFile: value,
            userId: currentUser._id,
            createdAt: new Date()
        };

        // Add message to local state (optimistic update)
        setMessages(prev => [...prev, newMessage]);

        // TODO: Implement API call to create message
        // TODO: Implement socket.emit('message:add', ...) for real-time
        
        // Simulate delivered status after a short delay (mock behavior)
        setTimeout(() => {
            setMessages(prev => 
                prev.map(msg => 
                    msg._id === newMessage._id 
                        ? { ...msg, status: 'delivered' as const }
                        : msg
                )
            );
        }, 500);
    }, [room._id, currentUser._id]);

    const handleMessagesSeen = useCallback((messageIds: string[]) => {
        // TODO: Implement socket.emit("message:seen", ...) when adding real-time
        console.log('Messages seen:', messageIds);
    }, []);

    return (
        <div className="w-full h-full max-h-[100vh] flex flex-col">
            <UserChatHeader user={anotherUser} />
            {isLoading ? (
                <div className="flex-1 flex justify-center items-center">
                    <span className="text-gray-500">Loading...</span>
                </div>
            ) : (
                messages && messages.length <= 0 ? (
                    <div className="w-full h-full flex justify-center items-center">
                        <h1 className="text-3xl text-gray-500">Send first message!</h1>
                    </div>
                ) : (
                    <Conversation messages={messages} onMessagesSeen={handleMessagesSeen} />
                )
            )}
            <MessageInput 
                onMessageSend={handleMessageSend} 
                onMessageInput={() => {}} 
            />
        </div>
    );
};

export { PrivateRoomChat };