import type { Message, MessagePayload } from '@/types/message'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import axios from 'axios'
import { v4 as uuidv4 } from 'uuid'

const createMessage = async (roomId: string, message: MessagePayload) => {
  const res = await axios.post(
    `${import.meta.env.VITE_BASE_API}/api/messages`,
    { ...message, roomId }
  )
  return res.data
}

type MutationArgs = {
  roomId: string
  message: MessagePayload
}

const useCreateMessageMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ roomId, message }: MutationArgs) =>
      createMessage(roomId, message),

    onMutate: async ({ roomId, message }) => {
      await queryClient.cancelQueries({ queryKey: ['messages', roomId] })

      const previousMessages =
        queryClient.getQueryData<Message[]>(['messages', roomId])

      const optimisticMessage: Message = {
        _id: `temp-${uuidv4()}`,
        ...message,
        createdAt: new Date(),
      }

      queryClient.setQueryData<Message[]>(['messages', roomId], (old) =>
        old ? [...old, optimisticMessage] : [optimisticMessage]
      )

      return { previousMessages, roomId }
    },

    onError: (err, _vars, context: any) => {
      console.error('Failed to send message:', err)
      if (context?.previousMessages) {
        queryClient.setQueryData(
          ['messages', context.roomId],
          context.previousMessages
        )
      }
    },

    onSuccess: (data: Message, { roomId }) => {
      queryClient.setQueryData<Message[]>(['messages', roomId], (old) => {
        if (!old) return [data]
        return old.map((m) =>
          String(m._id).startsWith('temp-') ? data : m
        )
      })
    },

    onSettled: (_data, _err, { roomId }) => {
      queryClient.invalidateQueries({ queryKey: ['messages', roomId] })
    },
  })
}

export { useCreateMessageMutation }
