import { Paperclip, SendHorizontal, SmileIcon } from "lucide-react";
import { Input } from "../ui/input";
import { useRef } from "react";

interface MessageInputProps {
    onMessageInput?: (value?: string) => void;
    onMessageSend: (value: string) => void;
}

const MessageInput = ({ onMessageInput, onMessageSend }: MessageInputProps) => {

    const messageInpurRef = useRef<HTMLInputElement>(null)

    const handleEnterPress = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault();
            const value = messageInpurRef.current?.value || '';
            if (value.trim()) {
                onMessageSend(value);
                if (messageInpurRef.current) messageInpurRef.current.value = '';
            }
        }
    }

    const onSendClick = () => {
        const value = messageInpurRef.current?.value || '';
        if (value.trim()) {
            onMessageSend(value);
            if (messageInpurRef.current) messageInpurRef.current.value = '';
        }
    }

    return (
        <div className="p-[24px]">
            <div className="h-[48px] px-[24px] py-[12px] flex items-center rounded-md bg-[#F0F0F0]">
                <SmileIcon
                    className="cursor-pointer"
                    strokeWidth={1}
                    color='#8D8D8D'
                />
                <Input
                    ref={messageInpurRef}
                    onChange={(event) => onMessageInput && onMessageInput(event.target.value)}
                    onKeyDown={handleEnterPress}
                    id='input-message'
                    placeholder="Message"
                    className="font-t placeholder:font-[400] text-lg bg-inherit border-none shadow-none focus-visible:border-transparent focus-visible:ring-0 focus-visible:ring-transparent"
                />
                <div className="flex gap-[18px]">
                    <SendHorizontal
                        onClick={onSendClick}
                        className="cursor-pointer"
                        color='#8D8D8D'
                        strokeWidth={1}
                    />
                    <Paperclip
                        className="cursor-pointer"
                    />
                </div>
            </div>
        </div>
    )
}

export { MessageInput }