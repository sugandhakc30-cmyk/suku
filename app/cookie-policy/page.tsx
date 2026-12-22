import type { Metadata } from 'next'
import { siteMeta } from '../../lib/seo'

export const metadata: Metadata = {
  title: 'Cookie Policy — Sugandha Tech',
  description: 'Learn how cookies and similar technologies may be used on Sugandha Tech and how you can manage them.',
  alternates: { canonical: `${siteMeta().baseUrl}/cookie-policy` }
}

export default function CookiePolicy() {
  return (
    <article className="mx-auto max-w-3xl">
      <header className="mb-8 border-b border-neutral-200 pb-6">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">Sugandha Tech</p>
        <h1 className="mt-2 text-3xl font-bold text-neutral-900">Cookie Policy</h1>
        <p className="mt-3 text-sm text-neutral-500">Last updated: December 22, 2026</p>
        <p className="mt-4 leading-7 text-neutral-600">
          This policy describes cookies and similar technologies that may be used when you visit sugandhatech.in.net, including technologies operated by third-party service providers.
        </p>
      </header>

      <div className="space-y-8 leading-7 text-neutral-700">
        <section>
          <h2 className="text-xl font-semibold text-neutral-900">What are cookies?</h2>
          <p className="mt-2">
            Cookies are small text files that a website or service may store in your browser or on your device. Similar technologies, such as pixels or local storage, can help services remember a browser, measure activity, or support advertising.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-neutral-900">How cookies may be used</h2>
          <ul className="mt-2 list-disc space-y-2 pl-6">
            <li><strong>Site operation and security:</strong> to support reliable delivery and protect the website.</li>
            <li><strong>Measurement:</strong> where enabled, to understand traffic and how visitors use the site.</li>
            <li><strong>Advertising:</strong> Google AdSense and other advertising partners may use cookies to serve, personalize, or measure ads, subject to their own policies and your settings.</li>
            <li><strong>Affiliate referrals:</strong> retailers or affiliate partners may use technologies to attribute visits or qualifying purchases after you follow an affiliate link.</li>
          </ul>
          <p className="mt-2">
            The cookies used and their duration can vary by browser, service, and your settings. Third-party providers determine their own practices.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-neutral-900">Managing your choices</h2>
          <p className="mt-2">
            Most browsers let you review, block, or delete cookies through their privacy settings. Blocking some cookies may affect how third-party features or services work. To manage Google ad personalization, visit{' '}
            <a className="text-brand-600 underline" href="https://adssettings.google.com/" target="_blank" rel="noreferrer">Google Ads Settings</a>.
            You can also review advertising choices at{' '}
            <a className="text-brand-600 underline" href="https://www.aboutads.info/choices/" target="_blank" rel="noreferrer">aboutads.info</a>.
          </p>
          <p className="mt-2">
            Your browser settings apply to that browser and device. If you use another browser or device, you may need to set your preferences there as well.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-neutral-900">Third-party services</h2>
          <p className="mt-2">
            Ads, affiliate links, and external websites may be provided by third parties. When you interact with them, their cookies and privacy practices are governed by their own policies. For details about information handling on this website, see our <a className="text-brand-600 underline" href="/privacy-policy">Privacy Policy</a>.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-neutral-900">Changes and contact</h2>
          <p className="mt-2">
            We may revise this policy when our website or services change. The current version and its update date will appear on this page. Questions? Email <a className="text-brand-600 underline" href="mailto:sugandhakc30@gmail.com">sugandhakc30@gmail.com</a>.
          </p>
        </section>
      </div>
    </article>
  )
}