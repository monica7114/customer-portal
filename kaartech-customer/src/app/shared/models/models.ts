export interface LoginRequest { kunnr: string; password: string; }
export interface LoginResponse { status: string; message: string; }

export interface CustomerProfile {
  status: string; message: string;
  name: string; city: string; country: string; phone: string; email: string;
}

// Inquiry — SAP returns: VBELN, ERDAT, NETWR, WAERK, VKORG
export interface InquiryItem {
  VBELN: string; ERDAT: string; NETWR: string; WAERK: string; VKORG: string;
}

// Sales Order — adjust field names after checking SAP response
export interface SalesOrder {
  VBELN: string; ERDAT: string; AUART?: string; NETWR: string; WAERK: string; VKORG?: string;
}

// Delivery
export interface Delivery {
  VBELN: string; ERDAT: string; LFART?: string; WAERK?: string;
}

// Invoice
export interface Invoice {
  VBELN: string; FKDAT: string; FKART?: string; NETWR: string; MWSBP?: string; WAERK: string; RFBSK?: string;
}

// Aging — SAP returns: BELNR, BLDAT, ZFBDT, DMBTR, WAERS, AGING_DAYS
export interface AgingItem {
  BELNR: string; BLDAT: string; ZFBDT: string; DMBTR: string; WAERS: string; AGING_DAYS: number;
}

// Memo
export interface MemoItem {
  VBELN: string; BLDAT: string; BLART?: string; DMBTR: string; WAERK: string; TYPE?: string;
}

export interface SalesData {
  totalOrders: number; totalValue: string; currency: string; totalInvoices: number; openItems: number;
}

export interface ApiResponse<T = any> { status: string; data?: T; message?: string; }
export type SortDir = 'asc' | 'desc' | '';
