'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { BUSINESS, PROFILES } from '@/lib/business';
import { openBookingModal } from '@/lib/booking';
import { reelCoverPath, reelVideoPath, type Reel } from '@/lib/reels';

/**
 * Case-study cards (cover, symptom, what we found) plus a full-screen, stories-style
 * player: progress bars across the top, tap the right or left side to skip, tap the
 * middle to pause, auto-advance at the end. No video bytes load until a visitor opens
 * the player (covers use preload="metadata" only when a reel has no JPG cover).
 */
export default function ReelsViewer({ reels }: { reels: Reel[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const [progress, setProgress] = useState(0);
  const [paused, setPaused] = useState(false);
  const [muted, setMuted] = useState(false);
  // Slug of the card under the mouse: it plays a silent preview until the pointer leaves.
  const [hovered, setHovered] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  const close = useCallback(() => {
    setOpen(null);
    openerRef.current?.focus();
  }, []);

  const go = useCallback(
    (step: 1 | -1) => {
      setProgress(0);
      setPaused(false);
      setOpen((current) => {
        if (current === null) return null;
        const next = current + step;
        if (next < 0) return 0;
        if (next >= reels.length) {
          openerRef.current?.focus();
          return null;
        }
        return next;
      });
    },
    [reels.length],
  );

  const show = (index: number, opener: HTMLElement) => {
    openerRef.current = opener;
    setProgress(0);
    setPaused(false);
    setOpen(index);
  };

  // Keyboard, scroll lock and initial focus while the player is open.
  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'ArrowLeft') go(-1);
    };
    document.addEventListener('keydown', onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open === null, close, go]); // eslint-disable-line react-hooks/exhaustive-deps

  // Start each reel with sound; browsers that refuse get a muted start instead.
  useEffect(() => {
    const video = videoRef.current;
    if (open === null || !video) return;
    video.currentTime = 0;
    video.play().catch(() => {
      video.muted = true;
      setMuted(true);
      video.play().catch(() => setPaused(true));
    });
  }, [open]);

  const togglePause = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
      setPaused(false);
    } else {
      video.pause();
      setPaused(true);
    }
  };

  const reel = open === null ? null : reels[open];

  return (
    <>
      <ul
        className="flex gap-4 overflow-x-auto snap-x snap-mandatory -mx-4 px-4 pb-2 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-visible lg:px-0 lg:pb-0"
        aria-label="Repair case study videos"
      >
        {reels.map((item, index) => {
          const cover = reelCoverPath(item);
          return (
            <li key={item.slug} className="flex-none w-[68vw] max-w-[280px] snap-start lg:w-auto lg:max-w-none">
              <button
                type="button"
                onClick={(e) => {
                  setHovered(null);
                  show(index, e.currentTarget);
                }}
                onPointerEnter={(e) => {
                  // Mouse only: a touch "hover" would start a download the visitor never asked for.
                  if (e.pointerType === 'mouse') setHovered(item.slug);
                }}
                onPointerLeave={() => setHovered(null)}
                className="group relative block w-full aspect-[9/16] overflow-hidden bg-blue-950 border border-blue-100 shadow-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
                aria-label={`Play case study: ${item.title}`}
              >
                {cover ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={cover}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                ) : (
                  <video
                    src={`${reelVideoPath(item)}#t=0.1`}
                    preload="metadata"
                    muted
                    playsInline
                    tabIndex={-1}
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                )}
                {hovered === item.slug && open === null && (
                  <video
                    src={reelVideoPath(item)}
                    autoPlay
                    muted
                    loop
                    playsInline
                    tabIndex={-1}
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                )}
                <span className="absolute bottom-3 left-3 flex items-center gap-2 bg-[#ffb81c] px-3 py-2 text-sm font-bold text-gray-900 transition-colors duration-200 group-hover:bg-white">
                  <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path d="M6 4l10 6-10 6V4z" />
                  </svg>
                  Watch{item.seconds ? ` · ${item.seconds}s` : ''}
                </span>
              </button>
              <h3 className="mt-4 text-lg font-bold leading-snug text-blue-950">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.caption}</p>
            </li>
          );
        })}
      </ul>

      {reel && open !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95"
          role="dialog"
          aria-modal="true"
          aria-label={`Case study: ${reel.title}`}
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          {/* Header, video and actions are stacked so nothing covers the video's own text. */}
          <div className="flex h-full w-full flex-col bg-black sm:h-[min(94vh,900px)] sm:w-[calc((min(94vh,900px)-164px)*0.5625)]">
            <div className="h-[60px] flex-none px-3 pt-3">
              <div className="flex gap-1" aria-hidden="true">
                {reels.map((item, index) => (
                  <span key={item.slug} className="h-0.5 flex-1 overflow-hidden bg-white/35">
                    <span
                      className="block h-full bg-white"
                      style={{
                        width: `${index < open ? 100 : index === open ? progress * 100 : 0}%`,
                        transition: index === open && progress > 0 ? 'width 250ms linear' : 'none',
                      }}
                    />
                  </span>
                ))}
              </div>
              <div className="flex items-center justify-between gap-3">
                <p className="truncate text-sm font-semibold text-white">
                  {reel.title}
                  <span className="ml-2 font-normal text-white/70">
                    {open + 1} of {reels.length}
                  </span>
                </p>
                <div className="flex flex-none gap-1">
                  <button
                    type="button"
                    onClick={() => setMuted((m) => !m)}
                    className="flex h-11 w-11 cursor-pointer items-center justify-center text-white hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-white"
                    aria-label={muted ? 'Turn sound on' : 'Turn sound off'}
                    aria-pressed={!muted}
                  >
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M11 5L6 9H3v6h3l5 4V5z" />
                      {muted ? (
                        <path strokeLinecap="round" strokeLinejoin="round" d="M16 9l5 6m0-6l-5 6" />
                      ) : (
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.5 8.5a5 5 0 010 7M18.5 6a8.5 8.5 0 010 12" />
                      )}
                    </svg>
                  </button>
                  <button
                    ref={closeRef}
                    type="button"
                    onClick={close}
                    className="flex h-11 w-11 cursor-pointer items-center justify-center text-white hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-white"
                    aria-label="Close video"
                  >
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6L6 18" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            <div className="relative min-h-0 flex-1">
              <video
                ref={videoRef}
                key={reel.slug}
                src={reelVideoPath(reel)}
                poster={reelCoverPath(reel)}
                playsInline
                muted={muted}
                preload="auto"
                className="absolute inset-0 h-full w-full object-contain"
                onTimeUpdate={(e) => {
                  const v = e.currentTarget;
                  if (v.duration) setProgress(v.currentTime / v.duration);
                }}
                onEnded={() => go(1)}
              />

              {/* Tap zones: back, pause, forward */}
              <div className="absolute inset-0 flex">
                <button
                  type="button"
                  className="h-full w-[28%] cursor-pointer"
                  onClick={() => go(-1)}
                  aria-label="Previous video"
                />
                <button
                  type="button"
                  className="h-full flex-1 cursor-pointer"
                  onClick={togglePause}
                  aria-label={paused ? 'Play' : 'Pause'}
                />
                <button
                  type="button"
                  className="h-full w-[28%] cursor-pointer"
                  onClick={() => go(1)}
                  aria-label="Next video"
                />
              </div>

              {paused && (
                <span className="pointer-events-none absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-black/60 text-white">
                  <svg className="h-7 w-7 translate-x-0.5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path d="M6 4l10 6-10 6V4z" />
                  </svg>
                </span>
              )}
            </div>

            <div className="flex h-[104px] flex-none flex-col justify-center gap-2 px-3">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setOpen(null);
                    openBookingModal({ appliance: reel.appliance });
                  }}
                  className="flex-1 cursor-pointer bg-[#ffb81c] px-3 py-3 text-sm font-bold text-gray-900 transition-colors hover:bg-[#e6a619]"
                >
                  Book a repair
                </button>
                <a
                  href={BUSINESS.phone.href}
                  className="flex-1 border-2 border-white px-3 py-3 text-center text-sm font-bold text-white transition-colors hover:bg-white hover:text-blue-950"
                >
                  Call {BUSINESS.phone.display}
                </a>
              </div>
              <a
                href={PROFILES.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="self-center text-xs font-semibold text-white/80 underline hover:text-white"
              >
                More on Instagram
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
