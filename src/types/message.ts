export type Message = {
    _id: string;
    type: string;
    textOrPathToFile: string;
    roomId: string;
    userId: string;
    seen: boolean;
    createdAt?: Date;
    updatedAt?: Date;
}

export type MessagePayload = Omit<Message, '_id'>