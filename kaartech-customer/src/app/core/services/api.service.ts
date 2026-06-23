import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private b = environment.apiUrl;
  constructor(private http: HttpClient) {}

  getProfile(k: string)      { return this.http.get<any>(`${this.b}/profile/${k}`); }
  getInquiries(k: string)    { return this.http.get<any>(`${this.b}/dashboard/inquiry/${k}`); }
  getSalesOrders(k: string)  { return this.http.get<any>(`${this.b}/dashboard/salesorders/${k}`); }
  getDeliveries(k: string)   { return this.http.get<any>(`${this.b}/dashboard/deliveries/${k}`); }
  getInvoices(k: string)     { return this.http.get<any>(`${this.b}/financial/invoices/${k}`); }
  getAging(k: string)        { return this.http.get<any>(`${this.b}/financial/aging/${k}`); }
  getMemo(k: string)         { return this.http.get<any>(`${this.b}/financial/memo/${k}`); }
  getSalesData(k: string)    { return this.http.get<any>(`${this.b}/financial/salesdata/${k}`); }
  getInvoicePdf(k: string, v: string) { return this.http.get<any>(`${this.b}/financial/invoice-pdf/${k}/${v}`); }
}
