import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../../core/services/api.service';
import { AuthService } from '../../core/services/auth.service';


const PAGE = 10;

@Component({
  selector: 'app-financial',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './financial.component.html',
  styleUrls: ['./financial.component.scss']
})

export class FinancialComponent implements OnInit {
  currencyTotals: { currency: string; total: number }[] = [];
  kunnr = '';
  activeTab = 'invoices';
  salesData: any = null;

  // Invoices
  invCurrencyFilter = '';
  invoices: any[] = [];
  invFiltered: any[] = [];
  invPage: any[] = [];
  loadingInv = false;
  invSearch = '';
  invStatusFilter = '';
  invPg = 1; invTotalPages = 1; invPages: number[] = [];
  invPageStart = 0; invPageEnd = 0;

  // Aging
  aging: any[] = [];
  agingFiltered: any[] = [];
  agingPage: any[] = [];
  loadingAging = false;
  agingSearch = '';
  agingBucket = '';
  agingPg = 1; agingTotalPages = 1; agingPages: number[] = [];
  agingPageStart = 0; agingPageEnd = 0;

  // Memo
  memos: any[] = [];
  memoFiltered: any[] = [];
  memoPage: any[] = [];
  loadingMemo = false;
  memoSearch = '';
  memoPg = 1; memoTotalPages = 1; memoPages: number[] = [];
  memoPageStart = 0; memoPageEnd = 0;

  // PDF
  pdfLoad: Record<string, boolean> = {};
  toast = '';
  toastType = 'info';

  constructor(
    private api: ApiService,
    private auth: AuthService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.kunnr = this.auth.getKunnr();
    this.route.queryParams.subscribe(p => { if (p['tab']) this.activeTab = p['tab']; });
    this.loadAll();
  }

  loadAll(): void {
    this.loadInvoices();
    this.loadAging();
    this.loadMemo();
    this.api.getSalesData(this.kunnr).subscribe({ next: d => this.salesData = d, error: () => {} });
  }

  // ── INVOICES ──
  loadInvoices(): void {
  this.loadingInv = true;
  this.api.getInvoices(this.kunnr).subscribe({
    next: r => {
      this.invoices = r.data || [];
      this.calcCurrencyTotals();   // ← ADD THIS LINE
      this.invSearch = ''; this.invStatusFilter = '';
      this.onInvSearch();
      this.loadingInv = false;
    },
    error: () => { this.loadingInv = false; }
  });
}

  onInvSearch(): void {
  const s = this.invSearch.toLowerCase();
  this.invFiltered = this.invoices.filter(r => {
    const matchText = !s || Object.values(r).some((v: any) => String(v).toLowerCase().includes(s));
    const matchStatus = !this.invStatusFilter ||
      (this.invStatusFilter === 'C' ? r.RFBSK === 'C' : r.RFBSK !== 'C');
    const matchCurrency = !this.invCurrencyFilter || r.WAERK === this.invCurrencyFilter;  // ← ADD
    return matchText && matchStatus && matchCurrency;
  });
  this.invPg = 1;
  this.buildPages('inv');
  this.updateInvPage();
}
get invCurrencies(): string[] {
  return [...new Set(this.invoices.map(r => r.WAERK).filter(Boolean))];
}

  sortInv(field: string): void {
    this.invFiltered.sort((a, b) => String(a[field] ?? '').localeCompare(String(b[field] ?? ''), undefined, { numeric: true }));
    this.invPg = 1; this.updateInvPage();
  }

  updateInvPage(): void {
    this.invPageStart = (this.invPg - 1) * PAGE;
    this.invPageEnd = Math.min(this.invPg * PAGE, this.invFiltered.length);
    this.invPage = this.invFiltered.slice(this.invPageStart, this.invPageEnd);
  }

  // ── AGING ──
  loadAging(): void {
    this.loadingAging = true;
    this.api.getAging(this.kunnr).subscribe({
      next: r => {
        this.aging = r.data || [];
        this.agingSearch = ''; this.agingBucket = '';
        this.onAgingSearch();
        this.loadingAging = false;
      },
      error: () => { this.loadingAging = false; }
    });
  }

  onAgingSearch(): void {
    const s = this.agingSearch.toLowerCase();
    this.agingFiltered = this.aging.filter(r => {
      const matchText = !s || Object.values(r).some((v: any) => String(v).toLowerCase().includes(s));
      const days: number = r.AGING_DAYS ?? 0;
      const matchBucket =
        !this.agingBucket ? true :
        this.agingBucket === 'current' ? days <= 30 :
        this.agingBucket === '30' ? days > 30 && days <= 60 :
        this.agingBucket === '60' ? days > 60 && days <= 90 :
        this.agingBucket === '90' ? days > 90 : true;
      return matchText && matchBucket;
    });
    this.agingPg = 1;
    this.buildPages('aging');
    this.updateAgingPage();
  }

  sortAging(field: string): void {
    this.agingFiltered.sort((a, b) => String(a[field] ?? '').localeCompare(String(b[field] ?? ''), undefined, { numeric: true }));
    this.agingPg = 1; this.updateAgingPage();
  }

  updateAgingPage(): void {
    this.agingPageStart = (this.agingPg - 1) * PAGE;
    this.agingPageEnd = Math.min(this.agingPg * PAGE, this.agingFiltered.length);
    this.agingPage = this.agingFiltered.slice(this.agingPageStart, this.agingPageEnd);
  }

  agingClass(days: number): string {
    if (days <= 30) return 'badge-success';
    if (days <= 60) return 'badge-warning';
    return 'badge-danger';
  }

  // ── MEMO ──
  memoCurrencyFilter = '';
memoTypeFilter = '';
  loadMemo(): void {
    this.loadingMemo = true;
    this.api.getMemo(this.kunnr).subscribe({
      next: r => {
        this.memos = r.data || [];
        this.memoSearch = '';
        this.onMemoSearch();
        this.loadingMemo = false;
      },
      error: () => { this.loadingMemo = false; }
    });
  }

  onMemoSearch(): void {
  const s = this.memoSearch.toLowerCase();
  this.memoFiltered = this.memos.filter(r => {
    const matchText = !s || Object.values(r).some((v: any) => String(v).toLowerCase().includes(s));
    const matchCurrency = !this.memoCurrencyFilter || r.WAERK === this.memoCurrencyFilter;  // ← ADD
    const matchType = !this.memoTypeFilter || r.TYPE === this.memoTypeFilter;                // ← ADD
    return matchText && matchCurrency && matchType;
  });
  this.memoPg = 1;
  this.buildPages('memo');
  this.updateMemoPage();
}
  sortMemo(field: string): void {
    this.memoFiltered.sort((a, b) => String(a[field] ?? '').localeCompare(String(b[field] ?? ''), undefined, { numeric: true }));
    this.memoPg = 1; this.updateMemoPage();
  }
  get memoCurrencies(): string[] {
  return [...new Set(this.memos.map(r => r.WAERK).filter(Boolean))];
}

  updateMemoPage(): void {
    this.memoPageStart = (this.memoPg - 1) * PAGE;
    this.memoPageEnd = Math.min(this.memoPg * PAGE, this.memoFiltered.length);
    this.memoPage = this.memoFiltered.slice(this.memoPageStart, this.memoPageEnd);
  }

  // ── PAGES BUILDER ──
  buildPages(type: string): void {
    if (type === 'inv') {
      this.invTotalPages = Math.max(1, Math.ceil(this.invFiltered.length / PAGE));
      this.invPages = Array.from({ length: this.invTotalPages }, (_, i) => i + 1);
    } else if (type === 'aging') {
      this.agingTotalPages = Math.max(1, Math.ceil(this.agingFiltered.length / PAGE));
      this.agingPages = Array.from({ length: this.agingTotalPages }, (_, i) => i + 1);
    } else if (type === 'memo') {
      this.memoTotalPages = Math.max(1, Math.ceil(this.memoFiltered.length / PAGE));
      this.memoPages = Array.from({ length: this.memoTotalPages }, (_, i) => i + 1);
    }
  }

  // ── PDF DOWNLOAD ──
  downloadPdf(vbeln: string): void {
    this.pdfLoad[vbeln] = true;
    this.api.getInvoicePdf(this.kunnr, vbeln).subscribe({
      next: res => {
        this.pdfLoad[vbeln] = false;
        if (res.status === 'S' && res.pdf) {
          try {
            const bytes = Uint8Array.from(atob(res.pdf), c => c.charCodeAt(0));
            const blob = new Blob([bytes], { type: 'application/pdf' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url; a.download = `Invoice_${vbeln}.pdf`; a.click();
            URL.revokeObjectURL(url);
            this.showToast('Invoice downloaded successfully', 'success');
          } catch {
            this.showToast('Failed to decode PDF', 'error');
          }
        } else {
          this.showToast(res.message || 'PDF not available', 'error');
        }
      },
      error: () => {
        this.pdfLoad[vbeln] = false;
        this.showToast('Failed to download PDF', 'error');
      }
    });
  }

  showToast(msg: string, type: string): void {
    this.toast = msg; this.toastType = type;
    setTimeout(() => this.toast = '', 3500);
  }
  calcCurrencyTotals(): void {
  const map: Record<string, number> = {};
  this.invoices.forEach(inv => {
    const cur = inv.WAERK || 'N/A';
    const val = parseFloat(inv.NETWR) || 0;
    map[cur] = (map[cur] || 0) + val;
  });
  this.currencyTotals = Object.entries(map).map(([currency, total]) => ({ currency, total }));
}
}
