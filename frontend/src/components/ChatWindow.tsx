import { useEffect, useRef } from "react";
import { ChevronLeft, Phone, Video } from "lucide-react";
import type { IChatMessage, IUser } from "../utils/interfaces";
import Avatar from "./Avatar";
import MessageBubble from "./MessageBubble";
import MessageForm from "./MessageForm";

function ChatWindow({
    user,
    selectedUser,
    messages,
    onBack,
    onSend,
    onDelete,
}: {
    user: IUser;
    selectedUser: IUser;
    messages: IChatMessage[];
    onBack: () => void;
    onSend: (body: string) => void;
    onDelete: (messageId: number) => void;
}) {
    const bottomRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages.length]);

    return (
        <div className="flex min-w-0 flex-1 flex-col">
            <div className="flex items-center justify-between border-b border-gray-200 px-4 py-3 shadow-sm">
                <div className="flex items-center gap-3">
                    <button onClick={onBack} className="cursor-pointer text-blue-600 md:hidden">
                        <ChevronLeft size={28} />
                    </button>
                    <Avatar name={selectedUser.name} size="medium" />
                    <span className="text-lg font-semibold">{selectedUser.name}</span>
                </div>
                <div className="flex items-center gap-1 text-blue-600">
                    <button
                        title="Hanghívás"
                        className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full transition hover:bg-gray-100"
                    >
                        <Phone size={24} />
                    </button>
                    <button
                        title="Videóhívás"
                        className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full transition hover:bg-gray-100"
                    >
                        <Video size={26} />
                    </button>
                </div>
            </div>

            <div className="flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto px-4 py-4">
                {messages.length === 0 && (
                    <div className="flex flex-1 flex-col items-center justify-center gap-2 text-gray-500">
                        <Avatar name={selectedUser.name} size="large" />
                        <p className="font-semibold text-gray-900">{selectedUser.name}</p>
                        <p className="text-sm">Köszönj neki! 👋</p>
                    </div>
                )}
                {messages.map((chatMessage, index) => (
                    <div key={`message-${index}`} className="flex flex-col">
                        {(index === 0 ||
                            new Date(messages[index - 1].created_at).toDateString() !==
                                new Date(chatMessage.created_at).toDateString()) && (
                            <p className="my-4 text-center text-sm text-gray-500">
                                {new Date(chatMessage.created_at).toLocaleString("hu-HU", {
                                    month: "short",
                                    day: "numeric",
                                    hour: "2-digit",
                                    minute: "2-digit",
                                })}
                            </p>
                        )}
                        <MessageBubble
                            chatMessage={chatMessage}
                            isOwn={chatMessage.sender_id === user.id}
                            onDelete={onDelete}
                        />
                    </div>
                ))}
                <div ref={bottomRef}></div>
            </div>

            <MessageForm onSend={onSend} />
        </div>
    );
}

export default ChatWindow;