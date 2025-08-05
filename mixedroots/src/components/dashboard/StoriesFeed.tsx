'use client'

import { useState } from 'react'
import ReactCountryFlag from 'react-country-flag'
import { formatHeritageDisplay } from '@/lib/utils'
import { Heart, Laugh, Users, MessageCircle, MoreHorizontal } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'

interface User {
  id: string
  name: string | null
  image: string | null
  heritage: Array<{
    countryCode: string
    parentType: string
  }>
}

interface Story {
  id: string
  content: string
  category: 'FUNNY_MOMENTS' | 'CULTURAL_CONFUSION' | 'IDENTITY_WINS' | 'HOLIDAY_TRADITIONS'
  createdAt: Date
  user: User
  reactions: Array<{
    id: string
    type: 'HEART' | 'LAUGH' | 'RELATABLE' | 'SUPPORT'
    userId: string
  }>
  comments: Array<{
    id: string
    content: string
    createdAt: Date
    user: {
      id: string
      name: string | null
    }
  }>
}

interface StoriesFeedProps {
  stories: Story[]
  currentUser: User
}

const categoryLabels = {
  FUNNY_MOMENTS: '😄 Funny Moments',
  CULTURAL_CONFUSION: '🤔 Cultural Confusion',
  IDENTITY_WINS: '🎉 Identity Wins',
  HOLIDAY_TRADITIONS: '🎊 Holiday Traditions',
}

const reactionIcons = {
  HEART: { icon: Heart, label: 'Heart', color: 'text-red-500' },
  LAUGH: { icon: Laugh, label: 'Laugh', color: 'text-yellow-500' },
  RELATABLE: { icon: Users, label: 'Relatable', color: 'text-blue-500' },
  SUPPORT: { icon: '🤗', label: 'Support', color: 'text-green-500' },
}

export default function StoriesFeed({ stories, currentUser }: StoriesFeedProps) {
  const [expandedComments, setExpandedComments] = useState<Set<string>>(new Set())

  const toggleComments = (storyId: string) => {
    const newExpanded = new Set(expandedComments)
    if (newExpanded.has(storyId)) {
      newExpanded.delete(storyId)
    } else {
      newExpanded.add(storyId)
    }
    setExpandedComments(newExpanded)
  }

  const getReactionCounts = (reactions: Story['reactions']) => {
    const counts = reactions.reduce((acc, reaction) => {
      acc[reaction.type] = (acc[reaction.type] || 0) + 1
      return acc
    }, {} as Record<string, number>)
    return counts
  }

  if (stories.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-sm border p-8 text-center">
        <div className="mb-4">
          <MessageCircle className="h-12 w-12 text-gray-400 mx-auto" />
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          No stories yet
        </h3>
        <p className="text-gray-600 mb-6">
          Be the first to share your multicultural story with the community!
        </p>
        <a
          href="/dashboard/stories/new"
          className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Share Your Story
        </a>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {stories.map((story) => (
        <div key={story.id} className="bg-white rounded-lg shadow-sm border p-6">
          {/* Story Header */}
          <div className="flex items-start space-x-3 mb-4">
            {/* User Avatar */}
            <div className="flex-shrink-0">
              {story.user.image ? (
                <img
                  src={story.user.image}
                  alt={story.user.name || 'User'}
                  className="h-10 w-10 rounded-full"
                />
              ) : (
                <div className="h-10 w-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-medium">
                  {story.user.name?.[0]?.toUpperCase() || 'U'}
                </div>
              )}
            </div>

            <div className="flex-1 min-w-0">
              {/* User Info */}
              <div className="flex items-center space-x-2 mb-1">
                <h4 className="text-sm font-medium text-gray-900">
                  {story.user.name}
                </h4>
                
                {/* Heritage Flags */}
                {story.user.heritage.length > 0 && (
                  <div className="flex items-center space-x-1">
                    {story.user.heritage.map((h, index) => (
                      <div key={h.parentType} className="flex items-center">
                        <ReactCountryFlag 
                          countryCode={h.countryCode} 
                          svg 
                          style={{ width: '1em', height: '1em' }}
                        />
                        {index < story.user.heritage.length - 1 && (
                          <span className="mx-0.5 text-xs text-gray-400">+</span>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
              
              <div className="flex items-center space-x-2 text-xs text-gray-500">
                <span className="bg-gray-100 px-2 py-1 rounded-full">
                  {categoryLabels[story.category]}
                </span>
                <span>•</span>
                <span>{formatDistanceToNow(new Date(story.createdAt))} ago</span>
              </div>
            </div>

            <button className="text-gray-400 hover:text-gray-600">
              <MoreHorizontal className="h-5 w-5" />
            </button>
          </div>

          {/* Story Content */}
          <div className="mb-4">
            <p className="text-gray-900 whitespace-pre-wrap">{story.content}</p>
          </div>

          {/* Reactions */}
          <div className="flex items-center justify-between border-t pt-3">
            <div className="flex items-center space-x-4">
              {Object.entries(getReactionCounts(story.reactions)).map(([type, count]) => {
                const reaction = reactionIcons[type as keyof typeof reactionIcons]
                if (!reaction || count === 0) return null
                
                const Icon = typeof reaction.icon === 'string' ? 
                  () => <span>{reaction.icon}</span> : reaction.icon
                
                return (
                  <button
                    key={type}
                    className="flex items-center space-x-1 text-sm text-gray-600 hover:text-gray-900 transition-colors"
                  >
                    <Icon className="h-4 w-4" />
                    <span>{count}</span>
                  </button>
                )
              })}
            </div>

            <button
              onClick={() => toggleComments(story.id)}
              className="flex items-center space-x-1 text-sm text-gray-600 hover:text-gray-900 transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              <span>{story.comments.length} comments</span>
            </button>
          </div>

          {/* Reaction Buttons */}
          <div className="flex items-center space-x-2 mt-3 pt-3 border-t">
            {Object.entries(reactionIcons).map(([type, reaction]) => {
              const Icon = typeof reaction.icon === 'string' ? 
                () => <span>{reaction.icon}</span> : reaction.icon
              
              return (
                <button
                  key={type}
                  className="flex items-center space-x-1 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg transition-colors"
                >
                  <Icon className="h-4 w-4" />
                  <span>{reaction.label}</span>
                </button>
              )
            })}
          </div>

          {/* Comments Section */}
          {expandedComments.has(story.id) && (
            <div className="mt-4 pt-4 border-t space-y-3">
              {story.comments.map((comment) => (
                <div key={comment.id} className="flex space-x-3">
                  <div className="h-8 w-8 rounded-full bg-gray-300 flex items-center justify-center text-sm font-medium text-gray-600">
                    {comment.user.name?.[0]?.toUpperCase() || 'U'}
                  </div>
                  <div className="flex-1">
                    <div className="bg-gray-100 rounded-lg px-3 py-2">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="text-sm font-medium text-gray-900">
                          {comment.user.name}
                        </span>
                        <span className="text-xs text-gray-500">
                          {formatDistanceToNow(new Date(comment.createdAt))} ago
                        </span>
                      </div>
                      <p className="text-sm text-gray-800">{comment.content}</p>
                    </div>
                  </div>
                </div>
              ))}
              
              {/* Add Comment Form */}
              <div className="flex space-x-3">
                <div className="h-8 w-8 rounded-full bg-blue-600 flex items-center justify-center text-sm font-medium text-white">
                  {currentUser.name?.[0]?.toUpperCase() || 'U'}
                </div>
                <div className="flex-1">
                  <input
                    type="text"
                    placeholder="Write a comment..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}