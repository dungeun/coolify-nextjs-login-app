import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Coolify Next.js Login App',
  description: 'Next.js app with Prisma login for Coolify deployment',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <body className="bg-gray-50 min-h-screen">
        <nav className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex items-center">
                <h1 className="text-xl font-bold text-gray-900">
                  🚀 Coolify Next.js App
                </h1>
              </div>
              <div className="flex items-center space-x-4">
                <a href="/" className="text-gray-700 hover:text-gray-900">홈</a>
                <a href="/login" className="text-gray-700 hover:text-gray-900">로그인</a>
                <a href="/register" className="text-gray-700 hover:text-gray-900">회원가입</a>
              </div>
            </div>
          </div>
        </nav>
        <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          {children}
        </main>
      </body>
    </html>
  )
}