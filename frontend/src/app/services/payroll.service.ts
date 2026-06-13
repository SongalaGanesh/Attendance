import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Payroll } from '../models';

@Injectable({
  providedIn: 'root'
})
export class PayrollService {
  private apiUrl = `${environment.apiUrl}/payroll`;

  constructor(private http: HttpClient) {}

  getPayrollList(month?: number, year?: number, page = 0, size = 10): Observable<any> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString());
    
    if (month !== undefined && month !== null) {
      params = params.set('month', month.toString());
    }
    if (year !== undefined && year !== null) {
      params = params.set('year', year.toString());
    }
    
    return this.http.get<any>(this.apiUrl, { params });
  }

  processPayroll(employeeId: number, month: number, year: number, workingDays: number): Observable<Payroll> {
    return this.http.post<Payroll>(`${this.apiUrl}/process`, {
      employeeId,
      month,
      year,
      workingDays
    });
  }
}
