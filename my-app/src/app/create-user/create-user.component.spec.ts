// import { ComponentFixture, TestBed } from '@angular/core/testing';

// import { CreateUserComponent } from './create-user.component';
// import { HttpClientTestingModule } from '@angular/common/http/testing';

// describe('CreateUserComponent', () => {
//   let component: CreateUserComponent;
//   let fixture: ComponentFixture<CreateUserComponent>;

//   beforeEach(async () => {
//     await TestBed.configureTestingModule({
//       imports: [CreateUserComponent,HttpClientTestingModule]
//     })
//     .compileComponents();

//     fixture = TestBed.createComponent(CreateUserComponent);
//     component = fixture.componentInstance;
//     fixture.detectChanges();
//   });

//   it('should create', () => {
//     expect(component).toBeTruthy();
//   });
// });

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CreateUserComponent } from './create-user.component';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { Router } from '@angular/router';
import { User } from '../user';
import { of } from 'rxjs';

describe('CreateUserComponent', () => {
  let component: CreateUserComponent;
  let fixture: ComponentFixture<CreateUserComponent>;
  let userServiceSpy: jasmine.SpyObj<User>;
  let routerSpy: jasmine.SpyObj<Router>;

  beforeEach(async () => {
    userServiceSpy = jasmine.createSpyObj('User', ['createUser']);
    routerSpy = jasmine.createSpyObj('Router', ['navigate']);

    await TestBed.configureTestingModule({
      imports: [CreateUserComponent, HttpClientTestingModule],
      providers: [
        { provide: User, useValue: userServiceSpy },
        { provide: Router, useValue: routerSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(CreateUserComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should NOT create user when form is invalid', () => {
    const mockForm = { invalid: true };

    component.submit(mockForm);

    expect(userServiceSpy.createUser).not.toHaveBeenCalled();
    expect(routerSpy.navigate).not.toHaveBeenCalled();
  });

  it('should create user and navigate when form is valid', () => {
    const mockForm = { invalid: false };

    userServiceSpy.createUser.and.returnValue(of({}));
    spyOn(window, 'alert');

    component.submit(mockForm);

    expect(userServiceSpy.createUser).toHaveBeenCalledWith(component.user);
    expect(window.alert).toHaveBeenCalledWith('User created successfully');
    expect(routerSpy.navigate).toHaveBeenCalledWith(['/dashboard/users']);
  });
});
