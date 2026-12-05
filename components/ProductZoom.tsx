"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";

const LENS = 208;
const SCALE = 5.5;

type ProductZoomProps = {
  image: string;
  alt: string;
  mode: "mobile" | "always";
  href?: string;
  children: ReactNode;
};

type LensFrame = {
  left: number;
  top: number;
  photoW: number;
  photoH: number;
  relX: number;
  relY: number;
};

function hoverZoomAllowed() {
  return (
    window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 768px)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function lensFrame(photo: DOMRect, clientX: number, clientY: number): LensFrame {
  const margin = 12;
  let left = photo.right + 16;
  let top = photo.top - Math.round(LENS * 0.42);
  const maxLeft = window.innerWidth - LENS - margin;
  if (left > maxLeft) left = maxLeft;
  if (left < margin) left = margin;
  const maxTop = window.innerHeight - LENS - margin;
  if (top < margin) top = margin;
  if (top > maxTop) top = maxTop;

  return {
    left,
    top,
    photoW: photo.width,
    photoH: photo.height,
    relX: clientX - photo.left,
    relY: clientY - photo.top,
  };
}

export function ProductZoom({ image, alt, mode, href, children }: ProductZoomProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [lens, setLens] = useState<LensFrame | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    return () => {
      if (dialog.open) dialog.close();
    };
  }, []);

  useEffect(() => {
    if (mode !== "mobile") return;
    const media = window.matchMedia("(min-width: 768px)");
    const closeOnDesktop = () => {
      if (media.matches) dialogRef.current?.close();
    };
    media.addEventListener("change", closeOnDesktop);
    return () => media.removeEventListener("change", closeOnDesktop);
  }, [mode]);

  useEffect(() => {
    if (!lens) return;
    const hide = () => setLens(null);
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const hover = window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 768px)");
    const onMedia = () => {
      if (motion.matches || !hover.matches) hide();
    };
    window.addEventListener("scroll", hide, true);
    window.addEventListener("resize", hide);
    motion.addEventListener("change", onMedia);
    hover.addEventListener("change", onMedia);
    return () => {
      window.removeEventListener("scroll", hide, true);
      window.removeEventListener("resize", hide);
      motion.removeEventListener("change", onMedia);
      hover.removeEventListener("change", onMedia);
    };
  }, [lens]);

  function openZoom() {
    setLens(null);
    if (mode === "mobile" && window.matchMedia("(min-width: 768px)").matches) return;
    dialogRef.current?.showModal();
  }

  function closeZoom() {
    dialogRef.current?.close();
  }

  function hideLens() {
    setLens(null);
  }

  function trackLens(event: ReactPointerEvent<HTMLButtonElement>) {
    if (mode !== "always") return;
    if (event.pointerType !== "mouse" || !hoverZoomAllowed() || dialogRef.current?.open) {
      setLens(null);
      return;
    }
    const photo = event.currentTarget.parentElement?.querySelector("[data-product-photo]");
    if (!(photo instanceof HTMLElement)) return;
    const rect = photo.getBoundingClientRect();
    const { clientX, clientY } = event;
    const overPhoto =
      clientX >= rect.left && clientX <= rect.right && clientY >= rect.top && clientY <= rect.bottom;
    if (!overPhoto || rect.width < 8 || rect.height < 8) {
      setLens(null);
      return;
    }
    setLens(lensFrame(rect, clientX, clientY));
  }

  const lensPopup =
    lens && typeof document !== "undefined"
      ? createPortal(
          <div
            aria-hidden
            className="pointer-events-none fixed z-[90] overflow-hidden rounded-sm border border-[#e7b4c4] bg-[#fde8ee] shadow-[0_16px_40px_rgba(76,36,52,0.18)]"
            style={{ width: LENS, height: LENS, left: lens.left, top: lens.top }}
          >
            <div
              className="absolute top-0 left-0"
              style={{
                width: lens.photoW,
                height: lens.photoH,
                transformOrigin: `${lens.relX}px ${lens.relY}px`,
                transform: `translate(${LENS / 2 - lens.relX}px, ${LENS / 2 - lens.relY}px) scale(${SCALE})`,
              }}
            >
              <img src={image} alt="" className="absolute inset-0 h-full w-full object-contain" draggable={false} />
            </div>
          </div>,
          document.body,
        )
      : null;

  return (
    <div className={href ? "group/plate relative" : "relative"}>
      {href ? (
        <Link href={href} aria-label={alt} className="absolute inset-0 z-30 hidden md:block" />
      ) : null}
      <button
        type="button"
        className={
          mode === "mobile"
            ? "absolute inset-0 z-20 cursor-zoom-in md:hidden"
            : "absolute inset-0 z-20 cursor-zoom-in"
        }
        aria-label={`Enlarge ${alt}`}
        onClick={openZoom}
        onPointerMove={mode === "always" ? trackLens : undefined}
        onPointerLeave={mode === "always" ? hideLens : undefined}
        onPointerCancel={mode === "always" ? hideLens : undefined}
      />
      {children}
      {lensPopup}
      <dialog
        ref={dialogRef}
        aria-label={alt}
        className="fixed top-1/2 left-1/2 z-[100] m-0 max-h-[min(72dvh,36rem)] w-[min(90vw,72rem)] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-sm border border-[#e7b4c4] bg-[#fde8ee] p-4 shadow-[0_18px_44px_rgba(76,36,52,0.18)] backdrop:bg-transparent"
        onClick={(event) => {
          const rect = event.currentTarget.getBoundingClientRect();
          const inside =
            event.clientX >= rect.left &&
            event.clientX <= rect.right &&
            event.clientY >= rect.top &&
            event.clientY <= rect.bottom;
          if (!inside) closeZoom();
        }}
      >
        <button
          type="button"
          aria-label="Close"
          className="absolute top-2 right-2 flex h-9 w-9 items-center justify-center rounded-full bg-[#fbf3f6] text-2xl leading-none text-[#4c2434] shadow-sm"
          onClick={closeZoom}
        >
          <span aria-hidden="true">×</span>
        </button>
        <Image
          src={image}
          alt={alt}
          width={1400}
          height={1400}
          sizes="(max-width: 768px) 80vw, 480px"
          style={{ width: "auto", height: "auto" }}
          className="mx-auto h-auto w-auto max-h-[min(46dvh,22rem)] max-w-full object-contain md:max-h-[min(62dvh,32rem)]"
        />
      </dialog>
    </div>
  );
}
