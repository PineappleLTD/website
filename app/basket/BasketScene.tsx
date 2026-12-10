"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import EmailForm from "../components/EmailForm";
import ParticleBackground from "../components/ParticleBackground";
import { WAITLIST_FORM } from "../components/forms";

// Show the "Kalshi ×" logo. Off until the partnership is official; when off,
// the basket is centered on every screen size instead of shifted right.
const SHOW_KALSHI = false;

// Matches Tailwind's `md` breakpoint, where the Kalshi logo moves from above
// the basket to its left.
const WIDE = "(min-width: 768px)";

// Basket center as a fraction of screen width on wide screens. The logo's
// position below (`right-[calc(...)]`) is worked out from this, `scale` 0.5
// and the image's 0.8 aspect, so change them together.
const WIDE_CENTER_X = 0.6;

// Laid out like the home page: the particle basket fills the screen and the
// text fades in underneath once it has been drawn.
export default function BasketScene() {
  const [ready, setReady] = useState(false);
  const [wide, setWide] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(WIDE);
    const update = () => setWide(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  const fade = `transition-opacity duration-150 ${
    ready ? "opacity-100" : "pointer-events-none opacity-0"
  }`;

  return (
    <div className="min-h-full bg-black text-white">
      <div className="fixed inset-0 z-0">
        {/* A cut-out of /nice_basket.jpg on black, so only the basket,
            ribbon and flowers become particles, not the meadow behind. */}
        <ParticleBackground
          src="/basket_particles.png"
          centerY={0.4}
          centerX={SHOW_KALSHI && wide ? WIDE_CENTER_X : 0.5}
          groundLine={0.82}
          density={0.5}
          threshold={0.15}
          onReady={() => setReady(true)}
        />
      </div>

      <Link
        href="/"
        className={`fixed top-6 left-6 z-30 text-sm font-light tracking-tight text-white/50 hover:text-white/90 ${fade}`}
      >
        pineapple
      </Link>

      {/* "Kalshi ×" sits left of the basket on wide screens (its right edge
          is just left of the basket's visible left edge, about 14% of the
          screen height left of its center) and above it on narrow ones. */}
      {SHOW_KALSHI && (
        <div
          className={`fixed inset-x-0 top-[13dvh] z-10 flex items-center justify-center gap-4 md:inset-x-auto md:top-[42dvh] md:right-[calc(40vw+14dvh+2.5rem)] md:-translate-y-1/2 md:gap-6 ${fade}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- static export, no image optimizer */}
          <img
            src="/Kalshi-Logo_Darkmode-Green.png"
            alt="Kalshi"
            width={1200}
            height={352}
            className="h-auto w-28 md:w-[clamp(8rem,13vw,14rem)]"
          />
          <span
            aria-hidden
            className="text-2xl font-extralight text-white/60 md:text-4xl"
          >
            ×
          </span>
        </div>
      )}

      <main className="relative z-10 flex h-dvh flex-col items-center justify-end px-6 pb-[14vh]">
        <div
          className={`flex w-full flex-col items-center gap-6 text-center ${fade}`}
        >
          <h1 className="text-5xl font-light tracking-tight text-white/90">
            basket
          </h1>
          <p className="max-w-sm text-white/50">
            Building the next prediction platform
          </p>
          <div className="mt-2 flex w-full justify-center">
            <EmailForm
              {...WAITLIST_FORM}
              submitLabel="Join the waitlist"
              sendingLabel="Joining…"
              doneText="You're on the waitlist!"
            />
          </div>
        </div>
      </main>
    </div>
  );
}
