import { prisma } from '@/lib/prisma'

async function getStats() {
  try {
    const userCount = await prisma.user.count()
    return { userCount, dbConnected: true }
  } catch (error) {
    return { userCount: 0, dbConnected: false }
  }
}

export default async function HomePage() {
  const stats = await getStats()
  
  return (
    <div className="px-4 py-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            🚀 Coolify Next.js 로그인 앱
          </h1>
          <p className="text-xl text-gray-600">
            Prisma + PostgreSQL + Next.js로 만든 테스트 애플리케이션
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <div className="card">
            <h3 className="text-lg font-semibold mb-2">📊 통계</h3>
            <p className="text-gray-600">
              등록된 사용자: <span className="font-bold">{stats.userCount}명</span>
            </p>
            <p className="text-sm mt-2">
              DB 연결: {stats.dbConnected ? 
                <span className="text-green-600">✅ 연결됨</span> : 
                <span className="text-red-600">❌ 연결 실패</span>
              }
            </p>
          </div>

          <div className="card">
            <h3 className="text-lg font-semibold mb-2">🔧 기술 스택</h3>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Next.js 14</li>
              <li>• Prisma ORM</li>
              <li>• PostgreSQL</li>
              <li>• Tailwind CSS</li>
              <li>• TypeScript</li>
            </ul>
          </div>

          <div className="card">
            <h3 className="text-lg font-semibold mb-2">🌐 환경 정보</h3>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• 환경: {process.env.NODE_ENV}</li>
              <li>• 포트: {process.env.PORT || 3000}</li>
              <li>• DB 호스트: {process.env.DB_HOST || 'localhost'}</li>
            </ul>
          </div>
        </div>

        <div className="text-center space-x-4">
          <a href="/login" className="btn-primary">
            로그인하기
          </a>
          <a href="/register" className="btn-secondary">
            회원가입하기
          </a>
        </div>

        <div className="mt-8 p-4 bg-blue-50 rounded-lg">
          <h3 className="text-lg font-semibold mb-2">✨ 기능</h3>
          <ul className="text-sm text-gray-700 space-y-1">
            <li>✅ 사용자 회원가입 및 로그인</li>
            <li>✅ 비밀번호 암호화 (bcrypt)</li>
            <li>✅ PostgreSQL 데이터베이스 연동</li>
            <li>✅ Prisma ORM 사용</li>
            <li>✅ 반응형 디자인</li>
            <li>✅ Coolify 자동 배포 지원</li>
          </ul>
        </div>
      </div>
    </div>
  )
}