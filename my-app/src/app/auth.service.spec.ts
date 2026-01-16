// import { TestBed } from '@angular/core/testing';

// import { AuthService } from './auth.service';
// import { HttpClientTestingModule } from '@angular/common/http/testing';

// describe('AuthService', () => {
//   let service: AuthService;

//   beforeEach(() => {
//     TestBed.configureTestingModule({imports: [HttpClientTestingModule]});
//     service = TestBed.inject(AuthService);
//   });

//   it('should be created', () => {
//     expect(service).toBeTruthy();
//   });
// });


import { TestBed } from '@angular/core/testing';
import {
  HttpClientTestingModule,
  HttpTestingController
} from '@angular/common/http/testing';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule]
    });

    service = TestBed.inject(AuthService);
    httpMock = TestBed.inject(HttpTestingController);
    localStorage.clear();
  });

  afterEach(() => {
    httpMock.verify();
    localStorage.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should call login API', () => {
    service.login('user', 'pass').subscribe(res => {
      expect(res.token).toBe('jwt');
    });

    const req = httpMock.expectOne('http://localhost:8081/api/auth/login');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({
      username: 'user',
      password: 'pass'
    });

    req.flush({ token: 'jwt' });
  });

  it('should return token from localStorage', () => {
    localStorage.setItem('token', 'abc123');

    expect(service.getToken()).toBe('abc123');
  });

  it('should return true when logged in', () => {
    localStorage.setItem('token', 'abc123');

    expect(service.isLoggedIn()).toBeTrue();
  });

  it('should return false when not logged in', () => {
    expect(service.isLoggedIn()).toBeFalse();
  });

  it('should clear localStorage on logout', () => {
    localStorage.setItem('token', 'abc123');
    service.logout();

    expect(localStorage.length).toBe(0);
  });

  it('should return role from localStorage', () => {
    localStorage.setItem('role', 'ADMIN');

    expect(service.getRole()).toBe('ADMIN');
  });

  it('should return true if admin', () => {
    localStorage.setItem('role', 'ADMIN');

    expect(service.isAdmin()).toBeTrue();
  });

  it('should return false if not admin', () => {
    localStorage.setItem('role', 'USER');

    expect(service.isAdmin()).toBeFalse();
  });

  it('should return username from localStorage', () => {
    localStorage.setItem('username', 'john');

    expect(service.getUsername()).toBe('john');
  });

  it('should return empty userId if token is missing', () => {
    expect(service.getUserId()).toBe('');
  });

  it('should decode userId from JWT token', () => {
    // fake JWT: header.payload.signature
    const payload = btoa(JSON.stringify({ sub: 'user123' }));
    const fakeToken = `xxx.${payload}.yyy`;

    localStorage.setItem('token', fakeToken);

    expect(service.getUserId()).toBe('user123');
  });
});
