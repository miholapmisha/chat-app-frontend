import { SearchIcon } from "lucide-react"
import { Input } from "../ui/input"

const SearchInput = () => {
    return (
        <div className="h-[48px] px-[24px] py-[12px] flex items-center rounded-md bg-[#F0F0F0]">
            <SearchIcon />
            <Input id='search-chats' placeholder="Search" className="placeholder:font-[400] text-lg bg-inherit border-none shadow-none focus-visible:border-transparent focus-visible:ring-0 focus-visible:ring-transparent" />
        </div>
    )
}

export { SearchInput }