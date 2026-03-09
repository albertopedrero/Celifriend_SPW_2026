import { Component, inject, signal } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';

import { Location } from '@angular/common';

import { AuthService } from './auth/servicios/auth-service';

import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';

@Component({
  selector: 'app-root',
  imports: [ RouterOutlet, MatToolbarModule, MatButtonModule, MatIconModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  _router = inject(Router)
  _location = inject(Location)
  _auth = inject(AuthService)

  protected readonly title = signal('celifriend2');

  login(){
    this._router.navigate(['/login'])
  }
  logout(){
    this._auth.logout()
    this._router.navigate(['/']);

  }
  esRaiz(): boolean {
    return this._router.url==='/' || this._router.url === ''
  }
  volverAtras(){
    this._location.back()
  }
}
