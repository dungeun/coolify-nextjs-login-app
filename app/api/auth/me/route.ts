import { NextRequest, NextResponse } from 'next/server'
import { cookies } from 'next/headers'

export async function GET(request: NextRequest) {
  try {
    const cookieStore = cookies()
    const sessionCookie = cookieStore.get('user-session')

    if (!sessionCookie) {
      return NextResponse.json(
        { error: '인증이 필요합니다.' },
        { status: 401 }
      )
    }

    try {
      const userSession = JSON.parse(sessionCookie.value)
      
      return NextResponse.json(
        { 
          user: {
            id: userSession.id,
            name: userSession.name,
            username: userSession.username,
            email: userSession.email,
            createdAt: new Date().toISOString() // 실제로는 DB에서 가져와야 함
          }
        },
        { status: 200 }
      )

    } catch (parseError) {
      return NextResponse.json(
        { error: '잘못된 세션입니다.' },
        { status: 401 }
      )
    }

  } catch (error) {
    console.error('사용자 정보 조회 오류:', error)
    return NextResponse.json(
      { error: '서버 오류가 발생했습니다.' },
      { status: 500 }
    )
  }
}