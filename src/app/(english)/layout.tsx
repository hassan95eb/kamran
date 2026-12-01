import type { ReactNode } from 'react'
import '../../index.css'
import { Layout } from '../../components/Layout'

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en" dir="ltr"><body><Layout>{children}</Layout></body></html>
}
