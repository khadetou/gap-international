import { createRootRoute, HeadContent, Outlet, Scripts } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import css from '../site.css?url'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'GAP International | Executive Consulting' },
      { name: 'description', content: 'Executive advisory, digital transformation and bilingual workforce development in Dakar and internationally.' },
      { name: 'theme-color', content: '#0b1826' },
    ],
    links: [{ rel: 'stylesheet', href: css }],
  }),
  component: Outlet,
  shellComponent: Document,
})

function Document({ children }: { children: ReactNode }) {
  return <html lang="en"><head><HeadContent /></head><body>{children}<Scripts /></body></html>
}
