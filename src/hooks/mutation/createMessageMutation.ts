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

type ContextType = {
  optimisticMessage: Message
}

type useCreateMessageMutationProps = {
  onMutate?: (args: MutationArgs) => Promise<ContextType>
  onSuccess?: (data: Message, args: MutationArgs, context: ContextType) => Promise<void>
  onError?: (error: Error, context: ContextType | undefined) => Promise<void>
  onSettled?: (data: Message | undefined, error: Error | null, variables: MutationArgs) => Promise<void>
}

const useCreateMessageMutation = (props?: useCreateMessageMutationProps) => {
  const { onMutate, onSuccess, onError, onSettled } = props || {}

  return useMutation({
    mutationFn: ({ message }: MutationArgs) =>
      createMessage(message),

    onMutate: async ({ message }) => {
      return onMutate?.({ message })
    },

    onError: async (error, _, context) => {
      onError?.(error, context)
    },

    onSuccess: async (data: Message, args, context) => {
      onSuccess?.(data, args, context)
    },

    onSettled: async (data, error, variables) => {
      onSettled?.(data, error, variables)
    },
  });
};

export { useCreateMessageMutation };
