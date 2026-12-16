"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { StoreButton, StoreQr } from "@/components/work/store-download";
import { launches } from "@/content/launches";
import { cn } from "@/lib/utils";

function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className="h-4 w-4">
      <path
        d={direction === "left" ? "M10 3 5 8l5 5" : "M6 3l5 5-5 5"}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Our apps, pinned under the hero highlights. One app at a time; swipe, drag the strip,
 * or use the arrows and dots to move between them.
 */
export function LatestLaunchStrip() {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const count = launches.length;

  const goTo = useCallback((index: number) => {
    const el = track.current;
    if (!el) return;
    const next = Math.max(0, Math.min(count - 1, index));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: next * el.clientWidth, behavior: reduce ? "auto" : "smooth" });
  }, [count]);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => setActive(Math.round(el.scrollLeft / Math.max(1, el.clientWidth)));
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  if (count === 0) return null;

  function onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(active + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(active - 1);
    }
  }

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Our apps"
      className="border-t border-line-strong bg-surface"
    >
      <div
        ref={track}
        tabIndex={0}
        onKeyDown={onKeyDown}
        className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent [&::-webkit-scrollbar]:hidden"
      >
        {launches.map((launch, index) => (
          <div
            key={launch.slug}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${count}: ${launch.name}`}
            aria-hidden={index !== active}
            inert={index !== active}
            className="flex w-full shrink-0 snap-center flex-col justify-center gap-5 p-5 max-[359px]:p-4 sm:flex-row sm:items-center"
          >
            <div className="flex min-w-0 flex-1 items-start gap-4 max-[359px]:gap-3">
              <Image
                src={launch.icon}
                alt=""
                width={56}
                height={56}
                className="h-14 w-14 shrink-0 rounded-[13px] ring-1 ring-line-strong max-[359px]:h-11 max-[359px]:w-11 max-[359px]:rounded-[10px]"
              />
              <div className="min-w-0">
                <p className="flex items-center gap-2 font-mono text-[0.6875rem] tracking-wide text-accent-text uppercase">
                  <span
                    className={cn("h-1.5 w-1.5 rounded-full", launch.live ? "bg-[#00c060]" : "bg-[#d5a63a]")}
                    aria-hidden="true"
                  />
                  {launch.status}
                </p>
                <p className="mt-1 text-[1.0625rem] font-semibold text-ink">{launch.name}</p>
                <p className="mt-1 text-sm text-muted">{launch.tagline}</p>
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
                  {launch.download ? (
                    <StoreButton
                      download={launch.download}
                      appName={launch.name}
                      className="h-11 [&_span]:leading-none [&_span]:whitespace-nowrap"
                    />
                  ) : null}
                  <Link href={launch.href} className="text-sm font-medium text-accent-text hover:underline">
                    See the project
                  </Link>
                </div>
              </div>
            </div>
            {launch.download?.qr ? (
              <StoreQr download={launch.download} appName={launch.name} size={92} className="self-center" />
            ) : !launch.live ? (
              // Holds the QR code's place until the app is public.
              <div className="inline-flex flex-col items-center gap-2 self-center" aria-hidden="true">
                <div className="grid h-[108px] w-[108px] place-items-center rounded-md border border-dashed border-line-strong p-2 text-center font-mono text-[0.6875rem] leading-snug tracking-wide text-subtle uppercase">
                  QR code at launch
                </div>
                <span className="font-mono text-[0.6875rem] tracking-wide text-subtle uppercase">Coming soon</span>
              </div>
            ) : null}
          </div>
        ))}
      </div>

      {count > 1 ? (
        <div className="flex items-center justify-between gap-3 border-t border-line px-5 py-3 max-[359px]:px-4">
          <p className="flex items-center gap-1.5 font-mono text-[0.6875rem] tracking-wide whitespace-nowrap text-subtle uppercase">
            <span aria-hidden="true" className="animate-[swipe-hint_1.8s_ease-in-out_infinite] motion-reduce:animate-none">
              ←→
            </span>
            Swipe<span className="hidden sm:inline"> for more apps</span>
          </p>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              {launches.map((launch, index) => (
                <button
                  key={launch.slug}
                  type="button"
                  onClick={() => goTo(index)}
                  aria-label={`Show ${launch.name}`}
                  aria-current={index === active ? "true" : undefined}
                  className={cn(
                    "h-1.5 rounded-full transition-[width,background-color]",
                    index === active ? "w-5 bg-accent" : "w-1.5 bg-line-strong hover:bg-muted",
                  )}
                />
              ))}
            </div>
            <span className="font-mono text-[0.6875rem] text-subtle tabular-nums" aria-live="polite">
              {active + 1}/{count}
            </span>
            <div className="flex gap-1">
              <button
                type="button"
                onClick={() => goTo(active - 1)}
                disabled={active === 0}
                aria-label="Previous app"
                className="grid h-8 w-8 place-items-center rounded-full border border-line text-ink transition-colors hover:border-line-strong disabled:opacity-35"
              >
                <Chevron direction="left" />
              </button>
              <button
                type="button"
                onClick={() => goTo(active + 1)}
                disabled={active === count - 1}
                aria-label="Next app"
                className="grid h-8 w-8 place-items-center rounded-full border border-line text-ink transition-colors hover:border-line-strong disabled:opacity-35"
              >
                <Chevron direction="right" />
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
