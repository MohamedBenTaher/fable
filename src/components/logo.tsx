import { cn } from "@/lib/utils";

const MARK_PATHS = [
  "M8225 9659 c-602 -25 -1102 -178 -1540 -472 -149 -100 -272 -203 -420 -351 -423 -424 -759 -991 -1151 -1943 l-58 -143 -888 0 -888 0 0 -740 0 -740 591 0 590 0 -6 -22 c-14 -49 -227 -469 -294 -582 -339 -566 -707 -884 -1156 -995 -107 -26 -219 -41 -316 -41 l-79 0 0 -756 0 -756 108 6 c233 15 507 65 731 133 359 109 734 309 1046 559 214 171 505 480 692 734 414 562 788 1317 1083 2185 152 447 239 677 360 950 215 485 448 847 714 1110 309 305 625 452 1031 480 l100 7 0 687 c0 446 -4 689 -10 693 -5 4 -21 7 -35 6 -14 -1 -106 -5 -205 -9z",
  "M7065 6598 c-85 -193 -243 -580 -330 -808 -37 -96 -96 -248 -131 -338 -35 -90 -64 -168 -64 -173 0 -5 193 -9 490 -9 299 0 490 -4 490 -9 0 -29 -98 -273 -175 -436 -291 -619 -733 -1055 -1272 -1256 l-93 -34 0 -667 c0 -367 4 -669 8 -672 13 -8 256 12 353 29 427 74 874 299 1269 641 116 100 349 337 451 459 419 499 757 1127 965 1788 44 142 118 440 145 592 26 143 37 471 20 582 -43 280 -160 387 -476 439 -85 14 -213 18 -841 21 l-741 5 -68 -154z",
] as const;

export function FableMark({
  className,
  title,
}: {
  className?: string;
  title?: string;
}) {
  return (
    <svg
      viewBox="220 174 741 836"
      className={cn("shrink-0", className)}
      fill="none"
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
    >
      {title ? <title>{title}</title> : null}
      <g transform="translate(0 1181) scale(0.1 -0.1)" fill="currentColor">
        {MARK_PATHS.map((d) => (
          <path key={d.slice(0, 24)} d={d} />
        ))}
      </g>
    </svg>
  );
}

export function FableWordmark({
  className,
  markClassName,
}: {
  className?: string;
  markClassName?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 text-foreground", className)}>
      <FableMark className={cn("h-7 w-7", markClassName)} />
      <span className="text-[1.05rem] font-semibold tracking-tight">Fable</span>
    </span>
  );
}
