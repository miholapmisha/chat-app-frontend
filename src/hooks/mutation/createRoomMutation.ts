// frontend/src/hooks/mutation/createRoomMutation.ts
import type { ChatRoom, ChatRoomPayload } from "@/types/room";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";

const createRoom = async (room: ChatRoomPayload) => {
    const res = await axios.post(`${import.meta.env.VITE_BASE_API}/api/rooms`, { ...room });
    return res.data;
};

// Generic type for mutation context - can be anything
type UseCreateRoomMutationOptions<TContext = unknown> = {
    onMutate?: (newRoom: ChatRoom) => Promise<TContext> | TContext;
    onError?: (err: Error, newRoom: ChatRoom, context: TContext | undefined) => Promise<void> | void;
    onSuccess?: (data: ChatRoom, variables: ChatRoom, context: TContext | undefined) => Promise<void> | void;
    onSettled?: (data: ChatRoom | undefined, error: Error | null, variables: ChatRoom, context: TContext | undefined) => Promise<void> | void;
};

const useCreateRoomMutation = <TContext = unknown>(
    options?: UseCreateRoomMutationOptions<TContext>
) => {
    const { onMutate, onError, onSuccess, onSettled } = options || {};

    return useMutation({
        mutationFn: (room: ChatRoom) => createRoom({ 
            ...room, 
            members: room.members.map(member => member._id) 
        }),
        
        onMutate: async (newRoom) => {
            if (onMutate) {
                return await onMutate(newRoom);
            }
            return undefined as TContext;
        },
        
        onError: async (err, newRoom, context) => {
            if (onError) {
                await onError(err, newRoom, context);
            }
        },
        
        onSuccess: async (data, variables, context) => {
            if (onSuccess) {
                await onSuccess(data, variables, context);
            }
        },
        
        onSettled: async (data, error, variables, context) => {
            if (onSettled) {
                await onSettled(data, error, variables, context);
            }
        }
    });
};

export { useCreateRoomMutation };