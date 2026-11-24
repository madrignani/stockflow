import type { DashboardView } from './dashboard-view.ts';
import { DashboardController } from '../controllers/dashboard-controller.ts';


export class DashboardViewHtml implements DashboardView {

    private controller: DashboardController;

    constructor() {
        this.controller = new DashboardController(this);
    }

    initialize() {
        this.beginLogout();
    }

    private beginLogout(): void {
        const button = document.getElementById("logoutButton") as HTMLButtonElement;
        button.addEventListener( "click", () => {
            this.controller.logout();
        } );
    }

    showMessage( messages: string[] ): void {
        const text = messages.join("\n");
        const dialog = document.getElementById("messageModal") as HTMLDialogElement;
        const p = document.getElementById("messageModalText") as HTMLParagraphElement;
        const okButton = document.getElementById("messageModalOk") as HTMLButtonElement;
        p.textContent = text;
        okButton.addEventListener( "click", () => {
            dialog.close();
        } );
        dialog.showModal();
    }

    redirectToLogin(): void {
        window.location.href = "login.html";
    }

}