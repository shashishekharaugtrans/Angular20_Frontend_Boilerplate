import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Config } from './config';
import { LoginPayload, LoginResponse } from '../helpers/model/authentication.model';

@Injectable({
  providedIn: 'root',
})
export class Authentication {
  constructor(private config: Config) {}

  login(payload: LoginPayload): Observable<LoginResponse> {
    return this.config.post<LoginResponse>('login', payload);
  }
}
