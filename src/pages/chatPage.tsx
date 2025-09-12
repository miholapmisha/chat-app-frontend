import { ChatSidebar } from "@/components/chatsSidebar"
import { useChat } from "@/hooks/useChat"
import type { ChatRoom } from "@/types/room"
import { useState } from "react"

const ChatPage = () => {
    const [activeRoom, setActiveRoom] = useState<ChatRoom | undefined>(undefined)
    const { rooms } = useChat()

    return (
        <div className="w-full h-[100vh] flex font-base">
            <ChatSidebar rooms={rooms} setActiveRoom={setActiveRoom} activeRoom={activeRoom} />

            {/* <Chat userToChat={userToChat} /> */}
        </div>
    )
}

export { ChatPage }