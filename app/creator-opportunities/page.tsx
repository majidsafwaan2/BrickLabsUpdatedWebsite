'use client'

import { Users, Gift, DollarSign, TrendingUp } from 'lucide-react'
import { Card } from '@/components/ui/Card'

export default function CreatorOpportunities() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-purple-600 to-purple-700 text-white">
        <div className="container mx-auto px-4 py-16 text-center">
          <Users className="w-20 h-20 mx-auto mb-6" />
          <h1 className="text-5xl font-bold mb-4 font-heading">Creator Opportunities</h1>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join our creator network and get access to free Lego Technic sets, 
            paid collaborations, and a growing community.
          </p>
        </div>
      </div>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 font-heading">What You Get</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Gift, title: 'Free Sets', desc: 'Latest Technic sets' },
              { icon: DollarSign, title: 'Paid Work', desc: 'Sponsored content' },
              { icon: TrendingUp, title: 'Growth', desc: 'Exposure & community' },
              { icon: Users, title: 'Community', desc: 'Exclusive access' }
            ].map((item, i) => (
              <Card key={i} className="text-center">
                <item.icon className="w-16 h-16 text-purple-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-3 font-heading">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
