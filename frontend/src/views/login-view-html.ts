import type { LoginView } from './login-view.ts';
import { AuthenticationController } from '../controllers/authentication-controller.ts';


export class LoginViewHtml implements LoginView {

    private controller: AuthenticationController;

    private emailInput = document.getElementById("email") as HTMLInputElement;
    private passwordInput = document.getElementById("password") as HTMLInputElement;
    private form = document.querySelector("form") as HTMLFormElement;

    constructor() {
        this.controller = new AuthenticationController(this);
    }

    initialize(): void {
        this.form.addEventListener( "submit", (event) => {
            event.preventDefault();
            const email = this.emailInput.value.trim();
            const password = this.passwordInput.value;
            this.controller.login(email, password);
        } );
        this.showMessagesFromUrl();
    }

    redirectToIndex(): void {
        window.location.href = './index.html';
    }

    private showMessagesFromUrl(): void {
        const params = new URLSearchParams(window.location.search);
        const messages = params.getAll('message');
        if (messages.length > 0) {
            this.showMessage(messages);
            const url = new URL(window.location.href);
            url.searchParams.delete('message');
            window.history.replaceState(null, '', url);
        }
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

}