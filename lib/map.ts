import MAP from "./egypt-map.json";

/**
 * The coverage map of Egypt: the outline (Natural Earth 1:10m, public domain) and the Nile, drawn by
 * scripts/make_map.py into a 1000-unit-wide equirectangular drawing, true to scale at 27°N.
 * project() places any city of lib/data.ts on the same drawing.
 */
const LON0 = 24.4, LON1 = 37.2, LAT1 = 31.9;
const K = Math.cos((27 * Math.PI) / 180);
const SCALE = MAP.w / ((LON1 - LON0) * K);
const r1 = (v: number) => Math.round(v * 10) / 10;

export const project = (lon: number, lat: number): [number, number] => [r1((lon - LON0) * K * SCALE), r1((LAT1 - lat) * SCALE)];

export const EGYPT = { w: MAP.w, h: MAP.h, outline: MAP.outline, nile: MAP.nile };
