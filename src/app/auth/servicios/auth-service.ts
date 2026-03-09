import { Injectable, signal, computed } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private usuarioSignal = signal<string | null>(
    localStorage.getItem('usuario')
  );

  usuario = computed(() => this.usuarioSignal());
  estaLogueado = computed(() => this.usuarioSignal() !== null );

  login(usuario: string) {
    localStorage.setItem('usuario', usuario);
    this.usuarioSignal.set(usuario);
  }

  logout() {
    localStorage.removeItem('usuario');
    this.usuarioSignal.set(null);
  }

}