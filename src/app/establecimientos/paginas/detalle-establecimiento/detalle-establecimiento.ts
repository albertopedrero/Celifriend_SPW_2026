import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
@Component({
  selector: 'app-detalle-establecimiento',
  imports: [],
  templateUrl: './detalle-establecimiento.html',
  styleUrl: './detalle-establecimiento.css',
})
export class DetalleEstablecimiento {

  activatedRoute = inject(ActivatedRoute)
  constructor(){
    console.log(`quiero ver el detalle del establecimiento con id ${this.activatedRoute.snapshot.params['id']}`)
  }

}
