import { UnauthenticatedError } from "../infra/unautheticated-error";
import { DashboardService } from "../services/dashboard-service";
import type { DashboardView } from "../views/dashboard-view";


export class DashboardController {

    private service = new DashboardService();
    private view: DashboardView;

    constructor(view: DashboardView) {
        this.view = view;
    }

    async initializeSession(): Promise<void> {
        try {
            await this.service.isAuthenticated();
        } catch (error: any) {
            if (error instanceof UnauthenticatedError) {
                this.view.redirectToLogin('Acesso negado.');
            } else {
                this.view.redirectToError();
            }
            return;
        }
        this.view.showPage();
        this.view.beginLogout();
    }

    async logout(): Promise<void> {
        try {
            await this.service.logout();
            this.view.redirectToLogin('');
        } catch (error: any) {
            if (error instanceof UnauthenticatedError) {
                this.view.redirectToLogin('Sessão inexistente. Faça login novamente.');
            } else {
                this.view.redirectToError();
            }
        }
    }

}