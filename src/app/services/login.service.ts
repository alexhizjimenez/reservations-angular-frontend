import { inject, Injectable, signal } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { HttpClient } from '@angular/common/http';


interface ILoginRequest {
  username: string;
  password: string;
}

@Injectable({
  providedIn: 'root',
})
export class LoginService {
  private url: string = `${environment.HOST}/login`;

  private http = inject(HttpClient);

  private readonly _message = signal<string>('');
  readonly $messageChange = this._message.asReadonly();

  login(username: string, password: string) {
    const body: ILoginRequest = { username, password };
    return this.http.post<any>(this.url, body);
  }

  logout() {
    return this.http.get(`${environment.HOST}/auth/logout`);
  }

  showUserInfo() {
    return this.http.get<{ username: string }>(`${environment.HOST}/auth/user`);
  }

  setMessageChange(message: string) {
    this._message.set(message);
  }

  getUsername() {
    return this.http.get<any>(`${environment.HOST}/auth/user`);
  }

}
