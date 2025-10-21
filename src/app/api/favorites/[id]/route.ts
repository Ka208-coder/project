import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> } // match Next.js App Router type
) {
  try {
    const { id } = await context.params // await here!
    const favoriteId = parseInt(id, 10)

    if (isNaN(favoriteId)) {
      return NextResponse.json({ error: 'Invalid favorite ID' }, { status: 400 })
    }

    const session = await getServerSession(authOptions)
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
    })

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    const favorite = await prisma.favorite.findUnique({
      where: { id: favoriteId },
    })

    if (!favorite || favorite.userId !== user.id) {
      return NextResponse.json({ error: 'Favorite not found' }, { status: 404 })
    }

    await prisma.favorite.delete({
      where: { id: favoriteId },
    })

    return NextResponse.json({ message: 'Deleted successfully' })
  } catch (error) {
    console.error('Delete favorite error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
