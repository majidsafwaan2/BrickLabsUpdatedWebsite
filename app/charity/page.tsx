'use client'

import { Heart } from 'lucide-react'

export default function Charity() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-green-600 to-green-700 text-white">
        <div className="container mx-auto px-4 py-16 text-center">
          <Heart className="w-20 h-20 mx-auto mb-6" />
          <h1 className="text-5xl font-bold mb-4 font-heading">Charitable Initiatives</h1>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Supporting STEM education and inspiring the next generation of engineers 
            through Lego Technic donations and educational programs.
          </p>
        </div>
      </div>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6 font-heading">Our Mission</h2>
            <p className="text-lg text-gray-600 mb-8">
              At BrickLabs, we believe that every child deserves access to quality STEM education.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
