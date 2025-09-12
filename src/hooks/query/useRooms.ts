import { useQuery } from "@tanstack/react-query";
import { useCurrentUser } from "../useCurrentUser"
import axios from "axios";
import type { ChatRoom } from "@/types/room";

const fetchRooms = async (userId: string | undefined) => {
    const res = await axios.get(`${import.meta.env.VITE_BASE_API}/api/rooms`, {
        params: { userId }
    });

    return res.data;
}

const useRooms = () => {
    const currentUser = useCurrentUser()

    return useQuery<ChatRoom[]>({
        queryKey: ['rooms', currentUser?._id],
        queryFn: () => fetchRooms(currentUser?._id),
        enabled: !!currentUser?._id,
    });
}

export { useRooms }