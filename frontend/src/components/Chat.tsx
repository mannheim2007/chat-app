import { useContext, useState } from "react";
import { Navigate } from "react-router-dom";
import { UserContext } from "../context/UserContext";
import type { IChatMessage, IUser } from "../utils/interfaces";
import { defaultUser } from "../utils/interfaces";
import { testMessages, testUsers } from "../utils/testData";
import Sidebar from "./Sidebar";
import ChatWindow from "./ChatWindow";

function Chat() {
    const { user, isLoggedIn } = useContext(UserContext);
    const [selectedUser, setSelectedUser] = useState<IUser>(defaultUser);
    const [messages, setMessages] = useState<IChatMessage[]>(testMessages);

    function handleSend(body: string) {
        const newMessage: IChatMessage = {
            id: messages.length + 1,
            sender_id: user.id,
            receiver_id: selectedUser.id,
            body: body,
            is_deleted: false,
            created_at: new Date().toISOString(),
        };
        setMessages([...messages, newMessage]);
    }

    function handleDelete(messageId: number) {
        setMessages(
            messages.map((chatMessage) =>
                chatMessage.id === messageId ? { ...chatMessage, is_deleted: true } : chatMessage
            )
        );
    }

    if (!isLoggedIn) {
        return <Navigate to="/login" />;
    }

    const conversation = messages.filter(
        (chatMessage) =>
            (chatMessage.sender_id === user.id && chatMessage.receiver_id === selectedUser.id) ||
            (chatMessage.sender_id === selectedUser.id && chatMessage.receiver_id === user.id)
    );

    return (
        <div className="flex h-dvh bg-white">
            <Sidebar friends={testUsers} messages={messages} selectedUser={selectedUser} onSelect={setSelectedUser} />
            {selectedUser.id === 0 ? (
                <div className="hidden flex-1 items-center justify-center text-lg text-gray-500 md:flex">
                    Válassz ki egy beszélgetést 💬
                </div>
            ) : (
                <ChatWindow
                    user={user}
                    selectedUser={selectedUser}
                    messages={conversation}
                    onBack={() => setSelectedUser(defaultUser)}
                    onSend={handleSend}
                    onDelete={handleDelete}
                />
            )}
        </div>
    );
}

export default Chat;