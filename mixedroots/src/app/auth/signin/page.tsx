import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { redirect } from 'next/navigation'
import SignInForm from '@/components/auth/SignInForm'
import Link from 'next/link'
import { Globe } from 'lucide-react'

export default async function SignIn() {
  const session = await getServerSession(authOptions)
  
  if (session) {
    redirect('/dashboard')
  }

  return (
    <div className="min-h-screen flex flex-col justify-center py-12 sm:px-6 lg:px-8 bg-gray-50">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <Link href="/" className="flex justify-center items-center space-x-2 mb-6">
          <Globe className="h-8 w-8 text-blue-600" />
          <span className="text-2xl font-bold text-gray-900">MixedRoots</span>
        </Link>
        
        <h2 className="text-center text-3xl font-bold tracking-tight text-gray-900">
          Welcome to your community
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          Connect with people who share your multicultural background
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          <SignInForm />
          
          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="bg-white px-2 text-gray-500">New to MixedRoots?</span>
              </div>
            </div>

            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                When you sign up, you'll be guided through creating your heritage profile
                and connecting with your multicultural community.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}