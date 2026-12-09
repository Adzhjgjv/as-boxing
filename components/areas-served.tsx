import Link from 'next/link'

import { areaPageLinks } from '@/lib/local-seo'

export function AreasServed() {
  return (
    <section id="areas" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="text-primary font-semibold uppercase tracking-[0.3em] text-sm">
            Local
          </span>
          <h2
            className="text-4xl sm:text-5xl font-bold uppercase tracking-tight mt-4 mb-6"
            style={{ fontFamily: 'var(--font-oswald), sans-serif' }}
          >
            Areas We Serve
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Personal training for clients from Bexley, Belvedere and Erith. Sessions are booked by appointment.
          </p>
        </div>
        <ul className="mt-10 grid gap-4 sm:grid-cols-3">
          {areaPageLinks.map((link) => (
            <li key={link.href} className="border border-border bg-card p-6">
              <Link
                href={link.href}
                className="text-xl font-bold uppercase tracking-tight hover:text-primary"
                style={{ fontFamily: 'var(--font-oswald), sans-serif' }}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
