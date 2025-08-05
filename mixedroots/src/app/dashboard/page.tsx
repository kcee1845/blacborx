import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { prisma } from '@/lib/prisma'
import DashboardLayout from '@/components/dashboard/DashboardLayout'
import UserProfileCard from '@/components/dashboard/UserProfileCard'
import StoriesFeed from '@/components/dashboard/StoriesFeed'
import QuickActions from '@/components/dashboard/QuickActions'

export default async function Dashboard() {
  const session = await getServerSession(authOptions)
  
  if (!session?.user?.id) {
    redirect('/auth/signin')
  }

  // Get user with heritage data
  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    include: {
      heritage: true,
    },
  })

  if (!user) {
    redirect('/auth/signin')
  }

  // If user hasn't completed heritage setup, redirect to onboarding
  if (user.heritage.length === 0) {
    redirect('/onboarding')
  }

  // Get recent stories from the community
  const recentStories = await prisma.story.findMany({
    take: 10,
    orderBy: { createdAt: 'desc' },
    include: {
      user: {
        include: {
          heritage: true,
        },
      },
      reactions: true,
      comments: {
        include: {
          user: true,
        },
      },
    },
  })

  return (
    <DashboardLayout user={user}>
      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="grid lg:grid-cols-4 gap-6">
          {/* Left Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <UserProfileCard user={user} />
            <QuickActions />
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-gray-900 mb-2">
                Welcome back, {user.name}! 👋
              </h1>
              <p className="text-gray-600">
                Discover stories and connect with your multicultural community.
              </p>
            </div>

            <StoriesFeed stories={recentStories} currentUser={user} />
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}