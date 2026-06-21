import Link from "next/link";

function YouTubeMark() {
  return (
    <span className="flex items-center gap-2">
      <svg width="28" height="20" viewBox="0 0 28 20" aria-hidden="true">
        <rect width="28" height="20" rx="5.5" fill="#FF0000" />
        <path d="M11.2 6L18 10L11.2 14V6Z" fill="#fff" />
      </svg>
      <span className="text-[18px] font-bold tracking-tight text-ink">YouTube</span>
    </span>
  );
}

function TcsMark() {
  return (
    <span className="flex items-center gap-2.5">
      <span className="text-[21px] font-extrabold lowercase tracking-tight text-ink">tcs</span>
      <span className="hidden leading-[1.05] sm:block" aria-hidden="true">
        <span className="block text-[7.5px] font-semibold uppercase tracking-[0.14em] text-muted">Tata</span>
        <span className="block text-[7.5px] font-semibold uppercase tracking-[0.14em] text-muted">Consultancy</span>
        <span className="block text-[7.5px] font-semibold uppercase tracking-[0.14em] text-muted">Services</span>
      </span>
    </span>
  );
}

export function TopBar() {
  return (
    <header className="sticky top-0 z-30 hairline-b bg-ground/90 backdrop-blur">
      <div className="mx-auto flex max-w-(--shell-max) items-center justify-between px-7 py-3">
        <Link href="/" className="flex items-center gap-4">
          <TcsMark />
          <span className="h-6 w-px bg-hairline-strong" aria-hidden="true" />
          <YouTubeMark />
          <span className="ml-1.5 hidden rounded-pill bg-blue-pale px-2.5 py-1 text-[11px] font-semibold text-blue sm:inline-block">
            Recovery Room
          </span>
        </Link>
        <p className="hidden font-mono text-[11.5px] tracking-tight text-faint md:block">
          Technical Service Delivery · synthetic prototype · runs offline
        </p>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mx-auto mt-12 max-w-(--shell-max) px-7 pb-14">
      <div className="hairline-b" />
      <div className="flex flex-col gap-2.5 pt-5 md:flex-row md:items-center md:justify-between">
        <p className="font-mono text-[11.5px] tracking-tight text-faint">
          All channels, signals &amp; metrics are SYNTHETIC · no real accounts or PII
        </p>
        <p className="text-[13px] font-semibold text-ink">
          We augment, never compete —{" "}
          <span className="font-normal text-blue">
            we assemble &amp; propose · a named human signs · the platform executes.
          </span>
        </p>
      </div>
    </footer>
  );
}
