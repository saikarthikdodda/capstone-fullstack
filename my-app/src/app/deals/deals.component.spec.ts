// import { ComponentFixture, TestBed } from '@angular/core/testing';

// import { DealsComponent } from './deals.component';
// import { HttpClientTestingModule } from '@angular/common/http/testing';

// describe('DealsComponent', () => {
//   let component: DealsComponent;
//   let fixture: ComponentFixture<DealsComponent>;

//   beforeEach(async () => {
//     await TestBed.configureTestingModule({
//       imports: [DealsComponent,HttpClientTestingModule]
//     })
//     .compileComponents();

//     fixture = TestBed.createComponent(DealsComponent);
//     component = fixture.componentInstance;
//     fixture.detectChanges();
//   });

//   it('should create', () => {
//     expect(component).toBeTruthy();
//   });
// });
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DealsComponent } from './deals.component';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { Deal } from '../deal';
import { AuthService } from '../auth.service';
import { of } from 'rxjs';

describe('DealsComponent', () => {
  let component: DealsComponent;
  let fixture: ComponentFixture<DealsComponent>;
  let dealServiceSpy: jasmine.SpyObj<Deal>;
  let authServiceSpy: jasmine.SpyObj<AuthService>;

  beforeEach(async () => {
    dealServiceSpy = jasmine.createSpyObj('Deal', [
      'getAllDeals',
      'updateStage',
      'updateValue',
      'updateType',
      'updateSector',
      'updateSummary',
      'deleteDeal',
      'addNote'
    ]);

    authServiceSpy = jasmine.createSpyObj('AuthService', [
      'getRole',
      'getUserId'
    ]);

    dealServiceSpy.getAllDeals.and.returnValue(of([]));
    authServiceSpy.getRole.and.returnValue('ADMIN');
    authServiceSpy.getUserId.and.returnValue('user-1');

    await TestBed.configureTestingModule({
      imports: [DealsComponent, HttpClientTestingModule],
      providers: [
        { provide: Deal, useValue: dealServiceSpy },
        { provide: AuthService, useValue: authServiceSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(DealsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  // ---------------- BASIC ----------------

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load deals on init', () => {
    expect(dealServiceSpy.getAllDeals).toHaveBeenCalled();
  });

  // ---------------- ROLE ----------------

  it('should return true for admin role', () => {
    authServiceSpy.getRole.and.returnValue('ADMIN');
    expect(component.isAdmin()).toBeTrue();
  });

  it('should return false for non-admin role', () => {
    authServiceSpy.getRole.and.returnValue('USER');
    expect(component.isAdmin()).toBeFalse();
  });

  // ---------------- EDIT ----------------

  it('should set edit values when edit is called', () => {
    const deal = {
      id: '1',
      currentStage: 'PROSPECT',
      dealValue: 100,
      dealType: 'M&A',
      sector: 'IT',
      summary: 'Test'
    };

    component.edit(deal);

    expect(component.editId).toBe('1');
    expect(component.editedStage).toBe('PROSPECT');
    expect(component.editedValue).toBe(100);
  });

  it('should cancel edit', () => {
    component.editId = '1';
    component.cancel();
    expect(component.editId).toBeNull();
  });

  // ---------------- SAVE ----------------

  it('should update stage and reload deals on save', () => {
    const deal = {
      id: '1',
      currentStage: 'PROSPECT',
      dealValue: 100,
      dealType: 'M&A',
      sector: 'IT',
      summary: 'Test'
    };

    component.editedStage = 'CLOSED';
    component.editedValue = 100;
    component.editedType = 'M&A';
    component.editedSector = 'IT';
    component.editedSummary = 'Test';

    dealServiceSpy.updateStage.and.returnValue(of({}));

    component.save(deal);

    expect(dealServiceSpy.updateStage).toHaveBeenCalledWith('1', 'CLOSED');
  });

  it('should skip save when no changes detected', () => {
    const deal = {
      id: '1',
      currentStage: 'PROSPECT',
      dealValue: 100,
      dealType: 'M&A',
      sector: 'IT',
      summary: 'Test'
    };

    component.editedStage = 'PROSPECT';
    component.editedValue = 100;
    component.editedType = 'M&A';
    component.editedSector = 'IT';
    component.editedSummary = 'Test';

    component.save(deal);

    expect(component.editId).toBeNull();
  });

  // ---------------- DELETE ----------------

  // it('should delete deal when confirmed', () => {
  //   spyOn(window, 'confirm').and.returnValue(true);
  //   dealServiceSpy.deleteDeal.and.returnValue(of({}));

  //   component.delete('1');

  //   expect(dealServiceSpy.deleteDeal).toHaveBeenCalledWith('1');
  // });

  // ---------------- NOTES ----------------

  it('should open note editor', () => {
    component.openNote('1');
    expect(component.noteDealId).toBe('1');
  });

  it('should cancel note', () => {
    component.noteDealId = '1';
    component.cancelNote();
    expect(component.noteDealId).toBeNull();
  });

  it('should save note and reload deals', () => {
    const deal = { id: '1' };
    component.newNote = 'Test note';

    dealServiceSpy.addNote.and.returnValue(of({}));

    component.saveNote(deal);

    expect(dealServiceSpy.addNote).toHaveBeenCalled();
  });
});
