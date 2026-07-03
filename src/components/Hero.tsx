import BerlinLogo from "./BerlinLogo";
import { tools } from "../config/tools";

export default function Hero() {
  return (
    <section className="flex flex-col items-center px-4 pt-10 text-center sm:pt-12 lg:pt-16">
      <div className="mx-auto flex max-w-4xl flex-col items-center motion-safe:animate-fade-up">
        <div className="mb-6 sm:mb-8">
          <BerlinLogo />
        </div>

        <h1 className="font-heading text-3xl font-bold leading-[1.05] tracking-[-0.025em] text-neutral-900 sm:text-5xl lg:text-6xl">
          One Platform.
          <br />
          <span className="bg-gradient-to-r from-berlin-ink via-berlin-red-dark to-berlin-red bg-clip-text text-transparent">
            Every AI Application.
          </span>
        </h1>

        <p className="mt-6 max-w-2xl text-balance text-base leading-relaxed text-neutral-500 sm:text-lg">
          The unified platform for Berlin Packaging&rsquo;s AI ecosystem.
        </p>

        <span className="mt-8 inline-flex items-center gap-2 rounded-full border border-neutral-200/70 bg-white/80 px-4 py-1.5 text-xs font-medium tracking-[0.02em] text-neutral-600 shadow-[0_1px_2px_rgba(15,15,15,0.04),0_8px_24px_-12px_rgba(228,0,43,0.18)] backdrop-blur-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-berlin-red" />
          {tools.length} Live AI Applications
        </span>
      </div>
    </section>
  );
}
