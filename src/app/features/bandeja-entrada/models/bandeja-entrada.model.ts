import { TipoCompraDTO } from 'src/app/shared/models/sice/tipo-compra.model';
import { SubtipoCompraDTO } from 'src/app/shared/models/sice/subtipo-compra.model';

export interface BandejaEntradaFiltro {
    idInciso?: number | null;
    idUnidadEjecutora?: number | null;
    idUnidadCompra?: number | null;
    idTipoCompra?: string;
    idSubtipoCompra?: string;
    nroCompra?: number | null;
    anioCompra?: number | null;
    tipoBusquedaItem?: 'item' | 'articulo';
    textoItem?: string | null;
    nroProceso?: number | null;
    estado?: string;
}

export interface BandejaEntradaItem {
    nroItem: number;
    descripcionArticulo: string;
    codigoArticulo?: string;
    cantidad: number;
    unidadMedida: string;
}

export interface BandejaEntradaProceso {
    nroProceso: number;
    estado: string;
    organismoComprador: {
        idInciso?: number;
        descInciso: string;
        idUnidadEjecutora?: number;
        descUnidadEjecutora: string;
        idUnidadCompra?: number;
        descUnidadCompra: string;
    };
    tipoCompra: TipoCompraDTO;
    subtipoCompra?: SubtipoCompraDTO;
    numeroCompra?: number;
    anioCompra?: number;
    fondosRotatorios?: boolean;
    interrelacionSiif?: boolean;
    identificadorPac?: boolean;
    items: BandejaEntradaItem[];
    asignadaAlUsuario?: boolean;
}

export interface BandejaExportacion {
    filtros: BandejaEntradaFiltro;
    procesos: BandejaEntradaProceso[];
}
