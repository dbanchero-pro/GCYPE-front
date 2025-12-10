import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { PaginaBusquedaComponent } from 'src/app/shared/components/pagina-busqueda/pagina-busqueda.component';
import { AccionBoton } from 'src/app/shared/models/common/accion-boton.model';
import { IColumnaOrden } from 'src/app/shared/models/common/columna-orden.model';
import { TipoCompraDTO } from 'src/app/shared/models/sice/tipo-compra.model';
import { SubtipoCompraDTO } from 'src/app/shared/models/sice/subtipo-compra.model';
import { SeguridadService } from 'src/app/shared/services/common/seguridad.service';
import { dividirNroAnioCompra } from 'src/app/shared/utils/functions';
import { mascaraNroAnioCompra } from 'src/app/shared/utils/masks';
import {
    BandejaEntradaFiltro,
    BandejaEntradaItem,
    BandejaEntradaProceso,
} from '../../models/bandeja-entrada.model';
import { BandejaEntradaService } from '../../services/bandeja-entrada.service';

@Component({
    selector: 'app-bandeja-entrada',
    templateUrl: './bandeja-entrada.component.html',
    styleUrls: ['./bandeja-entrada.component.scss'],
    standalone: false,
})
export class BandejaEntradaComponent
    extends PaginaBusquedaComponent<BandejaEntradaFiltro>
    implements OnInit {

    listaOrden: IColumnaOrden[] = [
        { id: 'nroProceso', nombre: 'N° proceso' },
        { id: 'estado', nombre: 'Estado' },
        { id: 'numeroCompra', nombre: 'N° compra' },
    ];
    columnaOrdenInicial = 'nroProceso';
    ordenInicial: 'asc' | 'desc' = 'asc';

    tiposCompra: TipoCompraDTO[] = [];
    subtiposCompra: SubtipoCompraDTO[] = [];
    estados: string[] = [
        'Pendiente',
        'Asignado',
        'En proceso',
        'Pendiente validación',
        'Rechazo validación',
        'Pendiente aprobación',
        'Aprobado',
        'Rechazo aprobación',
        'Cancelado',
    ];
    procesos: BandejaEntradaProceso[] = [];
    procesosPagina: BandejaEntradaProceso[] = [];
    mensajeSinResultados = '';
    readonly tamanioTablaItems = 5;
    private readonly permisosBandeja = [
        'GC_GESTION_USU.ALTA',
        'GC_GESTION_USU.BAJA',
        'GC_GESTION_USU.MODIFICACION',
        'GC_GESTION_USU.CONSULTA',
    ];
    paginadoItems: Record<number, { pagina: number; tamano: number }> = {};

    constructor(
        private readonly fb: FormBuilder,
        private readonly bandejaService: BandejaEntradaService,
        protected readonly seguridad: SeguridadService
    ) {
        super();
        this.form = this.fb.group({
            organismo: [null],
            idTipoCompra: [''],
            idSubtipoCompra: [''],
            nroAnioCompra: ['', Validators.pattern(mascaraNroAnioCompra)],
            tipoBusquedaItem: ['item'],
            textoItem: [''],
            nroProceso: [null],
            estado: [''],
        });
    }

    override ngOnInit(): void {
        super.ngOnInit();
        this.cargarCatalogos();
        this.nuevaConsulta();
    }

    actualizarFiltrosYBuscar(): void {
        this.actualizarFiltro();
        this.buscar(true);
    }

    override buscar(resetearPagina: boolean = false): void {
        this.form.markAllAsTouched();
        if (this.form.invalid) return;

        if (resetearPagina) {
            this.parametros.pagina = 0;
        }

        this.actualizarFiltro();

        this.bandejaService.buscarProcesos(this.parametros.filtro).subscribe((procesos) => {
            this.procesos = this.ordenarProcesos(procesos);
            this.total = procesos.length;
            this.procesosPagina = this.obtenerProcesosPagina();
            this.mensajeSinResultados = procesos.length === 0
                ? 'No se encontraron procesos con tareas pendientes para sus roles.'
                : '';
            this.resetPaginadoItems();
        });
    }

    override nuevaConsulta(): void {
        this.form.reset({
            organismo: null,
            idTipoCompra: '',
            idSubtipoCompra: '',
            nroAnioCompra: '',
            tipoBusquedaItem: 'item',
            textoItem: '',
            nroProceso: null,
            estado: '',
        });
        this.parametros.pagina = 0;
        this.parametros.tamanoPagina = 10;
        this.parametros.sort = this.columnaOrdenInicial;
        this.parametros.order = this.ordenInicial;
        this.parametros.filtro = {};
        this.total = -1;

        this.actualizarFiltrosYBuscar();
    }

    override descargarExcel(): void {
        this.bandejaService
            .descargarExcel(this.parametros.filtro, this.procesos)
            .subscribe(() => {
                this.actualizarService.mensajeCorrecto('Descarga simulada generada con los filtros actuales.');
            });
    }

    onTipoCompraChange(): void {
        const idTipoCompra = this.form.get('idTipoCompra')?.value;
        this.form.get('idSubtipoCompra')?.setValue('');
        this.cargarSubtipos(idTipoCompra);
    }

    accionesPorProceso(): AccionBoton[] {
        return [
            {
                nombre: 'Trabajar proceso',
                clase: 'btn btn-primary',
                icono: 'fa fa-briefcase',
                permisos: this.permisosBandeja,
                accion: () => this.actualizarService.mensajeInformacion('Recuerde: solo una actividad puede estar en curso a la vez.'),
            },
            {
                nombre: 'Ver detalle',
                clase: 'btn btn-secondary',
                icono: 'fa fa-eye',
                permisos: this.permisosBandeja,
                accion: () => this.actualizarService.mensajeInformacion('Detalle disponible en próxima versión.'),
            },
        ];
    }

    organismoDescripcion(proceso: BandejaEntradaProceso): string {
        const org = proceso.organismoComprador;
        return `${org.descInciso} | ${org.descUnidadEjecutora} | ${org.descUnidadCompra}`;
    }

    textoTipoCompra(proceso: BandejaEntradaProceso): string {
        const tipo = proceso.tipoCompra?.descTipoCompra ?? '';
        const subtipo = proceso.subtipoCompra?.descSubtipoCompra ?? '';
        return subtipo ? `${tipo} | ${subtipo}` : tipo;
    }

    itemsPagina(proceso: BandejaEntradaProceso): BandejaEntradaItem[] {
        const config = this.paginadoItems[proceso.nroProceso] ?? { pagina: 0, tamano: this.tamanioTablaItems };
        const inicio = config.pagina * config.tamano;
        return proceso.items.slice(inicio, inicio + config.tamano);
    }

    paginaItemsActual(idProceso: number): number {
        return (this.paginadoItems[idProceso]?.pagina ?? 0) + 1;
    }

    itemsPorPaginaProceso(idProceso: number): number {
        return this.paginadoItems[idProceso]?.tamano ?? this.tamanioTablaItems;
    }

    cambiarPaginaItems(idProceso: number, pagina: number): void {
        const actual = this.paginadoItems[idProceso] ?? { pagina: 0, tamano: this.tamanioTablaItems };
        this.paginadoItems[idProceso] = { ...actual, pagina };
    }

    cambiarItemsPorPagina(idProceso: number, tamano: number): void {
        this.paginadoItems[idProceso] = { pagina: 0, tamano };
    }

    verItem(proceso: BandejaEntradaProceso, item: BandejaEntradaItem): void {
        this.actualizarService.mensajeInformacion(
            `Ítem ${item.nroItem} del proceso ${proceso.nroProceso} seleccionado.`
        );
    }

    private cargarCatalogos(): void {
        this.bandejaService.obtenerTiposCompra().subscribe((tipos) => (this.tiposCompra = tipos));
        this.cargarSubtipos();
    }

    private cargarSubtipos(idTipoCompra?: string): void {
        this.bandejaService
            .obtenerSubtiposCompra(idTipoCompra)
            .subscribe((subtipos) => (this.subtiposCompra = subtipos));
    }

    private actualizarFiltro(): void {
        const v = this.form.value;
        const organismo = this.form.get('organismo')?.value;
        const { numCompra, anioCompra } = dividirNroAnioCompra(v.nroAnioCompra);

        this.parametros.filtro = {
            idInciso: organismo?.idInciso ?? null,
            idUnidadEjecutora: organismo?.idUnidadEjecutora ?? null,
            idUnidadCompra: organismo?.idUnidadCompra ?? null,
            idTipoCompra: v.idTipoCompra ?? undefined,
            idSubtipoCompra: v.idSubtipoCompra ?? undefined,
            nroCompra: numCompra ?? null,
            anioCompra: anioCompra ?? null,
            tipoBusquedaItem: (v.tipoBusquedaItem as 'item' | 'articulo') ?? 'item',
            textoItem: v.textoItem ?? null,
            nroProceso: v.nroProceso ?? null,
            estado: v.estado ?? undefined,
        };
    }

    private ordenarProcesos(procesos: BandejaEntradaProceso[]): BandejaEntradaProceso[] {
        return [...procesos].sort((a, b) => {
            const orden = this.parametros.order === 'asc' ? 1 : -1;
            switch (this.parametros.sort) {
                case 'estado':
                    return a.estado.localeCompare(b.estado) * orden;
                case 'numeroCompra':
                    return ((a.numeroCompra ?? 0) - (b.numeroCompra ?? 0)) * orden;
                case 'nroProceso':
                default:
                    return (a.nroProceso - b.nroProceso) * orden;
            }
        });
    }

    private obtenerProcesosPagina(): BandejaEntradaProceso[] {
        const inicio = this.parametros.pagina * this.parametros.tamanoPagina;
        return this.procesos.slice(inicio, inicio + this.parametros.tamanoPagina);
    }

    private resetPaginadoItems(): void {
        this.paginadoItems = {};
        this.procesos.forEach((p) => {
            this.paginadoItems[p.nroProceso] = { pagina: 0, tamano: this.tamanioTablaItems };
        });
    }
}
