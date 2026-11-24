import { AuthenticationService } from "./authentication-service";


export class DashboardService {

    private authenticationService = new AuthenticationService();

    async logout(): Promise<void> {
        await this.authenticationService.logout();
    }

}