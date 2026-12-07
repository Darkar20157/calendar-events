import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { env } from '@/app/config/env'
import { BrandLogo } from './BrandLogo'
import { ThemeToggle } from './ThemeToggle'

export function AppShell({ home = '/', actions, children }: { home?: string; actions?: ReactNode; children: ReactNode }) {
  return (
    <div className="min-h-dvh">
      {env.isDemo && (
        <p className="bg-secondary px-4 py-1.5 text-center text-sm font-medium text-secondary-foreground">
          Modo demo: los datos son de ejemplo y se guardan solo en este navegador.
        </p>
      )}
      <header className="border-b bg-surface">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Link to={home}><BrandLogo /></Link>
          <nav className="flex flex-wrap items-center gap-2">{actions}<ThemeToggle /></nav>
        </div>
      </header>
      <main className="mx-auto max-w-7xl space-y-10 px-4 py-6 sm:px-6 sm:py-8">{children}</main>
    </div>
  )
}
