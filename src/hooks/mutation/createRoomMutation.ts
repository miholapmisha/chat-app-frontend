import type { ChatRoom, ChatRoomPayload } from "@/types/room";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { useCurrentUser } from "../useCurrentUser";
import useRoomsStore from "@/store/rooms";

const createRoom = async (room: ChatRoomPayload) => {
    const res = await axios.post(`${import.meta.env.VITE_BASE_API}/api/rooms`, { ...room });
    return res.data;
}

const useCreateRoomMutation = () => {
    const { addRoom, removeRoom, updateRoom } = useRoomsStore.getState();
    const currentUser = useCurrentUser();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (room: ChatRoom) => createRoom({ ...room, members: room.members.map(room => room._id) }),
        onMutate: async (newRoom) => {
            const tempId = newRoom._id;
            addRoom(newRoom);
            return { tempId };
        },
        onError: (err, newRoom, context) => {
            console.log("Error: ", err)
            if (context?.tempId) {
                removeRoom(context.tempId);
            }
        },
        onSuccess: (data, variables, context) => {
            if (context?.tempId) {
                updateRoom(context.tempId, data);
            } else {
                addRoom(data);
            }
            queryClient.invalidateQueries({ queryKey: ['rooms', currentUser?._id] })

        }
    });
};

export { useCreateRoomMutation };