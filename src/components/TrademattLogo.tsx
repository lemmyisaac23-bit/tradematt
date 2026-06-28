import { cn } from "@/lib/utils";

export function TrademattLogo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center font-bold tracking-wide text-2xl", className)}>
      <span>Tradema</span>
      <span
        className="mx-[0.06em] inline-flex h-[1.12em] w-[1.12em] shrink-0 items-end justify-center rounded-full border-[2.5px] border-current pb-[3px]"
        aria-hidden
      >
        <svg viewBox="0 0 20 20" className="h-[58%] w-[72%]" fill="currentColor" aria-hidden>
          <rect x="1" y="11" width="4" height="9" rx="0.5" />
          <rect x="8" y="7" width="4" height="13" rx="0.5" />
          <rect x="15" y="3" width="4" height="17" rx="0.5" />
        </svg>
      </span>
      <span>tt</span>
    </span>
  );
}
