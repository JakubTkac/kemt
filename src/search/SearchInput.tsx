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
    // Clear the previous debounce timer
    if (debounceTimer) {
      clearTimeout(debounceTimer)
    }
    // Set a new timer
    const timer = setTimeout(() => {
      // Update the URL; this will trigger a re-render of the dynamic search page.
      router.push(`/search?q=${encodeURIComponent(value)}`)
    }, 500) // 500ms debounce
    setDebounceTimer(timer)

    // Clear the timer on unmount
    return () => clearTimeout(timer)
  }, [value, router])

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        // If user presses Enter, immediately update URL.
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
