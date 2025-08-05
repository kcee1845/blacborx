import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { prisma } from '@/lib/prisma'
import OnboardingForm from '@/components/onboarding/OnboardingForm'
import { Globe } from 'lucide-react'

export default async function Onboarding() {
  const session = await getServerSession(authOptions)
  
  if (!session?.user?.id) {
    redirect('/auth/signin')
  }

  // Check if user already has heritage data
  const existingHeritage = await prisma.heritage.findMany({
    where: { userId: session.user.id }
  })

  if (existingHeritage.length > 0) {
    redirect('/dashboard')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="max-w-2xl mx-auto pt-12 pb-8 px-4">
        <div className="text-center mb-8">
          <div className="flex justify-center items-center space-x-2 mb-6">
            <Globe className="h-8 w-8 text-blue-600" />
            <span className="text-2xl font-bold text-gray-900">MixedRoots</span>
          </div>
          
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Welcome, {session.user.name}! 🎉
          </h1>
          
          <p className="text-lg text-gray-600 mb-2">
            Let's set up your heritage profile to connect you with your multicultural community.
          </p>
          
          <p className="text-sm text-gray-500">
            This helps other users find and connect with people who share similar backgrounds.
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-8">
          <OnboardingForm userId={session.user.id} />
        </div>
        
        <div className="text-center mt-6">
          <p className="text-xs text-gray-500">
            You can always update your heritage profile later in your settings.
          </p>
        </div>
      </div>
    </div>
  )
}