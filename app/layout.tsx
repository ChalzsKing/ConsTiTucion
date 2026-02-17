import type React from "react"
import type { Metadata, Viewport } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import { Toaster } from "sonner"
import { AuthProvider } from "@/lib/auth/auth-context"
import { ProgressProvider } from "@/lib/hooks/useUnifiedProgressContext"
import { SubscriptionProvider } from "@/lib/subscription/subscription-context"
import "./globals.css"

export const metadata: Metadata = {
  metadataBase: new URL('https://constimaster.vercel.app'), // Reemplazar con URL real
  title: {
    default: "ConstiMaster | Domina la Constitución Española",
    template: "%s | ConstiMaster"
  },
  description:
    "La app definitiva para opositores. Estudia la Constitución Española, realiza exámenes tipo test y sigue tu progreso con gamificación.",
  keywords: ["constitución española", "oposiciones", "test constitución", "leyes", "estudio"],
  authors: [{ name: "ConstiMaster Team" }],
  creator: "ConstiMaster",
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "https://constimaster.vercel.app",
    title: "ConstiMaster | Domina la Constitución Española",
    description: "Estudia, practica y aprueba tu oposición con la herramienta más completa.",
    siteName: "ConstiMaster",
    images: [
      {
        url: "/og-image.png", // Necesitaremos crear esta imagen
        width: 1200,
        height: 630,
        alt: "ConstiMaster Preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ConstiMaster | Domina la Constitución Española",
    description: "La mejor forma de estudiar la Constitución para tu oposición.",
    images: ["/og-image.png"],
    creator: "@constimaster",
  },
  icons: {
    icon: "/favicon.ico",
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <AuthProvider>
          <SubscriptionProvider>
            <ProgressProvider>
              <Suspense fallback={null}>{children}</Suspense>
              {/* AchievementToastListener removed - using imperative toast */}
              <Toaster position="top-center" richColors />
            </ProgressProvider>
          </SubscriptionProvider>
        </AuthProvider>
        <Analytics />
      </body>
    </html>
  )
}
