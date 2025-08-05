import ReactCountryFlag from 'react-country-flag'
import { formatHeritageDisplay } from '@/lib/utils'
import { MapPin, Edit3 } from 'lucide-react'
import Link from 'next/link'

interface User {
  id: string
  name: string | null
  email: string
  image: string | null
  tagline: string | null
  city: string | null
  country: string | null
  heritage: Array<{
    countryCode: string
    parentType: string
  }>
}

interface UserProfileCardProps {
  user: User
}

export default function UserProfileCard({ user }: UserProfileCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm border p-6">
      {/* User Avatar and Name */}
      <div className="text-center mb-4">
        {user.image ? (
          <img
            src={user.image}
            alt={user.name || 'User'}
            className="h-20 w-20 rounded-full mx-auto mb-3"
          />
        ) : (
          <div className="h-20 w-20 rounded-full bg-blue-600 flex items-center justify-center text-white text-2xl font-bold mx-auto mb-3">
            {user.name?.[0]?.toUpperCase() || 'U'}
          </div>
        )}
        
        <h2 className="text-xl font-semibold text-gray-900">{user.name}</h2>
        
        {user.tagline && (
          <p className="text-sm text-gray-600 mt-2 italic">"{user.tagline}"</p>
        )}
      </div>

      {/* Heritage Display */}
      <div className="mb-4">
        <h3 className="text-sm font-medium text-gray-700 mb-3">My Heritage</h3>
        
        {user.heritage.length > 0 ? (
          <div className="space-y-3">
            {/* Heritage Flags */}
            <div className="flex items-center justify-center space-x-2">
              {user.heritage.map((h, index) => (
                <div key={h.parentType} className="flex items-center">
                  <ReactCountryFlag 
                    countryCode={h.countryCode} 
                    svg 
                    style={{ width: '2em', height: '2em' }}
                    title={h.countryCode}
                  />
                  {index < user.heritage.length - 1 && (
                    <span className="mx-2 text-lg text-gray-400">+</span>
                  )}
                </div>
              ))}
            </div>
            
            {/* Heritage Text */}
            <p className="text-center text-sm font-medium text-gray-800">
              {formatHeritageDisplay(user.heritage)}
            </p>
          </div>
        ) : (
          <p className="text-sm text-gray-500 text-center">
            Heritage not set
          </p>
        )}
      </div>

      {/* Location */}
      {(user.city || user.country) && (
        <div className="mb-4 flex items-center justify-center text-sm text-gray-600">
          <MapPin className="h-4 w-4 mr-1" />
          <span>
            {[user.city, user.country].filter(Boolean).join(', ')}
          </span>
        </div>
      )}

      {/* Edit Profile Button */}
      <Link
        href="/dashboard/profile"
        className="w-full flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors"
      >
        <Edit3 className="h-4 w-4 mr-2" />
        Edit Profile
      </Link>
    </div>
  )
}