import { useCurrentUser } from "@/hooks/useCurrentUser";
import { BaseAvatar } from "./userAvatar";
import { isPrivateRoom, isPublicRoom, type ChatRoom } from "@/types/room";

interface ChatRoomItemProps {
    room: ChatRoom;
    onClick?: () => void;
    isActive?: boolean;
}

const ChatRoomItem = ({ room, onClick, isActive }: ChatRoomItemProps) => {
    const currentUser = useCurrentUser()

    const renderLastMessage = () => {
        if (!room.lastMessage) return null;

        const isOwnMessage = room.lastMessage.userId === currentUser?._id;
        const prefix = isOwnMessage ? "You: " : "";
        return prefix + room.lastMessage.textOrPathToFile;
    };

    if (isPrivateRoom(room)) {
        const otherUser = room.members.filter(member => member._id !== currentUser?._id)[0];
        console.log("room.newMessage>: ", room.newMessages)
        return (
            <li
                onClick={onClick}
                className={`${isActive ? 'bg-[#F2F4F8]' : ''} flex items-center gap-3 p-3 rounded-lg hover:bg-[#F2F4F8] cursor-pointer transition-all duration-200 group`}
            >
                <BaseAvatar isOnline={otherUser.online} name={otherUser.name} />
                <div className="flex-1 min-w-0">
                    <div className="font-medium text-gray-900 truncate">
                        {otherUser.username}
                    </div>
                    <div className="text-sm text-gray-500 truncate">
                        {renderLastMessage()}
                    </div>
                </div>
                {(room.newMessages && room.newMessages > 0) ? (
                    <div className="w-4 h-4 bg-red-400 rounded-full text-white flex justify-center items-center text-xs">
                        {room.newMessages}
                    </div>
                ) : null}
            </li>
        );
    }

    if (isPublicRoom(room)) {
        return (
            <li
                onClick={onClick}
                className={`${isActive ? 'bg-[#F2F4F8]' : ''} flex items-center gap-3 p-3 rounded-lg hover:bg-[#F2F4F8] cursor-pointer transition-all duration-200 group`}
            >
                <BaseAvatar name={room?.name || ''} />
                <div className="flex-1 min-w-0">
                    <div className="font-medium text-gray-900 truncate">
                        {room.name}
                    </div>
                    <div className="text-sm text-gray-500 truncate">
                        {renderLastMessage()}
                    </div>
                </div>
                {(room.newMessages && room.newMessages > 0) ? (
                    <div className="w-4 h-4 bg-red-400 rounded-full text-white flex justify-center items-center text-xs">
                        {room.newMessages}
                    </div>
                ) : null}
            </li>
        );
    }

    return null;
};


export { ChatRoomItem };
