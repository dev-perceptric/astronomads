import { searchEntries } from '@/lib/search/entries';

// Built once at build time and served as a static file; the search box loads it the first time it opens.
export const dynamic = 'force-static';

export function GET() {
  return Response.json(searchEntries(), { headers: { 'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400' } });
}
