import React from 'react'
import { renderToString } from 'react-dom/server'
import { App } from './main'
import { projects } from './projects'

export const routes = ['/', '/about', ...projects.map(project => `/${project.slug}`)]

export function render(path) {
  return renderToString(<App path={path.replace(/^\/+|\/+$/g, '')} />)
}
