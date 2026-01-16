// import { ComponentFixture, TestBed } from '@angular/core/testing';

// import { CreateDealComponent } from './create-deal.component';
// import { HttpClientTestingModule } from '@angular/common/http/testing';

// describe('CreateDealComponent', () => {
//   let component: CreateDealComponent;
//   let fixture: ComponentFixture<CreateDealComponent>;

//   beforeEach(async () => {
//     await TestBed.configureTestingModule({
//       imports: [CreateDealComponent,HttpClientTestingModule]
//     })
//     .compileComponents();

//     fixture = TestBed.createComponent(CreateDealComponent);
//     component = fixture.componentInstance;
//     fixture.detectChanges();
//   });

//   it('should create', () => {
//     expect(component).toBeTruthy();
//   });
// });

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CreateDealComponent } from './create-deal.component';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { Router } from '@angular/router';
import { Deal } from '../deal';
import { of } from 'rxjs';

describe('CreateDealComponent', () => {
  let component: CreateDealComponent;
  let fixture: ComponentFixture<CreateDealComponent>;
  let dealServiceSpy: jasmine.SpyObj<Deal>;
  let routerSpy: jasmine.SpyObj<Router>;

  beforeEach(async () => {
    dealServiceSpy = jasmine.createSpyObj('Deal', ['createDeal']);
    routerSpy = jasmine.createSpyObj('Router', ['navigate']);

    await TestBed.configureTestingModule({
      imports: [CreateDealComponent, HttpClientTestingModule],
      providers: [
        { provide: Deal, useValue: dealServiceSpy },
        { provide: Router, useValue: routerSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(CreateDealComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should NOT create deal when form is invalid', () => {
    const mockForm = { invalid: true };

    component.submit(mockForm);

    expect(dealServiceSpy.createDeal).not.toHaveBeenCalled();
    expect(routerSpy.navigate).not.toHaveBeenCalled();
  });

  it('should create deal and navigate when form is valid', () => {
    const mockForm = { invalid: false };

    dealServiceSpy.createDeal.and.returnValue(of({}));

    spyOn(window, 'alert');

    component.submit(mockForm);

    expect(dealServiceSpy.createDeal).toHaveBeenCalledWith(component.deal);
    expect(window.alert).toHaveBeenCalledWith('Deal created successfully');
    expect(routerSpy.navigate).toHaveBeenCalledWith(['/dashboard/deals']);
  });
});
