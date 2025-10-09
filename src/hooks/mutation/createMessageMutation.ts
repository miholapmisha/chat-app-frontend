import type { Message, MessagePayload } from '@/types/message'
import { useMutation } from '@tanstack/react-query'
import axios from 'axios'

const createMessage = async (message: MessagePayload) => {
  const res = await axios.post(
    `${import.meta.env.VITE_BASE_API}/api/messages`,
    { ...message }
  )
  return res.data
}

type MutationArgs = {
  message: MessagePayload
}

type UseCreateMessageMutationOptions<TContext = unknown> = {
  onMutate?: (args: MutationArgs) => Promise<TContext> | TContext;
  onSuccess?: (data: Message, args: MutationArgs, context: TContext | undefined) => Promise<void> | void;
  onError?: (error: Error, args: MutationArgs, context: TContext | undefined) => Promise<void> | void;
  onSettled?: (data: Message | undefined, error: Error | null, variables: MutationArgs, context: TContext | undefined) => Promise<void> | void;
}

const useCreateMessageMutation = <TContext = unknown>(
  options?: UseCreateMessageMutationOptions<TContext>
) => {
  const { onMutate, onSuccess, onError, onSettled } = options || {}

  return useMutation<Message, Error, MutationArgs, TContext>({
    mutationFn: ({ message }: MutationArgs) => createMessage(message),

    onMutate: async (args) => {
      if (onMutate) {
        return await onMutate(args);
      }
      return undefined as TContext;
    },

    onError: async (error, args, context) => {
      if (onError) {
        await onError(error, args, context);
      }
    },

    onSuccess: async (data, args, context) => {
      if (onSuccess) {
        await onSuccess(data, args, context);
      }
    },

    onSettled: async (data, error, variables, context) => {
      if (onSettled) {
        await onSettled(data, error, variables, context);
      }
    },
  });
};

export { useCreateMessageMutation };