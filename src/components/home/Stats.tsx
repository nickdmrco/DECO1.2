import { Counter, Reveal, Stagger, StaggerItem } from "@/components/motion";
import { audienceValue, differentiators } from "@/lib/site";

/* Credibility band. Navy carries its 15% share of the page here. */
export function Stats() {
  return (
    <section data-ground="void"
      className="relative overflow-hidden py-[var(--section-y)]"
      aria-labelledby="who-we-serve">
      <div className="px-[var(--gut)]">
        <dl className="grid gap-12 border-b border-line pb-16 sm:grid-cols-3">
          <Reveal className="border-l border-line pl-[clamp(1rem,1.6vw,1.375rem)]">
            <dt className="text-figure tabular text-blue">
              <Counter to={40} suffix="+" />
            </dt>
            <dd className="mt-4 text-body text-muted">
              Years focused only on security and life safety
            </dd>
          </Reveal>
          <Reveal delay={0.08} className="border-l border-line pl-[clamp(1rem,1.6vw,1.375rem)]">
            {/* Years are stated, not counted: a count-up spends a second
                displaying a year that isn't true. */}
            <dt className="text-figure tabular text-blue">
              2011
            </dt>
            <dd className="mt-4 text-body text-muted">
              The year DECO Ventures was founded
            </dd>
          </Reveal>
          <Reveal delay={0.16} className="border-l border-line pl-[clamp(1rem,1.6vw,1.375rem)]">
            <dt className="text-figure tabular text-blue">
              1981
            </dt>
            <dd className="mt-4 text-body text-muted">
              George founded Greater Alarm — the operating experience behind the advice
            </dd>
          </Reveal>
        </dl>

        <div className="mt-16 grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div>
            <Reveal>
              <h2 id="who-we-serve" className="label text-kelp">
                Who we serve
              </h2>
            </Reveal>
            <Stagger as="ul" className="mt-8 space-y-6" gap={0.08}>
              {audienceValue.map((item) => (
                <StaggerItem key={item.who} as="li">
                  <div className="border-l-2 border-line pl-5">
                    <p className="text-h3 text-surf">{item.who}</p>
                    <p className="mt-1.5 text-[0.9375rem] text-muted">{item.value}</p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>

          <div>
            <Reveal>
              <h2 className="label text-kelp">Why owners call us</h2>
            </Reveal>
            <Stagger as="ul" className="mt-8 space-y-4" gap={0.08}>
              {differentiators.map((line) => (
                <StaggerItem key={line} as="li">
                  <div className="flex gap-3 border-b border-line pb-4 text-[1.0625rem] text-surf">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-kelp"
                    />
                    {line}
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </div>
    </section>
  );
}
