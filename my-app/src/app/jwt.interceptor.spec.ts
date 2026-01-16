// import { TestBed } from '@angular/core/testing';
// import { HttpInterceptorFn } from '@angular/common/http';

// import { jwtInterceptor } from './jwt.interceptor';

// describe('jwtInterceptor', () => {
//   const interceptor: HttpInterceptorFn = (req, next) => 
//     TestBed.runInInjectionContext(() => jwtInterceptor(req, next));

//   beforeEach(() => {
//     TestBed.configureTestingModule({});
//   });

//   it('should be created', () => {
//     expect(interceptor).toBeTruthy();
//   });
// });


import { TestBed } from '@angular/core/testing';
import { HttpInterceptorFn, HttpRequest, HttpHandlerFn, HttpEvent } from '@angular/common/http';
import { jwtInterceptor } from './jwt.interceptor';
import { of } from 'rxjs';

describe('jwtInterceptor', () => {

  const interceptor: HttpInterceptorFn = (req, next) =>
    TestBed.runInInjectionContext(() => jwtInterceptor(req, next));

  beforeEach(() => {
    TestBed.configureTestingModule({});
    localStorage.clear();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should be created', () => {
    expect(interceptor).toBeTruthy();
  });

  it('should add Authorization header when token exists', () => {
    localStorage.setItem('token', 'mock-token');

    const request = new HttpRequest('GET', '/test');
    const next: HttpHandlerFn = (req: HttpRequest<any>) => {
      expect(req.headers.has('Authorization')).toBeTrue();
      expect(req.headers.get('Authorization')).toBe('Bearer mock-token');
      return of({} as HttpEvent<any>);
    };

    interceptor(request, next).subscribe();
  });

  it('should NOT add Authorization header when token does not exist', () => {
    const request = new HttpRequest('GET', '/test');

    const next: HttpHandlerFn = (req: HttpRequest<any>) => {
      expect(req.headers.has('Authorization')).toBeFalse();
      return of({} as HttpEvent<any>);
    };

    interceptor(request, next).subscribe();
  });
});
