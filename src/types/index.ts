export interface Burger {
  id: string;
  restaurantId: string;
  name: string;
  image: string;
}

export interface Review {
  id: string;
  burgerId: string;
  taste: number;
  texture: number;
  visualPresentation: number;
  photo?: string;
  createdAt: string;
}

export interface ReviewFormData {
  taste: number | undefined;
  texture: number | undefined;
  visualPresentation: number | undefined;
  photo?: string;
}

export interface User {
  email: string;
  name: string;
}
