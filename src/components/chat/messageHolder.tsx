import type { Message } from "@/types/message";
import { Check, CheckCheck } from "lucide-react";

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

    return (
        <div className={`px-[12px] py-[4px] rounded-xl max-w-[60%] ${classNames.wrapper ?? ''}`}>
            <p className={`${classNames.text ?? ''}`}>{message.textOrPathToFile}</p>
            <div className={`flex justify-end gap-[4px] ${classNames.timestamp ?? ''}`}>
                <span>
                    {formattedTime}
                </span>
                {message.seen ? <Check size={'16px'} /> : <CheckCheck size={'16px'} />}
            </div>
        </div>
    );
};

export { MessageHolder };
