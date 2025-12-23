import { Component, computed, inject, signal } from '@angular/core';
import { Subscription } from 'rxjs';
import { Router, RouterLink } from '@angular/router';
import { NgIf, NgClass, CommonModule } from '@angular/common';

import { AuthTokenService } from '../../../core/api/auth-token.service';
import { I18nService } from '../../../core/i18n/i18n.service';
import { TPipe } from '../../../core/i18n/t.pipe';
import { AdminService } from '../../../core/admin/admin.service';
import { ShopModel } from '../../../core/shop/shop.service';
import { CatalogService } from '../../../core/catalog/catalog.service';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, TPipe, NgIf, NgClass, CommonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  private readonly i18n = inject(I18nService);
  private readonly auth = inject(AuthTokenService);
  private readonly router = inject(Router);
  private readonly admin = inject(AdminService);

  protected readonly lang = computed(() => this.i18n.lang());
  protected readonly userName = computed(() => this.auth.userName());
  protected readonly menuOpen = signal(false);
  protected readonly pendingShops = signal<ShopModel[]>([]);
  protected readonly pendingLoading = signal(false);
  protected readonly isSeller = computed(() => this.auth.hasRole('seller'));
  protected readonly isAdmin = computed(() => this.auth.hasRole('admin') || this.auth.hasRole('SuperAdmin') || this.auth.hasRole('Super Admin'));
  protected readonly isBuyer = computed(() => {
    // treat unauthenticated as buyer behavior elsewhere; explicit buyer role also true
    return !this.auth.token() || this.auth.hasRole('buyer') || this.auth.hasRole('user');
  });
  protected readonly shopLabel = computed(() => (this.isSeller() ? 'My Shop' : 'Gallery'));
  protected readonly shopLink = computed(() => (this.isSeller() ? '/my-shop' : '/gallery'));

  protected readonly isHome = signal<boolean>(false);
  protected readonly categories = signal<any[]>([]);
  protected readonly selectedCategory = signal<string | null>(null);
  protected readonly currentSubcategories = signal<any[]>([]);
  private _routerSub?: Subscription;
  private readonly catalog = inject(CatalogService);

  constructor() {
    // keep track of whether current route is home so header can change style
    this.isHome.set(this.router.url === '/');
    const sub = this.router.events.subscribe(() => this.isHome.set(this.router.url === '/'));
    this._routerSub = sub;
    // if current role is admin, fetch pending shops for quick access
    if (this.isAdmin()) {
      this.loadPendingShops();
    }
    // load categories for hamburger menu
    this.loadCategories();
  }

  ngOnDestroy(): void {
    if (this._routerSub) this._routerSub.unsubscribe();
  }

  private loadCategories(): void {
    try {
      const sig = toSignal(this.catalog.getCategories(), { initialValue: [] as any[] });
      this.categories.set(sig());
    } catch (e) {
      console.error('Failed to load categories', e);
    }
  }

  protected toggleCategory(categoryId: string): void {
    if (this.selectedCategory() === categoryId) {
      this.selectedCategory.set(null);
      this.currentSubcategories.set([]);
      return;
    }
    this.selectedCategory.set(categoryId);
    this.catalog.getSubCategories(categoryId).subscribe({
      next: (res) => this.currentSubcategories.set(res || []),
      error: () => this.currentSubcategories.set([])
    });
  }

  private loadPendingShops(): void {
    this.pendingLoading.set(true);
    this.admin.getPendingShops().subscribe({
      next: (res) => {
        this.pendingShops.set(res || []);
        this.pendingLoading.set(false);
      },
      error: (err) => {
        console.error(err);
        this.pendingLoading.set(false);
      }
    });
  }

  protected toggleLang(): void {
    this.i18n.setLang(this.i18n.lang() === 'ar' ? 'en' : 'ar');
  }

  protected toggleMenu(): void {
    this.menuOpen.update((v) => !v);
  }

  protected logout(): void {
    this.auth.setToken(null);
    this.auth.setUserName(null);
    this.menuOpen.set(false);
  }

  protected onAccountClick(): void {
    // if logged in -> toggle dropdown menu; otherwise navigate to login
    if (this.userName()) {
      this.toggleMenu();
    } else {
      this.router.navigate(['/login']);
    }
  }
}
