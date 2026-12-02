import { createClient, type SupabaseClient } from 'npm:@supabase/supabase-js@2';
import { bearerTokenMatches, maskSensitiveColumns } from './security.ts';

const FORMAT = 'backup-export/v1';
const DEFAULT_LIMIT = 500;
const MAX_LIMIT = 1000;
const RESPONSE_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-store',
};

type TableEntry = { table_name: string; key_column: string };
type StoredFile = { path: string; size: number | null; updated_at: string | null };
type StorageEntry = {
  id: string | null;
  name: string;
  updated_at: string | null;
  metadata: { size?: number } | null;
};

function json(status: number, body: unknown, extraHeaders: Record<string, string> = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...RESPONSE_HEADERS, ...extraHeaders },
  });
}

function pagination(params: URLSearchParams): { offset: number; limit: number } | Response {
  const offsetText = params.get('offset');
  const limitText = params.get('limit');
  if ((offsetText !== null && !/^\d+$/.test(offsetText)) || (limitText !== null && !/^\d+$/.test(limitText))) {
    return json(400, { error: 'invalid_pagination' });
  }
  const offset = offsetText === null ? 0 : Number(offsetText);
  const limit = limitText === null ? DEFAULT_LIMIT : Number(limitText);
  if (!Number.isSafeInteger(offset) || !Number.isSafeInteger(limit) || limit < 1 || limit > MAX_LIMIT) {
    return json(400, { error: 'invalid_pagination' });
  }
  return { offset, limit };
}

async function tableCatalog(db: SupabaseClient): Promise<TableEntry[]> {
  const { data, error } = await db.rpc('backup_export_tables');
  if (error) throw new Error('catalog_unavailable');
  return (data ?? []) as TableEntry[];
}

async function listAllFiles(db: SupabaseClient, bucket: string): Promise<StoredFile[]> {
  const files: StoredFile[] = [];
  const prefixes = [''];

  while (prefixes.length > 0) {
    const prefix = prefixes.shift()!;
    let folderOffset = 0;
    while (true) {
      const { data, error } = await db.storage.from(bucket).list(prefix, {
        limit: MAX_LIMIT,
        offset: folderOffset,
        sortBy: { column: 'name', order: 'asc' },
      });
      if (error) throw new Error('storage_list_failed');
      const entries = (data ?? []) as StorageEntry[];
      for (const entry of entries) {
        const path = `${prefix}${entry.name}`;
        if (entry.id === null) {
          prefixes.push(`${path}/`);
        } else {
          files.push({
            path,
            size: entry.metadata?.size ?? null,
            updated_at: entry.updated_at ?? null,
          });
        }
      }
      if (entries.length < MAX_LIMIT) break;
      folderOffset += entries.length;
    }
  }

  return files.sort((a, b) => a.path < b.path ? -1 : a.path > b.path ? 1 : 0);
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return json(200, { ok: true });
  if (req.method !== 'GET') {
    return json(405, { error: 'method_not_allowed' }, { Allow: 'GET, OPTIONS' });
  }

  const expectedToken = Deno.env.get('LOCAL_BACKUP_TOKEN');
  const supabaseUrl = Deno.env.get('SUPABASE_URL');
  const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  if (!expectedToken || !supabaseUrl || !serviceRoleKey) {
    return json(503, { error: 'not_configured' });
  }
  if (!bearerTokenMatches(req.headers.get('authorization'), expectedToken)) {
    return json(401, { error: 'unauthorized' });
  }

  const db = createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  try {
    const params = new URL(req.url).searchParams;
    const allowedParams = new Set(['table', 'bucket', 'offset', 'limit']);
    if ([...params.keys()].some((key) => !allowedParams.has(key))) {
      return json(400, { error: 'invalid_parameters' });
    }

    const hasTable = params.has('table');
    const hasBucket = params.has('bucket');
    if (hasTable && hasBucket) return json(400, { error: 'invalid_parameters' });

    if (hasTable) {
      const table = params.get('table')!;
      const page = pagination(params);
      if (page instanceof Response) return page;
      const tables = await tableCatalog(db);
      const selected = tables.find((entry) => entry.table_name === table);
      if (!selected) return json(400, { error: 'unknown_table' });

      const { data, error } = await db
        .from(selected.table_name)
        .select('*')
        .order(selected.key_column, { ascending: true })
        .range(page.offset, page.offset + page.limit - 1);
      if (error) throw new Error('table_export_failed');
      const rows = (data ?? []).map((row) => maskSensitiveColumns(row as Record<string, unknown>));
      return json(200, {
        format: FORMAT,
        table: selected.table_name,
        generated_at: new Date().toISOString(),
        rows,
        next_offset: rows.length === page.limit ? page.offset + rows.length : null,
      });
    }

    if (hasBucket) {
      const bucket = params.get('bucket')!;
      const page = pagination(params);
      if (page instanceof Response) return page;
      const { data: buckets, error: bucketsError } = await db.storage.listBuckets();
      if (bucketsError) throw new Error('bucket_catalog_unavailable');
      if (!buckets?.some((entry) => entry.name === bucket)) {
        return json(400, { error: 'unknown_bucket' });
      }

      const allFiles = await listAllFiles(db, bucket);
      const selectedFiles = allFiles.slice(page.offset, page.offset + page.limit);
      let signedPaths: Array<{ path: string; signedUrl: string }> = [];
      if (selectedFiles.length > 0) {
        const { data, error } = await db.storage.from(bucket).createSignedUrls(
          selectedFiles.map((file) => file.path),
          3600,
        );
        if (error || !data) throw new Error('signed_url_failed');
        signedPaths = data;
      }
      const urls = new Map(signedPaths.map((entry) => [entry.path, entry.signedUrl]));
      const files = selectedFiles.map((file) => {
        const url = urls.get(file.path);
        if (!url) throw new Error('signed_url_missing');
        return { ...file, url };
      });
      return json(200, {
        format: FORMAT,
        bucket,
        files,
        next_offset: files.length === page.limit ? page.offset + files.length : null,
      });
    }

    if (params.has('offset') || params.has('limit')) {
      return json(400, { error: 'invalid_parameters' });
    }
    const [tables, bucketResult] = await Promise.all([
      tableCatalog(db),
      db.storage.listBuckets(),
    ]);
    if (bucketResult.error) throw new Error('bucket_catalog_unavailable');
    return json(200, {
      format: FORMAT,
      project: '1979',
      generated_at: new Date().toISOString(),
      tables: tables.map((entry) => ({ name: entry.table_name, key: entry.key_column })),
      buckets: (bucketResult.data ?? []).map((bucket) => ({ name: bucket.name })),
    });
  } catch {
    return json(500, { error: 'export_failed' });
  }
});
