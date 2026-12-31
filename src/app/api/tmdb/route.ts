import { NextRequest, NextResponse } from 'next/server';
import { getClientIp, rateLimit } from '@/lib/rateLimit';

export const dynamic = 'force-dynamic';

const TMDB_API_BASE = 'https://api.themoviedb.org/3';

function getTmdbApiKey(): string | undefined {
  return process.env.TMDB_API_KEY?.trim() || undefined;
}

function param(value: string | null): string {
  return value?.trim() ?? '';
}

export async function GET(request: NextRequest) {
  const limit = rateLimit(`tmdb:${getClientIp(request)}`, 60, 60_000);
  if (!limit.ok) {
    return NextResponse.json(
      { error: 'Too many requests' },
      {
        status: 429,
        headers: { 'Retry-After': String(limit.retryAfter) },
      }
    );
  }

  const apiKey = getTmdbApiKey();
  if (!apiKey) {
    return NextResponse.json(
      { error: 'TMDB is not configured' },
      { status: 503 }
    );
  }

  const searchParams = request.nextUrl.searchParams;
  const action = searchParams.get('action');
  let url: URL;

  if (action === 'search') {
    const query = param(searchParams.get('query'));
    if (!query || query.length > 120) {
      return NextResponse.json({ error: 'Invalid query' }, { status: 400 });
    }
    url = new URL(`${TMDB_API_BASE}/search/movie`);
    url.searchParams.set('query', query);
  } else if (action === 'recommendations') {
    const id = param(searchParams.get('id'));
    if (!/^\d{1,10}$/.test(id)) {
      return NextResponse.json(
        { error: 'Invalid movie id' },
        { status: 400 }
      );
    }
    url = new URL(`${TMDB_API_BASE}/movie/${id}/recommendations`);
  } else if (action === 'discover') {
    url = new URL(`${TMDB_API_BASE}/discover/movie`);

    const genreList = /^\d+(,\d+){0,11}$/;
    const withGenres = param(searchParams.get('with_genres'));
    if (!genreList.test(withGenres)) {
      return NextResponse.json(
        { error: 'Invalid genre filter' },
        { status: 400 }
      );
    }
    url.searchParams.set('with_genres', withGenres);

    const withoutGenres = param(searchParams.get('without_genres'));
    if (withoutGenres) {
      if (!genreList.test(withoutGenres)) {
        return NextResponse.json(
          { error: 'Invalid genre filter' },
          { status: 400 }
        );
      }
      url.searchParams.set('without_genres', withoutGenres);
    }

    const language = param(searchParams.get('with_original_language'));
    if (language) {
      if (!/^[a-z]{2}$/.test(language)) {
        return NextResponse.json(
          { error: 'Invalid language filter' },
          { status: 400 }
        );
      }
      url.searchParams.set('with_original_language', language);
    }

    const page = param(searchParams.get('page')) || '1';
    if (!/^[1-3]$/.test(page)) {
      return NextResponse.json({ error: 'Invalid page' }, { status: 400 });
    }
    url.searchParams.set('page', page);
    url.searchParams.set('sort_by', 'popularity.desc');
    url.searchParams.set('region', 'IN');
  } else {
    return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
  }

  url.searchParams.set('api_key', apiKey);

  try {
    const upstream = await fetch(url, { cache: 'no-store' });
    if (!upstream.ok) {
      return NextResponse.json(
        { error: 'TMDB request failed' },
        { status: upstream.status === 404 ? 404 : 502 }
      );
    }

    const data = await upstream.json();
    return NextResponse.json(data, {
      headers: { 'Cache-Control': 'no-store' },
    });
  } catch {
    return NextResponse.json(
      { error: 'TMDB request failed' },
      { status: 502 }
    );
  }
}
