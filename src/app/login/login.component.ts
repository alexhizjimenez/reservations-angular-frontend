import { Component, signal, computed, inject, effect, untracked } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { Router, RouterLink } from '@angular/router';
import { NgOptimizedImage } from '@angular/common';
import { LoginService } from '../services/login.service';
import { environment } from '../../environments/environment.development';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-login',
  imports: [
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatProgressBarModule,
    RouterLink,
    NgOptimizedImage
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {

  private readonly loginService = inject(LoginService);
  private readonly router = inject(Router);
  private readonly snackBar = inject(MatSnackBar);


  // Form signals
  $username = signal('alexis');
  $password = signal('12345678');

  // UI signals
  hidePassword = signal(true);
  loading = signal(false);

  // Derived signal for basic validation
  isFormValid = computed(() => {
    return this.$username().trim().length > 0 && this.$password().length >= 8;
  });

  constructor() {
    effect(() => {
      const message = this.loginService.$messageChange();
      if (message) {
        this.snackBar.open(message, 'INFO', { duration: 2000, horizontalPosition: 'right', verticalPosition: 'top' });
        untracked(() => this.loginService.setMessageChange(''));
      }
    });
  }

  login() {
    if (!this.isFormValid()) return;

    this.loading.set(true);

    // API call
    this.loginService.login(this.$username(), this.$password()).subscribe(
      {
        next: (data) => {
          sessionStorage.setItem(environment.TOKEN_NAME, data.access_token);
          this.router.navigate(['/pages/reservations']);
        },
        error: (err) => {
          this.loginService.setMessageChange('Error en las credenciales!');
        }
      });
    // Just a placeholder for actual login logic
    setTimeout(() => {
      this.loading.set(false);
    }, 2000);
  }

  togglePasswordVisibility() {
    this.hidePassword.update((val) => !val);
  }
}
