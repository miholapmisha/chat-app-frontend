import { useCreateRoomMutation } from "@/hooks/mutation/createRoomMutation";
import { useMessages } from "@/hooks/query/useMessages";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import type { MessagePayload } from "@/types/message";
import type { PrivateRoom } from "@/types/room";
import { Spinner } from "../ui/spinner";
import { UserChatHeader } from "./chat-header/userChatHeader";
import { Conversation } from "./conversation";
import { MessageInput } from "./messageInput";
import { useRooms } from "@/hooks/query/useRooms";
import { socket } from "@/services/socket";

const PrivateRoomChat = ({ room }: { room: PrivateRoom }) => {

    const currentUser = useCurrentUser();
    const { fetchedRooms } = useRooms()

    if (!currentUser) return null;

    const anotherUser = room?.members.filter(member => member._id !== currentUser?._id)[0]
    const isRoomNew = fetchedRooms?.filter(room => room.type === 'private')
        .flatMap(room => room.members)
        .findIndex(member => member._id === anotherUser?._id) === -1
    const { messages, isLoading: isMessagesLoading } = useMessages(room._id)
    const { mutateAsync: createPrivateRoom, isPending: isCreatonRoomPending } = useCreateRoomMutation()

    const loadingRoom = isCreatonRoomPending || isMessagesLoading

    const handleMessageSend = async (value: string) => {
        if (loadingRoom) return

        if (isRoomNew) {
            const newRoom = await createPrivateRoom({ ...room, members: room.members.map(member => member._id) }) as PrivateRoom

            const newMessage: MessagePayload = {
                type: 'text',
                roomId: newRoom._id,
                seen: false,
                textOrPathToFile: value,
                userId: currentUser._id
            }

            socket.emit('message:add', newMessage)
            return
        }

        const newMessage: MessagePayload = {
            type: 'text',
            roomId: room._id,
            seen: false,
            textOrPathToFile: value,
            userId: currentUser._id
        }

        socket.emit('message:add', newMessage)
    }


    return (
        <div className="w-full h-full max-h-[100vh] flex flex-col">
            <UserChatHeader user={anotherUser} />
            {loadingRoom ?
                <div className="flex-1 flex justify-center items-center">
                    <Spinner />
                </div>
                :
                (
                    messages && messages.length <= 0 ?
                        <div className="w-full h-full flex justify-center items-center">
                            <h1 className="text-3xl text-gray-500">Send first message!</h1>
                        </div>
                        :
                        <Conversation messages={messages} />
                )}
            <MessageInput onMessageSend={handleMessageSend} onMessageInput={() => { }} />
        </div>
    )
}

export { PrivateRoomChat }