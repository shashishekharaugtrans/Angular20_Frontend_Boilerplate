import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { Authentication } from '../../services/authentication';
import { LoginPayload } from '../../helpers/model/authentication.model';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    InputTextModule,
    PasswordModule,
    ButtonModule,
    CardModule,
  ],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  loginForm: FormGroup;

  constructor(private fb: FormBuilder, private auth: Authentication) {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required],
    });
  }

  onLogin() {
    if (this.loginForm.valid) {
      const payload: LoginPayload = this.loginForm.value;
      this.auth.login(payload).subscribe({
        next: (response) => {
          console.log('Login successful:', response);
          // Handle successful login, e.g., store tokens, navigate
        },
        error: (error) => {
          console.error('Login failed:', error);
          // Handle login error
        }
      });
    }
  }
}
