import type { Metadata } from 'next'
import { siteMeta } from '../../lib/seo'

export const metadata: Metadata = {
  title: 'Terms of Service — Sugandha Tech',
  description: 'Read the terms that apply when you access and use the Sugandha Tech website.',
  alternates: { canonical: `${siteMeta().baseUrl}/terms` }
}

export default function Terms() {
  return (
    <article className="mx-auto max-w-3xl">
      <header className="mb-8 border-b border-neutral-200 pb-6">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">Sugandha Tech</p>
        <h1 className="mt-2 text-3xl font-bold text-neutral-900">Terms of Service</h1>
        <p className="mt-3 text-sm text-neutral-500">Last updated: December 22, 2026</p>
        <p className="mt-4 leading-7 text-neutral-600">
          These terms apply to your access to and use of sugandhatech.in.net. By using the website, you agree to these terms. If you do not agree, please do not use the site.
        </p>
      </header>

      <div className="space-y-8 leading-7 text-neutral-700">
        <section>
          <h2 className="text-xl font-semibold text-neutral-900">Using the website</h2>
          <p className="mt-2">
            You may use this website for lawful, personal, and informational purposes. You agree not to misuse the site, interfere with its operation or security, attempt unauthorized access, or use its content in a way that violates applicable law or another party&apos;s rights.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-neutral-900">Content and product information</h2>
          <p className="mt-2">
            Articles, reviews, comparisons, and buying guides are provided for general informational purposes; they are not a guarantee or a substitute for advice specific to your circumstances. Product features, prices, availability, and specifications can change. Confirm current details with the manufacturer or seller before making a purchase.
          </p>
          <p className="mt-2">
            We aim to make our content useful and accurate, but we do not warrant that all information will always be complete, current, or error-free. Unless an article specifically says otherwise, do not assume that a product has been physically tested by us.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-neutral-900">Affiliate links and advertising</h2>
          <p className="mt-2">
            Some pages contain affiliate links or advertising. We may earn a commission if you make a qualifying purchase through an affiliate link, at no additional cost to you. A retailer or advertising provider may apply its own terms and privacy practices when you visit its site. See our <a className="text-brand-600 underline" href="/affiliate-disclosure">Affiliate Disclosure</a> for details.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-neutral-900">Intellectual property</h2>
          <p className="mt-2">
            Unless otherwise noted, the original text, branding, and other materials on this website belong to Sugandha Tech or are used with permission. You may view and share links to our pages for personal, non-commercial purposes. Reproducing or distributing site content beyond what applicable law permits requires prior written permission from the relevant rights holder.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-neutral-900">Third-party websites</h2>
          <p className="mt-2">
            This website may link to third-party websites for convenience. We do not control and are not responsible for their content, availability, terms, or privacy practices. Visiting a third-party site is at your discretion and subject to that site&apos;s terms.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-neutral-900">Availability and liability</h2>
          <p className="mt-2">
            We may change, suspend, or discontinue any part of the website without notice. To the extent permitted by applicable law, Sugandha Tech is not liable for losses arising from your use of, or inability to use, this website or from reliance on its content. Nothing in these terms excludes liability that cannot legally be excluded.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-neutral-900">Changes to these terms</h2>
          <p className="mt-2">
            We may update these terms from time to time. Changes will be posted on this page with a revised update date. Your continued use of the website after changes are posted means you accept the updated terms.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-neutral-900">Contact</h2>
          <p className="mt-2">
            Questions about these terms? Email <a className="text-brand-600 underline" href="mailto:sugandhakc30@gmail.com">sugandhakc30@gmail.com</a>.
          </p>
        </section>
      </div>
    </article>
  )
}