import { Routes } from '@angular/router';
import { Establecimientos } from './establecimientos/paginas/establecimientos/establecimientos';
import { ListadoRecetas } from './recetas/paginas/listado-recetas/listado-recetas';
import { PaginaPrincipal } from './paginaPrincipal/pagina-principal';
import { DetalleEstablecimiento } from './establecimientos/paginas/detalle-establecimiento/detalle-establecimiento';
import { ListadoFavoritos } from './favoritos/paginas/listado-favoritos/listado-favoritos';
import { authGuard } from './auth/guards/auth-guard';
import { Login } from './auth/paginas/login/login';

export const routes: Routes = [
    { path: '', component: PaginaPrincipal},
    { path: 'establecimientos', component: Establecimientos},
    { path: 'recetas', component: ListadoRecetas},
    { path: 'detalleEstablecimiento/:id', component: DetalleEstablecimiento},
    {
      path: 'favoritos',
      component: ListadoFavoritos,
      canActivate: [authGuard]
    },
    { path: 'login', component: Login },
    // { path: 'detalleReceta/id', component: ListadoRecetas},
    { path: '**', redirectTo: ''}
];
