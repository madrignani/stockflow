import { API_URL } from "../config/api-route";
import { ServiceError } from "../infra/service-error";
import { SessionService } from "./session-service";
import { AuthenticationService } from "./authentication-service";

export class CreateProductService {

    private sessionService = new SessionService();
    private authenticationService = new AuthenticationService();

    async isAuthenticated(): Promise<void> {
        await this.sessionService.isAuthenticated();
    }

    async logout(): Promise<void> {
        await this.authenticationService.logout();
    }

    async getUserData(): Promise<any> {
        return await this.sessionService.getUserData();
    }
    
}