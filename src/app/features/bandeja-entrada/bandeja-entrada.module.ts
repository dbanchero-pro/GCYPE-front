import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from 'src/app/shared/guards/auth-guard';
import { SharedModule } from 'src/app/shared/shared.module';
import { BandejaEntradaComponent } from './components/bandeja-entrada/bandeja-entrada.component';

const routes: Routes = [
    {
        path: '',
        component: BandejaEntradaComponent,
        canActivate: [AuthGuard],
    },
];

@NgModule({
    declarations: [BandejaEntradaComponent],
    imports: [
        CommonModule,
        SharedModule,
        ReactiveFormsModule,
        RouterModule.forChild(routes),
    ],
})
export class BandejaEntradaModule { }
