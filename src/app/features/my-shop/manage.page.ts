import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { RouterLink } from '@angular/router';
import { ShopService } from '../../core/shop/shop.service';

@Component({
  standalone: true,
  templateUrl: './manage.page.html',
  styleUrl: './manage.page.css',
  imports: [RouterLink]
})
export class MyShopManagePage {
  private readonly router = inject(Router);
  private readonly shopService = inject(ShopService);

  constructor() {
    // if the shop is still pending or missing, redirect back to My Shop overview
    this.shopService.getMyShop().subscribe({
      next: (s) => {
        const status = (s?.status || '').toString().toLowerCase();
        if (!s || status === 'pending' || status === 'rejected') {
          this.router.navigate(['/my-shop']);
        }
      },
      error: () => this.router.navigate(['/my-shop'])
    });
  }

  addProduct() {
    // Navigate to an add product page, or open a modal
  }

  manageCategories() {
    // Navigate to a category management page
  }

  manageSubCategories() {
    // Navigate to a sub-category management page
  }
}
