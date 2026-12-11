#!/usr/bin/env python3
"""Build the coverage map of Egypt used on the home and supply pages.

    npm pack world-atlas@2.0.2 && tar -xzf world-atlas-2.0.2.tgz
    python3 tools/make_map.py path/to/package/countries-10m.json

The outline is Natural Earth 1:10m (public domain), via the world-atlas package.
The Nile is drawn through the cities it passes, so it is a guide, not a survey line.
Writes tools/egypt_map.json: the outline as an SVG path, the Nile, and every city
in site_data.REGIONS projected into the same 1000-unit-wide drawing.
"""
import json
import math
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
sys.path.insert(0, str(ROOT))
import site_data as D  # noqa: E402

# Egypt's mainland bounding box, with a little air around it.
LON0, LON1, LAT0, LAT1 = 24.4, 37.2, 21.7, 31.9
K = math.cos(math.radians(27))  # equirectangular, true to scale at 27°N
W = 1000
SCALE = W / ((LON1 - LON0) * K)
H = round((LAT1 - LAT0) * SCALE)


def xy(lon, lat):
    return round((lon - LON0) * K * SCALE, 1), round((LAT1 - lat) * SCALE, 1)


def decode(topo):
    sx, sy = topo["transform"]["scale"]
    tx, ty = topo["transform"]["translate"]
    arcs = []
    for arc in topo["arcs"]:
        x = y = 0
        pts = []
        for dx, dy in arc:
            x += dx
            y += dy
            pts.append((x * sx + tx, y * sy + ty))
        arcs.append(pts)
    return arcs


def ring(arcs, idx):
    pts = []
    for i in idx:
        a = arcs[i] if i >= 0 else arcs[~i][::-1]
        pts.extend(a if not pts else a[1:])
    return pts


def simplify(pts, tol):
    """Ramer-Douglas-Peucker on projected points."""
    if len(pts) < 3:
        return pts
    (x0, y0), (x1, y1) = pts[0], pts[-1]
    dx, dy = x1 - x0, y1 - y0
    norm = math.hypot(dx, dy) or 1e-9
    best, k = 0, 0
    for i in range(1, len(pts) - 1):
        d = abs(dy * pts[i][0] - dx * pts[i][1] + x1 * y0 - y1 * x0) / norm
        if d > best:
            best, k = d, i
    if best > tol:
        return simplify(pts[:k + 1], tol)[:-1] + simplify(pts[k:], tol)
    return [pts[0], pts[-1]]


def main(src):
    topo = json.loads(Path(src).read_text())
    arcs = decode(topo)
    eg = next(g for g in topo["objects"]["countries"]["geometries"] if g.get("properties", {}).get("name") == "Egypt")
    parts = []
    for poly in eg["arcs"]:
        outer = [xy(lon, lat) for lon, lat in ring(arcs, poly[0])]
        if len(outer) < 40:      # skip the small Red Sea islands
            continue
        # a closed ring starts and ends on the same point, so simplify its two halves
        far = max(range(len(outer)), key=lambda i: (outer[i][0] - outer[0][0]) ** 2 + (outer[i][1] - outer[0][1]) ** 2)
        pts = simplify(outer[:far + 1], 0.9)[:-1] + simplify(outer[far:], 0.9)
        parts.append("M" + " L".join(f"{x},{y}" for x, y in pts) + "Z")

    nile = [(32.90, 24.09), (32.88, 24.6), (32.93, 25.3), (32.64, 25.69), (32.72, 26.16), (32.25, 26.1), (31.69, 26.56),
            (31.18, 27.18), (30.85, 27.7), (30.74, 28.11), (30.95, 28.6), (31.10, 29.07), (31.25, 29.6), (31.24, 30.04),
            (31.15, 30.2)]
    rosetta = [(31.15, 30.2), (30.95, 30.55), (30.75, 30.9), (30.42, 31.40)]
    damietta = [(31.15, 30.2), (31.25, 30.6), (31.45, 31.0), (31.81, 31.42)]

    def line(pts):
        return "M" + " L".join("{},{}".format(*xy(lon, lat)) for lon, lat in pts)

    regions = {}
    for r in D.REGIONS:
        regions[r["id"]] = [{"name": c["name"], "xy": xy(c["lon"], c["lat"])} for c in r["cities"]]
    out = {"w": W, "h": H, "outline": " ".join(parts), "nile": " ".join(line(p) for p in (nile, rosetta, damietta)),
           "regions": regions}
    (ROOT / "egypt_map.json").write_text(json.dumps(out, ensure_ascii=False))
    print(f"egypt_map.json: {W}x{H}, outline {len(out['outline'])} chars")


if __name__ == "__main__":
    main(sys.argv[1])
