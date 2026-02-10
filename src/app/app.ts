import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ListadoEstablecimientos } from './establecimientos/paginas/listado-establecimientos/listado-establecimientos';
import { MenuPrincipal } from "./menu-principal/componentes/menu-principal/menu-principal";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ListadoEstablecimientos, MenuPrincipal],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('celifriend');
  
}
