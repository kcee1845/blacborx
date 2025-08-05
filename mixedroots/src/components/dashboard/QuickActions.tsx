import Link from 'next/link'
import { Plus, Users, Map } from 'lucide-react'

export default function QuickActions() {
  return (
    <div className="bg-white rounded-lg shadow-sm border p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
      
      <div className="space-y-3">
        <Link
          href="/dashboard/stories/new"
          className="w-full flex items-center px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="h-5 w-5 mr-3" />
          Share Your Story
        </Link>
        
        <Link
          href="/dashboard/discover"
          className="w-full flex items-center px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
        >
          <Users className="h-5 w-5 mr-3" />
          Discover People
        </Link>
        
        <Link
          href="/dashboard/map"
          className="w-full flex items-center px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
        >
          <Map className="h-5 w-5 mr-3" />
          Explore Map
        </Link>
      </div>
      
      <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg">
        <h4 className="text-sm font-medium text-gray-900 mb-2">
          💡 Community Tip
        </h4>
        <p className="text-xs text-gray-600">
          Share a story about your multicultural experience to connect with others who can relate!
        </p>
      </div>
    </div>
  )
}