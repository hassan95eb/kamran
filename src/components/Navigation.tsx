'use client'

import NextLink from 'next/link'
import { usePathname } from 'next/navigation'
import type { ComponentProps, ReactNode } from 'react'

type Props = Omit<ComponentProps<typeof NextLink>, 'href'> & { to: string }
export function Link({ to, ...props }: Props) {
  return <NextLink href={to} {...props} />
}

type Active = { isActive: boolean }
export function NavLink({ to, children, className }: { to: string; children: ReactNode | ((state: Active) => ReactNode); className: string | ((state: Active) => string) }) {
  const pathname = usePathname()
  const state = { isActive: pathname === to || pathname.startsWith(to + '/') }
  return <NextLink href={to} aria-current={state.isActive ? 'page' : undefined} className={typeof className === 'function' ? className(state) : className}>{typeof children === 'function' ? children(state) : children}</NextLink>
}
