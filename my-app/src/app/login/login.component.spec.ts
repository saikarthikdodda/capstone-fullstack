// import { ComponentFixture, TestBed } from '@angular/core/testing';

// import { LoginComponent } from './login.component';
// import { HttpClientTestingModule } from '@angular/common/http/testing';

// describe('LoginComponent', () => {
//   let component: LoginComponent;
//   let fixture: ComponentFixture<LoginComponent>;

//   beforeEach(async () => {
//     await TestBed.configureTestingModule({
//       imports: [LoginComponent,HttpClientTestingModule]
//     })
//     .compileComponents();

//     fixture = TestBed.createComponent(LoginComponent);
//     component = fixture.componentInstance;
//     fixture.detectChanges();
//   });

//   it('should create', () => {
//     expect(component).toBeTruthy();
//   });
// });

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LoginComponent } from './login.component';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { RouterTestingModule } from '@angular/router/testing';

describe('LoginComponent', () => {
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;
  let authServiceSpy: jasmine.SpyObj<AuthService>;
  let router: Router;

  beforeEach(async () => {
    authServiceSpy = jasmine.createSpyObj('AuthService', ['login']);

    await TestBed.configureTestingModule({
      imports: [
        LoginComponent,
        RouterTestingModule
      ],
      providers: [
        { provide: AuthService, useValue: authServiceSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);
    localStorage.clear();
    fixture.detectChanges();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should login successfully and navigate to dashboard', () => {
    const navigateSpy = spyOn(router, 'navigate');
    authServiceSpy.login.and.returnValue(
      of({
        token: 'mock-token',
        role: 'ADMIN'
      })
    );

    component.username = 'admin';
    component.password = 'password';
    component.login();

    expect(authServiceSpy.login).toHaveBeenCalledWith('admin', 'password');
    expect(localStorage.getItem('token')).toBe('mock-token');
    expect(localStorage.getItem('role')).toBe('ADMIN');
    expect(navigateSpy).toHaveBeenCalledWith(['/dashboard']);
  });

  it('should show error message on login failure', () => {
    authServiceSpy.login.and.returnValue(
      throwError(() => new Error('Unauthorized'))
    );

    component.username = 'wrong';
    component.password = 'wrong';
    component.login();

    expect(component.error).toBe('Invalid Credentials');
  });

  it('should support accessToken and roles array response', () => {
    const navigateSpy = spyOn(router, 'navigate');

    authServiceSpy.login.and.returnValue(
      of({
        accessToken: 'jwt-token',
        roles: ['USER']
      })
    );

    component.login();

    expect(localStorage.getItem('token')).toBe('jwt-token');
    expect(localStorage.getItem('role')).toBe('USER');
    expect(navigateSpy).toHaveBeenCalledWith(['/dashboard']);
  });
});
