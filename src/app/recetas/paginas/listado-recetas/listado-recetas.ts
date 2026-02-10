import { Component, inject } from '@angular/core';
import { Recetas } from '../../servicios/recetas';

@Component({
  selector: 'app-listado-recetas',
  imports: [],
  templateUrl: './listado-recetas.html',
  styleUrl: './listado-recetas.css',
})
export class ListadoRecetas {
  _Recetas = inject(Recetas)
  listadoRecetas:any[] = []
  constructor(){
    this.listadoRecetas = this._Recetas.getRecetas()
  }
}


