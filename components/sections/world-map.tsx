import { getWorldMap } from "@/lib/world-map-data";
import { WorldMapClient } from "./world-map-client";

/**
 * Server component: projects each country's coordinates onto the dotted map.
 * The dot grid itself is served from /map-dots.svg (one cached file, not thousands of DOM nodes).
 */
export function WorldMap({ showList = false, dark = false }: { showList?: boolean; dark?: boolean }) {
  const { width, height, pins, hq } = getWorldMap();
  return <WorldMapClient src="/map-dots.svg" width={width} height={height} pins={pins} hq={hq} showList={showList} dark={dark} />;
}
