const API_URL = import.meta.env.VITE_CORS_URL;

export interface ArticleInput {
  title: string;
  description: string;
  markdown: string;
  author?: string;
}

export interface Article extends ArticleInput {
  id: string;
  createdAt: Date | null;
  updatedAt: Date | null;
}

type MongoDate = { $date?: string | { $numberLong?: string } };
/** Bentuk dokumen dari backend (MongoDB extended JSON). */
export interface RawArticle extends ArticleInput {
  _id?: { $oid?: string };
  created_at?: MongoDate;
  updated_at?: MongoDate;
}

function parseDate(value?: MongoDate): Date | null {
  const raw = value?.$date;
  if (!raw) return null;
  const date = new Date(typeof raw === "string" ? raw : Number(raw.$numberLong));
  return Number.isNaN(date.getTime()) ? null : date;
}

function toArticle(raw: RawArticle, id = raw._id?.$oid ?? ""): Article {
  return {
    id,
    title: raw.title ?? "",
    description: raw.description ?? "",
    markdown: raw.markdown ?? "",
    author: raw.author,
    createdAt: parseDate(raw.created_at),
    updatedAt: parseDate(raw.updated_at),
  };
}

async function request(path: string, init?: RequestInit): Promise<Response> {
  const res = await fetch(`${API_URL}${path}`, init);
  if (!res.ok) {
    const body: { error?: string } | null = await res.json().catch(() => null);
    throw new Error(body?.error ?? `Server menjawab dengan status ${res.status}.`);
  }
  return res;
}

const jsonInit = (method: string, body: unknown): RequestInit => ({
  method,
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(body),
});

export async function listArticles(): Promise<Article[]> {
  const data: RawArticle[] = await (await request("/all")).json();
  return data
    .map((raw) => toArticle(raw))
    .sort((a, b) => (b.createdAt?.getTime() ?? 0) - (a.createdAt?.getTime() ?? 0));
}

export async function getRawArticle(id: string): Promise<RawArticle> {
  return (await request(`/article/${encodeURIComponent(id)}`)).json();
}

export async function getArticle(id: string): Promise<Article> {
  return toArticle(await getRawArticle(id), id);
}

export const createArticle = (input: ArticleInput) => request("/article", jsonInit("POST", input));

export const updateArticle = (id: string, raw: RawArticle) =>
  request(`/article/${encodeURIComponent(id)}`, jsonInit("PUT", raw));

export const deleteArticle = (id: string) =>
  request(`/article/${encodeURIComponent(id)}`, { method: "DELETE" });
