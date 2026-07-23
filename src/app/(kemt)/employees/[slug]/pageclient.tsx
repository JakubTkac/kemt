// app/employees/[slug]/pageClient.tsx
'use client'
import { useHeaderTheme } from '@/providers/HeaderTheme'
import React, { useEffect } from 'react'

const EmployeePageClient: React.FC = () => {
  // For example, you might want a different header theme for employees:
  const { setHeaderTheme } = useHeaderTheme()
  useEffect(() => {
    setHeaderTheme('dark') // or 'light', as needed
  }, [setHeaderTheme])
  return <></>
}

export default EmployeePageClient
