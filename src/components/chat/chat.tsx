import { isPrivateRoom, isPublicRoom, type ChatRoom, type PrivateRoom } from "@/types/room";
import { PrivateRoomChat } from "./privateRoomChat";

interface ChatProps {
    room: ChatRoom | undefined | null;
}

const Chat = ({ room }: ChatProps) => {

    if (!room) {
        return (
            <div className="w-full h-full flex justify-center items-center">
                <h1 className="text-3xl text-gray-500">Start conversation by selecting a chat room</h1>
            </div>
        );
    }

    if (isPrivateRoom(room)) {
        return <PrivateRoomChat room={room as PrivateRoom} />
    }

    if (isPublicRoom(room)) {
        return (
            <>
            </>
        )
    }

    return null;
};

export { Chat };