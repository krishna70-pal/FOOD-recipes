export interface LoginProps {
    onLogin: (data: LoginFormData) => void;
}

export interface LoginFormData {
    username: string;
    password: string;
}