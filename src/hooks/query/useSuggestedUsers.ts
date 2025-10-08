import { useQuery } from "@tanstack/react-query";
import { useCurrentUser } from "../useCurrentUser"
import axios from "axios";
import type { User } from "@/types/user";

const fetchSuggestedUsers = async (userId: string) => {
    const res = await axios.get(`${import.meta.env.VITE_BASE_API}/api/users/suggested/${userId}`);

    return res.data;
}

const useSuggestedUsers = () => {
    const currentUser = useCurrentUser()

    return useQuery<User[] | undefined>({
        queryKey: ['users', 'suggested'],
        queryFn: () => fetchSuggestedUsers(currentUser?._id || ''),
        enabled: !!currentUser?._id,
    });
}

export { useSuggestedUsers }