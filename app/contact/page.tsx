'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2 font-heading">Contact Us</h1>
          <p className="text-gray-600">We&apos;d love to hear from you!</p>
        </div>
      </div>
      <div className="container mx-auto px-4 py-12 max-w-xl">
        <Card>
          {submitted ? (
            <div className="text-center">
              <h2 className="text-2xl font-bold mb-4 font-heading">Thank you!</h2>
              <p className="text-gray-600 mb-4">Your message has been sent. We&apos;ll get back to you soon.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <Input label="Name *" required value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} />
              <Input type="email" label="Email *" required value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} />
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Message *</label>
                <textarea required rows={5} className="input-field" value={form.message} onChange={(e) => setForm({...form, message: e.target.value})} />
              </div>
              <Button type="submit" className="w-full">Send Message</Button>
            </form>
          )}
        </Card>
      </div>
    </div>
  )
}
