export interface LoginResponse {
    success: boolean;
    message: string;
    data: {
        idUsuario: string;
        email: string;
        token: string;
    }
}