// import { User } from './user';

// describe('User', () => {
//   it('should create an instance', () => {
//     expect(new User()).toBeTruthy();
//   });
// });


// import { TestBed } from '@angular/core/testing';
// import { HttpClientTestingModule } from '@angular/common/http/testing';
// import { User } from './user';

// describe('User', () => {
//   let service: User;

//   beforeEach(() => {
//     TestBed.configureTestingModule({
//       imports: [HttpClientTestingModule],
//       providers: [User]
//     });

//     service = TestBed.inject(User);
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
import { User } from './user';
import { AuthService } from './auth.service';

describe('User', () => {
  let service: User;
  let httpMock: HttpTestingController;
  let authServiceSpy: jasmine.SpyObj<AuthService>;

  beforeEach(() => {
    authServiceSpy = jasmine.createSpyObj('AuthService', ['getToken']);
    authServiceSpy.getToken.and.returnValue('fake-jwt-token');

    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        User,
        { provide: AuthService, useValue: authServiceSpy }
      ]
    });

    service = TestBed.inject(User);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify(); // ensure no pending HTTP calls
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch all users', () => {
    const mockUsers = [{ id: '1', username: 'user1' }];

    service.getAllUsers().subscribe(users => {
      expect(users.length).toBe(1);
      expect(users[0].username).toBe('user1');
    });

    const req = httpMock.expectOne('http://localhost:8081/api/admin/users');
    expect(req.request.method).toBe('GET');
    expect(req.request.headers.get('Authorization')).toBe(
      'Bearer fake-jwt-token'
    );

    req.flush(mockUsers);
  });

  it('should create a user', () => {
    const newUser = { username: 'test', role: 'USER' };

    service.createUser(newUser).subscribe(res => {
      expect(res).toBeTruthy();
    });

    const req = httpMock.expectOne('http://localhost:8081/api/admin/create');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(newUser);
    expect(req.request.headers.get('Authorization')).toBe(
      'Bearer fake-jwt-token'
    );

    req.flush({ success: true });
  });

  it('should update user status', () => {
    service.updateStatus('1', true).subscribe(res => {
      expect(res).toBeTruthy();
    });

    const req = httpMock.expectOne(
      'http://localhost:8081/api/admin/users/1/status?active=true'
    );

    expect(req.request.method).toBe('PUT');
    expect(req.request.headers.get('Authorization')).toBe(
      'Bearer fake-jwt-token'
    );

    req.flush({ success: true });
  });
});
