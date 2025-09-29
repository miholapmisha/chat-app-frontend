import type { ChatRoom, ChatRoomPayload } from "@/types/room";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { useCurrentUser } from "../useCurrentUser";
import { v4 as uuidv4 } from 'uuid'

const createRoom = async (room: ChatRoomPayload) => {
    const res = await axios.post(`${import.meta.env.VITE_BASE_API}/api/rooms`, { ...room });

    return res.data;
}

const useCreateRoomMutation = () => {
    const queryClient = useQueryClient()
    const currentUser = useCurrentUser()

    return useMutation({
        mutationFn: (room: ChatRoomPayload) => createRoom(room),
        onMutate: async (newRoom) => {
            await queryClient.cancelQueries({ queryKey: ['rooms', currentUser?._id] })
            const previousRooms = queryClient.getQueryData(['rooms', currentUser?._id])

            queryClient.setQueryData(['rooms', currentUser?._id], (oldData: ChatRoom[] | undefined) => {
                const optimisticRoom = {
                    ...newRoom,
                    _id: `temp-${uuidv4()}`,
                    createdAt: new Date().toISOString()
                }

                return oldData ? [...oldData, optimisticRoom] : [optimisticRoom]
            })

            return { previousRooms }
        },
        onError: (err, newRoom, context) => {
            console.error('Failed to create room:', err)
            queryClient.setQueryData(['rooms', currentUser?._id], context?.previousRooms)
        },
        onSuccess: (data, variables, context) => {
            queryClient.setQueryData(['rooms', currentUser?._id], (oldData: ChatRoom[] | undefined) => {
                if (!oldData) return [data]

                return oldData.map(room =>
                    room._id.startsWith('temp-') ? data : room
                )
            })
        },
        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: ['rooms', currentUser?._id] })
        }
    })
}

export { useCreateRoomMutation }