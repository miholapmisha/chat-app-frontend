import { BaseAvatar } from "./userAvatar";
import type { User } from "@/types/user";

interface ChatUserItemProps {
    user: User;
    onClick?: () => void;
    isActive?: boolean;
}

const ChatUserItem = ({ user, onClick, isActive }: ChatUserItemProps) => {
    return (
        <li
            onClick={onClick}
            className={`${isActive ? 'bg-[#F2F4F8]' : ''} flex items-center gap-3 p-3 rounded-lg hover:bg-[#F2F4F8] cursor-pointer transition-all duration-200 group`}
        >
            <BaseAvatar name={user.name} />
            <div className="flex-1 min-w-0">
                <div className="font-medium text-gray-900 truncate">
                    {user.username}
                </div>
                <div className="text-sm text-gray-500 truncate">
                    {user.name}
                </div>
            </div>
            {user.online && (
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
            )}
        </li>
    );
};

export { ChatUserItem };
