CREATE OR REPLACE FUNCTION public.backup_export_tables()
RETURNS TABLE (table_name text, key_column text)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT
    c.relname::text AS table_name,
    COALESCE(
      CASE
        WHEN EXISTS (
          SELECT 1
          FROM pg_catalog.pg_attribute a
          WHERE a.attrelid = c.oid
            AND a.attname = 'id'
            AND a.attnum > 0
            AND NOT a.attisdropped
        ) THEN 'id'::text
      END,
      (
        SELECT a.attname::text
        FROM pg_catalog.pg_index i
        JOIN pg_catalog.pg_attribute a
          ON a.attrelid = i.indrelid
         AND a.attnum = i.indkey[0]
        WHERE i.indrelid = c.oid
          AND i.indisprimary
        LIMIT 1
      ),
      'created_at'::text
    ) AS key_column
  FROM pg_catalog.pg_class c
  JOIN pg_catalog.pg_namespace n ON n.oid = c.relnamespace
  WHERE n.nspname = 'public'
    AND c.relkind = 'r'
    AND c.relname <> 'app_settings'
    AND c.relname !~* '(^|_)(oauth|credentials?|api_?keys?|push_?subscriptions?|password_?resets?|access_?tokens?|refresh_?tokens?|connections?)(_|$)'
  ORDER BY c.relname;
$$;

REVOKE EXECUTE ON FUNCTION public.backup_export_tables() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.backup_export_tables() TO service_role;