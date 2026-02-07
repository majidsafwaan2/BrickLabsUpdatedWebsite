'use client'

import { useParams, notFound } from 'next/navigation'
import { libraryData } from '@/data/libraryData'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'

export default function LibraryArticlePage() {
  const { slug } = useParams() as { slug: string }
  const article = libraryData.find(a => a.slug === slug)

  if (!article) return notFound()

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2 font-heading">{article.title}</h1>
          <div className="flex gap-4 text-sm text-gray-500 mb-4 flex-wrap">
            <span className="px-3 py-1 bg-primary-red/10 text-primary-red rounded-full">{article.category}</span>
            <span>{article.difficulty}</span>
            <span>{article.estimatedTime}</span>
            <span>Age {article.ageRange}+</span>
          </div>
          <p className="text-gray-700 mb-6 text-lg">{article.description}</p>
          
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <Card>
              <h2 className="text-xl font-semibold mb-4 font-heading">Parts List</h2>
              <ul className="list-disc ml-6 text-gray-700 space-y-1">
                {article.partsList.map((part, i) => (
                  <li key={i}>{part}</li>
                ))}
              </ul>
            </Card>

            <Card>
              <h2 className="text-xl font-semibold mb-4 font-heading">Engineering Principles</h2>
              <ul className="list-disc ml-6 text-gray-700 space-y-1">
                {article.engineeringPrinciples.map((p, i) => (
                  <li key={i}>{p}</li>
                ))}
              </ul>
            </Card>
          </div>

          <Card className="mb-6">
            <h2 className="text-xl font-semibold mb-4 font-heading">External Resources</h2>
            <div className="space-y-2">
              {article.externalLinks.tutorials.map((url, i) => (
                <a key={i} href={url} target="_blank" rel="noopener noreferrer" className="block text-primary-red hover:underline">
                  📚 Tutorial {i + 1}
                </a>
              ))}
              {article.externalLinks.wikipedia.map((url, i) => (
                <a key={i} href={url} target="_blank" rel="noopener noreferrer" className="block text-primary-red hover:underline">
                  📖 Wikipedia Article {i + 1}
                </a>
              ))}
              {article.externalLinks.youtube.map((url, i) => (
                <a key={i} href={url} target="_blank" rel="noopener noreferrer" className="block text-primary-red hover:underline">
                  🎥 YouTube Tutorial {i + 1}
                </a>
              ))}
            </div>
          </Card>

          <Link href="/library">
            <Button variant="secondary">← Back to Library</Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
