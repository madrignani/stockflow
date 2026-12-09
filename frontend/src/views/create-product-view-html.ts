import type { CreateProductView } from "./create-product-view";
import { CreateProductController } from "../controllers/create-product-controller";


export class CreateProductViewHtml implements CreateProductView {

    private controller: CreateProductController;

    public constructor() {
        this.controller = new CreateProductController(this);
    }

    initialize(): void {
        this.controller.initializeSession();
    }

    showPage(): void {
        document.body.style.visibility = "visible";
    }

    showUserData(data: any): void {
        const userDataField = document.getElementById("dropdownContentUser") as HTMLDivElement;
        const companyName = document.createElement("p");
        companyName.textContent = data.company;
        const name = document.createElement("p");
        name.textContent = data.name;
        const role = document.createElement("p");
        if(data.role === "admin") {
            role.textContent = "Administrador";
        } else if(data.role === "employee") {
            role.textContent = "Funcionário";
        }
        userDataField.appendChild(companyName);
        userDataField.appendChild(name);
        userDataField.appendChild(role);
    }

    showMessage(messages: string[]): void {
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

    beginLogout(): void {
        const button = document.getElementById("logoutButton") as HTMLButtonElement;
        button.addEventListener( "click", () => {
            this.controller.logout();
        } );
    }

    redirectToLogin(message: string): void {
        if(message != '') {
            const url = new URL('./login.html', window.location.href);
            url.searchParams.append('message', message);
            window.location.replace(url.toString());
        } else {
            window.location.href = "./login.html";
        }
    }

    redirectToError(): void {
        window.location.href = "./error.html";
    }

}