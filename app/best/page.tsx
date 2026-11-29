import Link from 'next/link'
import type { Metadata } from 'next'
import { siteMeta } from '../../lib/seo'

export const metadata: Metadata = {
  title: 'Best Picks — Sugandha Tech',
  description: 'Curated best-of lists and buying recommendations for gaming laptops, monitors, GPUs and more.',
  alternates: { canonical: `${siteMeta().baseUrl}/best` }
}

export default function BestIndex() {
  const picks = [
    { href: '/reviews/hp-omen-rtx-5070-gaming-laptop-review', title: 'Gaming Laptop Review' },
    { href: '/guides/gaming-laptop-buying-guide', title: 'Gaming Laptop Buying Guide' },
    { href: '/reviews/best-gaming-laptop', title: 'Gaming Laptop Buying Considerations' },
    { href: '/reviews/best-laptop-for-students-2026', title: 'Best Laptops for Students' },
    { href: '/categories/laptops', title: 'Laptop Category' },
    { href: '/categories/gaming-accessories', title: 'Gaming Accessories' }
  ]
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Our Best Picks</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {picks.map(p => (
          <Link key={p.href} href={p.href} className="border rounded p-4 bg-white">
            <h3 className="font-semibold">{p.title}</h3>
            <p className="text-sm text-gray-600 mt-1">Buying guide and recommended products.</p>
          </Link>
        ))}
      </div>
    </div>
  )
}