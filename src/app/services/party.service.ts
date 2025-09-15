import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class PartyService {
  private apiUrl = 'https://ap.greatfuturetechno.com';

  constructor(private http: HttpClient) {}

  private getHeaders() {
    const token = localStorage.getItem('token');
    return { headers: new HttpHeaders({ 'Authorization': `Token ${token}` }) };
  }

  getParties(): Observable<any> {
    return this.http.get(`${this.apiUrl}/party/`, this.getHeaders());
  }

  addParty(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/party/`, data, this.getHeaders());
  }

  
updateParty(id: number, data: any): Observable<any> {
  const token = localStorage.getItem('token');
  const headers = new HttpHeaders({
    'Authorization': `Token ${token}`,
    'Content-Type': 'application/x-www-form-urlencoded'
  });

  const body = new URLSearchParams();
  body.set('name', data.name);
  body.set('company_name', data.company_name);
  body.set('mobile_no', data.mobile_no);
  body.set('gstin', data.gstin);

  return this.http.put(`${this.apiUrl}/party/?id=${id}`, body.toString(), { headers });
}


  deleteParty(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/party/?id=${id}`, this.getHeaders());
  }
}
