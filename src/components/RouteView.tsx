'use client'

import { Home } from '../views/Home'
import { Works } from '../views/Works'
import { About } from '../views/About'
import { Credits } from '../views/Credits'
import { Contact } from '../views/Contact'
import { ProjectDetail } from '../views/ProjectDetail'
import { NotFound } from '../views/NotFound'

export function RouteView({ path }: { path: string[] }) {
  if (!path.length) return <Home />
  switch (path[0]) {
    case 'works': return path.length === 2 ? <ProjectDetail slug={path[1]} /> : <Works />
    case 'about': return <About />
    case 'credits': return <Credits />
    case 'contact': return <Contact />
    default: return <NotFound />
  }
}
