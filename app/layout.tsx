import type React from "react"
import type { Metadata } from "next"
import { Funnel_Display, Funnel_Sans } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const display = Funnel_Display({ subsets: ["latin"], variable: "--font-funnel-display" })
const sans = Funnel_Sans({ subsets: ["latin"], variable: "--font-funnel-sans" })

const title = "Dawood Hussain, software engineer for applied AI"
const description =
  "Software engineer in Lahore who builds applied AI systems from prototype to production. Founder of LeadTrail."

export const metadata: Metadata = {
  metadataBase: new URL(
    // Vercel provides the production domain at build time.
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000",
  ),
  title,
  description,
  authors: [{ name: "Dawood Hussain" }],
  openGraph: { type: "website", url: "/", title, description, siteName: "Dawood Hussain" },
  twitter: { card: "summary_large_image", title, description, creator: "@DHussain16725" },
}

// Light unless the visitor chose dark before. Also holds the hero back until its timeline starts,
// and lifts that by itself if the app never hydrates.
const introScript = `(d=>{try{if(localStorage.theme==="dark")d.dataset.theme="dark"}catch{}d.dataset.intro="";setTimeout(()=>{delete d.dataset.intro},3500)})(document.documentElement)`

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-theme="light"
      className={`${display.variable} ${sans.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body className="overflow-x-clip bg-page font-sans text-base text-ink antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
