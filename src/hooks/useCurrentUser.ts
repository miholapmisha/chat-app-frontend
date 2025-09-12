import type { User } from "@/types/user"

const useCurrentUser = () => {
    const localStorageUser = localStorage.getItem('user')
    const currentUser = localStorageUser ? JSON.parse(localStorageUser) as User : undefined

    return currentUser
}

export { useCurrentUser }