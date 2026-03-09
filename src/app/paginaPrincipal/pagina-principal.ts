import { Component } from '@angular/core';

import {MatIconModule} from '@angular/material/icon';
import { MatListModule, MatDivider } from '@angular/material/list';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-pagina-principal',
  imports: [MatListModule, MatIconModule, MatDivider, RouterLink],
  templateUrl: './pagina-principal.html',
  styleUrl: './pagina-principal.css',
})
export class PaginaPrincipal {

  listPrincipal = [
    {
      nombre: 'Establecimientos',
      icono: 'restaurant',
      url: 'establecimientos'
    },
        {
      nombre: 'Recetas',
      icono: 'menu_book',
      url: 'recetas'
    },
        {
      nombre: 'Favoritos',
      icono: 'favorite',
      url: 'favoritos'
    },
        {
      nombre: 'Configuración',
      icono: 'settings',
      url: 'configuracion'
    },
  ]

}

