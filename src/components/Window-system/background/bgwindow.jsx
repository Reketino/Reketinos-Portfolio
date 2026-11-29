"use client";
import React, { useState, useEffect } from "react";
import { X } from "lucide-react";
import { useBackground } from "@/app/providers/bgprovider";
import BgThumbnail from "./BgThumbnail";


export default function BgWindow({ onClose }) {
  const { background, setBackground } = useBackground();

  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);

  // Collecting backgrounds using API
  useEffect(() => {
    async function loadBackgrounds() {
      try {
        const res = await fetch("/api/backgrounds");

        if (!res.ok) {
          throw new Error("Failed to fetch backgrounds");
        }

        const data = await res.json();
        setImages(data.images || []);
      } catch (error) {
        console.error("Failed to load backgrounds:", error);
      } finally {
        setLoading(false);
      }
    }

    loadBackgrounds();
  }, []);

  return (
    // Styling for main section
    <main
      className="
        absolute top-1/2 left-1/2 
        -translate-x-1/2 -translate-y-1/2
     
        w-[90%] max-w-md 
        p-6 z-10

        rounded-2xl
      bg-neutral-950/85
        backdrop-blur-xl
     
        border border-white/10
        shadow-2xl shadow-black/40
    
        transition-transform duration-100
      "
      role="dialog"
      aria-modal="true"
      aria-labelledby="backgrounds-title"
    >
      <div className="absolute inset-0 bg-black/30 rounded-2xl pointer-events-none" />

      <header className="relative mb-5 z-10 flex items-center justify-between">
        <h2
          id="backgrounds-title"
          className="
            absolute left-1/2 -translate-x-1/2 
            text-xl font-semibold tracking-tight
          text-white text-center
            pointer-events-none
          "
        >
          Backgrounds
        </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close background window"
            className="
              ml-auto
              flex h-9 w-9

              items-center justify-center
              rounded-xl
              border border-transparent
            text-neutral-400

              transition-all duration-200 ease-out
            hover:border-white/10
            hover:bg-white/5
            hover:text-white

              active:scale-95
              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-amber-400/50
            "
          >
            <X size={18} strokeWidth={1.8} />
          </button>
      </header>

      {/* Thumbnail used here */}
      <ul className="relative grid grid-cols-3 gap-4 z-10">
        {loading ? (
          Array.from({ length: 6 }).map((_, index) => (
            <li key={index} className="flex flex-col items-center gap-2">
              <div className="h-20 w-20 rounded-xl bg-neutral-800/70 animate-pulse" />

              <div className="h-3 w-15 rounded-full bg-neutral-800/70 animate-pulse" />
            </li>
          ))
        ) : (
          images.map((img) => {
            const isActive = background === img;

            return (
              <li key={img}>
                <BgThumbnail
                  image={img}
                  active={isActive}
                  onSelect={() => {
                    setBackground(img);
                    onClose();
                  }}
                  />
              </li>
            );
          })
        )}
      </ul>
    </main>
  );
}
