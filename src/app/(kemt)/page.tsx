import type { Metadata } from 'next'
import React from 'react'
import Link from 'next/link'

export const dynamic = 'force-dynamic'
export const revalidate = 600

export function generateMetadata(): Metadata {
  return {
    title: 'KEMT TUKE | Homepage',
    description: 'Welcome homepage of KEMT TUKE.',
  }
}

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-5xl font-bold text-yellow-600">Welcome to KEMT TUKE</h1>
      <p className="mt-4 text-lg text-gray-700">HOMEPAGE</p>
    </div>
  )
}
