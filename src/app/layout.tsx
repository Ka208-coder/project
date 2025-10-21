"use client"

import { SessionProvider } from 'next-auth/react'
import Navigation from '@/components/Navigation'
import './globals.css'



export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-white">
        <SessionProvider>
          {children}
        </SessionProvider>
      </body>
    </html>
  )
}
//allow