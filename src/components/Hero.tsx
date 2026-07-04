import BerlinLogo from "./BerlinLogo";
import LivePill from "./LivePill";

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
        <div className="mb-6 motion-safe:animate-blur-rise sm:mb-8">
          <BerlinLogo />
        </div>

        <h1 className="font-heading text-3xl font-bold leading-[1.05] tracking-[-0.025em] text-neutral-900 sm:text-5xl lg:text-6xl">
          <span className="block motion-safe:animate-blur-rise [animation-delay:170ms]">
            One Platform.
          </span>
          <span className="inline-block bg-gradient-to-r from-berlin-ink via-berlin-red-dark to-berlin-red bg-clip-text pb-[0.12em] text-transparent motion-safe:animate-blur-rise [animation-delay:340ms]">
            Every AI Application.
          </span>
        </h1>

        <p className="mt-6 max-w-2xl text-balance text-base leading-relaxed text-neutral-500 motion-safe:animate-blur-rise [animation-delay:520ms] sm:text-lg">
          The unified platform for Berlin Packaging&rsquo;s AI ecosystem.
        </p>

        <LivePill />
      </div>
    </section>
  );
}
