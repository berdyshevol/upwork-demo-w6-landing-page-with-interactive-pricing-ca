import { CalendarDays, CreditCard, Users } from "lucide-react";

import { PricingCalculator } from "@/components/pricing-calculator";
import { features, testimonials } from "@/lib/content";
import { formatUSD, pricingTiers } from "@/lib/pricing";

const featureIcons = [Users, CalendarDays, CreditCard];

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <header className="border-b border-slate-100">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <a href="#" className="text-lg font-bold tracking-tight">
            Gym<span className="text-emerald-600">Stack</span>
          </a>
          <nav className="flex items-center gap-6 text-sm font-medium text-slate-600">
            <a href="#features" className="hover:text-slate-900">
              Features
            </a>
            <a href="#pricing" className="hover:text-slate-900">
              Pricing
            </a>
            <a
              href="#testimonials"
              className="hidden hover:text-slate-900 sm:block"
            >
              Customers
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="mx-auto max-w-6xl px-4 pb-16 pt-16 text-center sm:px-6 md:pb-24 md:pt-24">
          <p className="mb-4 inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-700">
            Built for multi-location gym operators
          </p>
          <h1 className="mx-auto max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
            Run every gym location on one platform
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600">
            GymStack unifies memberships, class scheduling, and billing across
            all your clubs — with volume pricing that rewards growth instead of
            punishing it.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="#pricing"
              className="rounded-lg bg-emerald-600 px-6 py-3 font-semibold text-white shadow-sm transition-colors hover:bg-emerald-700"
            >
              Calculate your price
            </a>
            <a
              href="#features"
              className="rounded-lg border border-slate-300 px-6 py-3 font-semibold text-slate-700 transition-colors hover:bg-slate-50"
            >
              See what&apos;s included
            </a>
          </div>
          <dl className="mx-auto mt-14 grid max-w-3xl grid-cols-1 gap-6 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
              <dt className="text-2xl font-extrabold text-slate-900">1–50</dt>
              <dd className="mt-1 text-sm text-slate-600">
                locations on a single account
              </dd>
            </div>
            <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
              <dt className="text-2xl font-extrabold text-slate-900">
                Up to 25%
              </dt>
              <dd className="mt-1 text-sm text-slate-600">
                automatic volume discount
              </dd>
            </div>
            <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
              <dt className="text-2xl font-extrabold text-slate-900">
                2 months
              </dt>
              <dd className="mt-1 text-sm text-slate-600">
                free with annual billing
              </dd>
            </div>
          </dl>
        </section>

        <section id="features" className="border-t border-slate-100 py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              Everything a gym chain runs on
            </h2>
            <p className="mt-3 max-w-2xl text-slate-600">
              Replace the patchwork of check-in apps, booking tools, and billing
              spreadsheets with one system that already knows all your
              locations.
            </p>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {features.map((feature, i) => {
                const Icon = featureIcons[i] ?? Users;
                return (
                  <article
                    key={feature.title}
                    data-testid="feature-card"
                    className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                  >
                    <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-semibold">{feature.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {feature.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="pricing" className="bg-slate-50 py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              Pricing that scales with your gym
            </h2>
            <p className="mt-3 max-w-2xl text-slate-600">
              Pick your number of locations and average member count — the
              price updates instantly. Volume discounts apply to your whole
              bill, automatically.
            </p>

            <PricingCalculator />

            <div className="mt-12">
              <h3 className="text-xl font-semibold">Volume discount tiers</h3>
              <p className="mt-1 text-sm text-slate-600">
                The same table our calculator uses — no hidden math.
              </p>
              <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200 bg-white">
                <table
                  data-testid="discount-table"
                  className="w-full min-w-[28rem] text-left text-sm"
                >
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                      <th scope="col" className="px-4 py-3 font-semibold">
                        Locations
                      </th>
                      <th scope="col" className="px-4 py-3 font-semibold">
                        Base price per location
                      </th>
                      <th scope="col" className="px-4 py-3 font-semibold">
                        Volume discount
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {pricingTiers.map((tier) => (
                      <tr
                        key={tier.minLocations}
                        className="border-b border-slate-100 last:border-b-0"
                      >
                        <td className="px-4 py-3 font-medium">
                          {tier.minLocations}–{tier.maxLocations}
                        </td>
                        <td className="px-4 py-3 text-slate-600">
                          {formatUSD(tier.pricePerLocation)}/mo
                        </td>
                        <td className="px-4 py-3 font-semibold text-emerald-700">
                          {tier.discountPercent > 0
                            ? `${tier.discountPercent}%`
                            : "—"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-xs text-slate-500">
                Base price covers locations with under 100 members. Add
                $30/location/mo for 100–300 members or $70/location/mo for 300+
                members. Annual billing gets 2 months free on top of any volume
                discount.
              </p>
            </div>
          </div>
        </section>

        <section id="testimonials" className="py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              Operators who made the switch
            </h2>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {testimonials.map((t) => (
                <figure
                  key={t.name}
                  data-testid="testimonial-card"
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <blockquote className="text-sm leading-relaxed text-slate-700">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-4 border-t border-slate-100 pt-4">
                    <div className="font-semibold">{t.name}</div>
                    <div className="text-sm text-slate-500">{t.gym}</div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-100 bg-slate-50">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-8 text-sm text-slate-500 sm:flex-row sm:px-6">
          <p>
            <span className="font-semibold text-slate-700">GymStack</span> ·
            demo prototype — pricing shown is illustrative.
          </p>
          <p>Built with Next.js, Tailwind CSS, and shadcn/ui.</p>
        </div>
      </footer>
    </div>
  );
}
