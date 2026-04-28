"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const steps = [
  { href: "/upload", label: "Upload" },
  { href: "/map-columns", label: "Map columns" },
  { href: "/review", label: "Review" },
  { href: "/export", label: "Export" },
] as const;

export function AppChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="relative flex min-h-dvh flex-col">
      <nav className="sticky top-0 z-50 bg-surface/80 shadow-cloud backdrop-blur-[20px]">
        <div className="mx-auto flex h-[72px] w-full max-w-screen-2xl items-center justify-between px-4 sm:px-6">
          <Link
            href="/upload"
            className="flex items-center gap-2.5 transition-opacity active:opacity-70"
          >
            <span
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-container text-sm font-bold text-primary"
              aria-hidden
            >
              P
            </span>
            <span className="font-display text-lg font-bold tracking-display text-on-surface">
              Purist CRM
            </span>
          </Link>
          <div className="hidden items-center gap-8 md:flex">
            {steps.map((item) => {
              const active = pathname === item.href;
              return (
                <Link key={item.label} href={item.href}>
                  <span
                    className={
                      active
                        ? "border-b-2 border-primary py-1 text-sm font-semibold text-primary"
                        : "py-1 text-sm font-medium text-on-surface/60"
                    }
                  >
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </div>
          <div
            className="flex h-9 w-9 items-center justify-center rounded-full text-on-surface/60"
            aria-hidden
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width={24}
              height={24}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <circle cx="12" cy="8" r="4" />
              <path d="M4 20c0-4 4-6 8-6s8 2 8 6" />
            </svg>
          </div>
        </div>
      </nav>

      <div className="flex min-h-0 flex-1">
        <aside className="sticky top-[72px] hidden h-[calc(100dvh-72px)] w-64 shrink-0 flex-col gap-1 bg-surface-low pb-6 pt-8 md:flex">
          <div className="mb-8 flex flex-col gap-1 px-6">
            <p className="text-sm font-bold text-on-surface">Data Architect</p>
            <p className="text-xs font-medium text-on-surface/60">
              Enterprise Tier
            </p>
          </div>
          <nav className="flex flex-col gap-1 px-2" aria-label="Workflow">
            <SidebarLink
              href="/upload"
              label="Upload"
              active={pathname === "/upload"}
            />
            <SidebarLink
              href="/map-columns"
              label="Map columns"
              active={pathname === "/map-columns"}
            />
            <SidebarLink
              href="/review"
              label="Review"
              active={pathname === "/review"}
            />
            <SidebarLink
              href="/export"
              label="Export"
              active={pathname === "/export"}
            />
          </nav>
        </aside>

        <main className="relative min-w-0 flex-1">{children}</main>
      </div>

      <div
        className="pointer-events-none fixed right-0 top-0 -z-10 h-full w-1/2 opacity-30"
        aria-hidden
      >
        <div className="absolute right-0 top-1/4 h-96 w-96 rounded-full bg-primary-container blur-[120px]" />
      </div>
    </div>
  );
}

function SidebarLink({
  href,
  label,
  active,
}: {
  href: string;
  label: string;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      className={
        active
          ? "flex items-center gap-3 rounded-xl bg-surface-lowest px-4 py-3 text-sm font-bold text-primary shadow-cloud-sm"
          : "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-on-surface/70 transition-colors hover:bg-white/50"
      }
    >
      {label === "Upload" ? <UploadGlyph /> : null}
      {label === "Map columns" ? <MapGlyph /> : null}
      {label === "Review" ? <ReviewGlyph /> : null}
      {label === "Export" ? <ExportGlyph /> : null}
      <span className="font-display">{label}</span>
    </Link>
  );
}

function UploadGlyph() {
  return (
    <svg
      className="h-5 w-5 shrink-0"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M12 16V4m0 0 4 4m-4-4L8 8" />
      <path d="M4 14v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4" />
    </svg>
  );
}

function MapGlyph() {
  return (
    <svg
      className="h-5 w-5 shrink-0"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M4 6h16M4 12h10M4 18h16" />
      <path d="M17 10v4l2 2" />
    </svg>
  );
}

function ReviewGlyph() {
  return (
    <svg
      className="h-5 w-5 shrink-0"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M9 11l3 3L22 4" />
      <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
    </svg>
  );
}

function ExportGlyph() {
  return (
    <svg
      className="h-5 w-5 shrink-0"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M12 3v12" />
      <path d="m7 10 5 5 5-5" />
      <path d="M5 21h14a2 2 0 0 0 2-2v-3" />
    </svg>
  );
}
