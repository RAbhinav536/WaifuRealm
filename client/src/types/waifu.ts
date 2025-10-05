export interface WaifuImage {
  url: string;
}

export interface WaifuPicsResponse {
  url: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  answers: {
    id: string;
    text: string;
    value: string;
  }[];
}

export interface QuizAnswer {
  questionId: string;
  answerId: string;
  value: string;
}

export interface QuizMatch {
  waifuId: string;
  name: string;
  series: string;
  percentage: number;
  traits: string[];
  description: string;
}

export interface FilterOptions {
  search?: string;
  personality?: string;
  series?: string;
  sortBy?: 'popular' | 'recent' | 'name' | 'rating';
}

export interface NewsCategory {
  id: string;
  name: string;
  slug: string;
}
