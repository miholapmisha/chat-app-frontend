import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import type { Message } from '@/types/message';
import { useEffect } from 'react';
import useMessagesStore from '@/store/messages';

const fetchMessages = async (roomId: string): Promise<Message[]> => {
    const res = await axios.get(`${import.meta.env.VITE_BASE_API}/api/messages`, {
        params: { roomId }
    });
    
    return res.data;
};

const useMessages = (roomId: string) => {
    const { setMessages, messages } = useMessagesStore(state => state)

    const messagesQuery = useQuery({
        queryKey: ['messages', roomId],
        queryFn: () => fetchMessages(roomId)
    });
    const { data, ...rest } = messagesQuery

    const isSuccess = messagesQuery.isSuccess
    const fetchedMessages = data

    useEffect(() => {
        isSuccess && fetchedMessages && setMessages(fetchedMessages)
    }, [isSuccess, fetchMessages])

    return { ...rest, messages }
};

export { useMessages }