"use client";

import { useState } from "react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import {
  MAX_LOCATIONS,
  MIN_LOCATIONS,
  calculateQuote,
  formatUSD,
  memberBands,
} from "@/lib/pricing";
import { cn } from "@/lib/utils";

type Billing = "monthly" | "annual";

export function PricingCalculator() {
  const [locations, setLocations] = useState(3);
  const [bandId, setBandId] = useState(memberBands[1].id);
  const [billing, setBilling] = useState<Billing>("monthly");

  const band = memberBands.find((b) => b.id === bandId) ?? memberBands[0];
  const quote = calculateQuote(locations, band);
  const headline =
    billing === "monthly" ? quote.netMonthly : quote.annualEffectiveMonthly;

  return (
    <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
      <div className="grid gap-10 md:grid-cols-2">
        <div className="space-y-8">
          <div>
            <div className="mb-3 flex items-baseline justify-between gap-4">
              <span className="text-sm font-semibold text-slate-700">
                Number of gym locations
              </span>
              <span className="whitespace-nowrap text-sm text-slate-500">
                <span
                  data-testid="locations-value"
                  className="text-base font-bold text-slate-900"
                >
                  {locations}
                </span>{" "}
                {locations === 1 ? "location" : "locations"}
              </span>
            </div>
            <Slider
              value={[locations]}
              onValueChange={(value) => setLocations(value[0] ?? MIN_LOCATIONS)}
              min={MIN_LOCATIONS}
              max={MAX_LOCATIONS}
              step={1}
              thumbLabel="Number of gym locations"
            />
            <div className="mt-2 flex justify-between text-xs text-slate-400">
              <span>{MIN_LOCATIONS}</span>
              <span>{MAX_LOCATIONS}</span>
            </div>
          </div>

          <div>
            <label
              htmlFor="members-band"
              className="mb-3 block text-sm font-semibold text-slate-700"
            >
              Members per location
            </label>
            <Select value={bandId} onValueChange={setBandId}>
              <SelectTrigger id="members-band" aria-label="Members per location">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {memberBands.map((b) => (
                  <SelectItem key={b.id} value={b.id}>
                    {b.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <span className="mb-3 block text-sm font-semibold text-slate-700">
              Billing period
            </span>
            <div className="inline-flex rounded-full bg-slate-100 p-1">
              <button
                type="button"
                aria-pressed={billing === "monthly"}
                onClick={() => setBilling("monthly")}
                className={cn(
                  "rounded-full px-5 py-1.5 text-sm font-semibold transition-colors",
                  billing === "monthly"
                    ? "bg-white text-slate-900 shadow"
                    : "text-slate-500 hover:text-slate-900"
                )}
              >
                Monthly
              </button>
              <button
                type="button"
                aria-pressed={billing === "annual"}
                onClick={() => setBilling("annual")}
                className={cn(
                  "rounded-full px-5 py-1.5 text-sm font-semibold transition-colors",
                  billing === "annual"
                    ? "bg-white text-slate-900 shadow"
                    : "text-slate-500 hover:text-slate-900"
                )}
              >
                Annual
              </button>
            </div>
            <p className="mt-2 text-xs text-slate-500">
              Annual billing gets you 2 months free.
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-center rounded-xl bg-slate-900 p-6 text-white md:p-8">
          <p className="text-sm font-medium text-slate-300">
            Your estimated price
          </p>
          <p className="mt-2 flex items-baseline gap-1">
            <span
              data-testid="price-value"
              className="text-5xl font-extrabold tracking-tight"
            >
              {formatUSD(headline)}
            </span>
            <span className="text-lg text-slate-300">/mo</span>
          </p>
          {billing === "annual" ? (
            <p data-testid="annual-note" className="mt-2 text-sm text-emerald-300">
              Billed annually at {formatUSD(quote.annualTotal)} — 2 months free
              compared to monthly billing.
            </p>
          ) : (
            <p className="mt-2 text-sm text-slate-300">
              Billed monthly. Switch to annual billing to get 2 months free.
            </p>
          )}
          <dl className="mt-6 space-y-3 border-t border-slate-700 pt-6 text-sm">
            <div className="flex items-baseline justify-between">
              <dt className="text-slate-300">Price per location</dt>
              <dd className="font-semibold">
                <span data-testid="per-location-value">
                  {formatUSD(quote.perLocation)}
                </span>
                /mo
              </dd>
            </div>
            <div className="flex items-baseline justify-between">
              <dt className="text-slate-300">Volume discount</dt>
              <dd className="font-semibold">
                <span data-testid="discount-value">
                  {quote.discountPercent}%
                </span>
              </dd>
            </div>
            <div className="flex items-baseline justify-between">
              <dt className="text-slate-300">Volume savings</dt>
              <dd className="font-semibold">
                {formatUSD(quote.grossMonthly - quote.netMonthly)}/mo
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
