import { Routes } from '@angular/router';
import { ListadoEstablecimientos } from './establecimientos/paginas/listado-establecimientos/listado-establecimientos';
import { ListadoRecetas } from './recetas/paginas/listado-recetas/listado-recetas';
import { DetalleEstablecimiento } from './establecimientos/paginas/detalle-establecimiento/detalle-establecimiento';

export const routes: Routes = [
    { path: '', component: ListadoEstablecimientos},
    { path: 'recetas', component: ListadoRecetas },
    { path: 'detalleEstablecimiento/:id', component: DetalleEstablecimiento},
    { path: '**', redirectTo: 'receetas'}
];
