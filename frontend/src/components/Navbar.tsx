import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import { UserContext } from "../context/UserContext";

function Navbar() {
    const { isLoggedIn, logout } = useContext(UserContext);
    const navigate = useNavigate();

    function handleLogout() {
        logout();
        navigate("/");
    }

    return (
        <nav className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-gray-200 bg-white/90 px-4 backdrop-blur md:px-8">
            <Link to="/" className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-linear-to-br from-blue-500 to-violet-600 text-white">
                    <MessageCircle size={22} />
                </div>
                <span className="text-xl font-bold">ChatApp</span>
            </Link>
            <div className="flex items-center gap-2">
                {isLoggedIn ? (
                    <>
                        <button
                            onClick={handleLogout}
                            className="cursor-pointer rounded-full px-4 py-2 font-semibold transition hover:bg-gray-100"
                        >
                            Kijelentkezés
                        </button>
                        <Link
                            to="/chat"
                            className="rounded-full bg-linear-to-br from-blue-500 to-violet-600 px-5 py-2 font-semibold text-white transition hover:opacity-90"
                        >
                            Chat
                        </Link>
                    </>
                ) : (
                    <>
                        <Link to="/login" className="rounded-full px-4 py-2 font-semibold transition hover:bg-gray-100">
                            Bejelentkezés
                        </Link>
                        <Link
                            to="/register"
                            className="rounded-full bg-linear-to-br from-blue-500 to-violet-600 px-5 py-2 font-semibold text-white transition hover:opacity-90"
                        >
                            Regisztráció
                        </Link>
                    </>
                )}
            </div>
        </nav>
    );
}

export default Navbar;