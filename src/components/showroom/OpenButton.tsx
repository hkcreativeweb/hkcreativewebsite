'use client'

import type { ReactNode } from 'react'
import { useViewer } from './Viewer'

/** Opens a project in the viewer from server-rendered parts of the page. `list` is what next and previous move through. */
export function OpenButton({ slug, list, className, children, label }: { slug: string; list: string[]; className?: string; children: ReactNode; label?: string }) {
  const open = useViewer()
  return <button type="button" aria-label={label} className={className} onClick={(e) => open(slug, list, e.currentTarget)}>{children}</button>
}
