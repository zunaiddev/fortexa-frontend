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

export interface ForgotUsernameFormData extends ForgotPasswordFormData {
}

export interface ElementProps<T> {
    children: T;
    className?: string;
}