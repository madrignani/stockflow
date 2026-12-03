export interface CreateProductView {

    showPage(): void;
    showMessage(messages: string[]): void;
    beginLogout(): void;
    redirectToLogin(message: string): void;
    redirectToError(): void;
    
}