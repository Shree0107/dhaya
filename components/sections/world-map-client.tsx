"use client";

import { useMemo, useState, type CSSProperties } from "react";
import { cn } from "@/lib/utils";

import type { MapPin } from "@/lib/world-map-data";

type Props = {
  src: string;
  width: number;
  height: number;
  pins: MapPin[];
  hq: MapPin;
  showList?: boolean;
  dark?: boolean;
};

/**
 * Export map: arcs from HQ draw in once when scrolled into view (CSS, via the [data-reveal] observer),
 * a tooltip on hover/focus, and an optional linked country list.
 */
export function WorldMapClient({ src, width, height, pins, hq, showList, dark }: Props) {
  const [active, setActive] = useState<string | null>(null);

  const regions = useMemo(() => {
    const m = new Map<string, MapPin[]>();
    pins.forEach((p) => m.set(p.region, [...(m.get(p.region) ?? []), p]));
    return [...m.entries()];
  }, [pins]);

  const activePin = pins.find((p) => p.name === active);
  const arc = (p: MapPin) => {
    const mx = (p.x + hq.x) / 2;
    const my = Math.min(p.y, hq.y) - Math.abs(p.x - hq.x) * 0.25;
    return `M ${hq.x} ${hq.y} Q ${mx} ${my} ${p.x} ${p.y}`;
  };

  const map = (
    <div data-reveal="" className="world-map relative w-full" style={{ aspectRatio: `${width} / ${height}` }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" aria-hidden loading="lazy" decoding="async" width={width} height={height} className={cn("absolute inset-0 h-full w-full", dark && "invert opacity-60")} />
      <svg viewBox={`0 0 ${width} ${height}`} className="absolute inset-0 h-full w-full" role="img" aria-label={`Map of export markets: ${pins.map((p) => p.name).join(", ")}`}>
        {pins.map((p, i) => (
          <path
            key={`arc-${p.name}`}
            d={arc(p)}
            pathLength={1}
            fill="none"
            className="map-arc stroke-gold"
            style={{ "--i": i } as CSSProperties}
            strokeWidth={active === p.name ? 0.35 : 0.18}
            strokeOpacity={active && active !== p.name ? 0.25 : 0.8}
          />
        ))}

        {/* HQ */}
        <g>
          <circle cx={hq.x} cy={hq.y} r={1.1} className="fill-cognac" />
        </g>

        {pins.map((p, i) => (
          <g
            key={p.name}
            className="map-pin cursor-pointer"
            style={{ "--i": i } as CSSProperties}
            onPointerEnter={() => setActive(p.name)}
            onPointerLeave={() => setActive(null)}
          >
            <circle cx={p.x} cy={p.y} r={2.4} fill="transparent" />
            <circle cx={p.x} cy={p.y} r={active === p.name ? 1.1 : 0.8} className={active === p.name ? "fill-cognac" : "fill-gold"} />
          </g>
        ))}
      </svg>

      {activePin && (
        <div
          key={activePin.name}
          className="map-tip pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-[calc(100%+14px)] bg-espresso px-3 py-2 text-xs font-medium whitespace-nowrap text-ivory"
          style={{ left: `${(activePin.x / width) * 100}%`, top: `${(activePin.y / height) * 100}%` }}
        >
          {activePin.name}
        </div>
      )}
    </div>
  );

  if (!showList) return map;

  return (
    <div className="grid gap-14 lg:grid-cols-12">
      <div className="lg:col-span-8">{map}</div>
      <div className="lg:col-span-4">
        {regions.map(([region, list]) => (
          <div key={region} className="border-t border-parchment py-6 first:border-t-0 first:pt-0">
            <h3 className="eyebrow text-cognac">{region}</h3>
            <ul className="mt-3 grid grid-cols-2 gap-x-4">
              {list.map((p) => (
                <li key={p.name}>
                  <button
                    type="button"
                    onMouseEnter={() => setActive(p.name)}
                    onMouseLeave={() => setActive(null)}
                    onFocus={() => setActive(p.name)}
                    onBlur={() => setActive(null)}
                    aria-pressed={active === p.name}
                    className={cn(
                      "min-h-11 min-w-11 py-1 text-left font-serif text-xl transition-colors",
                      active === p.name ? "text-cognac" : "text-espresso"
                    )}
                  >
                    {p.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
