import type { Message } from "@/types/message";
import { Check, CheckCheck, AlertCircle, LoaderCircle } from "lucide-react";

interface MessageProps {
    message: Message;
    classNames?: {
        wrapper?: string;
        text?: string;
        timestamp?: string;
    };
}

const MessageHolder = ({ message, classNames = {} }: MessageProps) => {
    const formattedTime = message.createdAt
        ? new Date(message.createdAt).toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
            hour12: false,
        })
        : '';

    const renderStatusIcon = () => {
        switch (message.status) {
            case 'failed':
                return <AlertCircle size={16} className="text-red-500" />;
            case 'sent':
                return <LoaderCircle size={16} className="animate-spin" />;
            case 'seen':
                return <CheckCheck size={16} className="text-blue-500" />;
            case 'delivered':
                return <Check size={16} />;
            default:
                return <Check size={16} />;
        }
    };

    return (
        <div 
            className={`px-[12px] py-[4px] rounded-xl max-w-[60%] ${classNames.wrapper ?? ''} ${message.status === 'failed' ? 'opacity-50' : ''}`}
            data-id={message._id}
            data-user={message.userId}
        >
            <p className={`${classNames.text ?? ''}`}>{message.textOrPathToFile}</p>
            <div className={`flex justify-end gap-[4px] items-center ${classNames.timestamp ?? ''}`}>
                <span>{formattedTime}</span>
                {renderStatusIcon()}
            </div>
        </div>
    );
};

export { MessageHolder };