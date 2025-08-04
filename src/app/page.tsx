'use client'

import { useEffect, useState } from 'react'
import { useRuntimeConfig } from '../lib/useRuntimeConfig'

export default function Home() {
  const [message, setMessage] = useState<string>('Loading...')
  const { config, loading } = useRuntimeConfig()

  useEffect(() => {
    if (loading || !config) return

    fetch(`${config.backendUrl}/api/hello`)
      .then((res) => res.json())
      .then((data) => setMessage(data.message))
      .catch(() => setMessage('Hello World! (Backend unavailable)'))
  }, [config, loading])

  if (loading) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center p-24">
        <h1 className="text-4xl font-bold text-blue-600">Hello World!</h1>
        <p className="mt-4 text-gray-600">Loading...</p>
      </main>
    )
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <h1 className="text-4xl font-bold text-blue-600">Hello World!</h1>
      <p className="mt-4 text-lg text-gray-700">{message}</p>
    </main>
  )
}
