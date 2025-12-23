import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CatalogService } from '../../core/catalog/catalog.service';
import { HomeService } from '../../core/home/home.service';
import { Category } from '../../core/models/catalog.models';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-landing-page',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './landing.page.html',
  styleUrls: ['./landing.page.css']
})
export class LandingPage {
  private catalogService = inject(CatalogService);
  private homeService = inject(HomeService);

  categories = toSignal(this.catalogService.getCategories(), { initialValue: [] as Category[] });
  
  // Assuming the home API returns a list of products or a paginated result
  // We'll map it to 'any' for now until we know the exact shape
  products = toSignal(this.homeService.getHome(1, 8).pipe(
    map((res: any) => {
      return res?.featuredProducts || [];
    })
  ), { initialValue: [] });

  heroImage = 'https://images.pexels.com/photos/6952331/pexels-photo-6952331.jpeg';
}
