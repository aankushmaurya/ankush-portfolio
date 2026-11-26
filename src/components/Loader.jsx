import Image from "next/image";

// Pure-CSS intro: animates itself out (no JS timers, can never get stuck),
// and is hidden entirely after the first view in a session (see bootScript).
export default function Loader() {
  return (
    <div className="site-loader" aria-hidden="true">
      <div className="flex flex-col items-center gap-6">
        <div className="relative size-20 overflow-hidden rounded-full ring-1 ring-tint/10">
          <Image src="/Mylogo.png" alt="" fill sizes="80px" className="object-cover" preload />
        </div>
        <div className="h-px w-40 overflow-hidden bg-tint/10">
          <div className="site-loader-bar h-full w-full origin-left bg-brand" />
        </div>
        <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-muted">
          Ankush Maurya
        </p>
      </div>
    </div>
  );
}
