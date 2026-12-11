import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { LogOut, Search } from "lucide-react";
import { UserContext } from "../context/UserContext";
import type { IChatMessage, IUser } from "../utils/interfaces";
import Avatar from "./Avatar";
import UserItem from "./UserItem";

function Sidebar({
    friends,
    messages,
    selectedUser,
    onSelect,
}: {
    friends: IUser[];
    messages: IChatMessage[];
    selectedUser: IUser;
    onSelect: (friend: IUser) => void;
}) {
    const { user, logout } = useContext(UserContext);
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState<"chats" | "friends">("chats");
    const [search, setSearch] = useState<string>("");

    function handleLogout() {
        logout();
        navigate("/");
    }

    function getLastMessage(friend: IUser): IChatMessage | undefined {
        const conversation = messages.filter(
            (chatMessage) =>
                (chatMessage.sender_id === user.id && chatMessage.receiver_id === friend.id) ||
                (chatMessage.sender_id === friend.id && chatMessage.receiver_id === user.id)
        );
        return conversation[conversation.length - 1];
    }

    const searchedFriends = friends.filter((friend) => friend.name.toLowerCase().includes(search.toLowerCase()));

    const chatList = searchedFriends
        .filter((friend) => getLastMessage(friend) !== undefined)
        .sort(
            (a, b) =>
                new Date(getLastMessage(b)!.created_at).getTime() - new Date(getLastMessage(a)!.created_at).getTime()
        );

    const shownUsers = activeTab === "chats" ? chatList : searchedFriends;

    return (
        <div
            className={`${selectedUser.id === 0 ? "flex" : "hidden md:flex"} w-full flex-col border-gray-200 md:w-96 md:border-r`}
        >
            <div className="flex items-center justify-between px-4 pt-4">
                <div className="flex items-center gap-3">
                    <Avatar name={user.name} size="small" />
                    <h1 className="text-2xl font-bold">Csevegések</h1>
                </div>
                <button
                    onClick={handleLogout}
                    title="Kijelentkezés"
                    className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-gray-100 transition hover:bg-gray-200"
                >
                    <LogOut size={20} />
                </button>
            </div>

            <div className="flex gap-2 px-4 pt-4">
                <button
                    onClick={() => setActiveTab("chats")}
                    className={`cursor-pointer rounded-full px-4 py-2 font-semibold transition ${activeTab === "chats" ? "bg-blue-50 text-blue-600" : "bg-gray-100 hover:bg-gray-200"}`}
                >
                    Csevegések
                </button>
                <button
                    onClick={() => setActiveTab("friends")}
                    className={`cursor-pointer rounded-full px-4 py-2 font-semibold transition ${activeTab === "friends" ? "bg-blue-50 text-blue-600" : "bg-gray-100 hover:bg-gray-200"}`}
                >
                    Barátok
                </button>
            </div>

            <div className="px-4 py-3">
                <div className="flex items-center gap-2 rounded-full bg-gray-100 px-4 py-2.5">
                    <Search size={18} className="shrink-0 text-gray-500" />
                    <input
                        type="text"
                        placeholder="Emberek keresése"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full bg-transparent outline-none"
                    />
                </div>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto px-2 pb-2">
                {shownUsers.length === 0 && (
                    <p className="px-4 py-8 text-center text-sm text-gray-500">
                        {activeTab === "chats" ? "Még nincs beszélgetésed. Nézd meg a Barátok fület!" : "Nincs találat."}
                    </p>
                )}
                {shownUsers.map((friend, index) => (
                    <UserItem
                        key={`user-${index}`}
                        friend={friend}
                        lastMessage={getLastMessage(friend)}
                        isSelected={friend.id === selectedUser.id}
                        onSelect={onSelect}
                    />
                ))}
            </div>
        </div>
    );
}

export default Sidebar;