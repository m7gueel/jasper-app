"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useCallback } from "react";

const banners = [
  { src: "/banner2.png", alt: "Banner 2", href: "#" },
  { src: "/banner1.webp", alt: "Banner 1", href: "#" },
];

const DURATION = 3500;

export default function Banner() {
  const [current, setCurrent] = useState(0);
  const [animKey, setAnimKey] = useState(0);

  const goTo = useCallback((i: number) => {
    setCurrent(i);
    setAnimKey((k) => k + 1);
  }, []);

  const next = useCallback(() => {
    goTo((current + 1) % banners.length);
  }, [current, goTo]);

  useEffect(() => {
    const timer = setTimeout(next, DURATION);
    return () => clearTimeout(timer);
  }, [animKey, next]);

  return (
    <>
      <style>{`
        @keyframes progress-fill {
          from { transform: scaleX(0); }
          to   { transform: scaleX(1); }
        }
      `}</style>

      <div style={{ position: "relative", width: "100%", height: 520, overflow: "hidden" }}>
        {banners.map((banner, i) => (
          <div
            key={banner.src}
            style={{
              position: "absolute",
              inset: 0,
              opacity: i === current ? 1 : 0,
              transition: "opacity 0.6s ease",
              pointerEvents: i === current ? "auto" : "none",
            }}
          >
            <Link href={banner.href} style={{ display: "block", width: "100%", height: "100%" }}>
              <Image
                src={banner.src}
                alt={banner.alt}
                fill
                priority={i === 0}
                style={{ objectFit: "cover", objectPosition: "center center" }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(rgba(0,0,0,0) 0%, rgb(17,17,17) 100%)",
                }}
              />
            </Link>
          </div>
        ))}

        {/* Dots com progress CSS puro (GPU) */}
        <div
          style={{
            position: "absolute",
            bottom: 20,
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            gap: 6,
            zIndex: 10,
          }}
        >
          {banners.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              style={{
                position: "relative",
                width: i === current ? 48 : 8,
                height: 8,
                borderRadius: 999,
                border: "none",
                cursor: "pointer",
                backgroundColor: "rgba(255,255,255,0.4)",
                transition: "width 0.3s ease",
                padding: 0,
                overflow: "hidden",
              }}
            >
              {i === current && (
                <span
                  key={animKey}
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    height: "100%",
                    width: "100%",
                    backgroundColor: "#ffffff",
                    borderRadius: 999,
                    transformOrigin: "left center",
                    animation: `progress-fill ${DURATION}ms linear forwards`,
                    willChange: "transform",
                  }}
                />
              )}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
