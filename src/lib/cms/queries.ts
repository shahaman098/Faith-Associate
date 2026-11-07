import { createClient } from "@supabase/supabase-js";
import { localSeed } from "./seed-data";
import type {
  EntryRecord,
  HomeBlocks,
  PageRecord,
  SiteSettingsData,
} from "./types";

const CMS_FETCH_TIMEOUT_MS = 2000;
const CMS_SKIP_MS = 60_000;

let skipRemoteUntil = 0;

function isConfigured() {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  );
}

function shouldUseRemote() {
  return isConfigured() && Date.now() >= skipRemoteUntil;
}

function markRemoteUnreachable() {
  skipRemoteUntil = Date.now() + CMS_SKIP_MS;
}

function timedFetch(input: RequestInfo | URL, init?: RequestInit) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), CMS_FETCH_TIMEOUT_MS);
  const userSignal = init?.signal;

  if (userSignal) {
    if (userSignal.aborted) controller.abort();
    else userSignal.addEventListener("abort", () => controller.abort(), { once: true });
  }

  return fetch(input, { ...init, signal: controller.signal }).finally(() => {
    clearTimeout(timeout);
  });
}

function publicClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      auth: { persistSession: false, autoRefreshToken: false },
      global: { fetch: timedFetch },
    },
  );
}

async function withRemoteFallback<T>(remote: () => Promise<T>, fallback: T): Promise<T> {
  if (!shouldUseRemote()) return fallback;
  try {
    return await Promise.race([
      remote(),
      new Promise<T>((_, reject) => {
        setTimeout(() => reject(new Error("cms-timeout")), CMS_FETCH_TIMEOUT_MS);
      }),
    ]);
  } catch {
    markRemoteUnreachable();
    return fallback;
  }
}

export async function getSiteSettings(opts?: {
  preferDraft?: boolean;
}): Promise<SiteSettingsData> {
  return withRemoteFallback(async () => {
    const { data, error } = await publicClient()
      .from("site_settings")
      .select("data, draft_data")
      .eq("id", "default")
      .maybeSingle();
    if (error || !data) return localSeed.settings;
    if (opts?.preferDraft && data.draft_data) {
      return data.draft_data as SiteSettingsData;
    }
    return (data.data as SiteSettingsData) ?? localSeed.settings;
  }, localSeed.settings);
}

export async function getPage(
  path: string,
  opts?: { preferDraft?: boolean },
): Promise<{ path: string; title?: string; blocks: Record<string, unknown> } | null> {
  const fallback = localSeed.pages.find((p) => p.path === path) ?? null;
  const fallbackPage = fallback
    ? { path: fallback.path, title: fallback.title, blocks: fallback.blocks }
    : null;

  return withRemoteFallback(async () => {
    const query = publicClient()
      .from("pages")
      .select("path, title, blocks, draft_blocks, status")
      .eq("path", path);
    if (!opts?.preferDraft) query.eq("status", "published");
    const { data, error } = await query.maybeSingle();
    if (error || !data) return fallbackPage;
    const blocks =
      opts?.preferDraft && data.draft_blocks
        ? (data.draft_blocks as Record<string, unknown>)
        : (data.blocks as Record<string, unknown>);
    return { path: data.path, title: data.title ?? undefined, blocks };
  }, fallbackPage);
}

export async function getPages(opts?: { preferDraft?: boolean }): Promise<PageRecord[]> {
  const fallback = localSeed.pages;

  return withRemoteFallback(async () => {
    const query = publicClient()
      .from("pages")
      .select("path, title, blocks, draft_blocks, status")
      .order("path", { ascending: true });
    if (!opts?.preferDraft) query.eq("status", "published");
    const { data, error } = await query;
    if (error || !data?.length) return fallback;
    const merged = new Map(
      fallback.map((page) => [page.path, page] as const),
    );
    data.forEach((row) => {
      merged.set(row.path, {
        path: row.path,
        title: row.title ?? undefined,
        blocks:
          opts?.preferDraft && row.draft_blocks
            ? (row.draft_blocks as Record<string, unknown>)
            : ((row.blocks as Record<string, unknown>) ?? {}),
        draft_blocks: row.draft_blocks as Record<string, unknown> | null,
        status: row.status as PageRecord["status"],
      });
    });
    return Array.from(merged.values()).sort((a, b) => a.path.localeCompare(b.path));
  }, fallback);
}

export async function getHomeBlocks(opts?: {
  preferDraft?: boolean;
}): Promise<HomeBlocks> {
  const page = await getPage("/", opts);
  if (page?.blocks) return page.blocks as unknown as HomeBlocks;
  const local = localSeed.pages.find((p) => p.path === "/");
  return local!.blocks as unknown as HomeBlocks;
}

export async function getEntries(
  type: string,
  opts?: { preferDraft?: boolean },
): Promise<EntryRecord[]> {
  const fallback = localSeed.entries
    .filter((e) => e.type === type)
    .sort((a, b) => a.sort_order - b.sort_order);

  return withRemoteFallback(async () => {
    const query = publicClient()
      .from("entries")
      .select("type, slug, data, draft_data, sort_order, status")
      .eq("type", type)
      .order("sort_order", { ascending: true });
    if (!opts?.preferDraft) query.eq("status", "published");
    const { data, error } = await query;
    if (error || !data?.length) return fallback;
    const merged = new Map(
      fallback.map((entry) => [`${entry.type}:${entry.slug}`, entry] as const),
    );
    data.forEach((row) => {
      merged.set(`${row.type}:${row.slug}`, {
        type: row.type,
        slug: row.slug,
        data:
          opts?.preferDraft && row.draft_data
            ? (row.draft_data as Record<string, unknown>)
            : (row.data as Record<string, unknown>),
        sort_order: row.sort_order,
        status: row.status as EntryRecord["status"],
      });
    });
    return Array.from(merged.values()).sort((a, b) => a.sort_order - b.sort_order);
  }, fallback);
}

export async function getEntry(
  type: string,
  slug: string,
  opts?: { preferDraft?: boolean },
): Promise<EntryRecord | null> {
  const fallback =
    localSeed.entries.find((e) => e.type === type && e.slug === slug) ?? null;

  return withRemoteFallback(async () => {
    const query = publicClient()
      .from("entries")
      .select("type, slug, data, draft_data, sort_order, status")
      .eq("type", type)
      .eq("slug", slug);
    if (!opts?.preferDraft) query.eq("status", "published");
    const { data, error } = await query.maybeSingle();
    if (error || !data) return fallback;
    return {
      type: data.type,
      slug: data.slug,
      data:
        opts?.preferDraft && data.draft_data
          ? (data.draft_data as Record<string, unknown>)
          : (data.data as Record<string, unknown>),
      sort_order: data.sort_order,
      status: data.status as EntryRecord["status"],
    };
  }, fallback);
}

export async function getEditorialEntry(
  slug: string,
  opts?: { preferDraft?: boolean },
) {
  const service = await getEntry("service", slug, opts);
  if (service) return { ...service, collection: "service" as const };
  const offering = await getEntry("service_offering", slug, opts);
  if (offering) return { ...offering, collection: "service_offering" as const };
  const project = await getEntry("project", slug, opts);
  if (project) return { ...project, collection: "project" as const };
  return null;
}
