import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'
import ResumeChatbot from '@/components/chatbot/ResumeChatbot'
import AnimatedCursor from '@/components/ui/AnimatedCursor'
import CommandPalette from '@/components/ui/CommandPalette'
import NavBar from '@/components/ui/NavBar'
import { portfolioData } from '@/config/data'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: `${portfolioData.personal.name} | AI Engineer Command Center`,
  description: `Portfolio of ${portfolioData.personal.name}, ${portfolioData.about.education} & Full Stack Developer.`,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`${inter.className} bg-background text-foreground antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <AnimatedCursor />
          <NavBar />
          {children}
          <ResumeChatbot />
          <CommandPalette />
        </ThemeProvider>
      </body>
    </html>
  )
}
