const SPOTIFY_ARTIST = /open\.spotify\.com\/(?:intl-[a-z]+\/)?artist\/([A-Za-z0-9]{22})/i

export type ArtistQuery =
  | { ok: true; source: 'spotify' | 'name'; value: string }
  | { ok: false; message: string }

/** Works out what the visitor typed: an artist name, a Spotify artist link, or a wrong link. */
export function parseArtistQuery(raw: string): ArtistQuery {
  const value = raw.trim()
  if (!value) return { ok: false, message: 'Enter an artist name or paste your Spotify artist link.' }
  const match = value.match(SPOTIFY_ARTIST)
  if (match) return { ok: true, source: 'spotify', value: match[1] }
  if (/spotify\.com/i.test(value)) {
    return { ok: false, message: 'That Spotify link isn’t an artist page. Open your artist profile and copy its link.' }
  }
  if (value.length < 2) return { ok: false, message: 'Artist names need at least 2 characters.' }
  return { ok: true, source: 'name', value }
}
