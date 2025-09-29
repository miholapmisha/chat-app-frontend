import { useCurrentUser } from "@/hooks/useCurrentUser";
import type { Message } from "@/types/message";
import { MessageHolder } from "./messageHolder";
import { Spinner } from "../ui/spinner";
import { useEffect, useRef } from "react";

interface ConversationProps {
    messages: Message[] | undefined;
}

const currentUserMessageStyles = {
    wrapper: 'bg-[#F2F4F8] ml-auto',
    text: 'text-[#011627] text-base font-[200]',
    timestamp: 'text-[#011627] text-[12px]'
}

const anotherUserMessageStyles = {
    wrapper: 'bg-[#F1F1F1] mr-auto',
    text: 'text-[#011627] text-base',
    timestamp: 'hidden'
}

const Conversation = ({ messages }: ConversationProps) => {
    const currentUser = useCurrentUser();
    const bottomRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (bottomRef.current) {
            bottomRef.current.scrollIntoView({ behavior: "smooth" });
        }
    }, [messages]);

    if (!messages) {
        return <Spinner />;
    }

    return (
        <div className="px-[24px] flex-1 border-t-1 overflow-y-auto">
            <div className="flex flex-col justify-end min-h-full gap-[12px] py-[24px]">
                {messages.map(message => (
                    <MessageHolder
                        key={message._id}
                        classNames={currentUser?._id === message.userId ? currentUserMessageStyles : anotherUserMessageStyles}
                        message={message}
                    />
                ))}
                <div ref={bottomRef} />
            </div>
        </div>
    );
}

export { Conversation }