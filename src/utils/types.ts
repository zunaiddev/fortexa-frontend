import type {MessageStatus} from "./enums.ts";

export interface AuthFormData {
    username: string;
    password: string;
}

export interface ForgotPasswordFormData {
    email: string;
}

export interface EmailFormData {
    email: string;
}

export interface ElementProps<T> {
    children: T;
    className?: string;
}

export interface Message {
    id: number;
    text: string;
    mine: boolean;
    time: string;
    status: MessageStatus;
}

export interface UserProfile {
    profilePic: string | null;
    name: string;
    description: string | null;
}