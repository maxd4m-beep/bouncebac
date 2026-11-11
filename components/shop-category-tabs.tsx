'use client'

import { useEffect, useState } from 'react'

const categories = [
  { id: 'training', label: 'Training & nutrition' },
  { id: 'merchandise', label: 'Clothing & accessories' },
]

export function ShopCategoryTabs() {
  const [activeCategory, setActiveCategory] = useState('training')

  useEffect(() => {
    function syncFromHash() {
      const hash = window.location.hash.slice(1)
      if (categories.some(({ id }) => id === hash)) setActiveCategory(hash)
    }

    syncFromHash()
    window.addEventListener('hashchange', syncFromHash)
    return () => window.removeEventListener('hashchange', syncFromHash)
  }, [])

  return (
    <nav aria-label="Shop categories" className="sticky top-[88px] z-40 -mx-5 mb-8 border-y border-border/70 bg-background/90 px-5 py-3 backdrop-blur-xl sm:-mx-6 sm:px-6 lg:top-[96px]">
      <div className="mx-auto flex max-w-6xl gap-2">
        {categories.map(({ id, label }) => {
          const active = activeCategory === id
          return (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active ? 'location' : undefined}
              onClick={() => setActiveCategory(id)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-200 sm:px-5 ${active ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:bg-card hover:text-foreground'}`}
            >
              {label}
            </a>
          )
        })}
      </div>
    </nav>
  )
}
