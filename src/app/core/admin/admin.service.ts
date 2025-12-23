import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { API_BASE_URL } from '../api/api.tokens';
import { ShopModel } from '../shop/shop.service';

@Injectable({ providedIn: 'root' })
export class AdminService {
  private readonly http = inject(HttpClient);
  private readonly apiBaseUrl = inject(API_BASE_URL);

  getPendingShops(): Observable<ShopModel[]> {
    return this.http.get<ShopModel[]>(`${this.apiBaseUrl}/api/Admin/shops/pending`);
  }

  approveShop(shopId: number): Observable<any> {
    return this.http.post<any>(`${this.apiBaseUrl}/api/Admin/shops/${shopId}/approve`, null);
  }

  rejectShop(shopId: number, rejectionMessage: string): Observable<any> {
    const body = { rejectionMessage };
    console.debug('AdminService.rejectShop sending body:', body);
    return this.http.post<any>(
      `${this.apiBaseUrl}/api/Admin/shops/${shopId}/reject`,
      body,
      { headers: { 'Content-Type': 'application/json' } }
    );
  }
}
