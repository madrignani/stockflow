import { ServiceError } from '../infra/service-error.ts';
import { AuthenticationService } from '../services/authentication-service.ts';
import type { LoginView } from '../views/login-view.ts';


export class AuthenticationController {

    private service = new AuthenticationService();
    private view: LoginView;

    constructor(visao: LoginView) {
        this.view = visao;
    }

    async login(login: string, senha: string): Promise<void> {
        try {
            await this.service.authenticate(login, senha);
            this.view.redirectToIndex();
        } catch (error: any) {
            if (error instanceof ServiceError) {
                this.view.showMessage( error.getProblems() );
            } else {
                this.view.showMessage( [`Não foi possível completar o login: ${error.message}`] ); 
            }
        }
    }

}