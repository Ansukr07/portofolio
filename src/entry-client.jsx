import React from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { App } from './main'

const root = document.getElementById('root')
const path = window.location.pathname.replace(/^\/+|\/+$/g, '')
const app = <App path={path} />

if (root.hasChildNodes()) {
  hydrateRoot(root, app)
} else {
  createRoot(root).render(app)
}
