export interface Article {
  id: number;
  title: string;
  description: string;
  url: string;
  cover_image: string | null;
  readable_publish_date: string;
  reading_time_minutes: number;
  positive_reactions_count: number;
  comments_count: number;
  tags: string[];
  user: { name: string; username: string; profile_image: string };
}

export interface ArticleDetail extends Article {
  body_html: string;
}