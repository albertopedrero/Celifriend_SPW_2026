import { Component } from '@angular/core';

@Component({
  selector: 'app-listado-recetas',
  imports: [],
  templateUrl: './listado-recetas.html',
  styleUrl: './listado-recetas.css',
})
export class ListadoRecetas {
  constructor(){
    console.log('instanciando componente recetas')
  }
}
