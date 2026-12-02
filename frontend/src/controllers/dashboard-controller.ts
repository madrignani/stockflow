import { UnauthenticatedError } from "../infra/unautheticated-error";
import { ServiceError } from "../infra/service-error";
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
                this.view.redirectToLogin( [error.message] );
            } else if (error instanceof ServiceError) {
                this.view.redirectToLogin( error.getProblems() );
            } else {
                this.view.redirectToLogin( [`Não foi possível verificar a sessão: ${error.message}`] );
            }
            return;
        }
    }

    async logout() {
        try {
            await this.service.logout();
            this.view.redirectToLogin([]);
        } catch (error: any) {
            if (error instanceof ServiceError) {
                this.view.showMessage( error.getProblems() );
            } else {
                this.view.showMessage( [`Não foi possível completar o logout: ${error.message}`] ); 
            }
        }
    }

}