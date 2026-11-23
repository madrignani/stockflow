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

    }

}