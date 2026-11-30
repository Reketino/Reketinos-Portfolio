"use client";

import { X } from "lucide-react";
import { FaTimes } from "react-icons/fa";
import { useTrashWindow } from "./useTrashWindow";

export default function TrashWindow({ onClose, onOpenFile }) {
  const { handleClick } = useTrashWindow({ onOpenFile });

  return (
    <section
      className="
        fixed top-1/2 left-1/2
        -translate-x-1/2 -translate-y-1/2

        w-[90%] max-w-sm
        p-5 z-9999

        rounded-2xl
        bg-neutral-950/85
        backdrop-blur-xl

        border border-white/10
        shadow-2xl shadow-black/40
      "
      role="diaolg"
      aria-modal="true"
      aria-labelledby="trash-window-title"
    >
      <div className="absolute inset-0 rounded-2xl bg-black/20 pointer-events-none" />

      <header className="realative z-10 flex items-center justify-between mb-4">
        <h2
          id="trash-window-title"
          className="            
            absolute left-1/2
            -translate-x-1/2

            text-lg font-semibold
            tracking-tight
            text-white

            pointer-events-none
          "
        >
          Recycle Bin
        </h2>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close Recycle Bin"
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

      <ul className="relative z-10">
        <li>
          <button
            type="button"
            onClick={handleClick}
            className="
            flex w-full
            items-center gap-3
            text-left

            rounded-xl
            border border-transparent
            p-3

          text-neutral-200

            transition-all duration-200

          hover:border-white/5
          hover:bg-white/5
          hover:text-white

            active:scale-[0.98]

            focus-visible:outline-none
            focus-visible:ring-2
            focus-visible:ring-amber-400/50
        "
          >
            <Image
              src="/icons/brokenfile.png"
              alt="Broken File"
              width={32}
              height={32}
              className="h-8 w-8 shrink-0 object-contain"
            />
            <span className="text-sm font-medium">
              system32_critical_error.log
            </span>
          </button>
        </li>
      </ul>
    </section>
  );
}
