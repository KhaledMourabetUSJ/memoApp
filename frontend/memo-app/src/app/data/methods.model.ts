export type MethodCategory =
  | 'spatial'
  | 'retrieval'
  | 'scheduling'
  | 'association'
  | 'practice-structure';

export interface Method {
  id: string;
  category: MethodCategory;
  title: string;
  shortDescription: string;
}

export interface Category {
  id: MethodCategory;
  title: string;
  description: string;
}
