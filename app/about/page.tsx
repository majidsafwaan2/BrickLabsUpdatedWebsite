'use client'

import { Heart, Users, BookOpen, Target } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { ScrollReveal } from '@/components/ScrollReveal'

export default function About() {
  const values = [
    { icon: Heart, title: 'Passion for Learning', description: 'We believe in the power of hands-on learning and engineering education' },
    { icon: Users, title: 'Community First', description: 'Building a supportive community of builders, engineers, and creators' },
    { icon: BookOpen, title: 'Educational Excellence', description: 'Creating high-quality educational content that makes engineering accessible' },
    { icon: Target, title: 'Innovation', description: 'Pushing the boundaries of what&apos;s possible with Lego Technic' }
  ]

  const stats = [
    { label: 'Years of Experience', value: '5+' },
    { label: 'Articles Created', value: '1000+' },
    { label: 'Community Members', value: '1,200+' },
    { label: 'Competitions Hosted', value: '12+' }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-primary-red to-primary-red-dark text-white">
        <div className="container mx-auto px-4 py-16 text-center">
          <div className="w-24 h-24 mx-auto mb-8 bg-white rounded-lg flex items-center justify-center">
            <div className="w-16 h-8 bg-primary-red rounded-sm"></div>
          </div>
          <h1 className="text-5xl font-bold mb-4 font-heading">About BrickLabs</h1>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Building the future through Lego Technic. We&apos;re passionate about engineering, 
            education, and creating a community of builders.
          </p>
          <div className="flex flex-wrap justify-center gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="text-sm opacity-90">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12 font-heading">Our Story</h2>
            <p className="text-gray-600 mb-6">
              BrickLabs was founded in 2019 by a group of engineers and Lego enthusiasts 
              who wanted to make engineering education more accessible and engaging. 
              What started as a small YouTube channel has grown into a comprehensive 
              platform for learning, building, and competing.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 font-heading">Our Values</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <Card className="text-center">
                  <value.icon className="w-16 h-16 text-primary-red mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-3 font-heading">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
