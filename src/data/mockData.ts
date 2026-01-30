import type { User } from '@/types/user';
import type { ChatRoom, PrivateRoom } from '@/types/room';
import type { Message } from '@/types/message';

// Mock current user (simulates logged in user)
export const mockCurrentUser: User = {
    _id: 'user1',
    email: 'john@example.com',
    name: 'John Doe',
    username: 'johndoe',
    online: true
};

// Mock users
export const mockUsers: User[] = [
    mockCurrentUser,
    {
        _id: 'user2',
        email: 'jane@example.com',
        name: 'Jane Smith',
        username: 'janesmith',
        online: true
    },
    {
        _id: 'user3',
        email: 'bob@example.com',
        name: 'Bob Wilson',
        username: 'bobwilson',
        online: false
    },
    {
        _id: 'user4',
        email: 'alice@example.com',
        name: 'Alice Brown',
        username: 'alicebrown',
        online: true
    }
];

// Mock suggested users (users not in any room with current user)
export const mockSuggestedUsers: User[] = [
    {
        _id: 'user5',
        email: 'charlie@example.com',
        name: 'Charlie Davis',
        username: 'charliedavis',
        online: false
    },
    {
        _id: 'user6',
        email: 'emma@example.com',
        name: 'Emma Johnson',
        username: 'emmajohnson',
        online: true
    }
];

// Mock messages
export const mockMessages: Record<string, Message[]> = {
    'room1': [
        {
            _id: 'msg1',
            type: 'text',
            textOrPathToFile: 'Hey, how are you?',
            roomId: 'room1',
            userId: 'user2',
            status: 'seen',
            createdAt: new Date(Date.now() - 1000 * 60 * 60) // 1 hour ago
        },
        {
            _id: 'msg2',
            type: 'text',
            textOrPathToFile: 'I\'m good, thanks! Working on the new project.',
            roomId: 'room1',
            userId: 'user1',
            status: 'delivered',
            createdAt: new Date(Date.now() - 1000 * 60 * 45) // 45 minutes ago
        },
        {
            _id: 'msg3',
            type: 'text',
            textOrPathToFile: 'That sounds great! Need any help?',
            roomId: 'room1',
            userId: 'user2',
            status: 'seen',
            createdAt: new Date(Date.now() - 1000 * 60 * 30) // 30 minutes ago
        }
    ],
    'room2': [
        {
            _id: 'msg4',
            type: 'text',
            textOrPathToFile: 'Did you see the meeting notes?',
            roomId: 'room2',
            userId: 'user3',
            status: 'delivered',
            createdAt: new Date(Date.now() - 1000 * 60 * 120) // 2 hours ago
        },
        {
            _id: 'msg5',
            type: 'text',
            textOrPathToFile: 'Yes, I\'ll review them today.',
            roomId: 'room2',
            userId: 'user1',
            status: 'sent',
            createdAt: new Date(Date.now() - 1000 * 60 * 60) // 1 hour ago
        }
    ]
};

// Mock rooms
export const mockRooms: ChatRoom[] = [
    {
        _id: 'room1',
        type: 'private',
        members: [mockCurrentUser, mockUsers[1]], // John and Jane
        lastMessage: mockMessages['room1'][2],
        newMessages: 1
    } as PrivateRoom,
    {
        _id: 'room2',
        type: 'private',
        members: [mockCurrentUser, mockUsers[2]], // John and Bob
        lastMessage: mockMessages['room2'][1],
        newMessages: 0
    } as PrivateRoom,
    {
        _id: 'room3',
        type: 'private',
        members: [mockCurrentUser, mockUsers[3]], // John and Alice
        newMessages: 2
    } as PrivateRoom
];

// Helper to get messages for a room
export const getMessagesForRoom = (roomId: string): Message[] => {
    return mockMessages[roomId] || [];
};

// Helper to get user by id
export const getUserById = (userId: string): User | undefined => {
    return [...mockUsers, ...mockSuggestedUsers].find(user => user._id === userId);
};
