import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './styles/main.css'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Music from './pages/Music.jsx'
import Photos from './pages/Photos.jsx'
import Shows from './pages/Shows.jsx'
import Contact from './pages/Contact.jsx'
import NotFound from './pages/NotFound.jsx'

const pages = { home: Home, about: About, music: Music, photos: Photos, shows: Shows, contact: Contact, notfound: NotFound }
const Page = pages[document.body.dataset.page] || NotFound

const root = document.getElementById('root')
const app = <StrictMode><Page /></StrictMode>

// Built site: the page is already in the HTML, so attach to it.
// Dev server: the root is empty, so render normally.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)