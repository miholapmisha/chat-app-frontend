import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import type { Message } from '@/types/message';

const fetchMessages = async (roomId: string): Promise<Message[]> => {
    const res = await axios.get(`${import.meta.env.VITE_BASE_API}/api/messages`, {
        params: { roomId }
    });
    return res.data;
};

const useMessages = (roomId: string) => {
    return useQuery({
        queryKey: ['messages', roomId],
        queryFn: () => fetchMessages(roomId),
        enabled: !!roomId,
    });
};

export { useMessages }