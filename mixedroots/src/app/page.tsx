import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { Globe, Users, MessageCircle, MapPin } from 'lucide-react'
import ReactCountryFlag from 'react-country-flag'

export default async function Home() {
  const session = await getServerSession(authOptions)
  
  if (session) {
    redirect('/dashboard')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="px-4 lg:px-6 h-16 flex items-center border-b bg-white/80 backdrop-blur-sm">
        <div className="flex items-center space-x-2">
          <Globe className="h-8 w-8 text-blue-600" />
          <span className="text-2xl font-bold text-gray-900">MixedRoots</span>
        </div>
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Link
            className="text-sm font-medium hover:text-blue-600 transition-colors"
            href="/auth/signin"
          >
            Sign In
          </Link>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-center mb-8 space-x-2">
            <ReactCountryFlag countryCode="KR" svg style={{ width: '2em', height: '2em' }} />
            <span className="text-3xl">+</span>
            <ReactCountryFlag countryCode="BR" svg style={{ width: '2em', height: '2em' }} />
            <span className="text-3xl">=</span>
            <span className="text-2xl">✨</span>
          </div>
          
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Find Your <span className="text-blue-600">Multicultural</span> Community
          </h1>
          
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Connect with people who share your unique multicultural background. 
            Share stories, find community, and celebrate the beauty of mixed heritage.
          </p>
          
          <Link
            href="/auth/signin"
            className="inline-flex items-center px-8 py-4 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors text-lg"
          >
            Start Your Journey
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-16">
            Built for Multicultural Experiences
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Heritage Profiles</h3>
              <p className="text-gray-600">
                Showcase your unique cultural combination with flag displays and personal stories.
              </p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Local Discovery</h3>
              <p className="text-gray-600">
                Find multicultural community members in your city and nearby areas.
              </p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Story Sharing</h3>
              <p className="text-gray-600">
                Share funny moments, cultural confusions, and identity wins with those who understand.
              </p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Real Connections</h3>
              <p className="text-gray-600">
                Build meaningful relationships with people who share similar multicultural experiences.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Examples Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-12">
            Celebrate Your Unique Heritage
          </h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="flex justify-center space-x-2 mb-4">
                <ReactCountryFlag countryCode="IN" svg style={{ width: '1.5em', height: '1.5em' }} />
                <span className="text-lg">+</span>
                <ReactCountryFlag countryCode="GB" svg style={{ width: '1.5em', height: '1.5em' }} />
              </div>
              <p className="text-sm text-gray-600">
                "Growing up Indian-British, I never knew where I fit in. Now I've found my tribe!"
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="flex justify-center space-x-2 mb-4">
                <ReactCountryFlag countryCode="MX" svg style={{ width: '1.5em', height: '1.5em' }} />
                <span className="text-lg">+</span>
                <ReactCountryFlag countryCode="JP" svg style={{ width: '1.5em', height: '1.5em' }} />
              </div>
              <p className="text-sm text-gray-600">
                "Mexican-Japanese heritage felt isolating until I found others who get the complexity."
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="flex justify-center space-x-2 mb-4">
                <ReactCountryFlag countryCode="NG" svg style={{ width: '1.5em', height: '1.5em' }} />
                <span className="text-lg">+</span>
                <ReactCountryFlag countryCode="FR" svg style={{ width: '1.5em', height: '1.5em' }} />
              </div>
              <p className="text-sm text-gray-600">
                "Being Nigerian-French in America was lonely. MixedRoots changed everything."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-blue-600 text-white text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-6">
            Ready to Connect with Your Community?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of multicultural individuals sharing their stories and building connections.
          </p>
          <Link
            href="/auth/signin"
            className="inline-flex items-center px-8 py-4 bg-white text-blue-600 font-medium rounded-lg hover:bg-gray-100 transition-colors text-lg"
          >
            Get Started - It's Free
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 bg-gray-900 text-white text-center">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Globe className="h-6 w-6" />
            <span className="text-xl font-bold">MixedRoots</span>
          </div>
          <p className="text-gray-400">
            Celebrating multicultural identity and building global community.
          </p>
        </div>
      </footer>
    </div>
  )
}
