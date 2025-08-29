import { PrismaClient } from '@prisma/client/edge'
import { withAccelerate } from '@prisma/extension-accelerate'
import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'

const prisma = new PrismaClient().$extends(withAccelerate())

export async function GET() {
  try {
    const session = await getServerSession()
    
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Fetch user and their movie favorites
    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
      select: {
        id: true,
        name: true,
        email: true,
        image: true,
        isOnboarded: true,
        favorites: true
      }
    })

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    return NextResponse.json({ 
      success: true, 
      favorites: user.favorites,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        image: user.image,
        isOnboarded: user.isOnboarded
      }
    })

  } catch (error) {
    console.error('Error fetching user favorites:', error)
    return NextResponse.json({ 
      error: error instanceof Error ? error.message : 'Unknown error' 
    }, { status: 500 })
  }
}
