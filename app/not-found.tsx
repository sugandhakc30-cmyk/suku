import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Page Not Found — Sugandha Tech',
  robots: {
    index: false,
    follow: false
  }
}

export default function NotFound() {
  return (
    <article>
      <h1 className="text-3xl font-bold">Page not found</h1>
      <p className="mt-3 text-gray-700">
        The requested page does not exist. Use the navigation to continue browsing.
      </p>
    </article>
  )
}
