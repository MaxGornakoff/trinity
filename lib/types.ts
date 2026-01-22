export interface Project {
  slug: string;
  title: string;
  date: string;
  tech: string[];
  content: string;
  thumbnail?: string;
  description: string
}

export interface Service {
  slug: string;
  title: string;
  description: string; // ← новое поле
  icon?: string;       // ← опционально
  content: string;
}