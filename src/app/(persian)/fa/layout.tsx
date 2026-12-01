import type { ReactNode } from 'react'
import '../../../index.css'
import { Layout } from '../../../components/Layout'

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="fa" dir="rtl"><body><Layout>{children}</Layout></body></html>
}
