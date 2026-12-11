import { useContext, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import { UserContext } from "../context/UserContext";
import type { ILoginData } from "../utils/interfaces";
import { defaultLoginData } from "../utils/interfaces";

function Login() {
    const { isLoggedIn, login } = useContext(UserContext);
    const [loginData, setLoginData] = useState<ILoginData>(defaultLoginData);
    const navigate = useNavigate();

    function handleLogin() {
        login(loginData);
        navigate("/chat");
    }

    if (isLoggedIn) {
        return <Navigate to="/chat" />;
    }

    return (
        <div className="flex flex-1 items-center justify-center px-5 py-10">
            <form
                className="flex w-full max-w-sm flex-col gap-3 rounded-3xl bg-white p-8 shadow-lg ring-1 ring-gray-100"
                onSubmit={(e) => {
                    e.preventDefault();
                    handleLogin();
                }}
            >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-linear-to-br from-blue-500 to-violet-600 text-white">
                    <MessageCircle size={28} />
                </div>
                <h2 className="text-center text-2xl font-bold">Bejelentkezés</h2>
                <p className="mb-2 text-center text-sm text-gray-500">Örülünk, hogy újra itt vagy!</p>

                <input
                    type="email"
                    placeholder="Email"
                    value={loginData.email}
                    onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                    required
                    className="rounded-full bg-gray-100 px-5 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                    type="password"
                    placeholder="Jelszó"
                    value={loginData.password}
                    onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                    required
                    className="rounded-full bg-gray-100 px-5 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                />

                <button
                    type="submit"
                    className="mt-2 cursor-pointer rounded-full bg-linear-to-br from-blue-500 to-violet-600 py-3 font-semibold text-white transition hover:opacity-90"
                >
                    Belépés
                </button>

                <p className="mt-2 text-center text-sm text-gray-500">
                    Nincs még fiókod?{" "}
                    <Link to="/register" className="font-semibold text-blue-600">
                        Regisztráció
                    </Link>
                </p>
            </form>
        </div>
    );
}

export default Login;