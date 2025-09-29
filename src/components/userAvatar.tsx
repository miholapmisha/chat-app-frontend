interface UserAvatarProps {
    name: string;
    size?: string;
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

const BaseAvatar = ({ name, size }: UserAvatarProps) => {
    const firstLetter = name?.charAt(0).toUpperCase();
    const colorClass = getAvatarColor(name);

    return (
        <div className={`w-10 h-10 ${size ? `w-[${size}] h-[${size}]` : 'w-10 h-10'} rounded-full ${colorClass} flex items-center justify-center text-white font-semibold text-sm flex-shrink-0`}>
            {firstLetter}
        </div>
    );
};

export { BaseAvatar }