export interface IUser {
    id: number;
    name: string;
    email: string;
}

export const defaultUser: IUser = {
    id: 0,
    name: "",
    email: "",
};

export interface ILoginData {
    email: string;
    password: string;
}

export const defaultLoginData: ILoginData = {
    email: "",
    password: "",
};

export interface IRegisterData {
    name: string;
    email: string;
    password: string;
    password_confirmation: string;
}

export const defaultRegisterData: IRegisterData = {
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
};

export interface IChatMessage {
    id: number;
    sender_id: number;
    receiver_id: number;
    body: string;
    is_deleted: boolean;
    created_at: string;
}

export const defaultChatMessage: IChatMessage = {
    id: 0,
    sender_id: 0,
    receiver_id: 0,
    body: "",
    is_deleted: false,
    created_at: "",
};