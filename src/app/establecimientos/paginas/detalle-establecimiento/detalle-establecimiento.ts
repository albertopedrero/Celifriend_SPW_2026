import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { listadoEstablecimientos } from '../../servicios/establecimientos';
import { Establecimiento } from '../../interfaces/establecimiento';
import { MatCardModule } from '@angular/material/card';
import { MatIcon } from "@angular/material/icon";
import { MatChipsModule } from '@angular/material/chips';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';

@Component({
  selector: 'app-detalle-establecimiento',
  imports: [MatCardModule, MatIcon, MatChipsModule, MatExpansionModule, MatButtonModule, MatDialogModule],
  templateUrl: './detalle-establecimiento.html',
  styleUrl: './detalle-establecimiento.css',
})
export class DetalleEstablecimiento {

  private _activatedRoute = inject(ActivatedRoute)
  private _listadoEstablecimientos = inject(listadoEstablecimientos)
  _snackBar = inject(MatSnackBar)
  _modalMapa = inject(MatDialog)
  idEstablecimiento: string
  datosEstablecimiento = computed<Establecimiento | undefined>(() => this._listadoEstablecimientos.getEstablecimiento(this.idEstablecimiento)) 
  constructor(){
    this.idEstablecimiento = this._activatedRoute.snapshot.paramMap.get('id') ?? "1"
  }

  toggleFavorito(idEstablecimiento:number){
    this._snackBar.open('Añadido a Favoritos','', {
      duration: 3000
    })
  }

  mostrarMapa(coordenadas:any){
    const modalRef = this._modalMapa.open(ContenidoModalMapa)
  }
}

@Component({
  selector: 'contenido-modal-mapa',
  templateUrl: 'contenido-modal-mapa.html',
  imports: [MatDialogModule, MatButtonModule]
})
export class ContenidoModalMapa{}