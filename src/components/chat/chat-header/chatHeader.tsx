import type { ChatRoom } from "@/types/room";
import type { User } from "@/types/user";
import { UserChatHeader } from "./userChatHeader";

interface ChatHeaderProps {
    room: ChatRoom;
    userToChat?: User;
}

const ChatHeader = ({ room, userToChat }: ChatHeaderProps) => {

    if (room.type === 'private' && userToChat) {
        return <UserChatHeader user={userToChat} />
    }

    if(room.type === 'public') {
        return <></>
    }

    return null;
}

export { ChatHeader }