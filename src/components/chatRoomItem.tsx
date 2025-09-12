import { BaseAvatar } from "./userAvatar";
import { isPrivateRoom, isPublicRoom, type ChatRoom } from "@/types/room";
import type { User } from "@/types/user";

interface ChatRoomItemProps {
    room: ChatRoom;
    currentUser?: User;
    onClick?: () => void;
    isActive?: boolean;
}

const ChatRoomItem = ({ room, currentUser, onClick, isActive }: ChatRoomItemProps) => {
    if (isPrivateRoom(room)) {
        const otherUser = room.members.filter(member => member._id !== currentUser?._id)[0];
        return (
            <li
                onClick={onClick}
                className={`${isActive ? 'bg-[#F2F4F8]' : ''} flex items-center gap-3 p-3 rounded-lg hover:bg-[#F2F4F8] cursor-pointer transition-all duration-200 group`}
            >
                <BaseAvatar name={otherUser.name} />
                <div className="flex-1 min-w-0">
                    <div className="font-medium text-gray-900 truncate">
                        {otherUser.username}
                    </div>
                    <div className="text-sm text-gray-500 truncate">
                        {otherUser.name}
                    </div>
                </div>
                {otherUser.online && (
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                )}
            </li>
        );
    }

    if (isPublicRoom(room)) {
        return (
            <li
                onClick={onClick}
                className={`${isActive ? 'bg-[#F2F4F8]' : ''} flex items-center gap-3 p-3 rounded-lg hover:bg-[#F2F4F8] cursor-pointer transition-all duration-200 group`}
            >
                <BaseAvatar name={room?.name ? room?.name : ''} />
                <div className="flex-1 min-w-0">
                    <div className="font-medium text-gray-900 truncate">
                        {room.name}
                    </div>
                </div>
            </li>
        );
    }

    return null;
};

export { ChatRoomItem };
