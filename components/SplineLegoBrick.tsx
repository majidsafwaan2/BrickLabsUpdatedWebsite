'use client'

import { Suspense, lazy, useState } from 'react'
import { motion } from 'framer-motion'

const Spline = lazy(() => import('@splinetool/react-spline'))

interface SplineLegoBrickProps {
  className?: string
}

export function SplineLegoBrick({ className }: SplineLegoBrickProps) {
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)

  // Spline scene URL - Replace with your actual Spline scene URL
  // For now, using a placeholder that will show loading state
  const SPLINE_SCENE_URL = process.env.NEXT_PUBLIC_SPLINE_SCENE_URL || ''

  const handleLoad = () => {
    setIsLoading(false)
  }

  const handleError = () => {
    setIsLoading(false)
    setHasError(true)
  }

  // If no Spline URL is provided, show a placeholder animation
  if (!SPLINE_SCENE_URL) {
    return (
      <div className={`relative w-full h-full ${className}`}>
        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-beige to-primary-sand">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <div className="grid grid-cols-3 gap-2 mb-4">
              {[...Array(9)].map((_, i) => (
                <motion.div
                  key={i}
                  className="w-12 h-6 bg-primary-red rounded-sm"
                  animate={{
                    y: [0, -10, 0],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    delay: i * 0.1,
                  }}
                />
              ))}
            </div>
            <p className="text-gray-600 font-medium">LEGO Brick Animation</p>
            <p className="text-sm text-gray-500 mt-2">Add your Spline scene URL to enable 3D animation</p>
          </motion.div>
        </div>
      </div>
    )
  }

  return (
    <div className={`relative w-full h-full ${className}`}>
      {isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary-beige to-primary-sand z-10"
        >
          <div className="flex flex-col items-center gap-4">
            <div className="w-16 h-16 border-4 border-primary-red border-t-transparent rounded-full animate-spin"></div>
            <p className="text-gray-600 font-medium">Loading 3D Animation...</p>
          </div>
        </motion.div>
      )}

      {hasError ? (
        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-beige to-primary-sand">
          <p className="text-gray-600">Animation unavailable</p>
        </div>
      ) : (
        <Suspense fallback={
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-beige to-primary-sand">
            <div className="w-16 h-16 border-4 border-primary-red border-t-transparent rounded-full animate-spin"></div>
          </div>
        }>
          <Spline
            scene={SPLINE_SCENE_URL}
            onLoad={handleLoad}
            onError={handleError}
            className="w-full h-full"
          />
        </Suspense>
      )}
    </div>
  )
}
