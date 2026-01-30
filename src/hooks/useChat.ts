import { useEffect } from "react"
import { useCurrentUser } from "./useCurrentUser"
import { socket } from "@/services/socket"
import useRoomsStore from "@/store/rooms"
import type { Message } from "@/types/message"
import useMessagesStore from "@/store/messages"

const useChat = () => {

    const currentUser = useCurrentUser()
    const { addMessage, updateMessage } = useMessagesStore(state => state)
    const { updateRoom, updateUserInRoom } = useRoomsStore(state => state)
    const { setActiveRoom } = useRoomsStore(state => state)

    useEffect(() => {

        if (!currentUser?._id) return

        socket.emit('user:connect', currentUser?._id)

        const onUserConnected = (userId: string) => {
            if (userId && userId !== currentUser?._id) {
                updateUserInRoom(userId, { online: true })
            }
        }

        const onUserDisconnected = (userId: string) => {
            if (userId) {
                updateUserInRoom(userId, { online: false })
            }
        }

        socket.on('user:connected', onUserConnected)
        socket.on('user:disconnected', onUserDisconnected)

        socket.on('message:added', (message: Message) => {
            const currentActiveRoom = useRoomsStore.getState().activeRoom
            const rooms = useRoomsStore.getState().rooms
            const roomToUpdateLastMessage = rooms?.find(room => room._id === message.roomId)
            
            if (roomToUpdateLastMessage) {
                updateRoom(message.roomId, { lastMessage: message })
            }

            if (message.roomId === currentActiveRoom?._id && message.userId !== currentUser?._id) {
                addMessage(message.roomId, message)
            }
            
        })
        socket.on('message:seen', (roomId: string, messageIds: string[]) => {
            messageIds.forEach(messageId => {
                updateMessage(roomId, messageId, { status: 'seen' })
            })
        })

        socket.on('notification:new_message', (message: Message) => {
            const rooms = useRoomsStore.getState().rooms
            const activeRoom = useRoomsStore.getState().activeRoom
            const messageRoomId = message.roomId

            const room = rooms?.find(room => room._id === messageRoomId)
            if (room) {
                updateRoom(message.roomId, { newMessages: (room.newMessages || 0) + 1 })
            }

            if (activeRoom?._id === messageRoomId) {
                setActiveRoom({ ...activeRoom, lastMessage: message })
            }
            updateRoom(messageRoomId, { lastMessage: message })
        })

        return () => {
            socket.off('user:connected', onUserConnected)
            socket.off('user:disconnected', onUserDisconnected)
            socket.off('message:added')
            socket.off('notification:new_message')
        }

    }, [currentUser?._id, updateUserInRoom, addMessage, updateRoom])
}

export { useChat }