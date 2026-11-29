import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { comparisons } from '../../../data/comparisons'
import { siteMeta } from '../../../lib/seo'

export function generateStaticParams() {
  return comparisons.map((comparison) => ({ slug: comparison.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const item = comparisons.find((comparison) => comparison.slug === params.slug)

  if (!item) {
    return {
      title: 'Comparison not found — Sugandha Tech',
      robots: { index: false, follow: false }
    }
  }

  return {
    title: `${item.title} — Sugandha Tech`,
    description: item.description,
    alternates: { canonical: `${siteMeta().baseUrl}/comparisons/${item.slug}` }
  }
}

export default function ComparisonPage() {
  notFound()
}