import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, map, of, shareReplay, switchMap } from 'rxjs';

import { API_BASE_URL } from '../api/api.tokens';
import { CATEGORIES, SUBCATEGORIES } from '../data/catalog.data';
import { Category, SubCategory } from '../models/catalog.models';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function asString(value: unknown): string | null {
  return typeof value === 'string' && value.trim() ? value.trim() : null;
}

@Injectable({ providedIn: 'root' })
export class CatalogService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = inject(API_BASE_URL);

  private readonly categories$ = this.http.get<unknown>(`${this.baseUrl}/api/Category`).pipe(
    map((res) => this.mapCategories(res)),
    map((items) => (items.length ? items : CATEGORIES)),
    catchError(() => of(CATEGORIES)),
    shareReplay({ bufferSize: 1, refCount: true })
  );

  getCategories(): Observable<Category[]> {
    return this.categories$;
  }

  getCategoryById(categoryId: string): Observable<Category | null> {
    return this.getCategories().pipe(
      map((cats) => cats.find((c) => c.id === categoryId) ?? null),
      map((cat) => cat ?? CATEGORIES.find((c) => c.id === categoryId) ?? null)
    );
  }

  getSubCategories(categoryId: string): Observable<SubCategory[]> {
    return this.http.get<unknown>(`${this.baseUrl}/api/SubCategories`).pipe(
      map((res) => this.mapSubCategories(res)),
      switchMap((items) => {
        const hasCategoryId = items.some((s) => !!s.categoryId);
        if (!items.length || !hasCategoryId) {
          return of(SUBCATEGORIES.filter((s) => s.categoryId === categoryId));
        }
        const filtered = items.filter((s) => s.categoryId === categoryId);
        return of(filtered.length ? filtered : SUBCATEGORIES.filter((s) => s.categoryId === categoryId));
      }),
      catchError(() => of(SUBCATEGORIES.filter((s) => s.categoryId === categoryId)))
    );
  }

  createCategory(payload: { name: string; description?: string; imageUrl?: string }) {
    return this.http.post(`${this.baseUrl}/api/Category`, payload);
  }

  createSubCategory(payload: { categoryId: number | string; name: string }) {
    return this.http.post(`${this.baseUrl}/api/SubCategories`, payload);
  }

  private mapCategories(payload: unknown): Category[] {
    if (!Array.isArray(payload)) {
      return [];
    }

    const mapped: Array<Category | null> = payload.map((item) => {
        if (!isRecord(item)) {
          return null;
        }

        const id =
          asString(item['id']) ??
          asString(item['categoryId']) ??
          asString(item['CategoryId']) ??
          asString(item['slug']) ??
          asString(item['code']);

        const nameEn = asString(item['nameEn']) ?? asString(item['englishName']) ?? asString(item['name']);
        const nameAr = asString(item['nameAr']) ?? asString(item['arabicName']) ?? asString(item['nameArabic']);

        if (!id || (!nameEn && !nameAr)) {
          return null;
        }

        const fallback = CATEGORIES.find((c) => c.id === id);

        const category: Category = {
          id,
          nameEn: nameEn ?? fallback?.nameEn ?? id,
          nameAr: nameAr ?? fallback?.nameAr ?? (nameEn ?? id),
          imageUrl: asString(item['imageUrl']) ?? asString(item['image']) ?? fallback?.imageUrl
        };

        return category;
      });

    return mapped.filter((x): x is Category => x !== null);
  }

  private mapSubCategories(payload: unknown): SubCategory[] {
    if (!Array.isArray(payload)) {
      return [];
    }

    const mapped: Array<SubCategory | null> = payload.map((item) => {
        if (!isRecord(item)) {
          return null;
        }

        const id =
          asString(item['id']) ??
          asString(item['subCategoryId']) ??
          asString(item['SubCategoryId']) ??
          asString(item['slug']) ??
          asString(item['code']);

        const categoryId =
          asString(item['categoryId']) ??
          asString(item['CategoryId']) ??
          asString(item['category']) ??
          asString(item['categoryCode']) ??
          '';

        const nameEn = asString(item['nameEn']) ?? asString(item['englishName']) ?? asString(item['name']);
        const nameAr = asString(item['nameAr']) ?? asString(item['arabicName']) ?? asString(item['nameArabic']);

        if (!id || (!nameEn && !nameAr)) {
          return null;
        }

        const subCategory: SubCategory = {
          id,
          categoryId,
          nameEn: nameEn ?? id,
          nameAr: nameAr ?? (nameEn ?? id)
        };

        return subCategory;
      });

    return mapped.filter((x): x is SubCategory => x !== null);
  }
}
