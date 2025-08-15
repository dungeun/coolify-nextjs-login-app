'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

interface User {
  id: number
  name: string
  username: string
  email: string
  createdAt: string
}

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const router = useRouter()

  useEffect(() => {
    fetchUserData()
  }, [])

  const fetchUserData = async () => {
    try {
      const res = await fetch('/api/auth/me')
      
      if (res.ok) {
        const userData = await res.json()
        setUser(userData.user)
      } else {
        router.push('/login')
      }
    } catch (error) {
      setError('사용자 정보를 불러오는데 실패했습니다.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleLogout = async () => {
    try {
      const res = await fetch('/api/auth/logout', {
        method: 'POST'
      })
      
      if (res.ok) {
        router.push('/')
      }
    } catch (error) {
      console.error('로그아웃 오류:', error)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">로딩 중...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600">{error}</p>
          <button 
            onClick={() => router.push('/login')}
            className="btn-primary mt-4"
          >
            로그인 페이지로
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="px-4 py-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              👋 안녕하세요, {user?.name}님!
            </h1>
            <p className="text-gray-600 mt-2">대시보드에 오신 것을 환영합니다.</p>
          </div>
          <button
            onClick={handleLogout}
            className="btn-secondary"
          >
            로그아웃
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="card">
            <h3 className="text-lg font-semibold mb-4">👤 프로필 정보</h3>
            <div className="space-y-3">
              <div>
                <span className="font-medium text-gray-700">이름:</span>
                <span className="ml-2 text-gray-900">{user?.name}</span>
              </div>
              <div>
                <span className="font-medium text-gray-700">사용자명:</span>
                <span className="ml-2 text-gray-900">{user?.username}</span>
              </div>
              <div>
                <span className="font-medium text-gray-700">이메일:</span>
                <span className="ml-2 text-gray-900">{user?.email}</span>
              </div>
              <div>
                <span className="font-medium text-gray-700">가입일:</span>
                <span className="ml-2 text-gray-900">
                  {user?.createdAt ? new Date(user.createdAt).toLocaleDateString('ko-KR') : ''}
                </span>
              </div>
            </div>
          </div>

          <div className="card">
            <h3 className="text-lg font-semibold mb-4">🎯 빠른 작업</h3>
            <div className="space-y-3">
              <button className="w-full text-left p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors">
                📝 프로필 수정
              </button>
              <button className="w-full text-left p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors">
                🔒 비밀번호 변경
              </button>
              <button className="w-full text-left p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors">
                ⚙️ 계정 설정
              </button>
            </div>
          </div>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold mb-4">🚀 Coolify 배포 정보</h3>
          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="font-medium text-blue-900 mb-2">배포 성공!</h4>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>✅ Next.js 애플리케이션 배포 완료</li>
              <li>✅ PostgreSQL 데이터베이스 연결</li>
              <li>✅ Prisma ORM 설정</li>
              <li>✅ 사용자 인증 시스템 작동</li>
              <li>✅ SSL 인증서 자동 적용</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 text-center">
          <a href="/" className="btn-secondary mr-4">
            홈으로 돌아가기
          </a>
        </div>
      </div>
    </div>
  )
}