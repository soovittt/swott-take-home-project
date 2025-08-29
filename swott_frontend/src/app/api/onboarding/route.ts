import { PrismaClient } from '@prisma/client/edge'
import { withAccelerate } from '@prisma/extension-accelerate'
import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'

const prisma = new PrismaClient().$extends(withAccelerate())

export async function POST(request: Request) {
  try {
    const session = await getServerSession()
    
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { favoriteMovie } = await request.json()

    if (!favoriteMovie) {
      return NextResponse.json({ error: 'Favorite movie is required' }, { status: 400 })
    }

    // Mark user as onboarded and save their movie choice
    const updatedUser = await prisma.user.update({
      where: { email: session.user.email },
      data: {
        isOnboarded: true,
        favorites: {
          create: {
            title: favoriteMovie,
            overview: `User's favorite movie: ${favoriteMovie}`,
          }
        }
      },
      include: {
        favorites: true
      }
    })

    return NextResponse.json({ 
      success: true, 
      user: updatedUser,
      message: 'Onboarding completed successfully!' 
    })

  } catch (error) {
    console.error('Onboarding error:', error)
    return NextResponse.json({ 
      error: error instanceof Error ? error.message : 'Unknown error' 
    }, { status: 500 })
  }
}
