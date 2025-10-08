export type MessageStatus = 'sent' | 'delivered' | 'seen' | 'failed';

export type Message = {
    _id: string;
    type: string;
    textOrPathToFile: string;
    roomId: string;
    userId: string;
    status: MessageStatus;
    createdAt?: Date;
    updatedAt?: Date;
    loading?: boolean;
};

export type MessagePayload = Omit<Message, '_id' | 'loading'>;