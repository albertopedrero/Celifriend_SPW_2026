import { Component, inject, signal } from '@angular/core';
import { Establecimiento } from '../../interfaces/establecimiento';
import { listadoEstablecimientos } from '../../servicios/establecimientos'; // Importamos el servicio establecimientos
import { MatDivider, MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-establecimientos',
  imports: [MatListModule, MatIconModule, MatDivider, RouterLink],
  templateUrl: './establecimientos.html',
  styleUrl: './establecimientos.css',
})
export class Establecimientos {

  listadoEstablecimientos: Establecimiento[] = []
  _Establecimientos = inject(listadoEstablecimientos)

  contador = 0
  contadorSignal = signal(0)

  constructor(){
  //constructor(private _Establecimientos: listadoEstablecimientos){
    console.log('instanciando componente establecimiento')
    this.listadoEstablecimientos = this._Establecimientos.getEstablecimientos()
  }

  anadirFavoritos(nombre:string){
    console.log(`Añadiendo a favoritos ${nombre}`)
  }

  incrementar(){
    this.contador = this.contador + 1
    //this.contadorSignal.set( this.contadorSignal()+1)
    this.contadorSignal.update((actual)=> actual + 1 )

  }
}


