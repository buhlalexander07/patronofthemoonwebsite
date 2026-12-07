import { useState } from 'react'

/**
 * Click-to-play YouTube embed.
 * id   → a single video (shows its thumbnail until clicked)
 * list → a playlist; with an id too, it starts on that video
 */
export default function YouTube({ id, list, title }) {
  const [playing, setPlaying] = useState(false)
  const listParam = list ? `&list=${list}` : ''

  // Playlist with no starting video: there's no thumbnail to show, so embed it directly
  if (!id && list) {
    return (
      <div className="yt">
        <iframe
          src={`https://www.youtube.com/embed/videoseries?list=${list}&rel=0`}
          title={title}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
    )
  }

  return (
    <div className="yt">
      {playing ? (
        <iframe
          src={`https://www.youtube.com/embed/${id}?autoplay=1&rel=0${listParam}`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      ) : (
        <button type="button" className="yt__poster" aria-label={`Play ${title}`} onClick={() => setPlaying(true)}>
          <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" />
          <span className="yt__play" aria-hidden="true" />
        </button>
      )}
    </div>
  )
}