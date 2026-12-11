import { createContext, useState } from "react";
import type { ReactNode } from "react";
import type { ILoginData, IRegisterData, IUser } from "../utils/interfaces";
import { defaultUser } from "../utils/interfaces";

interface IUserContext {
    user: IUser;
    isLoggedIn: boolean;
    login: (loginData: ILoginData) => void;
    register: (registerData: IRegisterData) => void;
    logout: () => void;
}

const defaultUserContext: IUserContext = {
    user: defaultUser,
    isLoggedIn: false,
    login: () => {},
    register: () => {},
    logout: () => {},
};

export const UserContext = createContext<IUserContext>(defaultUserContext);

function loadUser(): IUser {
    const savedUser = localStorage.getItem("user");
    if (savedUser === null) {
        return defaultUser;
    }
    return JSON.parse(savedUser);
}

export const UserContextProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<IUser>(loadUser);
    const isLoggedIn = user.email !== "";

    function saveUser(newUser: IUser) {
        localStorage.setItem("user", JSON.stringify(newUser));
        setUser(newUser);
    }

    function login(loginData: ILoginData) {
        saveUser({
            id: 0,
            name: loginData.email.split("@")[0],
            email: loginData.email,
        });
    }

    function register(registerData: IRegisterData) {
        saveUser({
            id: 0,
            name: registerData.name,
            email: registerData.email,
        });
    }

    function logout() {
        localStorage.removeItem("user");
        setUser(defaultUser);
    }

    return (
        <UserContext.Provider value={{ user, isLoggedIn, login, register, logout }}>
            {children}
        </UserContext.Provider>
    );
};