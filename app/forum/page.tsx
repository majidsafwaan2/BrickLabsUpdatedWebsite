'use client'

import { useState } from 'react'
import { MessageSquare, Search, Users, Clock, ThumbsUp } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'

interface ForumPost {
  id: string
  title: string
  author: string
  content: string
  category: string
  replies: number
  views: number
  likes: number
  timestamp: string
  isSticky?: boolean
}

const samplePosts: ForumPost[] = [
  {
    id: '1',
    title: 'My first gearbox build - need feedback!',
    author: 'LegoBuilder123',
    content: 'Just finished building my first gearbox following the library guide. It works but seems a bit noisy. Any tips?',
    category: 'builds',
    replies: 8,
    views: 45,
    likes: 12,
    timestamp: '2 hours ago',
    isSticky: true
  },
  {
    id: '2',
    title: 'Best motors for heavy lifting?',
    author: 'TechMaster',
    content: 'I\'m working on a crane project and need recommendations for motors that can handle heavy loads.',
    category: 'help',
    replies: 15,
    views: 89,
    likes: 23,
    timestamp: '5 hours ago'
  }
]

export default function Forum() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [posts] = useState(samplePosts)

  const categories = [
    { id: 'all', name: 'All Topics', color: 'bg-gray-500' },
    { id: 'general', name: 'General Discussion', color: 'bg-blue-500' },
    { id: 'builds', name: 'Build Showcase', color: 'bg-green-500' },
    { id: 'help', name: 'Help & Support', color: 'bg-yellow-500' }
  ]

  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.content.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2 font-heading">Community Forum</h1>
              <p className="text-gray-600">Connect with fellow builders, share your projects, and get help</p>
            </div>
            <Button>New Post</Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search discussions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-red focus:border-transparent"
            />
          </div>
          <div className="lg:w-64">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-red focus:border-transparent"
            >
              {categories.map(category => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 pb-12">
        <div className="grid lg:grid-cols-4 gap-8">
          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              {filteredPosts.map((post) => (
                <div key={post.id} className="p-6 border-b border-gray-200 last:border-b-0 hover:bg-gray-50 transition-colors">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
                      <Users className="w-6 h-6 text-gray-500" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        {post.isSticky && (
                          <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded">Sticky</span>
                        )}
                        <span className={`text-xs px-2 py-1 rounded text-white ${
                          categories.find(c => c.id === post.category)?.color || 'bg-gray-500'
                        }`}>
                          {categories.find(c => c.id === post.category)?.name}
                        </span>
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2 hover:text-primary-red cursor-pointer font-heading">
                        {post.title}
                      </h3>
                      <p className="text-gray-600 text-sm mb-3 line-clamp-2">{post.content}</p>
                      <div className="flex items-center justify-between text-sm text-gray-500">
                        <div className="flex items-center gap-4">
                          <span>by {post.author}</span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {post.timestamp}
                          </span>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="flex items-center gap-1">
                            <MessageSquare className="w-4 h-4" />
                            {post.replies}
                          </span>
                          <span>{post.views} views</span>
                          <span className="flex items-center gap-1">
                            <ThumbsUp className="w-4 h-4" />
                            {post.likes}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <Card>
              <h3 className="text-lg font-semibold mb-4 font-heading">Community Stats</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Members</span>
                  <span className="font-semibold">1,247</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Topics</span>
                  <span className="font-semibold">892</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Posts</span>
                  <span className="font-semibold">3,456</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
