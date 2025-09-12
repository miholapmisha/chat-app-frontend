export type Message = {
    messageId: string;
    messageType: 'text' | 'file';
    text: string;
    filePath?: string;
    roomId: string;
    userId: string;
    userName: string;
    seen: boolean;
    createdAt?: Date;
}