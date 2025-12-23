import { Component, inject, signal } from '@angular/core';
import { AdminService } from '../../core/admin/admin.service';

@Component({
  standalone: true,
  templateUrl: './admin-products-pending.page.html',
  styleUrl: './admin-products-pending.page.css'
})
export class AdminProductsPendingPage {
  private admin = inject(AdminService);
  protected readonly loading = signal(true);
  protected readonly products = signal<any[]>([]);

  constructor() {
    // placeholder: actual service method may differ
    this.loading.set(false);
  }
}
