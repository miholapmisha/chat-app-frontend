import { useCreateRoomMutation } from "@/hooks/mutation/createRoomMutation";
import { useMessages } from "@/hooks/query/useMessages";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import type { Message, MessagePayload } from "@/types/message";
import type { PrivateRoom } from "@/types/room";
import { Spinner } from "../ui/spinner";
import { UserChatHeader } from "./chat-header/userChatHeader";
import { Conversation } from "./conversation";
import { MessageInput } from "./messageInput";
import { socket } from "@/services/socket";
import { v4 as uuidv4 } from 'uuid'
import useRoomsStore from "@/store/rooms";
import { useCreateMessageMutation } from "@/hooks/mutation/createMessageMutation";
import { useQueryClient } from "@tanstack/react-query";
import useMessagesStore from "@/store/messages";
import { useRef } from "react";

const PrivateRoomChat = ({ room }: { room: PrivateRoom }) => {

    const currentUser = useCurrentUser();

    if (!currentUser) return null;

    const anotherUser = room?.members.filter(member => member._id !== currentUser?._id)[0]
    const { messages, isLoading: loadingRoom } = useMessages(room._id, room.isOptimistic)

    const { addRoom, updateRoom, setActiveRoom, replaceRoom } = useRoomsStore()
    const { addMessage, updateMessage, setMessages, getMessages } = useMessagesStore()

    const queryClient = useQueryClient()

    // only for existing room
    const { mutateAsync: createMessage } = useCreateMessageMutation({
        onMutate: async ({ message }) => {
            await queryClient.cancelQueries({ queryKey: ['messages', message.roomId] });

            const tempId = `temp-${uuidv4()}`;
            const optimisticMessage: Message = {
                _id: tempId,
                ...message,
                status: 'sent',
                createdAt: new Date()
            };

            addMessage(message.roomId, optimisticMessage);

            return { optimisticMessage };
        },

        onError: async (_, __, context) => {
            if (context?.optimisticMessage) {
                updateMessage(
                    context.optimisticMessage.roomId,
                    context.optimisticMessage._id,
                    { status: 'failed' }
                );
            }
        },

        onSuccess: async (data, _, context) => {
            socket.emit('message:add', data, (response: { success: boolean }) => {
                if (response.success) {
                    if (context?.optimisticMessage?._id) {
                        updateMessage(
                            data.roomId,
                            context.optimisticMessage._id,
                            { ...data, status: 'delivered' }
                        );
                    } else {
                        addMessage(data.roomId, { ...data, status: 'delivered' });
                    }
                    updateRoom(data.roomId, { ...room, lastMessage: data })
                } else {
                    if (context?.optimisticMessage?._id) {
                        updateMessage(
                            data.roomId,
                            context.optimisticMessage._id,
                            { status: 'failed' }
                        );
                    }
                }
            });
        }
    });

    const inputMessageRef = useRef<string>('')

    const { mutateAsync: createPrivateRoom, isPending: isCreatingRoom } = useCreateRoomMutation({

        onMutate: async (newRoom) => {
            addRoom({ ...newRoom, lastMessage: newRoom.lastMessage })
            setActiveRoom(newRoom)
            return { optimisticRoom: newRoom }
        },
        onSuccess: async (data, _, context) => {
            if (context?.optimisticRoom) {
                replaceRoom(context.optimisticRoom._id, {
                    ...data,
                    members: room.members || [],
                    isOptimistic: undefined,
                    lastMessage: context.optimisticRoom.lastMessage
                } as PrivateRoom)

                const optimisticMessages = getMessages(context.optimisticRoom._id)
                setMessages(context.optimisticRoom._id, [])
                socket.emit('room:join', data._id)
                await Promise.all(optimisticMessages.map(message => {
                    createMessage({ message: { ...message, roomId: data._id } })
                }))

                setActiveRoom({
                    ...data,
                    members:
                        room.members || [],
                    isOptimistic: undefined
                } as PrivateRoom)
            }
        }
    })

    const handleMessageSend = async (value: string) => {
        if (room.isOptimistic) {
            const newMessage: Message = {
                _id: `temp-${uuidv4()}`,
                type: 'text',
                roomId: room._id,
                status: 'sent',
                textOrPathToFile: inputMessageRef.current,
                userId: currentUser._id,
                createdAt: new Date()
            }

            addMessage(room._id, newMessage)
            updateRoom(room._id, { ...room, lastMessage: newMessage })
            if (isCreatingRoom) return

            await createPrivateRoom({ ...room, lastMessage: newMessage })
            createMessage({ message: newMessage })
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
            <MessageInput onMessageSend={handleMessageSend} onMessageInput={(value) => { inputMessageRef.current = value || '' }} />
        </div>
    )
}

export { PrivateRoomChat }