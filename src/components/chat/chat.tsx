import { Conversation } from "./conversation";
import { MessageInput } from "./messageInput";
import type { Message } from "@/types/message";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { useState } from "react";
import type { BaseRoom } from "@/types/room";

interface ChatProps {
    room: BaseRoom
}

export const mockMessages: Message[] = [
    {
        messageId: "1",
        messageType: "text",
        text: "HTTP — это протокол клиент-серверного взаимодействия, который используется для передачи данных между клиентом и сервером. WebSocket — это более новый протокол, который позволяет установить постоянное соединение между клиентом и сервером, чтобы обеспечить более эффективную передачу данных.WebSocket обеспечивает более низкую задержку и более быстрый обмен данными, чем HTTP. Он также позволяет серверу отправлять сообщения на клиентскую сторону без необходимости запроса от клиента. Несмотря на это, HTTP все еще является более распространенным протоколом и может использоваться для большинства задач, которые требуют передачи данных.",
        roomId: "room1",
        userId: "689aed15cdb4fcd4ef04b2bf",
        userName: "Alice",
        seen: true,
        createdAt: new Date(Date.now() - 1000 * 60 * 60), // 1 hour ago
    },
    {
        messageId: "2",
        messageType: "text",
        text: "I'm good, thanks! You?",
        roomId: "room1",
        userId: "user2",
        userName: "Bob",
        seen: true,
        createdAt: new Date(Date.now() - 1000 * 60 * 45), // 45 minutes ago
    },
    {
        messageId: "3",
        messageType: "file",
        text: "/uploads/report.pdf",
        roomId: "room1",
        userId: "689aed15cdb4fcd4ef04b2bf",
        userName: "Alice",
        seen: false,
        createdAt: new Date(Date.now() - 1000 * 60 * 5), // 5 minutes ago
    }
];

const Chat = ({ room }: ChatProps) => {
    const currentUser = useCurrentUser();
    const [currentMessages, setCurrentMessages] = useState<Message[]>([]);

    if (!room) {
        return (
            <div className="w-full h-full flex justify-center items-center">
                <h1 className="text-3xl text-gray-500">Start conversation by selecting a chat room</h1>
            </div>
        );
    }

    const handleMessageSend = (value: string) => {
        if (!currentUser) return;
        
        // ... handle sending message ...
    };

    return (
        <div className="w-full h-full flex flex-col">
            {/* You may want to update ChatHeader to accept roomId or fetch user info by roomId */}
            <Conversation messages={mockMessages} />
            <MessageInput onMessageSend={() => { }} onMessageInput={() => { }} />
        </div>
    );
};

export { Chat };