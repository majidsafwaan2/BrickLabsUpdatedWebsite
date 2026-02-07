'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { Card } from '@/components/ui/Card'

interface FAQItem {
  question: string
  answer: string
}

export default function FAQ() {
  const [openItems, setOpenItems] = useState<number[]>([])

  const toggleItem = (index: number) => {
    setOpenItems(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    )
  }

  const faqs: FAQItem[] = [
    { question: "How do I participate in competitions?", answer: "Visit the competition page, read the rules, and submit your entry through our online portal." },
    { question: "Do I need Lego Technic sets to participate?", answer: "While preferred, they're not mandatory. You can use any building materials." },
    { question: "How do I access the library articles?", answer: "The library is free to access. Browse by category or use the search function." }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2 font-heading">FAQ</h1>
        </div>
      </div>
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <Card key={index}>
              <button onClick={() => toggleItem(index)} className="w-full flex items-center justify-between text-left">
                <h3 className="text-lg font-semibold text-gray-900 pr-4 font-heading">{faq.question}</h3>
                {openItems.includes(index) ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
              </button>
              {openItems.includes(index) && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <p className="text-gray-600">{faq.answer}</p>
                </div>
              )}
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
