export interface UserCreateDto {
  email: string;
  password: string;
  name?: string;
}

export interface BookCreateDto {
  title: string;
  year: number;
  price: number | string;
  currencyId: number;
  authorIds: number[];
  categoryIds: number[];
}

export interface CategoryCreateDto {
  name: string;
}

export interface RatingCreateDto {
  value: number;
  userId: number;
  bookId: number;
}