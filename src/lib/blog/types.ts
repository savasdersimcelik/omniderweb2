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

export type BlogSitemapPost = {
  publishedAt: string | null;
  /** Locale → slug for published translations */
  slugs: Partial<Record<"tr" | "en", string>>;
};

export type BlogCategoryNavItem = {
  id: string;
  name: string;
  slug: string;
};

export type BlogCategoryDetail = BlogCategoryNavItem & {
  description: string | null;
};

export type BlogSitemapCategory = {
  /** Locale → category slug */
  slugs: Partial<Record<"tr" | "en", string>>;
};
