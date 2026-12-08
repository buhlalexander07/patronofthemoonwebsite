import { useState, useRef } from 'react'
import Layout from '../components/Layout.jsx'
import Photo from '../components/Photo.jsx'
import Text from '../components/Text.jsx'
import YouTube from '../components/YouTube.jsx'
import { DRAFT_MODE, release, copy } from '../content.js'
import { isFilled, isReleased, youtubeId, youtubeListId, parseDate, dateParts } from '../lib.js'
import { lyrics } from '../lyrics.js'

export default function Music() {
  const [current, setCurrent] = useState(null)
  const playerRef = useRef(null)

  const visible = isReleased(release) || DRAFT_MODE
  const d = parseDate(release.date)
  const parts = d ? dateParts(d) : null
  const genres = (release.genres || []).filter(isFilled)
  const links = (release.links || []).filter((l) => isFilled(l.url) || DRAFT_MODE)
  const tracks = release.tracks.filter((t) => isFilled(t.title) || DRAFT_MODE)
  const credits = release.credits.filter((c) => isFilled(c.name) || DRAFT_MODE)
  const coverAlt = isFilled(release.coverAlt)
    ? release.coverAlt
    : `${isFilled(release.title) ? release.title : 'EP'} cover art`

  // What the player shows: the song someone picked, else the EP link, else the first playable song
  const chosen = current != null ? tracks[current] : null
  const firstPlayable = tracks.find((t) => youtubeId(t.youtube))
  let ytVideo, ytList, ytTitle
  if (chosen) {
    ytVideo = youtubeId(chosen.youtube)
    ytTitle = chosen.title
  } else if (youtubeId(release.youtube) || youtubeListId(release.youtube)) {
    ytVideo = youtubeId(release.youtube)
    ytList = youtubeListId(release.youtube)
    ytTitle = isFilled(release.title) ? release.title : 'the EP'
  } else if (firstPlayable) {
    ytVideo = youtubeId(firstPlayable.youtube)
    ytTitle = firstPlayable.title
  }

  const playTrack = (i) => {
    setCurrent(i)
    playerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  return (
    <Layout page="music">
      <div className="page">
        <header className="page-head">
          <p className="kicker">music</p>
          <h1 className="page-title distress">Music</h1>
        </header>

        {!visible ? (
          <p className="empty-note">{copy.musicEmpty}</p>
        ) : (
          <article className="release" aria-labelledby="release-title">
            <div className="release__cover">
              <Photo src={release.cover} alt={coverAlt} ratio="1/1" keepColor label="[ADD EP COVER]" />
            </div>

            <div className="release__body">
              <p className="release__meta">
                {release.type}{parts ? ` · ${parts.day} ${parts.month} ${parts.year}` : ''}
              </p>
              <Text as="h2" id="release-title" className="release__title" value={release.title} />

              {genres.length > 0 && (
                <ul className="release__genres" aria-label="Genres">
                  {genres.map((g) => <li key={g}>{g}</li>)}
                </ul>
              )}

              {release.about.map((p, i) => (
                <Text key={i} as="p" className="release__about" value={p} />
              ))}

              {ytVideo || ytList ? (
                <div className="release__video" ref={playerRef}>
                  <YouTube
                    key={current ?? 'ep'}
                    id={ytVideo}
                    list={ytList}
                    title={ytTitle}
                    autoPlay={current != null}
                  />
                </div>
              ) : DRAFT_MODE ? (
                <p className="ph">{release.youtube}</p>
              ) : null}

              {links.length > 0 && (
                <ul className="release__links">
                  {links.map((l) => (
                    <li key={l.label}>
                      {isFilled(l.url) ? (
                        <a className="btn" href={l.url} target="_blank" rel="noopener noreferrer">
                          {l.label} <span aria-hidden="true">{'\u2197\uFE0E'}</span>
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      ) : (
                        <span className="ph">{l.label}: {l.url}</span>
                      )}
                    </li>
                  ))}
                </ul>
              )}

              {tracks.length > 0 && (
                <section className="release__section" aria-labelledby="tracks-title">
                  <h3 id="tracks-title" className="kicker">tracklist</h3>
                  <ol className="tracks">
                    {tracks.map((t, i) => {
                      const playable = !!youtubeId(t.youtube)
                      const songCredits = (t.credits || []).filter((c) => isFilled(c.name) || DRAFT_MODE)
                      const words = lyrics[t.title] ?? t.lyrics
                      const hasLyrics = isFilled(words) || (DRAFT_MODE && !!words)
                      const moreLabel = [hasLyrics && 'lyrics', songCredits.length > 0 && 'credits']
                        .filter(Boolean)
                        .join(' & ')
                      const name = isFilled(t.title) ? t.title : `track ${i + 1}`

                      return (
                        <li key={i} className={`tracks__row${current === i ? ' is-playing' : ''}`}>
                          <span className="tracks__num" aria-hidden="true">
                            {current === i ? '▶\uFE0E' : String(i + 1).padStart(2, '0')}
                          </span>
                          {playable ? (
                            <button
                              type="button"
                              className="tracks__play"
                              aria-pressed={current === i}
                              aria-label={`Play ${name}`}
                              onClick={() => playTrack(i)}
                            >
                              <Text className="tracks__title" value={t.title} />
                            </button>
                          ) : (
                            <Text className="tracks__title" value={t.title} />
                          )}
                          <Text className="tracks__len" value={t.length} />

                          {moreLabel && (
                            <details className="tracks__more">
                              <summary>
                                {moreLabel}
                                <span className="sr-only"> for {name}</span>
                              </summary>
                              <div className="tracks__panel">
                                {hasLyrics && <Text as="p" className="tracks__lyrics" value={words} />}
                                {songCredits.length > 0 && (
                                  <dl className="credits credits--song">
                                    {songCredits.map((c, j) => (
                                      <div key={j} className="credits__row">
                                        <dt>{c.role}</dt>
                                        <Text as="dd" value={c.name} />
                                      </div>
                                    ))}
                                  </dl>
                                )}
                                <Text as="p" className="release__copy" value={release.copyright} />
                              </div>
                            </details>
                          )}
                        </li>
                      )
                    })}
                  </ol>
                </section>
              )}

              {credits.length > 0 && (
                <section className="release__section" aria-labelledby="credits-title">
                  <h3 id="credits-title" className="kicker">credits</h3>
                  <dl className="credits">
                    {credits.map((c, i) => (
                      <div key={i} className="credits__row">
                        <dt>{c.role}</dt>
                        <Text as="dd" value={c.name} />
                      </div>
                    ))}
                  </dl>
                  <Text as="p" className="release__copy" value={release.copyright} />
                </section>
              )}
            </div>
          </article>
        )}
      </div>
    </Layout>
  )
}