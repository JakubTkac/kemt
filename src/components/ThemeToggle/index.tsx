// 'use client'
//
// import React from 'react'
// import { useTheme } from '@/providers/Theme'
// import { Moon, Sun } from 'lucide-react'
//
// export const ThemeToggle: React.FC = () => {
//   const { theme, setTheme } = useTheme()
//
//   return (
//     <button
//       onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
//       className="fixed bottom-4 right-4 z-50 w-10 h-10 rounded-full bg-foreground text-background flex items-center justify-center shadow-lg hover:opacity-80 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
//       aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
//     >
//       {theme === 'dark' ? (
//         <Sun className="w-5 h-5" aria-hidden="true" />
//       ) : (
//         <Moon className="w-5 h-5" aria-hidden="true" />
//       )}
//     </button>
//   )
// }
