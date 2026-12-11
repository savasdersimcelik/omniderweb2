import { ObjectId, type Document, type WithId } from "mongodb";
import { connection } from "next/server";
import { getBlogDb } from "@/lib/db/mongodb";
import { renderBlogContent } from "./content";
import { resolveFeaturedImage } from "./images";
import { routing, type Locale } from "@/i18n/routing";
import type {
  BlogCategoryDetail,
  BlogCategoryNavItem,
  BlogListResult,
  BlogPostCard,
  BlogPostDetail,
  BlogPostSeo,
  BlogSitemapCategory,
  BlogSitemapPost,
} from "./types";

/** Blog queries use request-time `Date` for published_at; opt out of static prerender. */
async function ensureDynamic() {
  await connection();
}

const DEFAULT_PER_PAGE = 12;
const FEATURED_LIMIT = 3;

type LanguageDoc = {
  code?: string;
  is_active?: boolean;
  deletedAt?: unknown;
};

type PostDoc = {
  status?: string;
  featured_image?: { url?: string; alt?: string } | null;
  is_featured?: boolean;
  is_pinned?: boolean;
  sort_order?: number;
  published_at?: Date | string | null;
  category_id?: ObjectId | string | null;
  deletedAt?: unknown;
};

type TranslationDoc = {
  post_id?: ObjectId | string;
  language_id?: ObjectId | string;
  title?: string;
  slug?: string;
  excerpt?: string;
  content?: string;
  content_format?: string;
  featured_image_alt?: string | null;
  reading_time_minutes?: number;
  seo?: BlogPostSeo | null;
};

type CategoryDoc = {
  is_active?: boolean;
  sort_order?: number;
  deletedAt?: unknown;
};

type CategoryTranslationDoc = {
  category_id?: ObjectId | string;
  language_id?: ObjectId | string;
  name?: string;
  slug?: string;
  description?: string | null;
};

function idString(value: unknown): string {
  if (value instanceof ObjectId) return value.toHexString();
  if (typeof value === "string") return value;
  return String(value ?? "");
}

function toObjectId(value: unknown): ObjectId | null {
  if (value instanceof ObjectId) return value;
  if (typeof value === "string" && ObjectId.isValid(value)) {
    return new ObjectId(value);
  }
  return null;
}

function notDeletedFilter(): Document {
  return {
    $or: [{ deletedAt: null }, { deletedAt: { $exists: false } }],
  };
}

function publishedFilter(now = new Date()): Document {
  return {
    status: "published",
    $and: [
      {
        $or: [{ deletedAt: null }, { deletedAt: { $exists: false } }],
      },
      {
        $or: [
          { published_at: null },
          { published_at: { $exists: false } },
          { published_at: { $lte: now } },
        ],
      },
    ],
  };
}

function toIsoDate(value: unknown): string | null {
  if (!value) return null;
  if (value instanceof Date) return value.toISOString();
  if (typeof value === "string" || typeof value === "number") {
    const d = new Date(value);
    return Number.isNaN(d.getTime()) ? null : d.toISOString();
  }
  // Mongo extended JSON / BSON Date wrappers
  if (typeof value === "object" && value !== null && "$date" in value) {
    return toIsoDate((value as { $date: unknown }).$date);
  }
  return null;
}

async function languageIdForLocale(locale: string): Promise<ObjectId | null> {
  const db = await getBlogDb();
  const language = await db.collection<LanguageDoc>("languages").findOne({
    code: locale,
    is_active: true,
    ...notDeletedFilter(),
  });

  return language?._id instanceof ObjectId
    ? language._id
    : toObjectId(language?._id);
}

async function categoryNamesById(
  languageId: ObjectId,
  categoryIds: ObjectId[],
): Promise<Map<string, string>> {
  const map = new Map<string, string>();
  if (categoryIds.length === 0) return map;

  const db = await getBlogDb();
  const rows = await db
    .collection<CategoryTranslationDoc>("blogcategorytranslations")
    .find({
      language_id: languageId,
      category_id: { $in: categoryIds },
    })
    .project({ category_id: 1, name: 1 })
    .toArray();

  for (const row of rows) {
    const key = idString(row.category_id);
    if (key && typeof row.name === "string") {
      map.set(key, row.name);
    }
  }

  return map;
}

function mapCard(
  post: WithId<PostDoc>,
  translation: TranslationDoc,
  categoryName: string | null,
): BlogPostCard {
  return {
    id: idString(post._id),
    slug: translation.slug ?? "",
    title: translation.title ?? "",
    excerpt: translation.excerpt ?? "",
    categoryName,
    publishedAt: toIsoDate(post.published_at),
    readingMinutes: Math.max(1, Number(translation.reading_time_minutes) || 1),
    image: resolveFeaturedImage(
      post.featured_image ?? null,
      translation.featured_image_alt ?? translation.title,
    ),
    isFeatured: Boolean(post.is_featured),
    isPinned: Boolean(post.is_pinned),
  };
}

async function hydrateCards(
  posts: WithId<PostDoc>[],
  languageId: ObjectId,
): Promise<BlogPostCard[]> {
  if (posts.length === 0) return [];

  const db = await getBlogDb();
  const postIds = posts.map((p) => p._id);

  const translations = await db
    .collection<TranslationDoc>("blogposttranslations")
    .find({
      language_id: languageId,
      post_id: { $in: postIds },
    })
    .toArray();

  const translationByPost = new Map<string, TranslationDoc>();
  for (const tr of translations) {
    translationByPost.set(idString(tr.post_id), tr);
  }

  const categoryIds = posts
    .map((p) => toObjectId(p.category_id))
    .filter((id): id is ObjectId => id !== null);

  const uniqueCategoryIds = [
    ...new Map(categoryIds.map((id) => [id.toHexString(), id])).values(),
  ];

  const categoryNames = await categoryNamesById(languageId, uniqueCategoryIds);

  const cards: BlogPostCard[] = [];
  for (const post of posts) {
    const tr = translationByPost.get(idString(post._id));
    if (!tr?.slug || !tr.title) continue;
    const categoryName = post.category_id
      ? (categoryNames.get(idString(post.category_id)) ?? null)
      : null;
    cards.push(mapCard(post, tr, categoryName));
  }

  return cards;
}

/** Category IDs that have ≥1 published post translated for this language. */
async function categoryIdsWithPublishedPosts(
  languageId: ObjectId,
): Promise<ObjectId[]> {
  const db = await getBlogDb();
  const translatedPostIds = await db
    .collection<TranslationDoc>("blogposttranslations")
    .distinct("post_id", { language_id: languageId });

  const postIds = translatedPostIds
    .map((id) => toObjectId(id))
    .filter((id): id is ObjectId => id !== null);

  if (postIds.length === 0) return [];

  const used = await db.collection<PostDoc>("blogposts").distinct("category_id", {
    ...publishedFilter(),
    _id: { $in: postIds },
    category_id: { $ne: null },
  });

  return used
    .map((id) => toObjectId(id))
    .filter((id): id is ObjectId => id !== null);
}

export async function listCategories(
  locale: string,
): Promise<BlogCategoryNavItem[]> {
  await ensureDynamic();
  const languageId = await languageIdForLocale(locale);
  if (!languageId) return [];

  const db = await getBlogDb();
  const usedCategoryIds = await categoryIdsWithPublishedPosts(languageId);
  if (usedCategoryIds.length === 0) return [];

  const categories = (await db
    .collection<CategoryDoc>("blogcategories")
    .find({
      _id: { $in: usedCategoryIds },
      is_active: true,
      ...notDeletedFilter(),
    })
    .sort({ sort_order: 1 })
    .project({ _id: 1, sort_order: 1 })
    .toArray()) as WithId<CategoryDoc>[];

  if (categories.length === 0) return [];

  const categoryIds = categories.map((category) => category._id);
  const translations = await db
    .collection<CategoryTranslationDoc>("blogcategorytranslations")
    .find({
      language_id: languageId,
      category_id: { $in: categoryIds },
    })
    .project({ category_id: 1, name: 1, slug: 1 })
    .toArray();

  const translationByCategory = new Map<string, CategoryTranslationDoc>();
  for (const translation of translations) {
    translationByCategory.set(idString(translation.category_id), translation);
  }

  const items: BlogCategoryNavItem[] = [];
  for (const category of categories) {
    const translation = translationByCategory.get(idString(category._id));
    const name = translation?.name?.trim();
    const slug = translation?.slug?.trim();
    if (!name || !slug) continue;
    items.push({
      id: idString(category._id),
      name,
      slug,
    });
  }

  return items;
}

export async function getCategoryBySlug(
  locale: string,
  slug: string,
): Promise<BlogCategoryDetail | null> {
  await ensureDynamic();
  const languageId = await languageIdForLocale(locale);
  if (!languageId || !slug) return null;

  const db = await getBlogDb();
  const translation = await db
    .collection<CategoryTranslationDoc>("blogcategorytranslations")
    .findOne({ language_id: languageId, slug });

  if (!translation) return null;

  const categoryId = toObjectId(translation.category_id);
  if (!categoryId) return null;

  const category = await db.collection<CategoryDoc>("blogcategories").findOne({
    _id: categoryId,
    is_active: true,
    ...notDeletedFilter(),
  });

  if (!category) return null;

  const usedIds = await categoryIdsWithPublishedPosts(languageId);
  if (!usedIds.some((id) => id.equals(categoryId))) return null;

  const name = translation.name?.trim();
  const categorySlug = translation.slug?.trim();
  if (!name || !categorySlug) return null;

  return {
    id: categoryId.toHexString(),
    name,
    slug: categorySlug,
    description:
      typeof translation.description === "string" && translation.description.trim()
        ? translation.description.trim()
        : null,
  };
}

export async function listPosts(
  locale: string,
  page = 1,
  perPage = DEFAULT_PER_PAGE,
  options?: { categoryId?: string | null },
): Promise<BlogListResult> {
  await ensureDynamic();
  const languageId = await languageIdForLocale(locale);
  const safePage = Number.isFinite(page) && page > 0 ? Math.floor(page) : 1;
  const safePerPage =
    Number.isFinite(perPage) && perPage > 0 ? Math.floor(perPage) : DEFAULT_PER_PAGE;

  if (!languageId) {
    return {
      items: [],
      total: 0,
      page: 1,
      perPage: safePerPage,
      totalPages: 0,
    };
  }

  const categoryObjectId = options?.categoryId
    ? toObjectId(options.categoryId)
    : null;

  const db = await getBlogDb();
  const translatedPostIds = await db
    .collection<TranslationDoc>("blogposttranslations")
    .distinct("post_id", { language_id: languageId });

  const objectIds = translatedPostIds
    .map((id) => toObjectId(id))
    .filter((id): id is ObjectId => id !== null);

  const filter: Document = {
    ...publishedFilter(),
    _id: { $in: objectIds },
    ...(categoryObjectId ? { category_id: categoryObjectId } : {}),
  };

  const total = await db.collection("blogposts").countDocuments(filter);
  const totalPages = total === 0 ? 0 : Math.ceil(total / safePerPage);
  const pageClamped =
    totalPages === 0 ? 1 : Math.min(safePage, Math.max(1, totalPages));
  const skip = (pageClamped - 1) * safePerPage;

  const posts = (await db
    .collection<PostDoc>("blogposts")
    .find(filter)
    .sort({ is_pinned: -1, published_at: -1, sort_order: -1 })
    .skip(skip)
    .limit(safePerPage)
    .toArray()) as WithId<PostDoc>[];

  const items = await hydrateCards(posts, languageId);

  return {
    items,
    total,
    page: pageClamped,
    perPage: safePerPage,
    totalPages,
  };
}

export async function getFeaturedPosts(
  locale: string,
  limit = FEATURED_LIMIT,
): Promise<BlogPostCard[]> {
  await ensureDynamic();
  const languageId = await languageIdForLocale(locale);
  if (!languageId) return [];

  const db = await getBlogDb();
  const translatedPostIds = await db
    .collection<TranslationDoc>("blogposttranslations")
    .distinct("post_id", { language_id: languageId });

  const objectIds = translatedPostIds
    .map((id) => toObjectId(id))
    .filter((id): id is ObjectId => id !== null);

  const posts = (await db
    .collection<PostDoc>("blogposts")
    .find({
      ...publishedFilter(),
      _id: { $in: objectIds },
      is_featured: true,
    })
    .sort({ published_at: -1 })
    .limit(limit)
    .toArray()) as WithId<PostDoc>[];

  return hydrateCards(posts, languageId);
}

export async function getPostBySlug(
  locale: string,
  slug: string,
): Promise<BlogPostDetail | null> {
  await ensureDynamic();
  const languageId = await languageIdForLocale(locale);
  if (!languageId || !slug) return null;

  const db = await getBlogDb();
  const translation = await db
    .collection<TranslationDoc>("blogposttranslations")
    .findOne({ language_id: languageId, slug });

  if (!translation) return null;

  const postId = toObjectId(translation.post_id);
  if (!postId) return null;

  const post = (await db.collection<PostDoc>("blogposts").findOne({
    _id: postId,
    ...publishedFilter(),
  })) as WithId<PostDoc> | null;

  if (!post) return null;

  const categoryId = toObjectId(post.category_id);
  const categoryNames = categoryId
    ? await categoryNamesById(languageId, [categoryId])
    : new Map<string, string>();

  const card = mapCard(
    post,
    translation,
    categoryId ? (categoryNames.get(categoryId.toHexString()) ?? null) : null,
  );

  const seo: BlogPostSeo = {
    title:
      typeof translation.seo?.title === "string"
        ? translation.seo.title
        : undefined,
    description:
      typeof translation.seo?.description === "string"
        ? translation.seo.description
        : undefined,
  };

  return {
    ...card,
    contentHtml: renderBlogContent(
      translation.content ?? "",
      translation.content_format ?? "html",
    ),
    contentFormat: translation.content_format ?? "html",
    seo,
  };
}

/** All published posts with per-locale slugs for sitemap.xml */
export async function listPublishedPostsForSitemap(): Promise<BlogSitemapPost[]> {
  await ensureDynamic();

  const db = await getBlogDb();
  const languages = await db
    .collection<LanguageDoc>("languages")
    .find({
      code: { $in: [...routing.locales] },
      is_active: true,
      ...notDeletedFilter(),
    })
    .project({ _id: 1, code: 1 })
    .toArray();

  const localeByLanguageId = new Map<string, Locale>();
  for (const language of languages) {
    const code = language.code;
    if (code === "tr" || code === "en") {
      localeByLanguageId.set(idString(language._id), code);
    }
  }

  if (localeByLanguageId.size === 0) return [];

  const languageIds = [...localeByLanguageId.keys()]
    .map((id) => toObjectId(id))
    .filter((id): id is ObjectId => id !== null);

  const posts = (await db
    .collection<PostDoc>("blogposts")
    .find(publishedFilter())
    .project({ _id: 1, published_at: 1 })
    .toArray()) as WithId<Pick<PostDoc, "published_at">>[];

  if (posts.length === 0) return [];

  const postIds = posts.map((post) => post._id);
  const translations = await db
    .collection<TranslationDoc>("blogposttranslations")
    .find({
      post_id: { $in: postIds },
      language_id: { $in: languageIds },
    })
    .project({ post_id: 1, language_id: 1, slug: 1 })
    .toArray();

  const slugsByPost = new Map<string, Partial<Record<Locale, string>>>();
  for (const translation of translations) {
    const slug = translation.slug?.trim();
    if (!slug) continue;
    const locale = localeByLanguageId.get(idString(translation.language_id));
    if (!locale) continue;
    const postKey = idString(translation.post_id);
    const current = slugsByPost.get(postKey) ?? {};
    current[locale] = slug;
    slugsByPost.set(postKey, current);
  }

  const entries: BlogSitemapPost[] = [];
  for (const post of posts) {
    const slugs = slugsByPost.get(idString(post._id));
    if (!slugs || Object.keys(slugs).length === 0) continue;
    entries.push({
      publishedAt: toIsoDate(post.published_at),
      slugs,
    });
  }

  return entries;
}

/** Active categories with per-locale slugs for sitemap.xml */
export async function listPublishedCategoriesForSitemap(): Promise<
  BlogSitemapCategory[]
> {
  await ensureDynamic();

  const db = await getBlogDb();
  const languages = await db
    .collection<LanguageDoc>("languages")
    .find({
      code: { $in: [...routing.locales] },
      is_active: true,
      ...notDeletedFilter(),
    })
    .project({ _id: 1, code: 1 })
    .toArray();

  const localeByLanguageId = new Map<string, Locale>();
  for (const language of languages) {
    const code = language.code;
    if (code === "tr" || code === "en") {
      localeByLanguageId.set(idString(language._id), code);
    }
  }

  if (localeByLanguageId.size === 0) return [];

  const languageIds = [...localeByLanguageId.keys()]
    .map((id) => toObjectId(id))
    .filter((id): id is ObjectId => id !== null);

  const usedByLanguage = new Map<string, Set<string>>();
  for (const languageId of languageIds) {
    const used = await categoryIdsWithPublishedPosts(languageId);
    usedByLanguage.set(
      languageId.toHexString(),
      new Set(used.map((id) => id.toHexString())),
    );
  }

  const categories = (await db
    .collection<CategoryDoc>("blogcategories")
    .find({
      is_active: true,
      ...notDeletedFilter(),
    })
    .project({ _id: 1 })
    .toArray()) as WithId<Pick<CategoryDoc, never>>[];

  if (categories.length === 0) return [];

  const categoryIds = categories.map((category) => category._id);
  const translations = await db
    .collection<CategoryTranslationDoc>("blogcategorytranslations")
    .find({
      category_id: { $in: categoryIds },
      language_id: { $in: languageIds },
    })
    .project({ category_id: 1, language_id: 1, slug: 1 })
    .toArray();

  const slugsByCategory = new Map<string, Partial<Record<Locale, string>>>();
  for (const translation of translations) {
    const slug = translation.slug?.trim();
    if (!slug) continue;
    const languageKey = idString(translation.language_id);
    const locale = localeByLanguageId.get(languageKey);
    if (!locale) continue;
    const categoryKey = idString(translation.category_id);
    if (!usedByLanguage.get(languageKey)?.has(categoryKey)) continue;
    const current = slugsByCategory.get(categoryKey) ?? {};
    current[locale] = slug;
    slugsByCategory.set(categoryKey, current);
  }

  const entries: BlogSitemapCategory[] = [];
  for (const category of categories) {
    const slugs = slugsByCategory.get(idString(category._id));
    if (!slugs || Object.keys(slugs).length === 0) continue;
    entries.push({ slugs });
  }

  return entries;
}
