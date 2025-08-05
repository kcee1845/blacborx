import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { heritage, tagline, city, country } = body

    // Update user profile
    await prisma.user.update({
      where: { id: session.user.id },
      data: {
        tagline: tagline || null,
        city: city || null,
        country: country || null,
      },
    })

    // Create heritage records
    if (heritage && heritage.length > 0) {
      // Delete existing heritage records first
      await prisma.heritage.deleteMany({
        where: { userId: session.user.id },
      })

      // Create new heritage records
      await prisma.heritage.createMany({
        data: heritage.map((h: any) => ({
          userId: session.user.id,
          countryCode: h.countryCode,
          parentType: h.parentType,
        })),
      })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Onboarding error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}