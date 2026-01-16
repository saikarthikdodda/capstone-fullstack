import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AuthService } from './auth.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Deal {
 private BASE_URL = 'http://localhost:8081/api/deals';

  constructor(private http: HttpClient, private auth: AuthService) {}

  private authHeaders() {
    return {
      headers: new HttpHeaders({
        Authorization: `Bearer ${this.auth.getToken()}`
      })
    };
  }

  getAllDeals(): Observable<any[]> {
    return this.http.get<any[]>(this.BASE_URL, this.authHeaders());
  }

  createDeal(deal: any): Observable<any> {
    return this.http.post(this.BASE_URL, deal, this.authHeaders());
  }

 updateStage(id: string, stage: string): Observable<any> {
    const params = new HttpParams().set('stage', stage);

    return this.http.patch(
      `${this.BASE_URL}/${id}/stage`,
      null,                    // ✅ NO BODY
      { ...this.authHeaders(), params }
    );
  }

  // ✅ UPDATE VALUE (MATCHES @RequestParam)
  updateValue(id: string, value: number): Observable<any> {
    const params = new HttpParams().set('value', value.toString());

    return this.http.patch(
      `${this.BASE_URL}/${id}/value`,
      null,                    // ✅ NO BODY
      { ...this.authHeaders(), params }
    );
  }

  // ✅ DELETE (ALREADY WORKING)
  deleteDeal(id: string): Observable<void> {
    return this.http.delete<void>(
      `${this.BASE_URL}/${id}`,
      this.authHeaders()
    );
  }
  // ✅ ADD NOTE (ADD-ON)
  addNote(dealId: string, note: any): Observable<any> {
  return this.http.post(
    `${this.BASE_URL}/${dealId}/notes`,
    note,
    this.authHeaders()
  );
}updateMeta(
  id: string,
  type: string,
  sector: string,
  summary: string
): Observable<any> {

  const params = new HttpParams()
    .set('type', type)
    .set('sector', sector)
    .set('summary', summary);

  return this.http.patch(
    `${this.BASE_URL}/${id}/meta`,
    null,
    { ...this.authHeaders(), params }
  );
}// ✅ UPDATE TYPE
updateType(id: string, type: string): Observable<any> {
  const params = new HttpParams().set('type', type);
  return this.http.patch(
    `${this.BASE_URL}/${id}/type`,
    null,
    { ...this.authHeaders(), params }
  );
}

// ✅ UPDATE SECTOR
updateSector(id: string, sector: string): Observable<any> {
  const params = new HttpParams().set('sector', sector);
  return this.http.patch(
    `${this.BASE_URL}/${id}/sector`,
    null,
    { ...this.authHeaders(), params }
  );
}

// ✅ UPDATE SUMMARY
updateSummary(id: string, summary: string): Observable<any> {
  const params = new HttpParams().set('summary', summary);
  return this.http.patch(
    `${this.BASE_URL}/${id}/summary`,
    null,
    { ...this.authHeaders(), params }
  );
}



}
