import type { DashboardView } from "../views/dashboard-view";


export class DashboardController {

    private view: DashboardView;

    constructor(view: DashboardView) {
        this.view = view;
    }

}