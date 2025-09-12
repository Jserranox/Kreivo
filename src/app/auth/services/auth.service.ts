import { computed, inject, Injectable, signal } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

import { catchError, map, Observable, of, tap, throwError } from 'rxjs';

import { environments } from '../../../environments/environments';
import { User } from '../interfaces/user.interface';
import { LoginResponse } from '../interfaces/login-response.interface';

import { AuthStatus } from '../interfaces/auth-status.enum';
import { CheckTokenResponse } from '../interfaces/check-token.response';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly baseUrl: string = environments.authUrl;
  private http = inject(HttpClient);

  private _currentUser = signal<User|null>(null);
  private _authStatus = signal<AuthStatus>( AuthStatus.checking );

  public currentUser = computed( () => this._currentUser() )
  public authStatus = computed(() => this._authStatus() )

  constructor() {
    this.checkAuthStatus().subscribe();
  }

  private setAuthentication( user: User, token: string ): boolean {
    this._currentUser.set(user);
    this._authStatus.set( AuthStatus.authenticated);
    localStorage.setItem('token', token );

    return true;
  }

  login( code: string, password: string ): Observable<Boolean> {

    const url = `${ this.baseUrl }/auth/login`;
    const body = { code, password };

    return this.http.post<LoginResponse>( url, body )
      .pipe(
        map( ({ user, token }) => this.setAuthentication( user, token )),

        catchError( err => {
          return throwError( () => err.error.message )
        })
      )

  }

  checkAuthStatus(): Observable<boolean> {

    const url = `${ this.baseUrl }/auth/check-token`;
    const token = localStorage.getItem('token');

    if ( !token ) {
      this.Logout()
      return of(false);
    }

    const headers = new HttpHeaders()
      .set('Authorization', `Bearer ${ token }`);

    return this.http.get<CheckTokenResponse>(url, { headers })
      .pipe(
        map( ({ user, token}) => this.setAuthentication( user, token )),

        catchError( () => {
          this._authStatus.set( AuthStatus.notAuthenticated )

          return of( false )
        })
      )


  }

  Logout() {
    localStorage.removeItem('token');
    this._currentUser.set( null );
    this._authStatus.set( AuthStatus.notAuthenticated );
  }

}
