export interface Category {
  id: string;
  nameAr: string;
  nameEn: string;
  imageUrl?: string;
}

export interface SubCategory {
  id: string;
  categoryId: string;
  nameAr: string;
  nameEn: string;
}
