'use client'

import { useState } from 'react'
import { Trophy, Calendar, Users, Award, Upload, FileText, Video } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'

export default function Competition() {
  const [isSubmissionOpen] = useState(true)
  const [activeTab, setActiveTab] = useState('overview')

  const prizes = [
    { place: '1st Place', prize: '$500 in Lego Technic sets', description: 'Plus featured on our social media channels' },
    { place: '2nd Place', prize: '$300 in Lego Technic sets', description: 'Plus featured on our social media channels' },
    { place: '3rd Place', prize: '$200 in Lego Technic sets', description: 'Plus featured on our social media channels' },
    { place: 'Honorable Mentions', prize: '$50 in Lego Technic sets', description: 'For up to 5 additional outstanding entries' }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary-red to-primary-red-dark text-white">
        <div className="container mx-auto px-4 py-16 text-center">
          <Trophy className="w-20 h-20 mx-auto mb-6" />
          <h1 className="text-5xl font-bold mb-4 font-heading">Build Your Dreams</h1>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Show off your engineering skills in our biggest Lego Technic competition yet. 
            Build, innovate, and compete for amazing prizes!
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              <span>Deadline: March 10, 2024</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              <span>Open to all ages 13+</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5" />
              <span>$1,000+ in prizes</span>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4">
          <div className="flex space-x-8 overflow-x-auto">
            {[
              { id: 'overview', label: 'Overview', icon: Trophy },
              { id: 'rules', label: 'Rules & Guidelines', icon: FileText },
              { id: 'prizes', label: 'Prizes', icon: Award },
              { id: 'submit', label: 'Submit Entry', icon: Upload }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 py-4 px-2 border-b-2 font-medium transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-primary-red text-primary-red'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <tab.icon className="w-5 h-5" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content Sections */}
      <div className="container mx-auto px-4 py-8">
        {activeTab === 'overview' && (
          <div className="max-w-4xl mx-auto space-y-8">
            <Card>
              <h2 className="text-2xl font-bold mb-4 font-heading">Competition Overview</h2>
              <p className="text-gray-600 mb-6">
                &quot;Build Your Dreams&quot; is our flagship competition that challenges builders to create 
                innovative Lego Technic models while learning real engineering principles.
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold mb-3 font-heading">What to Build</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Any Lego Technic model of your choice</li>
                    <li>• Must incorporate engineering principles</li>
                    <li>• Can be vehicles, machines, robots, or structures</li>
                    <li>• Originality and creativity are highly valued</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-3 font-heading">How to Enter</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Build your model using our library as inspiration</li>
                    <li>• Record a high-quality video showcasing your build</li>
                    <li>• Submit through our online portal</li>
                    <li>• Include explanation of engineering principles used</li>
                  </ul>
                </div>
              </div>
            </Card>
          </div>
        )}

        {activeTab === 'prizes' && (
          <div className="max-w-4xl mx-auto space-y-8">
            <Card>
              <h2 className="text-2xl font-bold mb-6 font-heading">Prizes & Recognition</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {prizes.map((prize, index) => (
                  <Card key={index}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold mb-4 ${
                      index === 0 ? 'bg-yellow-500' :
                      index === 1 ? 'bg-gray-400' :
                      index === 2 ? 'bg-yellow-600' : 'bg-primary-red'
                    }`}>
                      {index + 1}
                    </div>
                    <h3 className="text-lg font-semibold font-heading">{prize.place}</h3>
                    <p className="text-xl font-bold text-primary-red mb-2">{prize.prize}</p>
                    <p className="text-gray-600">{prize.description}</p>
                  </Card>
                ))}
              </div>
            </Card>
          </div>
        )}

        {activeTab === 'submit' && (
          <div className="max-w-2xl mx-auto">
            {isSubmissionOpen ? (
              <Card>
                <h2 className="text-2xl font-bold mb-6 font-heading">Submit Your Entry</h2>
                <form className="space-y-6">
                  <Input label="Full Name *" required placeholder="Enter your full name" />
                  <Input type="email" label="Email Address *" required placeholder="Enter your email" />
                  <Input type="number" label="Age *" required min="13" placeholder="Enter your age" />
                  <Input label="Build Title *" required placeholder="Give your build a creative name" />
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Engineering Principles Used *
                    </label>
                    <textarea
                      required
                      rows={3}
                      className="input-field"
                      placeholder="Describe the engineering principles demonstrated"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Build Description *
                    </label>
                    <textarea
                      required
                      rows={4}
                      className="input-field"
                      placeholder="Tell us about your build"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Video Upload *
                    </label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                      <Video className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-600 mb-2">
                        Drag and drop your video file here, or click to browse
                      </p>
                      <p className="text-sm text-gray-500">
                        MP4, MOV, or AVI files up to 500MB
                      </p>
                      <input type="file" accept="video/*" required className="hidden" />
                    </div>
                  </div>
                  <Button type="submit" className="w-full">Submit Entry</Button>
                </form>
              </Card>
            ) : (
              <Card className="text-center">
                <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h2 className="text-2xl font-bold mb-4 font-heading">Submissions Closed</h2>
                <p className="text-gray-600">Check back soon for our next competition!</p>
              </Card>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
