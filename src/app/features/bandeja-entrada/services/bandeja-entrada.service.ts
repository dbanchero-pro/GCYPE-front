import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { TipoCompraDTO } from 'src/app/shared/models/sice/tipo-compra.model';
import { SubtipoCompraDTO } from 'src/app/shared/models/sice/subtipo-compra.model';
import {
    BandejaEntradaFiltro,
    BandejaEntradaItem,
    BandejaEntradaProceso,
    BandejaExportacion,
} from '../models/bandeja-entrada.model';

@Injectable({
    providedIn: 'root',
})
export class BandejaEntradaService {
    private readonly tiposCompra: TipoCompraDTO[] = [
        { id: 'LC', descTipoCompra: 'Licitación' },
        { id: 'CA', descTipoCompra: 'Compra directa' },
    ];

    private readonly subtiposCompra: SubtipoCompraDTO[] = [
        { idTipoCompra: 'LC', idSubtipoCompra: '01', descSubtipoCompra: 'Bienes', descTipoCompra: 'Licitación' },
        { idTipoCompra: 'LC', idSubtipoCompra: '02', descSubtipoCompra: 'Servicios', descTipoCompra: 'Licitación' },
        { idTipoCompra: 'CA', idSubtipoCompra: '03', descSubtipoCompra: 'Emergencia', descTipoCompra: 'Compra directa' },
        { idTipoCompra: 'CA', idSubtipoCompra: '04', descSubtipoCompra: 'Menor cuantía', descTipoCompra: 'Compra directa' },
    ];

    private readonly procesos: BandejaEntradaProceso[] = [
        {
            nroProceso: 1201,
            estado: 'Pendiente',
            organismoComprador: {
                idInciso: 1,
                descInciso: 'Inciso 01',
                idUnidadEjecutora: 10,
                descUnidadEjecutora: 'UE Central',
                idUnidadCompra: 100,
                descUnidadCompra: 'Compras Centralizadas',
            },
            tipoCompra: { id: 'LC', descTipoCompra: 'Licitación' },
            subtipoCompra: { idTipoCompra: 'LC', idSubtipoCompra: '01', descSubtipoCompra: 'Bienes', descTipoCompra: 'Licitación' },
            numeroCompra: 501,
            anioCompra: 2024,
            fondosRotatorios: true,
            interrelacionSiif: true,
            identificadorPac: false,
            items: this.crearItems([1, 2, 3, 4, 5, 6]),
            asignadaAlUsuario: true,
        },
        {
            nroProceso: 1205,
            estado: 'Pendiente aprobación',
            organismoComprador: {
                idInciso: 2,
                descInciso: 'Inciso 02',
                idUnidadEjecutora: 20,
                descUnidadEjecutora: 'UE Interior',
                idUnidadCompra: 200,
                descUnidadCompra: 'Compras Regionales',
            },
            tipoCompra: { id: 'CA', descTipoCompra: 'Compra directa' },
            subtipoCompra: { idTipoCompra: 'CA', idSubtipoCompra: '03', descSubtipoCompra: 'Emergencia', descTipoCompra: 'Compra directa' },
            numeroCompra: 305,
            anioCompra: 2024,
            fondosRotatorios: false,
            interrelacionSiif: false,
            identificadorPac: true,
            items: this.crearItems([4, 5, 6, 7]),
            asignadaAlUsuario: true,
        },
        {
            nroProceso: 1210,
            estado: 'En proceso',
            organismoComprador: {
                idInciso: 1,
                descInciso: 'Inciso 01',
                idUnidadEjecutora: 12,
                descUnidadEjecutora: 'UE Servicios',
                idUnidadCompra: 101,
                descUnidadCompra: 'Compras Servicios',
            },
            tipoCompra: { id: 'LC', descTipoCompra: 'Licitación' },
            subtipoCompra: { idTipoCompra: 'LC', idSubtipoCompra: '02', descSubtipoCompra: 'Servicios', descTipoCompra: 'Licitación' },
            numeroCompra: 110,
            anioCompra: 2023,
            fondosRotatorios: false,
            interrelacionSiif: true,
            identificadorPac: true,
            items: this.crearItems([2, 8, 9]),
            asignadaAlUsuario: true,
        },
    ];

    obtenerTiposCompra(): Observable<TipoCompraDTO[]> {
        return of(this.tiposCompra);
    }

    obtenerSubtiposCompra(idTipoCompra?: string): Observable<SubtipoCompraDTO[]> {
        const filtrados = idTipoCompra
            ? this.subtiposCompra.filter((s) => s.idTipoCompra === idTipoCompra)
            : this.subtiposCompra;
        return of(filtrados);
    }

    buscarProcesos(filtro: BandejaEntradaFiltro): Observable<BandejaEntradaProceso[]> {
        const filtrados = this.procesos
            .filter((proceso) => proceso.asignadaAlUsuario !== false)
            .filter((proceso) => this.coincideFiltro(proceso, filtro))
            .sort((a, b) => a.nroProceso - b.nroProceso);
        return of(filtrados);
    }

    descargarExcel(filtro: BandejaEntradaFiltro, procesos: BandejaEntradaProceso[]): Observable<BandejaExportacion> {
        return of({ filtros: filtro, procesos });
    }

    private coincideFiltro(proceso: BandejaEntradaProceso, filtro: BandejaEntradaFiltro): boolean {
        if (filtro.idInciso && proceso.organismoComprador.idInciso !== filtro.idInciso) return false;
        if (filtro.idUnidadEjecutora && proceso.organismoComprador.idUnidadEjecutora !== filtro.idUnidadEjecutora) return false;
        if (filtro.idUnidadCompra && proceso.organismoComprador.idUnidadCompra !== filtro.idUnidadCompra) return false;
        if (filtro.idTipoCompra && proceso.tipoCompra.id !== filtro.idTipoCompra) return false;
        if (filtro.idSubtipoCompra && proceso.subtipoCompra?.idSubtipoCompra !== filtro.idSubtipoCompra) return false;
        if (filtro.nroProceso && proceso.nroProceso !== filtro.nroProceso) return false;
        if (filtro.estado && proceso.estado !== filtro.estado) return false;
        if (filtro.nroCompra && proceso.numeroCompra !== filtro.nroCompra) return false;
        if (filtro.anioCompra && proceso.anioCompra !== filtro.anioCompra) return false;
        if (filtro.textoItem && filtro.textoItem.trim()) {
            const texto = filtro.textoItem.toLowerCase().trim();
            const coincideItem = proceso.items.some((item) =>
                filtro.tipoBusquedaItem === 'articulo'
                    ? item.codigoArticulo?.toLowerCase().includes(texto) ||
                    item.descripcionArticulo.toLowerCase().includes(texto)
                    : item.descripcionArticulo.toLowerCase().includes(texto) ||
                    item.nroItem.toString() === texto ||
                    item.nroItem.toString().includes(texto)
            );
            if (!coincideItem) {
                return false;
            }
        }
        return true;
    }

    private crearItems(numeros: number[]): BandejaEntradaItem[] {
        return numeros.map((nro) => ({
            nroItem: nro,
            descripcionArticulo: `Artículo ${nro}`,
            codigoArticulo: `COD-${nro}`,
            cantidad: 10 * nro,
            unidadMedida: 'unidad',
        }));
    }
}
