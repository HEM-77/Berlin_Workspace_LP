export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-neutral-200/50 bg-neutral-50">
      <div
        aria-hidden="true"
        className="footer-accent-line pointer-events-none absolute inset-x-0 top-0 h-px"
      />
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 py-10 text-center sm:flex-row sm:justify-between sm:gap-0 sm:py-9 sm:text-left">
        <div className="flex flex-col items-center gap-1 sm:items-start">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-berlin-red" />
            <span className="font-heading text-sm font-semibold tracking-tight text-neutral-700">
              Berlin AI Workspace
            </span>
          </div>
          <span className="text-xs text-neutral-500">
            Secure platform for Berlin Packaging&rsquo;s AI ecosystem
          </span>
        </div>
        <p className="text-xs text-neutral-500">
          &copy; {year} Berlin Packaging. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
