import type { User } from "@/types/user"
import { BaseAvatar } from "../../userAvatar"

interface ChatHeaderProps {
    user: User
}

const UserChatHeader = ({ user }: ChatHeaderProps) => {

    return (
        <div className="w-full p-[18px]">
            <div className="flex gap-[16px] items-center">
                <BaseAvatar size='44px' name={user?.name} />
                <div className="flex flex-col justify-between">
                    <p className="text-[18px] font-[700]">{user?.name}</p>
                    <p className={`${user.online ? 'text-[#258C60]' : 'text-[#707991]'} text-[14px] font-[400] `}>
                        {user.online ? 'Online' : 'Offline'}
                    </p>
                </div>
            </div>
        </div>
    )
}

export { UserChatHeader }