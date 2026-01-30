import { useCurrentUser } from "@/hooks/useCurrentUser";
import type { Message } from "@/types/message";
import { MessageHolder } from "./messageHolder";
import { Spinner } from "../ui/spinner";
import { useEffect, useRef, useState } from "react";
import { socket } from "@/services/socket";
import { ArrowDown } from "lucide-react";
import useRoomsStore from "@/store/rooms";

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
    const containerRef = useRef<HTMLDivElement>(null);
    const seenRef = useRef<Set<string>>(new Set());
    const prevMessagesLengthRef = useRef(messages?.length || 0);
    const rooms = useRoomsStore(state => state.rooms)
    const updateRoom = useRoomsStore(state => state.updateRoom)
    
    const [isNearBottom, setIsNearBottom] = useState(true);
    const [showScrollButton, setShowScrollButton] = useState(false);

    const checkIfNearBottom = () => {
        if (!containerRef.current) return true;
        
        const { scrollTop, scrollHeight, clientHeight } = containerRef.current;
        const distanceFromBottom = scrollHeight - scrollTop - clientHeight;
        
        return distanceFromBottom < 100;
    };

    const scrollToBottom = (behavior: ScrollBehavior = 'smooth') => {
        if (bottomRef.current) {
            bottomRef.current.scrollIntoView({ behavior });
        }
    };

    const handleScroll = () => {
        const nearBottom = checkIfNearBottom();
        setIsNearBottom(nearBottom);
        setShowScrollButton(!nearBottom);
    };

    useEffect(() => {
        scrollToBottom('auto');
        prevMessagesLengthRef.current = messages?.length || 0;
    }, []);

    useEffect(() => {
        if (!messages) return;
        
        const currentLength = messages.length;
        const prevLength = prevMessagesLengthRef.current;
        
        if (currentLength > prevLength) {
            const latestMessage = messages[currentLength - 1];
            const isOwnMessage = latestMessage?.userId === currentUser?._id;
            
            if (isOwnMessage) {
                scrollToBottom('smooth');
            }
            else if (isNearBottom) {
                scrollToBottom('smooth');
            }
        }
        
        prevMessagesLengthRef.current = currentLength;
    }, [messages, currentUser?._id, isNearBottom]);

    useEffect(() => {
        if (!messages) return;

        const observer = new IntersectionObserver(
            (entries) => {
                const newlySeen: string[] = [];
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const id = entry.target.getAttribute("data-id");
                        const userId = entry.target.getAttribute("data-user");
                        if (
                            id &&
                            userId !== currentUser?._id &&
                            !seenRef.current.has(id)
                        ) {
                            newlySeen.push(id);
                            seenRef.current.add(id);
                        }
                    }
                });
                
                if (newlySeen.length > 0) {
                    socket.emit("message:seen", messages[0]?.roomId || '', newlySeen);
                    const room = rooms?.find(room => room._id === messages[0]?.roomId)
                    if (room) {
                        const newMessages = room.newMessages ? room.newMessages - newlySeen.length : 0;
                        updateRoom(room._id, { newMessages })
                    }
                }
            },
            { threshold: 0.6 }
        );

        messages.forEach(msg => {
            const el = document.querySelector(`[data-id="${msg._id}"]`);
            if (el) observer.observe(el);
        });

        return () => observer.disconnect();
    }, [messages, currentUser?._id]);

    useEffect(() => {
        seenRef.current.clear();
    }, [messages?.[0]?.roomId]);

    if (!messages) {
        return <Spinner />;
    }

    return (
        <div 
            ref={containerRef}
            className="px-[24px] flex-1 border-t-1 overflow-y-auto relative"
            onScroll={handleScroll}
        >
            <div className="flex flex-col justify-end min-h-full gap-[12px] pt-[24px]">
                {messages.map(message => (
                    <MessageHolder
                        key={message._id}
                        classNames={
                            currentUser?._id === message.userId
                                ? currentUserMessageStyles
                                : anotherUserMessageStyles
                        }
                        message={message}
                    />
                ))}
                <div ref={bottomRef} />
            </div>
            
            {showScrollButton && (
                <button
                    onClick={() => scrollToBottom('smooth')}
                    className="cursor-pointer fixed bottom-24 right-8 bg-blue-500 text-white p-3 rounded-full shadow-lg hover:bg-blue-600 transition-all z-10"
                    aria-label="Scroll to bottom"
                >
                    <ArrowDown className="h-6 w-6" />
                </button>
            )}
        </div>
    );
}

export { Conversation }