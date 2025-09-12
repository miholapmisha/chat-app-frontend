import { useEffect } from "react"
import { useCurrentUser } from "./useCurrentUser"
import { socket } from "@/services/socket"
import useRoomsStore from "@/store/rooms"
import { useRooms } from "./query/useRooms"

const useChat = () => {

    const { data: fetchedRooms } = useRooms()
    const currentUser = useCurrentUser()
    const rooms = useRoomsStore(state => state.rooms);
    const updateUserInRoom = useRoomsStore(state => state.updateUserInRoom);
    const setRooms = useRoomsStore(state => state.setRooms)

    useEffect(() => {
        fetchedRooms && setRooms(fetchedRooms)
    }, [fetchedRooms])

    useEffect(() => {

        if (!currentUser?._id) return

        socket.connect()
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

        return () => {
            socket.disconnect()
        }
    }, [])

    return { rooms }
}

export { useChat }