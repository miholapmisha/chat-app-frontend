import { useEffect } from "react"
import { useCurrentUser } from "./useCurrentUser"
import { socket } from "@/services/socket"
import useRoomsStore from "@/store/rooms"
import { useRooms } from "./query/useRooms"
import type { Message } from "@/types/message"
import useMessagesStore from "@/store/messages"

const useChat = () => {

    const { fetchedRooms } = useRooms()
    const currentUser = useCurrentUser()
    const updateUserInRoom = useRoomsStore(state => state.updateUserInRoom);
    const { addMessage } = useMessagesStore(state => state)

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
            addMessage(message)
        })

        return () => {
            socket.off('user:connected', onUserConnected)
            socket.off('user:disconnected', onUserDisconnected)
            socket.off('message:added')
        }

    }, [currentUser?._id, updateUserInRoom, addMessage])

    return { fetchedRooms }
}

export { useChat }