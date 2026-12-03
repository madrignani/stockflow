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