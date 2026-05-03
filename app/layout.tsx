import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import "leaflet/dist/leaflet.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "UNILAG Agent - Smart Campus Companion",
  description: "AI-powered platform for UNILAG students: cheap food, transport, academic resources, and side hustles. Built for the Vercel Zero to Agent competition.",
  keywords: ["UNILAG", "University of Lagos", "Nigeria", "student", "food", "transport", "academic", "AI agent"],
  authors: [{ name: "UNILAG Agent Team" }],
  openGraph: {
    title: "UNILAG Agent - Smart Campus Companion",
    description: "Your AI-powered campus companion for food, transport, academics & hustles",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>{children}</body>
    </html>
  )
}
