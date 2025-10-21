import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { hashPassword } from '@/lib/auth'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    console.log('Request body:', body)

    const { email, password, name } = body

    if (!email || !password) {
      console.log('Missing email or password')
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      )
    }

    // Debug: check if prisma.user exists
    if (!prisma.user) {
      console.error('prisma.user is undefined! Check your prisma client.')
      return NextResponse.json(
        { error: 'Prisma User model not found' },
        { status: 500 }
      )
    }

    console.log('Looking for existing user with email:', email)
    const existingUser = await prisma.user.findUnique({
      where: { email },
    })

    console.log('Existing user result:', existingUser)

    if (existingUser) {
      console.log('User already exists:', existingUser)
      return NextResponse.json(
        { error: 'User already exists' },
        { status: 400 }
      )
    }

    console.log('Hashing password...')
    const hashedPassword = await hashPassword(password)
    console.log('Hashed password:', hashedPassword)

    console.log('Creating new user...')
    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        name: name || email.split('@')[0],
      },
    })

    console.log('User created successfully:', user)

    return NextResponse.json(
      {
        message: 'User created successfully',
        userId: user.id,
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('Registration error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
