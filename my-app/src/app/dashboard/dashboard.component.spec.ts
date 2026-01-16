// import { ComponentFixture, TestBed } from '@angular/core/testing';

// import { DashboardComponent } from './dashboard.component';
// import { HttpClientTestingModule } from '@angular/common/http/testing';

// describe('DashboardComponent', () => {
//   let component: DashboardComponent;
//   let fixture: ComponentFixture<DashboardComponent>;

//   beforeEach(async () => {
//     await TestBed.configureTestingModule({
//       imports: [DashboardComponent,HttpClientTestingModule]
//     })
//     .compileComponents();

//     fixture = TestBed.createComponent(DashboardComponent);
//     component = fixture.componentInstance;
//     fixture.detectChanges();
//   });

//   it('should create', () => {
//     expect(component).toBeTruthy();
//   });
// });

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DashboardComponent } from './dashboard.component';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';

describe('DashboardComponent', () => {
  let component: DashboardComponent;
  let fixture: ComponentFixture<DashboardComponent>;
  let authServiceSpy: jasmine.SpyObj<AuthService>;
  let router: Router;

  beforeEach(async () => {
    authServiceSpy = jasmine.createSpyObj('AuthService', ['getRole', 'logout']);

    await TestBed.configureTestingModule({
      imports: [
        DashboardComponent,
        RouterTestingModule
      ],
      providers: [
        { provide: AuthService, useValue: authServiceSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(DashboardComponent);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should set isAdmin to true when role is ADMIN', () => {
    authServiceSpy.getRole.and.returnValue('ADMIN');

    component.ngOnInit();

    expect(component.isAdmin).toBeTrue();
  });

  it('should set isAdmin to false when role is USER', () => {
    authServiceSpy.getRole.and.returnValue('USER');

    component.ngOnInit();

    expect(component.isAdmin).toBeFalse();
  });

  it('should navigate to dashboard child route', () => {
    const navigateSpy = spyOn(router, 'navigate');

    component.go('users');

    expect(navigateSpy).toHaveBeenCalledWith(['/dashboard', 'users']);
  });

  it('should logout and navigate to login', () => {
    const navigateSpy = spyOn(router, 'navigate');

    component.logout();

    expect(authServiceSpy.logout).toHaveBeenCalled();
    expect(navigateSpy).toHaveBeenCalledWith(['/login']);
  });
});
