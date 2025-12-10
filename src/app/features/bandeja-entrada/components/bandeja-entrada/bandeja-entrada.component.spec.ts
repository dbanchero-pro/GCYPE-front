import { Component, forwardRef, NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ControlValueAccessor, NG_VALUE_ACCESSOR, ReactiveFormsModule } from '@angular/forms';
import { BsModalService } from 'ngx-bootstrap/modal';
import { of } from 'rxjs';
import { AccionBoton } from 'src/app/shared/models/common/accion-boton.model';
import { ActualizarService } from 'src/app/shared/services/common/actualizar.service';
import { SeguridadService } from 'src/app/shared/services/common/seguridad.service';
import { BandejaEntradaProceso } from '../../models/bandeja-entrada.model';
import { BandejaEntradaService } from '../../services/bandeja-entrada.service';
import { BandejaEntradaComponent } from './bandeja-entrada.component';

@Component({
    selector: 'app-filtro-organismo',
    template: '',
    standalone: false,
    providers: [
        {
            provide: NG_VALUE_ACCESSOR,
            useExisting: forwardRef(() => FiltroOrganismoStubComponent),
            multi: true,
        },
    ],
})
class FiltroOrganismoStubComponent implements ControlValueAccessor {
    writeValue(_: unknown): void { }
    registerOnChange(_: any): void { }
    registerOnTouched(_: any): void { }
    setDisabledState?(_: boolean): void { }
}

describe('BandejaEntradaComponent', () => {
    let component: BandejaEntradaComponent;
    let fixture: ComponentFixture<BandejaEntradaComponent>;
    let bandejaServiceSpy: jasmine.SpyObj<BandejaEntradaService>;
    let seguridadSpy: jasmine.SpyObj<SeguridadService>;
    let actualizarSpy: any;

    const procesosMock: BandejaEntradaProceso[] = [
        {
            nroProceso: 1,
            estado: 'Pendiente',
            organismoComprador: {
                idInciso: 1,
                descInciso: 'Inciso 1',
                idUnidadEjecutora: 10,
                descUnidadEjecutora: 'UE 10',
                idUnidadCompra: 100,
                descUnidadCompra: 'UC 100',
            },
            tipoCompra: { id: 'LC', descTipoCompra: 'Licitación' },
            subtipoCompra: { idTipoCompra: 'LC', idSubtipoCompra: '01', descSubtipoCompra: 'Bienes' },
            numeroCompra: 10,
            anioCompra: 2024,
            fondosRotatorios: true,
            interrelacionSiif: true,
            identificadorPac: false,
            items: [
                { nroItem: 1, descripcionArticulo: 'Artículo 1', codigoArticulo: 'COD-1', cantidad: 10, unidadMedida: 'u' },
                { nroItem: 2, descripcionArticulo: 'Artículo 2', codigoArticulo: 'COD-2', cantidad: 20, unidadMedida: 'u' },
                { nroItem: 3, descripcionArticulo: 'Artículo 3', codigoArticulo: 'COD-3', cantidad: 30, unidadMedida: 'u' },
                { nroItem: 4, descripcionArticulo: 'Artículo 4', codigoArticulo: 'COD-4', cantidad: 40, unidadMedida: 'u' },
                { nroItem: 5, descripcionArticulo: 'Artículo 5', codigoArticulo: 'COD-5', cantidad: 50, unidadMedida: 'u' },
                { nroItem: 6, descripcionArticulo: 'Artículo 6', codigoArticulo: 'COD-6', cantidad: 60, unidadMedida: 'u' },
            ],
        },
        {
            nroProceso: 2,
            estado: 'Aprobado',
            organismoComprador: {
                idInciso: 2,
                descInciso: 'Inciso 2',
                idUnidadEjecutora: 20,
                descUnidadEjecutora: 'UE 20',
                idUnidadCompra: 200,
                descUnidadCompra: 'UC 200',
            },
            tipoCompra: { id: 'CA', descTipoCompra: 'Compra directa' },
            subtipoCompra: { idTipoCompra: 'CA', idSubtipoCompra: '03', descSubtipoCompra: 'Emergencia' },
            numeroCompra: 22,
            anioCompra: 2023,
            fondosRotatorios: false,
            interrelacionSiif: false,
            identificadorPac: true,
            items: [{ nroItem: 5, descripcionArticulo: 'Artículo 5', codigoArticulo: 'COD-5', cantidad: 5, unidadMedida: 'u' }],
        },
    ];

    beforeEach(async () => {
        bandejaServiceSpy = jasmine.createSpyObj<BandejaEntradaService>('BandejaEntradaService', [
            'buscarProcesos',
            'obtenerTiposCompra',
            'obtenerSubtiposCompra',
            'descargarExcel',
        ]);
        seguridadSpy = jasmine.createSpyObj<SeguridadService>('SeguridadService', ['tienePermiso']);
        actualizarSpy = {
            mensajeCorrecto: jasmine.createSpy('mensajeCorrecto'),
            mensajeInformacion: jasmine.createSpy('mensajeInformacion'),
        };
        const modalServiceMock = {
            show: jasmine.createSpy('show'),
            getModalsCount: () => 0,
            hide: jasmine.createSpy('hide'),
        };

        bandejaServiceSpy.buscarProcesos.and.returnValue(of(procesosMock));
        bandejaServiceSpy.obtenerTiposCompra.and.returnValue(of([{ id: 'LC', descTipoCompra: 'Licitación' } as any]));
        bandejaServiceSpy.obtenerSubtiposCompra.and.returnValue(of([{ idSubtipoCompra: '01', descSubtipoCompra: 'Bienes' } as any]));
        bandejaServiceSpy.descargarExcel.and.returnValue(of({ filtros: {}, procesos: procesosMock }));

        seguridadSpy.tienePermiso.and.returnValue(true);

        await TestBed.configureTestingModule({
            declarations: [BandejaEntradaComponent, FiltroOrganismoStubComponent],
            imports: [ReactiveFormsModule],
            providers: [
                { provide: BandejaEntradaService, useValue: bandejaServiceSpy },
                { provide: SeguridadService, useValue: seguridadSpy },
                { provide: ActualizarService, useValue: actualizarSpy },
                { provide: BsModalService, useValue: modalServiceMock },
            ],
            schemas: [NO_ERRORS_SCHEMA],
        }).compileComponents();

        fixture = TestBed.createComponent(BandejaEntradaComponent);
        component = fixture.componentInstance;
        // Sobrescribimos la propiedad protegida proveniente de FormularioBaseComponent
        (component as any).actualizarService = actualizarSpy;
        fixture.detectChanges();
    });

    it('debería iniciar con resultados por defecto', () => {
        expect(bandejaServiceSpy.buscarProcesos).toHaveBeenCalled();
        expect(component.total).toBe(procesosMock.length);
        expect(component.procesosPagina.length).toBeGreaterThan(0);
    });

    it('debería actualizar el filtro con el número de proceso', () => {
        bandejaServiceSpy.buscarProcesos.calls.reset();
        component.form.get('nroProceso')?.setValue(2);
        component.buscar(true);
        const filtroLlamado = bandejaServiceSpy.buscarProcesos.calls.mostRecent().args[0];
        expect(filtroLlamado.nroProceso).toBe(2);
    });

    it('nuevaConsulta reinicia filtros y orden', () => {
        component.form.get('estado')?.setValue('Pendiente');
        component.parametros.pagina = 5;
        component.parametros.sort = 'estado';
        bandejaServiceSpy.buscarProcesos.calls.reset();

        component.nuevaConsulta();

        expect(component.form.get('estado')?.value).toBe('');
        expect(component.parametros.pagina).toBe(0);
        expect(component.parametros.sort).toBe('nroProceso');
        expect(bandejaServiceSpy.buscarProcesos).toHaveBeenCalled();
    });

    it('descargarExcel delega la acción al servicio', () => {
        component.descargarExcel();
        expect(bandejaServiceSpy.descargarExcel).toHaveBeenCalled();
        expect(actualizarSpy.mensajeCorrecto).toHaveBeenCalled();
    });

    it('buscar no se ejecuta con el formato de compra inválido', () => {
        bandejaServiceSpy.buscarProcesos.calls.reset();
        component.form.get('nroAnioCompra')?.setValue('abc');
        component.buscar(true);
        expect(bandejaServiceSpy.buscarProcesos).not.toHaveBeenCalled();
    });

    it('cambia la página de ítems dentro de un proceso', () => {
        const proceso = procesosMock[0];
        const primeraPagina = component.itemsPagina(proceso);
        component.cambiarPaginaItems(proceso.nroProceso, 1);
        const segundaPagina = component.itemsPagina(proceso);

        expect(primeraPagina[0].nroItem).toBe(1);
        expect(segundaPagina[0].nroItem).toBeGreaterThan(primeraPagina[0].nroItem);
    });

    it('expone acciones de proceso con permisos configurados', () => {
        const acciones = component.accionesPorProceso();
        expect(acciones.every((a: AccionBoton) => a.permisos?.length)).toBeTrue();
    });
});
