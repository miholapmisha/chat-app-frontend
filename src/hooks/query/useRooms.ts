import { useQuery } from "@tanstack/react-query";
import { useCurrentUser } from "../useCurrentUser"
import axios from "axios";
import type { ChatRoom } from "@/types/room";
import useRoomsStore from "@/store/rooms";
import { useEffect } from "react";

const fetchRooms = async (userId: string | undefined) => {
    const res = await axios.get(`${import.meta.env.VITE_BASE_API}/api/rooms`, {
        params: { userId }
    });

    return res.data;
}

const useRooms = () => {
    const currentUser = useCurrentUser()
    const setRooms = useRoomsStore(state => state.setRooms)


    const { data: fetchedRooms, isSuccess, } = useQuery<ChatRoom[], Error>({
        queryKey: ['rooms', currentUser?._id],
        queryFn: () => fetchRooms(currentUser?._id),
        enabled: !!currentUser?._id,
    });

    useEffect(() => {
        fetchedRooms && isSuccess && setRooms(fetchedRooms)
    }, [fetchedRooms])

    return { fetchedRooms, isSuccess }
}

export { useRooms }