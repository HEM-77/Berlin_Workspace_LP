import BerlinLogo from "./BerlinLogo";
import { tools } from "../config/tools";

export default function Hero() {
  return (
    <section className="relative isolate flex flex-col items-center px-4 pt-10 text-center sm:pt-12 lg:pt-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 flex justify-center"
      >
        <div className="hero-stage-light h-[600px] w-[980px] max-w-none -translate-y-28 rounded-[50%] blur-[70px] motion-safe:animate-breathe" />
      </div>

      <div className="mx-auto flex max-w-4xl flex-col items-center">
        <div className="mb-6 motion-safe:animate-fade-up sm:mb-8">
          <BerlinLogo />
        </div>

        <h1 className="font-heading text-3xl font-bold leading-[1.05] tracking-[-0.025em] text-neutral-900 sm:text-5xl lg:text-6xl">
          <span className="block motion-safe:animate-fade-up [animation-delay:90ms]">
            One Platform.
          </span>
          <span className="inline-block bg-gradient-to-r from-berlin-ink via-berlin-red-dark to-berlin-red bg-clip-text pb-[0.12em] text-transparent motion-safe:animate-clip-reveal [animation-delay:220ms]">
            Every AI Application.
          </span>
        </h1>

        <p className="mt-6 max-w-2xl text-balance text-base leading-relaxed text-neutral-500 motion-safe:animate-fade-up [animation-delay:330ms] sm:text-lg">
          The unified platform for Berlin Packaging&rsquo;s AI ecosystem.
        </p>

        <span className="mt-8 inline-flex items-center gap-2 rounded-full border border-neutral-200/70 bg-white/80 px-4 py-1.5 text-xs font-medium tracking-[0.02em] text-neutral-600 shadow-[0_1px_2px_rgba(15,15,15,0.04),0_8px_24px_-12px_rgba(228,0,43,0.18)] backdrop-blur-sm motion-safe:animate-fade-up [animation-delay:440ms]">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full rounded-full bg-berlin-red opacity-60 motion-safe:animate-live-ping" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-berlin-red" />
          </span>
          {tools.length} Live AI Applications
        </span>
      </div>
    </section>
  );
}
