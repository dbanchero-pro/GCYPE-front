import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ZonaDto } from 'src/app/features/administracion/puntos-recepcion/models/zona.model';
import { GcRestService } from 'src/app/shared/services/common/gc-rest.service';

@Injectable({
  providedIn: 'root'
})
export class ZonaService {

  private readonly url = '/api/gestion-contratos/v1/zonas';

  constructor(private readonly gcRestService: GcRestService) { }

  obtenerZonas(): Observable<ZonaDto[]> {
    return this.gcRestService.get(this.url + '/all');
  }
}
