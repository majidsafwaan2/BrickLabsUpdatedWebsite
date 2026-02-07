'use client'

import { DollarSign } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'

export default function Sponsorship() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-primary-red to-primary-red-dark text-white">
        <div className="container mx-auto px-4 py-16 text-center">
          <DollarSign className="w-20 h-20 mx-auto mb-6" />
          <h1 className="text-5xl font-bold mb-4 font-heading">Sponsorship Opportunities</h1>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Partner with BrickLabs to reach our engaged community of Lego Technic enthusiasts.
          </p>
        </div>
      </div>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <Card>
              <h2 className="text-2xl font-bold mb-8 font-heading">Get In Touch</h2>
              <form className="space-y-6">
                <Input label="Full Name *" required />
                <Input type="email" label="Email Address *" required />
                <Input label="Company *" required />
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Message *</label>
                  <textarea required rows={5} className="input-field" />
                </div>
                <Button type="submit" className="w-full">Send Message</Button>
              </form>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
