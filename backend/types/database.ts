export type UserRole = 'admin' | 'editor';
export type MediaType = 'photo' | 'sketch';

export interface User {
  id: number;
  email: string;
  role: UserRole;
  created_at: Date;
  updated_at: Date;
}

export interface Book {
  id: number;
  title: string;
  orientation: string;
  theme?: string;
  owner_id: number;
  created_at: Date;
  updated_at: Date;
}

export interface Page {
  id: number;
  book_id: number;
  user_id: number;
  order_index: number;
  created_at: Date;
  updated_at: Date;
}

export interface Question {
  id: number;
  book_id: number;
  text: string;
  order_index: number;
  is_global: boolean;
  created_at: Date;
  updated_at: Date;
}

export interface Answer {
  id: number;
  page_id: number;
  question_id: number;
  text?: string;
  created_at: Date;
  updated_at: Date;
}

export interface Media {
  id: number;
  page_id: number;
  file_url: string;
  type: MediaType;
  position_x: number;
  position_y: number;
  width: number;
  height: number;
  created_at: Date;
  updated_at: Date;
}

// Create types (without id, created_at, updated_at)
export type CreateUser = Omit<User, 'id' | 'created_at' | 'updated_at'>;
export type CreateBook = Omit<Book, 'id' | 'created_at' | 'updated_at'>;
export type CreatePage = Omit<Page, 'id' | 'created_at' | 'updated_at'>;
export type CreateQuestion = Omit<Question, 'id' | 'created_at' | 'updated_at'>;
export type CreateAnswer = Omit<Answer, 'id' | 'created_at' | 'updated_at'>;
export type CreateMedia = Omit<Media, 'id' | 'created_at' | 'updated_at'>;

// Update types (partial, excluding id, created_at, updated_at)
export type UpdateUser = Partial<Omit<User, 'id' | 'created_at' | 'updated_at'>>;
export type UpdateBook = Partial<Omit<Book, 'id' | 'created_at' | 'updated_at'>>;
export type UpdatePage = Partial<Omit<Page, 'id' | 'created_at' | 'updated_at'>>;
export type UpdateQuestion = Partial<Omit<Question, 'id' | 'created_at' | 'updated_at'>>;
export type UpdateAnswer = Partial<Omit<Answer, 'id' | 'created_at' | 'updated_at'>>;
export type UpdateMedia = Partial<Omit<Media, 'id' | 'created_at' | 'updated_at'>>;