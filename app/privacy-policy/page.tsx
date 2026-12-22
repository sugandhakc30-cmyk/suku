import type { Metadata } from 'next'
import { siteMeta } from '../../lib/seo'

export const metadata: Metadata = {
  title: 'Privacy Policy — Sugandha Tech',
  description: 'Learn what information Sugandha Tech and its service providers may collect, how it is used, and the choices available to you.',
  alternates: { canonical: `${siteMeta().baseUrl}/privacy-policy` }
}

export default function PrivacyPolicy() {
  return (
    <article className="mx-auto max-w-3xl">
      <header className="mb-8 border-b border-neutral-200 pb-6">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">Sugandha Tech</p>
        <h1 className="mt-2 text-3xl font-bold text-neutral-900">Privacy Policy</h1>
        <p className="mt-3 text-sm text-neutral-500">Last updated: December 22, 2026</p>
        <p className="mt-4 leading-7 text-neutral-600">
          This policy explains how Sugandha Tech handles information when you visit sugandhatech.in.net or contact us. Third-party services linked to or used by this website may have their own privacy practices.
        </p>
      </header>

      <div className="space-y-8 leading-7 text-neutral-700">
        <section>
          <h2 className="text-xl font-semibold text-neutral-900">Information we may collect</h2>
          <p className="mt-2">
            If you contact us, we receive the information you choose to include, such as your name, email address, and message. Our hosting provider and other technical service providers may process basic connection information—such as IP address, browser, device, and requested pages—to deliver, secure, and maintain the website.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-neutral-900">How information is used</h2>
          <ul className="mt-2 list-disc space-y-2 pl-6">
            <li>To operate, maintain, and protect the website.</li>
            <li>To respond to questions and other messages you send us.</li>
            <li>To understand site usage where analytics or measurement tools are enabled.</li>
            <li>To support advertising and affiliate links described below.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-neutral-900">Cookies, advertising, and affiliate links</h2>
          <p className="mt-2">
            Sugandha Tech may display advertising through Google AdSense. Google and other advertising partners may use cookies or similar technologies to serve or measure ads, subject to their own policies and your settings. You can review or change Google&apos;s ad personalization settings at{' '}
            <a className="text-brand-600 underline" href="https://adssettings.google.com/" target="_blank" rel="noreferrer">Google Ads Settings</a>.
            For more information about interest-based advertising choices, visit{' '}
            <a className="text-brand-600 underline" href="https://www.aboutads.info/choices/" target="_blank" rel="noreferrer">aboutads.info</a>.
          </p>
          <p className="mt-2">
            Some links are affiliate links. If you follow one, the retailer or affiliate partner may use cookies or similar methods to attribute a purchase. Any resulting commission does not increase your purchase price.
          </p>
          <p className="mt-2">
            See our <a className="text-brand-600 underline" href="/cookie-policy">Cookie Policy</a> and <a className="text-brand-600 underline" href="/affiliate-disclosure">Affiliate Disclosure</a> for more information.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-neutral-900">When information may be shared</h2>
          <p className="mt-2">
            Information may be processed by providers that help host, secure, measure, or support the website, and by advertising or affiliate partners when you interact with their services. We may also disclose information when required by law or when reasonably necessary to protect the website, its visitors, or our rights. Those third parties handle information under their own policies.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-neutral-900">Your choices and data requests</h2>
          <p className="mt-2">
            You can manage or delete cookies through your browser settings and use the advertising controls linked above. If you have contacted us and want to ask about, correct, or delete information in your message, email us. We will review requests subject to applicable law and any records we are required to retain.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-neutral-900">Children&apos;s privacy</h2>
          <p className="mt-2">
            This website is intended for a general audience and is not directed to children under 13. We do not knowingly seek to collect personal information from children under 13. If you believe a child has sent us personal information, please contact us so we can review the request.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-neutral-900">Changes to this policy</h2>
          <p className="mt-2">
            We may update this policy as the website or its services change. The revised version will be posted on this page with an updated date.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-neutral-900">Contact</h2>
          <p className="mt-2">
            Questions or privacy requests? Email <a className="text-brand-600 underline" href="mailto:sugandhakc30@gmail.com">sugandhakc30@gmail.com</a>.
          </p>
        </section>
      </div>
    </article>
  )
}