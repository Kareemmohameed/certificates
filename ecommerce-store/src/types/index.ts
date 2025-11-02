export interface Product {
  id: string;
  title: string;
  titleAr: string;
  category: string;
  subcategory: string;
  gender: 'men' | 'women' | 'unisex';
  price: number;
  discountPrice?: number;
  imageCover: string;
  images: string[];
  colors: Color[];
  sizes: string[];
  description: string;
  descriptionAr: string;
  inStock: boolean;
  featured?: boolean;
}

export interface Color {
  name: string;
  nameAr: string;
  hex: string;
  images: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor: Color;
  selectedSize: string;
}

export interface Category {
  id: string;
  name: string;
  nameAr: string;
  subcategories: Subcategory[];
}

export interface Subcategory {
  id: string;
  name: string;
  nameAr: string;
  slug: string;
}

export interface ShippingInfo {
  fullName: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
}

export type Language = 'en' | 'ar';
export type Theme = 'light' | 'dark';
