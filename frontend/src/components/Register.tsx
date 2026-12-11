import { useContext, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import { UserContext } from "../context/UserContext";
import type { IRegisterData } from "../utils/interfaces";
import { defaultRegisterData } from "../utils/interfaces";

function Register() {
    const { isLoggedIn, register } = useContext(UserContext);
    const [registerData, setRegisterData] = useState<IRegisterData>(defaultRegisterData);
    const [errorMessage, setErrorMessage] = useState<string>("");
    const navigate = useNavigate();

    function handleRegister() {
        if (registerData.password !== registerData.password_confirmation) {
            setErrorMessage("A két jelszó nem egyezik.");
            return;
        }
        register(registerData);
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
                    handleRegister();
                }}
            >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-linear-to-br from-blue-500 to-violet-600 text-white">
                    <MessageCircle size={28} />
                </div>
                <h2 className="text-center text-2xl font-bold">Regisztráció</h2>
                <p className="mb-2 text-center text-sm text-gray-500">Hozd létre a fiókodat pár másodperc alatt.</p>

                {errorMessage !== "" && (
                    <p className="rounded-2xl bg-red-50 px-4 py-2 text-sm text-red-600">{errorMessage}</p>
                )}

                <input
                    type="text"
                    placeholder="Név"
                    value={registerData.name}
                    onChange={(e) => setRegisterData({ ...registerData, name: e.target.value })}
                    required
                    className="rounded-full bg-gray-100 px-5 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                    type="email"
                    placeholder="Email"
                    value={registerData.email}
                    onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
                    required
                    className="rounded-full bg-gray-100 px-5 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                    type="password"
                    placeholder="Jelszó"
                    value={registerData.password}
                    onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
                    required
                    className="rounded-full bg-gray-100 px-5 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                    type="password"
                    placeholder="Jelszó újra"
                    value={registerData.password_confirmation}
                    onChange={(e) => setRegisterData({ ...registerData, password_confirmation: e.target.value })}
                    required
                    className="rounded-full bg-gray-100 px-5 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                />

                <button
                    type="submit"
                    className="mt-2 cursor-pointer rounded-full bg-linear-to-br from-blue-500 to-violet-600 py-3 font-semibold text-white transition hover:opacity-90"
                >
                    Regisztráció
                </button>

                <p className="mt-2 text-center text-sm text-gray-500">
                    Van már fiókod?{" "}
                    <Link to="/login" className="font-semibold text-blue-600">
                        Bejelentkezés
                    </Link>
                </p>
            </form>
        </div>
    );
}

export default Register;