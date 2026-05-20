export type ResourceType = 'article' | 'video' | 'tool' | 'course' | 'docs' | 'library';

export type DifficultyLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export interface Resource {
  id: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  url: string;
  image: string;
  type: ResourceType;
  difficulty: DifficultyLevel;
  author: string;
  readTime?: string;
  stars?: number;
}

export interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

export type ActivePage = 'library' | 'profile';
