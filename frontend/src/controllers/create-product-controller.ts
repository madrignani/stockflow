import { ServiceError } from "../infra/service-error";
import { UnauthenticatedError } from "../infra/unautheticated-error";
import { CreateProductService } from "../services/create-product-service";
import type { CreateProductView } from "../views/create-product-view";

export class CreateProductController {
    
    private service = new CreateProductService();
    private view: CreateProductView;

    public constructor(view: CreateProductView) {
        this.view = view;
    }

    async initializeSession(): Promise<void> {
        try {
            await this.service.isAuthenticated();
        } catch (error: unknown) {
            if (error instanceof UnauthenticatedError) {
                this.view.redirectToLogin('Acesso negado.');
            } else {
                this.view.redirectToError();
            }
            return;
        }
        await this.loadUserData();
        this.view.showPage();
        this.view.beginLogout();
    }
    
    async logout(): Promise<void> {
        try {
            await this.service.logout();
            this.view.redirectToLogin('');
        } catch (error: unknown) {
            if (error instanceof UnauthenticatedError) {
                this.view.redirectToLogin('Sessão inexistente. Faça login novamente.');
            } else {
                this.view.redirectToError();
            }
        }
    }

    private async loadUserData(): Promise<void> {
        try {
            const userData = await this.service.getUserData();
            this.view.showUserData(userData);
        } catch(error: unknown) {
            if(error instanceof ServiceError) {
                this.view.showMessage( error.getProblems() );
            } else {
                this.view.showMessage( ['Não foi possível obter os dados de usuário.'] );
            }
        }
    }

}