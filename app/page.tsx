'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { BookOpen, Trophy, Heart, Users } from 'lucide-react'
import { SplineLegoBrick } from '@/components/SplineLegoBrick'
import { ScrollReveal } from '@/components/ScrollReveal'
import { Card } from '@/components/ui/Card'

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section with 3D Animation */}
      <section className="relative bg-gradient-to-br from-primary-beige to-primary-sand py-20 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="z-10 text-center lg:text-left"
            >
              <div className="w-24 h-24 mx-auto lg:mx-0 mb-8 rounded-full overflow-hidden border-4 border-primary-red flex items-center justify-center bg-primary-beige">
                <div className="w-16 h-8 bg-primary-red rounded-sm"></div>
              </div>
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6 font-heading">
                Welcome to <span className="text-gradient">BrickLabs</span>
              </h1>
              <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto lg:mx-0">
                Build, learn, and compete with the ultimate Lego Technic community. 
                Discover engineering principles through hands-on building.
              </p>
              <div className="flex gap-4 justify-center lg:justify-start">
                <Link href="/library" className="btn-primary">
                  Explore Library
                </Link>
                <Link href="/competition" className="btn-secondary">
                  Join Competition
                </Link>
              </div>
            </motion.div>
            
            {/* Right: 3D Animation */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative h-[400px] lg:h-[600px]"
            >
              <SplineLegoBrick className="w-full h-full" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16 font-heading">What We Offer</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: BookOpen, title: 'Build Library', desc: '1000+ detailed guides with engineering principles' },
              { icon: Trophy, title: 'Competitions', desc: '"Build Your Dreams" online competitions with prizes' },
              { icon: Heart, title: 'Charity', desc: 'Supporting STEM education through Lego donations' },
              { icon: Users, title: 'Community', desc: 'Connect with fellow builders and creators' }
            ].map((feature, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <Card className="text-center">
                  <feature.icon className="w-12 h-12 text-primary-red mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2 font-heading">{feature.title}</h3>
                  <p className="text-gray-600">{feature.desc}</p>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Content */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16 font-heading">Featured Content</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Gearbox Mechanisms', desc: 'Learn about different gear ratios and mechanical advantage', link: '/library/basic-gearbox-3-speeds' },
              { title: 'Pneumatic Systems', desc: 'Explore air pressure and fluid dynamics', link: '/library/pneumatic-excavator-arm' },
              { title: 'Motor Control', desc: 'Master electronic motor programming', link: '/library/differential-drive-robot' }
            ].map((item, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <Card>
                  <div className="w-full h-48 bg-gradient-to-br from-gray-300 to-gray-400 rounded-lg mb-4 flex items-center justify-center">
                    <BookOpen className="w-12 h-12 text-gray-500" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 font-heading">{item.title}</h3>
                  <p className="text-gray-600 mb-4">{item.desc}</p>
                  <Link href={item.link} className="text-primary-red font-semibold hover:underline">
                    Read More →
                  </Link>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Social Media Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-8 font-heading">Follow Our Journey</h2>
          <p className="text-xl text-gray-600 mb-12">Check us out on TikTok</p>
          <div className="flex justify-center gap-8">
            <a href="https://www.tiktok.com/@bricklabclips" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-gray-600 hover:text-primary-red transition-colors">
              <span className="w-8 h-8 flex items-center justify-center rounded-full bg-black">
                <span className="text-white text-xl font-bold">T</span>
              </span>
              <span>TikTok</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
