'use client'
import { useState, useEffect } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'

export default function SearchInput() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [value, setValue] = useState('')
  const [debounceTimer, setDebounceTimer] = useState<NodeJS.Timeout | null>(null)

  useEffect(() => {
    const q = searchParams.get('q') || ''
    setValue(q)
  }, [searchParams])

  useEffect(() => {
    if (debounceTimer) {
      clearTimeout(debounceTimer)
    }
    const timer = setTimeout(() => {
      router.push(`/search?q=${encodeURIComponent(value)}`)
    }, 500)
    setDebounceTimer(timer)

    return () => clearTimeout(timer)
  }, [value, router])

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        router.push(`/search?q=${encodeURIComponent(value)}`)
      }}
      className="flex"
    >
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Search..."
        className="border p-2 flex-grow text-black"
      />
      <button type="submit" className="bg-blue-500 text-white p-2">
        Search
      </button>
    </form>
  )
}
