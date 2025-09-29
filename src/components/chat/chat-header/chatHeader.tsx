import type { ChatRoom } from "@/types/room";
import { UserChatHeader } from "./userChatHeader";
import { useCurrentUser } from "@/hooks/useCurrentUser";

interface ChatHeaderProps {
    room: ChatRoom;
}

const ChatHeader = ({ room }: ChatHeaderProps) => {
    const currentUser = useCurrentUser()
    if (room.type === 'private') {
        const userToChat = room.members.filter(member => member._id !== currentUser?._id)[0]
        return < UserChatHeader user={userToChat} />
    }

    if (room.type === 'public') {
        return <></>
    }

    return null;
}

export { ChatHeader }