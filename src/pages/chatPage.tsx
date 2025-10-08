import { Chat } from "@/components/chat/chat"
import { ChatSidebar } from "@/components/chatsSidebar"
import { useRooms } from "@/hooks/query/useRooms"
import { useSuggestedUsers } from "@/hooks/query/useSuggestedUsers"
import { useChat } from "@/hooks/useChat"
import useRoomsStore from "@/store/rooms"

const ChatPage = () => {
    useChat()
    const { data: suggestedUsers } = useSuggestedUsers()
    const { activeRoom } = useRoomsStore()
    const { rooms } = useRooms()

    return (
        <div className="w-full h-[100vh] flex font-base">
            <ChatSidebar
                suggestedUsers={suggestedUsers}
                rooms={rooms} />

            <Chat room={activeRoom} />
        </div>
    )
}

export { ChatPage }