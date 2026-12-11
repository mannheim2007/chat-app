import { useState } from "react";
import { ImageIcon, Plus, SendHorizontal } from "lucide-react";

function MessageForm({ onSend }: { onSend: (body: string) => void }) {
    const [body, setBody] = useState<string>("");

    function handleSend() {
        if (body.trim() === "") {
            return;
        }
        onSend(body.trim());
        setBody("");
    }

    function handleLike() {
        onSend("👍");
    }

    return (
        <form
            className="flex items-center gap-2 px-3 py-3"
            onSubmit={(e) => {
                e.preventDefault();
                handleSend();
            }}
        >
            <button
                type="button"
                title="Fájl csatolása"
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-blue-600 transition hover:bg-gray-100"
            >
                <Plus size={26} />
            </button>
            <button
                type="button"
                title="Kép küldése"
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-blue-600 transition hover:bg-gray-100"
            >
                <ImageIcon size={24} />
            </button>
            <input
                type="text"
                placeholder="Aa"
                value={body}
                onChange={(e) => setBody(e.target.value)}
                className="min-w-0 flex-1 rounded-full bg-gray-100 px-4 py-2.5 outline-none"
            />
            {body.trim() === "" ? (
                <button
                    type="button"
                    onClick={handleLike}
                    title="Lájk"
                    className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-2xl transition hover:scale-110"
                >
                    👍
                </button>
            ) : (
                <button
                    type="submit"
                    title="Küldés"
                    className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-blue-600 transition hover:bg-gray-100"
                >
                    <SendHorizontal size={24} />
                </button>
            )}
        </form>
    );
}

export default MessageForm;