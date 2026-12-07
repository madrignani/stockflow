export interface DashboardView {

    showPage(): void;
    showUserData(data: any): void;
    showMessage(messages: string[]): void;
    beginLogout(): void;
    redirectToLogin(message: string): void;
    redirectToError(): void;
      
}