import './globals.css'
import { SessionProvider } from 'next-auth/react'

export const metadata = {
  title: 'DevSocial'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SessionProvider>
          <header className="p-4 border-b">
            <div className="max-w-3xl mx-auto flex justify-between">
              <a href="/feed" className="font-bold">DevSocial</a>
              <nav>
                <a href="/login" className="px-2">Sign in</a>
              </nav>
            </div>
          </header>
          <main>{children}</main>
        </SessionProvider>
      </body>
    </html>
  )
}
