import { TestBed } from '@angular/core/testing';
import { BandejaEntradaService } from './bandeja-entrada.service';

describe('BandejaEntradaService', () => {
    let service: BandejaEntradaService;

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [BandejaEntradaService],
        });
        service = TestBed.inject(BandejaEntradaService);
    });

    it('filtra por número de proceso', (done) => {
        service.buscarProcesos({ nroProceso: 1201 }).subscribe((res) => {
            expect(res.length).toBeGreaterThan(0);
            expect(res.every((p) => p.nroProceso === 1201)).toBeTrue();
            done();
        });
    });

    it('filtra por tipo y subtipo de compra', (done) => {
        service.buscarProcesos({ idTipoCompra: 'LC', idSubtipoCompra: '02' }).subscribe((res) => {
            expect(res.length).toBeGreaterThan(0);
            expect(res.every((p) => p.tipoCompra.id === 'LC')).toBeTrue();
            expect(res.every((p) => p.subtipoCompra?.idSubtipoCompra === '02')).toBeTrue();
            done();
        });
    });

    it('filtra por texto de artículo', (done) => {
        service.buscarProcesos({ tipoBusquedaItem: 'articulo', textoItem: 'COD-4' }).subscribe((res) => {
            expect(res.length).toBeGreaterThan(0);
            expect(res.every((p) => p.items.some((i) => i.codigoArticulo?.includes('COD-4')))).toBeTrue();
            done();
        });
    });

    it('descargarExcel retorna filtros y procesos', (done) => {
        const filtros: any = { estado: 'Pendiente' };
        service.descargarExcel(filtros, []).subscribe((res) => {
            expect(res.filtros).toEqual(filtros);
            expect(res.procesos).toEqual([]);
            done();
        });
    });
});
