import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Nest Nepal - Google Workspace Solutions for Nepali Businesses',
  description: 'Empower your business with Google Workspace. Get enterprise-grade tools for collaboration, productivity, and security at affordable prices.',
  keywords: 'Google Workspace, Nepal, Business Email, Cloud Storage, Collaboration Tools, Gmail Business',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
