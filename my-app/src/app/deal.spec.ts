// import { Deal } from './deal';

// describe('Deal', () => {
//   it('should create an instance', () => {
//     expect(new Deal()).toBeTruthy();
//   });
// });


// import { TestBed } from '@angular/core/testing';
// import { HttpClientTestingModule } from '@angular/common/http/testing';
// import { Deal } from './deal';
// import { AuthService } from './auth.service';

// describe('Deal', () => {
//   let service: Deal;

//   beforeEach(() => {
//     TestBed.configureTestingModule({
//       imports: [HttpClientTestingModule],
//       providers: [
//         Deal,
//         {
//           provide: AuthService,
//           useValue: { getToken: () => 'mock-token' }
//         }
//       ]
//     });

//     service = TestBed.inject(Deal);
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
import { Deal } from './deal';
import { AuthService } from './auth.service';

describe('Deal', () => {
  let service: Deal;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        Deal,
        {
          provide: AuthService,
          useValue: { getToken: () => 'mock-token' }
        }
      ]
    });

    service = TestBed.inject(Deal);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch all deals', () => {
    const mockDeals = [{ id: '1', dealType: 'M&A' }];

    service.getAllDeals().subscribe(deals => {
      expect(deals.length).toBe(1);
    });

    const req = httpMock.expectOne('http://localhost:8081/api/deals');
    expect(req.request.method).toBe('GET');
    expect(req.request.headers.get('Authorization')).toBe('Bearer mock-token');

    req.flush(mockDeals);
  });

  it('should create a deal', () => {
    const deal = { dealType: 'M&A' };

    service.createDeal(deal).subscribe(res => {
      expect(res).toBeTruthy();
    });

    const req = httpMock.expectOne('http://localhost:8081/api/deals');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(deal);

    req.flush({ success: true });
  });

  it('should update stage', () => {
    service.updateStage('1', 'CLOSED').subscribe();

    const req = httpMock.expectOne(
      r =>
        r.url === 'http://localhost:8081/api/deals/1/stage' &&
        r.params.get('stage') === 'CLOSED'
    );

    expect(req.request.method).toBe('PATCH');
    req.flush({});
  });

  it('should update value', () => {
    service.updateValue('1', 500).subscribe();

    const req = httpMock.expectOne(
      r =>
        r.url === 'http://localhost:8081/api/deals/1/value' &&
        r.params.get('value') === '500'
    );

    expect(req.request.method).toBe('PATCH');
    req.flush({});
  });

  it('should delete deal', () => {
    service.deleteDeal('1').subscribe();

    const req = httpMock.expectOne('http://localhost:8081/api/deals/1');
    expect(req.request.method).toBe('DELETE');

    req.flush({});
  });

  it('should add note to deal', () => {
    const note = { note: 'Important deal' };

    service.addNote('1', note).subscribe();

    const req = httpMock.expectOne(
      'http://localhost:8081/api/deals/1/notes'
    );

    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(note);

    req.flush({});
  });

  it('should update meta', () => {
    service.updateMeta('1', 'M&A', 'IT', 'Summary').subscribe();

    const req = httpMock.expectOne(
      r =>
        r.url === 'http://localhost:8081/api/deals/1/meta' &&
        r.params.get('type') === 'M&A' &&
        r.params.get('sector') === 'IT' &&
        r.params.get('summary') === 'Summary'
    );

    expect(req.request.method).toBe('PATCH');
    req.flush({});
  });

  it('should update type', () => {
    service.updateType('1', 'Debt').subscribe();

    const req = httpMock.expectOne(
      r =>
        r.url === 'http://localhost:8081/api/deals/1/type' &&
        r.params.get('type') === 'Debt'
    );

    expect(req.request.method).toBe('PATCH');
    req.flush({});
  });

  it('should update sector', () => {
    service.updateSector('1', 'Finance').subscribe();

    const req = httpMock.expectOne(
      r =>
        r.url === 'http://localhost:8081/api/deals/1/sector' &&
        r.params.get('sector') === 'Finance'
    );

    expect(req.request.method).toBe('PATCH');
    req.flush({});
  });

  it('should update summary', () => {
    service.updateSummary('1', 'Updated').subscribe();

    const req = httpMock.expectOne(
      r =>
        r.url === 'http://localhost:8081/api/deals/1/summary' &&
        r.params.get('summary') === 'Updated'
    );

    expect(req.request.method).toBe('PATCH');
    req.flush({});
  });
});
