export type BlogImage = {
  url: string;
  alt: string;
};

export type BlogPostCard = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  categoryName: string | null;
  publishedAt: string | null;
  readingMinutes: number;
  image: BlogImage;
  isFeatured: boolean;
  isPinned: boolean;
};

export type BlogPostSeo = {
  title?: string;
  description?: string;
};

export type BlogPostDetail = BlogPostCard & {
  contentHtml: string;
  contentFormat: "html" | "markdown" | string;
  seo: BlogPostSeo;
};

export type BlogListResult = {
  items: BlogPostCard[];
  total: number;
  page: number;
  perPage: number;
  totalPages: number;
};
