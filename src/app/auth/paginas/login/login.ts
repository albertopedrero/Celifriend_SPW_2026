import { Component , inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../servicios/auth-service';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-login',
  imports: [MatFormFieldModule, MatInputModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  private auth = inject(AuthService);
  private router = inject(Router);

  usuario = signal('');

  login() {
    if (this.usuario()) {
      this.auth.login(this.usuario());
      this.router.navigate(['/favoritos']);
    }
  }

}