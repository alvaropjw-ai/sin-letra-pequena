import { BLOG_POSTS } from '../data/blogPosts'
import type { ActiveView } from '../i18n'

export const CANONICAL_ORIGIN = 'https://comprainteligente.me'

export const VIEW_PATHS: Record<ActiveView, string> = {
  calculator: '/',
  'debt-payoff': '/salir-de-deudas',
  'ops-vs-payroll': '/ops-vs-nomina',
  'expense-radiography': '/radiografia-gastos',
  'save-vs-debt': '/ahorrar-vs-deuda',
  'self-benefits': '/autoprestaciones',
  'amazon-vs-local': '/amazon-usa-vs-colombia',
  glossary: '/glosario',
  blog: '/blog',
  'my-plan': '/mi-plan',
}

export interface ParsedRoute {
  view: ActiveView
  blogSlug: string | null
}

function normalizePathname(rawPathname: string): string {
  const withoutTrailing = rawPathname.replace(/\/+$/, '')
  return withoutTrailing === '' ? '/' : withoutTrailing
}

export function parseRoute(rawPathname: string): ParsedRoute {
  const path = normalizePathname(rawPathname)

  if (path === '/salir-de-deudas') {
    return { view: 'debt-payoff', blogSlug: null }
  }
  if (path === '/ops-vs-nomina') {
    return { view: 'ops-vs-payroll', blogSlug: null }
  }
  if (path === '/radiografia-gastos') {
    return { view: 'expense-radiography', blogSlug: null }
  }
  if (path === '/ahorrar-vs-deuda') {
    return { view: 'save-vs-debt', blogSlug: null }
  }
  if (path === '/autoprestaciones') {
    return { view: 'self-benefits', blogSlug: null }
  }
  if (path === '/amazon-usa-vs-colombia') {
    return { view: 'amazon-vs-local', blogSlug: null }
  }
  if (path === '/glosario') {
    return { view: 'glossary', blogSlug: null }
  }
  if (path === '/mi-plan') {
    return { view: 'my-plan', blogSlug: null }
  }
  if (path === '/blog') {
    return { view: 'blog', blogSlug: null }
  }
  if (path.startsWith('/blog/')) {
    const slug = decodeURIComponent(path.slice('/blog/'.length))
    const exists = BLOG_POSTS.some((post) => post.slug === slug)
    return { view: 'blog', blogSlug: exists ? slug : null }
  }

  return { view: 'calculator', blogSlug: null }
}

export function buildRoutePath(
  view: ActiveView,
  blogSlug?: string | null,
): string {
  if (view === 'blog' && blogSlug) {
    return `/blog/${blogSlug}`
  }
  return VIEW_PATHS[view]
}
