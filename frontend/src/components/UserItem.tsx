import { useContext } from "react";
import { UserContext } from "../context/UserContext";
import type { IChatMessage, IUser } from "../utils/interfaces";
import Avatar from "./Avatar";

function UserItem({
    friend,
    lastMessage,
    isSelected,
    onSelect,
}: {
    friend: IUser;
    lastMessage: IChatMessage | undefined;
    isSelected: boolean;
    onSelect: (friend: IUser) => void;
}) {
    const { user } = useContext(UserContext);

    function getPreview(): string {
        if (lastMessage === undefined) {
            return friend.email;
        }
        const prefix = lastMessage.sender_id === user.id ? "Te: " : "";
        const text = lastMessage.is_deleted ? "Üzenet törölve" : lastMessage.body;
        const date = new Date(lastMessage.created_at).toLocaleDateString("hu-HU", { month: "short", day: "numeric" });
        return `${prefix}${text} · ${date}`;
    }

    return (
        <div
            onClick={() => onSelect(friend)}
            className={`flex cursor-pointer items-center gap-3 rounded-xl p-3 transition ${isSelected ? "bg-blue-50" : "hover:bg-gray-100"}`}
        >
            <Avatar name={friend.name} size="large" />
            <div className="min-w-0 flex-1">
                <p className="truncate text-lg font-semibold">{friend.name}</p>
                <p className="truncate text-sm text-gray-500">{getPreview()}</p>
            </div>
        </div>
    );
}

export default UserItem;