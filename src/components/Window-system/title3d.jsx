"use client";

import { motion } from "framer-motion";

export default function Title3d({ text = "Reketino’s Portfolio" }) {
  return (
    <header
      className="
        relative flex 
        items-center justify-center 
        perspective-[1000px] isolate
      "
    >
      <motion.div
        aria-hidden="true"
        className="
          absolute inset-0
          flex items-center
          justify-center
          pointer-events-none
          -z-10
        "
      >
        <motion.div
          className="
          w-[60%] h-[40%]
          rounded-full blur-3xl

          bg-linear-to-t
          from-orange-500/20
          via-amber-400/15
          to-yellow-200/10
        "
          animate={{
            opacity: [0.25, 0.45, 0.25],
            scale: [1, 1.08, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 25, rotateX: 25, filter: "blur(8px)" }}
        animate={{ opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)" }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{
          scale: 1.05,
          rotateY: 5,
          rotateX: -2,
          transition: { duration: 0.4 },
        }}
        className="
          relative z-10 mt-6
          text-5xl md:text-7xl
          font-extrabold text-center
          tracking-tight
          select-none
          cursor-default
          transform-gpu
        "
        style={{
          color: "rgba(255,220,180,0.9)",
          mixBlendMode: "soft-light",
          textShadow: `
          0 2px 6px rgba(0,0,0,0.25),
          0 4px 15px rgba(255,140,40,0.15),
          0 0 40px rgba(255,180,80,0.1)
          `,
          transformStyle: "preserve-3d",
        }}
      >
        {text}
      </motion.h1>
    </header>
  );
}
