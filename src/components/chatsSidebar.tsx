import { useCurrentUser } from "@/hooks/useCurrentUser";
import { SearchInput } from "./common/searchInput"
import { ChatUserItem } from "./chatUserItem";
import { ChatRoomItem } from "./chatRoomItem";
import { type BaseRoom, type ChatRoom } from "@/types/room";
import type { User } from "@/types/user";
import { Spinner } from "./ui/spinner";
import { createRoomIdFor2Users } from "@/utils/chat";
import { socket } from "@/services/socket";

interface ChatSidebarProps {
    rooms: ChatRoom[] | undefined;
    suggestedUsers: User[] | undefined;
    setActiveRoom: (room: ChatRoom) => void;
    activeRoom?: BaseRoom;
}

const ChatSidebar = ({ rooms, suggestedUsers, setActiveRoom, activeRoom }: ChatSidebarProps) => {

    const currentUser = useCurrentUser()

    const handleSuggestedUserClick = (user: User) => {
        if (!currentUser) return

        const newRoom: ChatRoom = {
            _id: createRoomIdFor2Users(currentUser?._id, user._id),
            members: [currentUser, user],
            type: 'private',
            name: ''
        }

        socket.emit('room:join', newRoom._id)
        setActiveRoom(newRoom)
    }

    const handleRoomClick = (room: ChatRoom) => {
        socket.emit('room:join', room._id)
        setActiveRoom(room)
    }

    return (
        <div className="max-w-[320px] flex flex-col w-full border-r border-gray-200 py-6 px-4">
            <SearchInput />
            <div className="mt-6 min-h-[564px]">
                {!rooms?.length ?
                    <h1 className="">Search users for starting conversation</h1>
                    :
                    <ul className="space-y-1">
                        {rooms?.map((room) => (
                            <ChatRoomItem
                                key={room._id}
                                room={room}
                                currentUser={currentUser}
                                onClick={() => handleRoomClick(room)}
                                isActive={activeRoom && activeRoom._id === room._id}
                            />
                        ))}
                    </ul>
                }
            </div>

            <h1>Suggested</h1>
            {suggestedUsers && suggestedUsers.length > 0 && (
                <ul className="space-y-1 mt-2">
                    {suggestedUsers?.map((user) => (
                        <ChatUserItem
                            key={user._id}
                            user={user}
                            onClick={() => { handleSuggestedUserClick(user) }}
                        />
                    ))}
                </ul>
            )}
            {!suggestedUsers &&
                <Spinner />
            }
        </div>
    )
}

export { ChatSidebar }