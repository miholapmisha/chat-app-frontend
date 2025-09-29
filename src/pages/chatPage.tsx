import { Chat } from "@/components/chat/chat"
import { ChatSidebar } from "@/components/chatsSidebar"
import { useSuggestedUsers } from "@/hooks/query/useSuggestedUsers"
import { useChat } from "@/hooks/useChat"
import { useCurrentUser } from "@/hooks/useCurrentUser"
import type { ChatRoom } from "@/types/room"
import { useState } from "react"

const ChatPage = () => {
    const [activeRoom, setActiveRoom] = useState<ChatRoom | undefined>(undefined)
    const { fetchedRooms } = useChat()
    const { data: suggestedUsers } = useSuggestedUsers()
    const currentUser = useCurrentUser()

    return (
        <div className="w-full h-[100vh] flex font-base">
            <ChatSidebar
                suggestedUsers={suggestedUsers?.filter(suggestedUser => suggestedUser._id !== currentUser?._id)}
                rooms={fetchedRooms}
                setActiveRoom={setActiveRoom}
                activeRoom={activeRoom} />

            <Chat room={activeRoom} />
        </div>
    )
}

export { ChatPage }