// // import { TestBed } from '@angular/core/testing';
// // import { CanActivateFn } from '@angular/router';

// // import { roleGuard } from './role.guard';

// // describe('roleGuard', () => {
// //   const executeGuard: CanActivateFn = (...guardParameters) => 
// //       TestBed.runInInjectionContext(() => roleGuard(...guardParameters));

// //   beforeEach(() => {
// //     TestBed.configureTestingModule({});
// //   });

// //   it('should be created', () => {
// //     expect(executeGuard).toBeTruthy();
// //   });
// // });
// import { TestBed } from '@angular/core/testing';
// import { Router } from '@angular/router';
// import { RoleGuard } from './role.guard';
// import { CanActivateFn } from '@angular/router';
// describe('RoleGuard', () => {
//   let guard: RoleGuard;
//   let routerSpy: jasmine.SpyObj<Router>;

//   beforeEach(() => {
//     routerSpy = jasmine.createSpyObj('Router', ['navigate']);

//     TestBed.configureTestingModule({
//       providers: [
//         RoleGuard,
//         { provide: Router, useValue: routerSpy }
//       ]
//     });

//     guard = TestBed.inject(RoleGuard);
//   });

//   it('should allow access for ADMIN role', () => {
//     localStorage.setItem('role', 'ADMIN');

//     expect(guard.canActivate()).toBeTrue();
//   });

//   it('should deny access for USER role', () => {
//     localStorage.setItem('role', 'USER');

//     expect(guard.canActivate()).toBeFalse();
//     expect(routerSpy.navigate).toHaveBeenCalled();
//   });
// });
import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { RoleGuard } from './role.guard';

describe('RoleGuard', () => {
  let guard: RoleGuard;
  let routerSpy: jasmine.SpyObj<Router>;

  beforeEach(() => {
    routerSpy = jasmine.createSpyObj('Router', ['navigate']);

    TestBed.configureTestingModule({
      providers: [
        RoleGuard,
        { provide: Router, useValue: routerSpy }
      ]
    });

    guard = TestBed.inject(RoleGuard);
  });

  it('should allow access for ADMIN role', () => {
    localStorage.setItem('role', 'ADMIN');

    expect(guard.canActivate({} as any, {} as any)).toBeTrue();
  });

  it('should deny access for USER role', () => {
    localStorage.setItem('role', 'USER');

    expect(guard.canActivate({} as any, {} as any)).toBeFalse();
    expect(routerSpy.navigate).toHaveBeenCalledWith(['/denied']);
  });
});
