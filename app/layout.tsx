import type React from "react"
import type { Metadata } from "next"
import { Bricolage_Grotesque, JetBrains_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const bricolageGrotesque = Bricolage_Grotesque({ 
  subsets: ["latin"],
  variable: "--font-bricolage",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
})

export const metadata: Metadata = {
  title: "Dawood Hussain - Applied AI & Fullstack Engineer Portfolio",
  description: "Portfolio of Dawood Hussain - Software Engineering graduate from FAST NUCES building applied AI systems from prototype to production (LeadTrail, GATeR, DocIntel, Image Translation Pipeline).",
  keywords: ["Dawood Hussain", "Full-Stack Developer", "Applied AI Engineer", "FAST NUCES", "LangChain", "RAG", "FastAPI", "Next.js", "React", "Python", "LeadTrail"],
  authors: [{ name: "Dawood Hussain" }],
  creator: "Dawood Hussain",
  publisher: "Dawood Hussain",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://dawood-hussain.vercel.app",
    title: "Dawood Hussain - Applied AI & Fullstack Engineer",
    description: "Software Engineering graduate from FAST NUCES building applied AI systems from prototype to production",
    siteName: "Dawood Hussain Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dawood Hussain - Applied AI & Fullstack Engineer",
    description: "Software Engineering graduate from FAST NUCES building applied AI systems from prototype to production",
    creator: "@DHussain16725",
  },
  icons: {
    icon: [
      {
        url: "/logo.svg",
        type: "image/svg+xml",
      },
    ],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${bricolageGrotesque.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
