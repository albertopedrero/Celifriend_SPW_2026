import { Component, input, output } from '@angular/core';
import { Establecimiento } from './../../interfaces/establecimiento';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-componente-establecimiento',
  imports: [RouterLink],
  templateUrl: './componente-establecimiento.html',
  styleUrl: './componente-establecimiento.css',
})
export class ComponenteEstablecimiento {
  datosEstablecimiento = input.required<Establecimiento>()
  anadidoFavorito = output<string>()

  anadirFavoritos(nombre:string){
    this.anadidoFavorito.emit(nombre)
  }
}
