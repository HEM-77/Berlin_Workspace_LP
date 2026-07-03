interface BerlinLogoProps {
  className?: string;
}

/**
 * Berlin Packaging wordmark, recreated in CSS rather than a raster/SVG trace
 * so it stays pixel-crisp at every viewport from 320px to 1920px.
 */
export default function BerlinLogo({ className = "" }: BerlinLogoProps) {
  return (
    <div
      role="img"
      aria-label="Berlin Packaging logo"
      className={`inline-flex flex-col items-center gap-2 rounded-2xl bg-berlin-red px-6 py-4 ring-1 ring-black/5 ${className}`}
    >
      <span className="relative font-sans text-2xl font-black italic leading-none tracking-tight text-white sm:text-3xl lg:text-4xl">
        berlin
        <sup className="absolute -right-3 top-0 text-[0.6rem] font-normal not-italic">
          &reg;
        </sup>
      </span>
      <span className="rounded-sm bg-white px-2 py-0.5 text-[0.6rem] font-bold tracking-[0.25em] text-berlin-red sm:text-xs">
        PACKAGING
      </span>
    </div>
  );
}
