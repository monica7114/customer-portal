import { Component, OnInit } from '@angular/core';
import { CommonModule, DecimalPipe, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { ApiService } from '../../core/services/api.service';
import { AuthService } from '../../core/services/auth.service';

const PAGE = 10;

@Component({ selector: 'app-dashboard', standalone: true, imports: [CommonModule, FormsModule, RouterModule], templateUrl: './dashboard.component.html', styleUrls: ['./dashboard.component.scss'] })
export class DashboardComponent implements OnInit {
  kunnr = ''; activeTab = 'inquiries';
  salesData: any = null;
  inqCurrencyFilter = '';
  soCurrencyFilter = '';


  inquiries: any[] = []; inqFiltered: any[] = []; inqPage: any[] = [];
  salesOrders: any[] = []; soFiltered: any[] = [];  soPage: any[] = [];
  deliveries: any[] = []; delFiltered: any[] = []; delPage: any[] = [];

  loadingInq = false; loadingSo = false; loadingDel = false;
  inqSearch = ''; soSearch = ''; delSearch = '';
  inqPg = 1; soPg = 1; delPg = 1;
  inqTotalPages = 1; soTotalPages = 1; delTotalPages = 1;
  inqPages: number[] = []; soPages: number[] = []; delPages: number[] = [];
  inqPageStart = 0; inqPageEnd = 0;
  soPageStart = 0;  soPageEnd = 0;
  delPageStart = 0; delPageEnd = 0;

  constructor(private api: ApiService, private auth: AuthService, private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.kunnr = this.auth.getKunnr();
    this.route.queryParams.subscribe(p => { if (p['tab']) this.activeTab = p['tab']; });
    this.loadAll();
  }
  get inqCurrencies(): string[] {
  return [...new Set(this.inquiries.map(r => r.WAERK).filter(Boolean))];
  }

  get soCurrencies(): string[] {
    return [...new Set(this.salesOrders.map(r => r.WAERK).filter(Boolean))];
  }

  loadAll(): void {
    this.loadInquiries(); this.loadSalesOrders(); this.loadDeliveries();
    this.api.getSalesData(this.kunnr).subscribe({ next: d => this.salesData = d, error: () => {} });
  }

  loadInquiries(): void {
    this.loadingInq = true;
    this.api.getInquiries(this.kunnr).subscribe({ next: r => { this.inquiries = r.data || []; this.inqSearch = ''; this.onInqSearch(); this.loadingInq = false; }, error: () => { this.loadingInq = false; } });
  }
  loadSalesOrders(): void {
    this.loadingSo = true;
    this.api.getSalesOrders(this.kunnr).subscribe({ next: r => { this.salesOrders = r.data || []; this.soSearch = ''; this.onSoSearch(); this.loadingSo = false; }, error: () => { this.loadingSo = false; } });
  }
  loadDeliveries(): void {
    this.loadingDel = true;
    this.api.getDeliveries(this.kunnr).subscribe({ next: r => { this.deliveries = r.data || []; this.delSearch = ''; this.onDelSearch(); this.loadingDel = false; }, error: () => { this.loadingDel = false; } });
  }

  onInqSearch(): void {
  const s = this.inqSearch.toLowerCase();
  this.inqFiltered = this.inquiries.filter(r => {
    const matchText = !s || Object.values(r).some((v: any) => String(v).toLowerCase().includes(s));
    const matchCurrency = !this.inqCurrencyFilter || r.WAERK === this.inqCurrencyFilter;  // ← ADD
    return matchText && matchCurrency;
  });
  this.inqPg = 1; this.buildInqPages(); this.updateInqPage();
}
  onSoSearch(): void {
  const s = this.soSearch.toLowerCase();
  this.soFiltered = this.salesOrders.filter(r => {
    const matchText = !s || Object.values(r).some((v: any) => String(v).toLowerCase().includes(s));
    const matchCurrency = !this.soCurrencyFilter || r.WAERK === this.soCurrencyFilter;  // ← ADD
    return matchText && matchCurrency;
  });
  this.soPg = 1; this.buildSoPages(); this.updateSoPage();
}
  onDelSearch(): void { const s = this.delSearch.toLowerCase(); this.delFiltered = this.deliveries.filter(r => Object.values(r).some((v:any) => String(v).toLowerCase().includes(s))); this.delPg=1; this.buildDelPages(); this.updateDelPage(); }

  sortInq(field: string): void { this.inqFiltered.sort((a,b) => String(a[field]).localeCompare(String(b[field]))); this.inqPg=1; this.updateInqPage(); }
  sortSo(field: string):  void { this.soFiltered.sort((a,b)  => String(a[field]).localeCompare(String(b[field]))); this.soPg=1;  this.updateSoPage(); }
  sortDel(field: string): void { this.delFiltered.sort((a,b) => String(a[field]).localeCompare(String(b[field]))); this.delPg=1; this.updateDelPage(); }

  buildInqPages(): void { this.inqTotalPages = Math.max(1, Math.ceil(this.inqFiltered.length/PAGE)); this.inqPages = Array.from({length:this.inqTotalPages},(_,i)=>i+1); }
  buildSoPages():  void { this.soTotalPages  = Math.max(1, Math.ceil(this.soFiltered.length/PAGE));  this.soPages  = Array.from({length:this.soTotalPages}, (_,i)=>i+1); }
  buildDelPages(): void { this.delTotalPages = Math.max(1, Math.ceil(this.delFiltered.length/PAGE)); this.delPages = Array.from({length:this.delTotalPages},(_,i)=>i+1); }

  updateInqPage(): void { this.inqPageStart=(this.inqPg-1)*PAGE; this.inqPageEnd=Math.min(this.inqPg*PAGE,this.inqFiltered.length); this.inqPage=this.inqFiltered.slice(this.inqPageStart,this.inqPageEnd); }
  updateSoPage():  void { this.soPageStart=(this.soPg-1)*PAGE;   this.soPageEnd=Math.min(this.soPg*PAGE,this.soFiltered.length);   this.soPage=this.soFiltered.slice(this.soPageStart,this.soPageEnd); }
  updateDelPage(): void { this.delPageStart=(this.delPg-1)*PAGE; this.delPageEnd=Math.min(this.delPg*PAGE,this.delFiltered.length); this.delPage=this.delFiltered.slice(this.delPageStart,this.delPageEnd); }
}
