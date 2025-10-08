import { useCreateRoomMutation } from "@/hooks/mutation/createRoomMutation";
import { useMessages } from "@/hooks/query/useMessages";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import type { Message, MessagePayload } from "@/types/message";
import type { PrivateRoom } from "@/types/room";
import { Spinner } from "../ui/spinner";
import { UserChatHeader } from "./chat-header/userChatHeader";
import { Conversation } from "./conversation";
import { MessageInput } from "./messageInput";
import { useRooms } from "@/hooks/query/useRooms";
import { socket } from "@/services/socket";
import { v4 as uuidv4 } from 'uuid'
import useRoomsStore from "@/store/rooms";
import { useCreateMessageMutation } from "@/hooks/mutation/createMessageMutation";
import { useQueryClient } from "@tanstack/react-query";
import useMessagesStore from "@/store/messages";

const PrivateRoomChat = ({ room }: { room: PrivateRoom }) => {

    const currentUser = useCurrentUser();
    const { rooms } = useRooms()

    if (!currentUser) return null;

    const anotherUser = room?.members.filter(member => member._id !== currentUser?._id)[0]
    const isRoomNew = rooms?.filter(room => room.type === 'private')
        .flatMap(room => room.members)
        .findIndex(member => member._id === anotherUser?._id) === -1
    const { messages, isLoading: isMessagesLoading } = useMessages(room._id)
    const { mutateAsync: createPrivateRoom, isPending: isCreatonRoomPending } = useCreateRoomMutation()
    const { setActiveRoom } = useRoomsStore()
    const queryClient = useQueryClient()
    const { addMessage, updateMessage } = useMessagesStore()

    const { mutateAsync: createMessage } = useCreateMessageMutation({

        onMutate: async ({ message }) => {
            await queryClient.cancelQueries({ queryKey: ['messages', message.roomId] })

            const tempId = `temp-${uuidv4()}`
            const optimisticMessage: Message = {
                _id: tempId,
                ...message,
                status: 'sent',
            }
            addMessage(message.roomId, { ...optimisticMessage, createdAt: new Date() })

            return { optimisticMessage }
        },

        onError: async (_, context) => {
            if (context?.optimisticMessage) {

                updateMessage(
                    context.optimisticMessage.roomId,
                    context.optimisticMessage._id,
                    { ...context.optimisticMessage, status: 'failed' }
                )
            }
        },
        onSuccess: async (data, args, context) => {
            socket.emit('message:add', data, (response: { success: boolean }) => {
                if (response.success) {
                    if (context?.optimisticMessage._id) {
                        updateMessage(data.roomId, context.optimisticMessage._id, { ...data, status: 'delivered' })
                    } else {
                        addMessage(args.message.roomId, { ...data, status: 'delivered' })
                    }
                }
            })
        }

    })

    const loadingRoom = isCreatonRoomPending || isMessagesLoading

    const handleMessageSend = async (value: string) => {
        if (loadingRoom) return

        const tempId = `temp-${uuidv4()}`
        if (isRoomNew) {
            const newRoom = await createPrivateRoom({ ...room, _id: tempId }) as PrivateRoom

            const newMessage: MessagePayload = {
                type: 'text',
                roomId: newRoom._id,
                status: 'sent',
                textOrPathToFile: value,
                userId: currentUser._id
            }


            setActiveRoom({ ...newRoom, members: room.members })
            addMessage(newRoom._id, { ...newMessage, _id: tempId })
            // createMessage({ message: newMessage })
            return
        }

        const newMessage: MessagePayload = {
            type: 'text',
            roomId: room._id,
            status: 'sent',
            textOrPathToFile: value,
            userId: currentUser._id
        }
        createMessage({ message: newMessage })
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