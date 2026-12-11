import type { IChatMessage } from "../utils/interfaces";

function MessageBubble({
    chatMessage,
    isOwn,
    onDelete,
}: {
    chatMessage: IChatMessage;
    isOwn: boolean;
    onDelete: (messageId: number) => void;
}) {
    const time = new Date(chatMessage.created_at).toLocaleTimeString("hu-HU", { hour: "2-digit", minute: "2-digit" });
    const isLike = chatMessage.body === "👍";

    if (chatMessage.is_deleted) {
        return (
            <div className={`flex ${isOwn ? "justify-end" : "justify-start"}`}>
                <p title={time} className="max-w-[70%] rounded-3xl border border-gray-300 px-4 py-2 text-gray-500 italic">
                    Ez az üzenet törölve lett
                </p>
            </div>
        );
    }

    return (
        <div className={`group flex items-center gap-2 ${isOwn ? "justify-end" : "justify-start"}`}>
            {isOwn && (
                <button
                    onClick={() => onDelete(chatMessage.id)}
                    className="cursor-pointer text-sm text-gray-500 opacity-0 transition group-hover:opacity-100 hover:text-red-600"
                >
                    Törlés
                </button>
            )}
            {isLike ? (
                <span title={time} className="text-4xl">
                    👍
                </span>
            ) : (
                <p
                    title={time}
                    className={`max-w-[70%] rounded-3xl px-4 py-2 break-words whitespace-pre-wrap ${isOwn ? "bg-linear-to-br from-blue-500 to-violet-600 text-white" : "bg-gray-100 text-gray-900"}`}
                >
                    {chatMessage.body}
                </p>
            )}
        </div>
    );
}

export default MessageBubble;