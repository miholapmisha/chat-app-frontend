import { useState } from "react"
import { Chat } from "@/components/chat/chat"
import { ChatSidebar } from "@/components/chatsSidebar"
import { mockRooms, mockSuggestedUsers } from "@/data/mockData"
import type { ChatRoom } from "@/types/room"

const ChatPage = () => {
    // Local state for active room - can be lifted to global state later
    const [activeRoom, setActiveRoom] = useState<ChatRoom | null>(null)
    
    // Using mock data - replace with your state management later
    const rooms = mockRooms
    const suggestedUsers = mockSuggestedUsers

    return (
        <div className="w-full h-[100vh] flex font-base">
            <ChatSidebar
                suggestedUsers={suggestedUsers}
                rooms={rooms}
                activeRoom={activeRoom}
                onRoomSelect={setActiveRoom}
            />

            <Chat room={activeRoom} />
        </div>
    )
}

export { ChatPage }