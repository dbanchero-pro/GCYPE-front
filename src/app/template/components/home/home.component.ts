import { Component, OnInit } from "@angular/core";
import { ActualizarService } from "../../../shared/services/common/actualizar.service";


@Component({
    selector: "app-home",
    templateUrl: "./home.component.html",
    styleUrls: [],
    standalone: false
})
export class HomeComponent implements OnInit {

    constructor(private readonly actualizarServ: ActualizarService) {

    }
    confirmar(): void {
        this.actualizarServ.confirmar("está seguro?", () => this.actualizarServ.alerta("registro borrado"));
    }

    ngOnInit(): void {
        this.actualizarServ.subTitulo("");
    }

}
