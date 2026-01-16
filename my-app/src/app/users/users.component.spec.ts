// import { ComponentFixture, TestBed } from '@angular/core/testing';

// import { UsersComponent } from './users.component';
// import { HttpClientTestingModule } from '@angular/common/http/testing';

// describe('UsersComponent', () => {
//   let component: UsersComponent;
//   let fixture: ComponentFixture<UsersComponent>;

//   beforeEach(async () => {
//     await TestBed.configureTestingModule({
//       imports: [UsersComponent,HttpClientTestingModule]
//     })
//     .compileComponents();

//     fixture = TestBed.createComponent(UsersComponent);
//     component = fixture.componentInstance;
//     fixture.detectChanges();
//   });

//   it('should create', () => {
//     expect(component).toBeTruthy();
//   });
// });
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UsersComponent } from './users.component';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { of, throwError } from 'rxjs';
import { User } from '../user';
import { AuthService } from '../auth.service';

describe('UsersComponent', () => {
  let component: UsersComponent;
  let fixture: ComponentFixture<UsersComponent>;

  let userServiceSpy: jasmine.SpyObj<User>;
  let authServiceSpy: jasmine.SpyObj<AuthService>;

  beforeEach(async () => {
    userServiceSpy = jasmine.createSpyObj('User', [
      'getAllUsers',
      'updateStatus'
    ]);

    authServiceSpy = jasmine.createSpyObj('AuthService', [
      'isAdmin',
      'getUsername'
    ]);

    // default mock values
    authServiceSpy.isAdmin.and.returnValue(true);
    authServiceSpy.getUsername.and.returnValue('admin1');
    userServiceSpy.getAllUsers.and.returnValue(of([]));

    await TestBed.configureTestingModule({
      imports: [UsersComponent, HttpClientTestingModule],
      providers: [
        { provide: User, useValue: userServiceSpy },
        { provide: AuthService, useValue: authServiceSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(UsersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize admin and username on ngOnInit', () => {
    expect(component.isAdmin).toBeTrue();
    expect(component.loggedInUsername).toBe('admin1');
  });

  it('should load users', () => {
    const users = [{ id: '1', username: 'u1', role: 'USER', active: true }];
    userServiceSpy.getAllUsers.and.returnValue(of(users));

    component.loadUsers();

    expect(component.users.length).toBe(1);
    expect(component.users[0].username).toBe('u1');
  });

  it('canToggle should return true for USER when admin', () => {
    component.isAdmin = true;
    const user = { role: 'USER' };

    expect(component.canToggle(user)).toBeTrue();
  });

  it('canToggle should return false for ADMIN', () => {
    component.isAdmin = true;
    const user = { role: 'ADMIN' };

    expect(component.canToggle(user)).toBeFalse();
  });

  it('should not toggle logged-in user', () => {
    const user = {
      id: '1',
      username: 'admin1',
      role: 'ADMIN',
      active: true
    };

    component.toggle(user);

    expect(userServiceSpy.updateStatus).not.toHaveBeenCalled();
  });

  it('should not allow admin to deactivate another admin', () => {
    spyOn(window, 'alert');

    const user = {
      id: '2',
      username: 'admin2',
      role: 'ADMIN',
      active: true
    };

    component.toggle(user);

    expect(window.alert).toHaveBeenCalledWith(
      'Admins cannot deactivate other admins'
    );
    expect(userServiceSpy.updateStatus).not.toHaveBeenCalled();
  });

  it('should not toggle when not admin', () => {
    component.isAdmin = false;

    const user = {
      id: '3',
      username: 'user1',
      role: 'USER',
      active: true
    };

    component.toggle(user);

    expect(userServiceSpy.updateStatus).not.toHaveBeenCalled();
  });

  it('should toggle user status when allowed', () => {
    const user = {
      id: '4',
      username: 'user2',
      role: 'USER',
      active: true
    };

    userServiceSpy.updateStatus.and.returnValue(of({}));

    component.toggle(user);

    expect(userServiceSpy.updateStatus).toHaveBeenCalledWith('4', false);
    expect(user.active).toBeFalse();
  });

  it('should handle update failure', () => {
    spyOn(window, 'alert');

    const user = {
      id: '5',
      username: 'user3',
      role: 'USER',
      active: true
    };

    userServiceSpy.updateStatus.and.returnValue(
      throwError(() => new Error('fail'))
    );

    component.toggle(user);

    expect(window.alert).toHaveBeenCalledWith('Failed to update status');
  });
});
