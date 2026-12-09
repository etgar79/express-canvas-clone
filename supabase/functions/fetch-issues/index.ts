import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const SHEET_ID = "1mR7NpQPcIxwURMKTrSP4scD7eYI4vYXnt2lBkyFNWxc";

// פירוק CSV מלא: תא בתוך מרכאות יכול להכיל פסיקים וירידות שורה (סקריפט מרובה-שורות).
function parseCSV(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cur = "";
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') { cur += '"'; i++; } else inQuotes = false;
      } else cur += ch;
    } else if (ch === '"') inQuotes = true;
    else if (ch === ",") { row.push(cur); cur = ""; }
    else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && text[i + 1] === "\n") i++;
      row.push(cur); cur = "";
      if (row.some((c) => c.trim())) rows.push(row);
      row = [];
    } else cur += ch;
  }
  row.push(cur);
  if (row.some((c) => c.trim())) rows.push(row);
  return rows;
}

// סקריפט שמכיל סודות (טוקן, כתובת Apps Script) לא יוצא לעמוד ציבורי.
const SECRET_RE = /(secret|token|password|apikey|api_key)\s*=|script\.google\.com\/macros/i;

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const url = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv`;
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Failed to fetch spreadsheet: ${response.status}`);
    }

    const csvText = await response.text();
    const rows = parseCSV(csvText);

    const issues = [];
    for (let i = 1; i < rows.length; i++) {
      const cols = rows[i];
      const description = (cols[0] || "").trim();
      const script = (cols[1] || "").trim();
      const category = (cols[2] || "כללי").trim();
      if (!description || SECRET_RE.test(description) || SECRET_RE.test(script)) continue;
      issues.push({ id: i, description, script, category });
    }

    return new Response(JSON.stringify({ issues }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("fetch-issues error:", e);
    return new Response(
      JSON.stringify({ error: e instanceof Error ? e.message : "שגיאה לא ידועה" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
