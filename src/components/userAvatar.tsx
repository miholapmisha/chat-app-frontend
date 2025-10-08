interface UserAvatarProps {
    name: string;
    size?: string;
    isOnline?: boolean;
}

const getAvatarColor = (name: string): string => {
    const colors = [
        'bg-blue-500',
        'bg-green-500',
        'bg-purple-500',
        'bg-pink-500',
        'bg-indigo-500',
        'bg-yellow-500',
        'bg-red-500',
        'bg-teal-500',
        'bg-orange-500',
        'bg-cyan-500'
    ];

    const index = name?.charCodeAt(0) % colors.length;
    return colors[index];
};

const BaseAvatar = ({ name, size = '40px', isOnline }: UserAvatarProps) => {
    const firstLetter = name?.charAt(0).toUpperCase();
    const colorClass = getAvatarColor(name);

    return (
        <div className="relative inline-block">
            <div
                className={`rounded-full ${colorClass} flex items-center justify-center text-white font-semibold text-sm flex-shrink-0`}
                style={{ width: size, height: size }}
            >
                {firstLetter}
            </div>

            {isOnline && (
                <span className="absolute bottom-0 right-0 block w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>
            )}
        </div>
    );
};


export { BaseAvatar }