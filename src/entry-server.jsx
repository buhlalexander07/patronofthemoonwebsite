import { renderToString } from 'react-dom/server'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Music from './pages/Music.jsx'
import Photos from './pages/Photos.jsx'
import Shows from './pages/Shows.jsx'
import Contact from './pages/Contact.jsx'
import NotFound from './pages/NotFound.jsx'

const pages = { home: Home, about: About, music: Music, photos: Photos, shows: Shows, contact: Contact, notfound: NotFound }

export function render(page) {
  const Page = pages[page] || NotFound
  return renderToString(<Page />)
}