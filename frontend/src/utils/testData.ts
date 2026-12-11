import type { IChatMessage, IUser } from "./interfaces";

export const testUsers: IUser[] = [
    { id: 1, name: "Teszt Elek", email: "teszt@gmail.com" },
    { id: 2, name: "Kovács Anna", email: "anna@gmail.com" },
    { id: 3, name: "Nagy Bence", email: "bence@gmail.com" },
    { id: 4, name: "Tóth Csilla", email: "csilla@gmail.com" },
];

export const testMessages: IChatMessage[] = [
    { id: 1, sender_id: 1, receiver_id: 0, body: "szia", is_deleted: false, created_at: "2026-12-06T12:25:00" },
    { id: 2, sender_id: 1, receiver_id: 0, body: "mizu?", is_deleted: false, created_at: "2026-12-06T12:25:30" },
    { id: 3, sender_id: 0, receiver_id: 1, body: "semmi kulonos, Veled?", is_deleted: false, created_at: "2026-12-06T12:29:00" },
    { id: 4, sender_id: 1, receiver_id: 0, body: "holnap lesz prog doga?", is_deleted: false, created_at: "2026-12-06T12:30:00" },
    { id: 5, sender_id: 0, receiver_id: 1, body: "aha 2. orában", is_deleted: false, created_at: "2026-12-06T12:31:00" },
    { id: 6, sender_id: 2, receiver_id: 0, body: "átküldöd a házit? 🙏", is_deleted: false, created_at: "2026-12-10T18:15:00" },
    { id: 7, sender_id: 0, receiver_id: 2, body: "👍", is_deleted: false, created_at: "2026-12-10T18:20:00" },
    { id: 8, sender_id: 3, receiver_id: 0, body: "hánykor kezdünk holnap?", is_deleted: false, created_at: "2026-12-11T08:10:00" },
    { id: 9, sender_id: 0, receiver_id: 1, body: "holnap lesz prog doga?", is_deleted: false, created_at: "2026-12-06T12:30:00" },
];