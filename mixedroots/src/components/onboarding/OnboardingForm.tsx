'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import ReactCountryFlag from 'react-country-flag'
import { countries } from '@/lib/utils'
import { cn } from '@/lib/utils'

interface OnboardingFormProps {
  userId: string
}

interface HeritageSelection {
  countryCode: string
  parentType: 'mother' | 'father' | 'other'
}

export default function OnboardingForm({ userId }: OnboardingFormProps) {
  const router = useRouter()
  const [heritage, setHeritage] = useState<HeritageSelection[]>([])
  const [tagline, setTagline] = useState('')
  const [city, setCity] = useState('')
  const [country, setCountry] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [showCountrySelect, setShowCountrySelect] = useState<'mother' | 'father' | null>(null)

  const filteredCountries = countries.filter(country =>
    country.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    country.code.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const selectCountry = (countryCode: string, parentType: 'mother' | 'father') => {
    const newHeritage = heritage.filter(h => h.parentType !== parentType)
    newHeritage.push({ countryCode, parentType })
    setHeritage(newHeritage)
    setShowCountrySelect(null)
    setSearchTerm('')
  }

  const removeHeritage = (parentType: string) => {
    setHeritage(heritage.filter(h => h.parentType !== parentType))
  }

  const getSelectedCountry = (parentType: 'mother' | 'father') => {
    return heritage.find(h => h.parentType === parentType)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (heritage.length === 0) {
      alert('Please select at least one heritage background.')
      return
    }

    setIsLoading(true)
    
    try {
      const response = await fetch('/api/onboarding', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          heritage,
          tagline,
          city,
          country,
        }),
      })

      if (response.ok) {
        router.push('/dashboard')
      } else {
        throw new Error('Failed to save profile')
      }
    } catch (error) {
      console.error('Error saving profile:', error)
      alert('There was an error saving your profile. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Heritage Selection */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          Select Your Heritage 🌍
        </h2>
        <p className="text-sm text-gray-600 mb-6">
          Choose the countries that represent your cultural background. You can select one or both parents' origins.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Mother's Heritage */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Mother's Heritage
            </label>
            {getSelectedCountry('mother') ? (
              <div className="flex items-center justify-between p-4 border-2 border-blue-200 bg-blue-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <ReactCountryFlag 
                    countryCode={getSelectedCountry('mother')!.countryCode} 
                    svg 
                    style={{ width: '2em', height: '2em' }}
                  />
                  <span className="font-medium">
                    {countries.find(c => c.code === getSelectedCountry('mother')!.countryCode)?.name}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => removeHeritage('mother')}
                  className="text-red-500 hover:text-red-700 text-sm"
                >
                  Remove
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setShowCountrySelect('mother')}
                className="w-full p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-400 transition-colors"
              >
                <span className="text-gray-500">+ Select Country</span>
              </button>
            )}
          </div>

          {/* Father's Heritage */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Father's Heritage
            </label>
            {getSelectedCountry('father') ? (
              <div className="flex items-center justify-between p-4 border-2 border-blue-200 bg-blue-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <ReactCountryFlag 
                    countryCode={getSelectedCountry('father')!.countryCode} 
                    svg 
                    style={{ width: '2em', height: '2em' }}
                  />
                  <span className="font-medium">
                    {countries.find(c => c.code === getSelectedCountry('father')!.countryCode)?.name}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => removeHeritage('father')}
                  className="text-red-500 hover:text-red-700 text-sm"
                >
                  Remove
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setShowCountrySelect('father')}
                className="w-full p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-400 transition-colors"
              >
                <span className="text-gray-500">+ Select Country</span>
              </button>
            )}
          </div>
        </div>

        {/* Country Selection Modal */}
        {showCountrySelect && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-md w-full max-h-96 overflow-hidden">
              <div className="p-4 border-b">
                <h3 className="text-lg font-medium">
                  Select {showCountrySelect === 'mother' ? "Mother's" : "Father's"} Heritage
                </h3>
                <input
                  type="text"
                  placeholder="Search countries..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full mt-2 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="overflow-y-auto max-h-64 p-2">
                {filteredCountries.map((country) => (
                  <button
                    key={country.code}
                    type="button"
                    onClick={() => selectCountry(country.code, showCountrySelect)}
                    className="w-full flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-md text-left"
                  >
                    <ReactCountryFlag 
                      countryCode={country.code} 
                      svg 
                      style={{ width: '1.5em', height: '1.5em' }}
                    />
                    <span>{country.name}</span>
                  </button>
                ))}
              </div>
              <div className="p-4 border-t">
                <button
                  type="button"
                  onClick={() => setShowCountrySelect(null)}
                  className="w-full px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Heritage Preview */}
      {heritage.length > 0 && (
        <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg">
          <div className="flex items-center justify-center space-x-2 mb-2">
            {heritage.map((h, index) => (
              <div key={h.parentType} className="flex items-center">
                <ReactCountryFlag 
                  countryCode={h.countryCode} 
                  svg 
                  style={{ width: '2em', height: '2em' }}
                />
                {index < heritage.length - 1 && <span className="mx-2 text-2xl">+</span>}
              </div>
            ))}
            <span className="ml-2 text-2xl">✨</span>
          </div>
          <p className="text-center text-sm font-medium text-gray-700">
            Your multicultural identity: {heritage.map(h => 
              countries.find(c => c.code === h.countryCode)?.name
            ).join('-')}
          </p>
        </div>
      )}

      {/* Personal Information */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900">
          Tell Us About Yourself
        </h2>
        
        <div>
          <label htmlFor="tagline" className="block text-sm font-medium text-gray-700 mb-2">
            Your Tagline (Optional)
          </label>
          <input
            type="text"
            id="tagline"
            value={tagline}
            onChange={(e) => setTagline(e.target.value)}
            placeholder="e.g., Born in Seoul, raised in São Paulo, living my best multicultural life!"
            maxLength={200}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <p className="text-xs text-gray-500 mt-1">
            {tagline.length}/200 characters
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-2">
              City
            </label>
            <input
              type="text"
              id="city"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="San Francisco"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          
          <div>
            <label htmlFor="country" className="block text-sm font-medium text-gray-700 mb-2">
              Current Country
            </label>
            <input
              type="text"
              id="country"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              placeholder="United States"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>

      {/* Submit */}
      <div className="flex justify-end">
        <button
          type="submit"
          disabled={isLoading || heritage.length === 0}
          className={cn(
            "px-8 py-3 rounded-lg font-medium transition-colors",
            heritage.length === 0 
              ? "bg-gray-300 text-gray-500 cursor-not-allowed"
              : "bg-blue-600 text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          )}
        >
          {isLoading ? 'Creating Profile...' : 'Complete Setup'}
        </button>
      </div>
    </form>
  )
}