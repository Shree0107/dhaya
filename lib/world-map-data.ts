import DottedMap from "dotted-map";
import { countries, headquarters } from "@/content/site";

export type MapPin = { name: string; region: string; x: number; y: number };

let cache: { map: DottedMap; svg: string; width: number; height: number; pins: MapPin[]; hq: MapPin } | null = null;

/** Builds the dotted world map once per server process (in practice: once at build time). */
export function getWorldMap() {
  if (cache) return cache;
  const map = new DottedMap({ height: 60, grid: "diagonal" });
  const svg = map
    .getSVG({ radius: 0.24, color: "#2A1D1533", shape: "circle", backgroundColor: "transparent" })
    .replace(/(\d+\.\d{2})\d+/g, "$1"); // trim coordinate precision: much smaller file, same look
  const { width, height } = map.image;
  const project = (name: string, lat: number, lng: number, region: string): MapPin => {
    const p = map.getPin({ lat, lng }) ?? { x: 0, y: 0 };
    return { name, region, x: p.x, y: p.y };
  };
  cache = {
    map,
    svg,
    width,
    height,
    pins: countries.map((c) => project(c.name, c.lat, c.lng, c.region)),
    hq: project(`${headquarters.name} — Headquarters`, headquarters.lat, headquarters.lng, "Home"),
  };
  return cache;
}
