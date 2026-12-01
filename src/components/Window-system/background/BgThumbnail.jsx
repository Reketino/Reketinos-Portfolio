"use client";

export default function BgThumbnail({ image, active, onSelect }) {
  const filename = image.split("/").pop();
  
  return (
    <button
      type="button"
      disabled={active}
      onClick={onSelect}
      aria-label={`Select bacground ${filename}`}
      className={`
        group
        flex flex-col items-center  
        transition-all duration-300 ease-out
        ${
          active
            ? "cursor-default"
            : "cursor-pointer hover:-translate-y-1 active:scale-[0.97]"
        }

        focus-visible:outline-none
        focus-visible:ring-2
        focus-visible:ring-amber-400/50
        focus-visible:ring-offset-2
        focus-visible:ring-offset-neutral-950
      `}
    >
      <figure className="flex flex-col items-center gap-1.5">
        <div
          className={`
            relative
            w-20 h-20 
            overflow-hidden
            rounded-xl
            border 
            transition-all duration-300 ease-out
            ${
              active
                ? `
                border-green-400
                ring-2 ring-green-400/50
                shadow-lg shadow-green-500/20
                `
                : `
                border-white/10
                group-hover:border-white/30
                group-hover:shadow-xl
                group-hover:shadow-black/40
                `
            }
                `}
        >
          <div
            className="
                      absolute inset-0
                      bg-cover bg-center
                      transition-transform duration-500 ease-out
                      group-hover:scale-110
                      "
            style={{ backgroundImage: `url(${image})` }}
          />

          <div
            className="
                          absolute inset-0
                          bg-linear-to-t
                          from-black/30 via-transparent to-black/10
                          opacity-60
                          transition-opacity duration-300
                          group-hover:opacity-30
                    "
          />

          {active && (
            <div
              className="
                absolute inset-0
                bg-green-400/5
                pointer-events-none
              "
            />
          )}
        </div>

        <figcaption
          className={`
            max-w-20
            text-center
            text-[11px]
            leading-tight
            font-medium
            truncate
            transition-colors duration-200
            ${
              active
                ? "text-green-300"
                : "text-neutral-400 group-hover:text-neutral-100"
            }
          `}
          title={filename}
        >
          {filename}
        </figcaption>
      </figure>
    </button>
  );
}
