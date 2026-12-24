"use client";

import { useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { codeSnippet } from "@/lib/data";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function CodeWindow() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const reducedMotion = useReducedMotion();
  const [typed, setTyped] = useState(reducedMotion ? codeSnippet : "");

  useEffect(() => {
    if (!inView || reducedMotion) return;
    let i = 0;
    const interval = setInterval(() => {
      i += 2;
      setTyped(codeSnippet.slice(0, i));
      if (i >= codeSnippet.length) clearInterval(interval);
    }, 14);
    return () => clearInterval(interval);
  }, [inView, reducedMotion]);

  return (
    <div
      ref={ref}
      className="min-w-0 w-full max-w-lg overflow-hidden rounded-[1.35rem] border border-line bg-ink-soft/95 shadow-[0_30px_80px_-30px_rgba(124,138,255,0.25)] backdrop-blur-sm"
    >
      <div className="flex h-14 items-center gap-2 border-b border-line px-5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/70" />
        <div className="ml-2.5 flex items-center gap-2 font-mono text-[13px] font-medium tracking-tight text-paper-dim">
          <span>developer.ts</span>
          <span className="rounded border border-line px-1.5 py-0.5 text-[9px] font-normal uppercase tracking-wider text-paper-faint">TS</span>
        </div>
      </div>
      <div className="overflow-x-auto">
        <pre className="px-5 py-6 font-mono text-[12px] leading-7 tracking-[-0.01em] text-paper-dim sm:px-6 sm:text-[13px]"><code className="block min-w-max">
          {typed.split("\n").map((line, index) => (
            <span key={`${index}-${line}`} className="flex">
              <span className="mr-5 w-5 shrink-0 select-none text-right text-[10px] text-paper-faint/45">{String(index + 1).padStart(2, "0")}</span>
              <span>{line || " "}</span>
            </span>
          ))}
          <motion.span
            animate={{ opacity: [1, 0] }}
            transition={{ duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
            className="ml-10 text-accent-soft"
          >
            _
          </motion.span>
        </code></pre>
      </div>
    </div>
  );
}
