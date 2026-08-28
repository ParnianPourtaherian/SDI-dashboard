"""
Build the corridor-wide clusters.geojson (used by index.html) automatically
from your full projects.geojson export (used by cluster.html).

Usage:
    python3 build_clusters_geojson.py

Expects:
    ../assets/projects.geojson   -- your real shapefile export, one feature
                                      per project, with properties:
                                      name, category, sector, cluster_id, country
                                      (add fatal_flaw: true on any feature to
                                       flag that cluster as fatally flawed)

Writes:
    ../assets/clusters.geojson   -- one point per cluster_id: centroid,
                                      project count, dominant category,
                                      country, and fatal_flaw if any project
                                      in the cluster has it set.

No external dependencies -- plain Python 3 standard library only.
"""

import json
import os
from collections import defaultdict, Counter

HERE = os.path.dirname(os.path.abspath(__file__))
PROJECTS_PATH = os.path.join(HERE, "..", "assets", "projects.geojson")
CLUSTERS_OUT_PATH = os.path.join(HERE, "..", "assets", "clusters.geojson")


def feature_representative_point(feature):
    """Return a single (lng, lat) point to represent this feature for centroid math.
    Points are used as-is; lines use the midpoint of their first and last vertex."""
    geom = feature["geometry"]
    if geom["type"] == "Point":
        return geom["coordinates"]
    elif geom["type"] == "LineString":
        coords = geom["coordinates"]
        first, last = coords[0], coords[-1]
        return [(first[0] + last[0]) / 2, (first[1] + last[1]) / 2]
    elif geom["type"] == "MultiLineString":
        # flatten and average all vertices
        pts = [pt for line in geom["coordinates"] for pt in line]
        lng = sum(p[0] for p in pts) / len(pts)
        lat = sum(p[1] for p in pts) / len(pts)
        return [lng, lat]
    else:
        raise ValueError(f"Unsupported geometry type: {geom['type']}")


def most_common_clustname(feats):
    names = Counter(f["properties"].get("cluster_name", "") for f in feats)
    top = names.most_common()
    if len(top) > 1:
        print(f"  note: cluster_name is inconsistent within a cluster -> {dict(names)} (using '{top[0][0]}')")
    return top[0][0]


def main():
    with open(PROJECTS_PATH) as f:
        projects = json.load(f)

    groups = defaultdict(list)
    for feature in projects["features"]:
        cid = feature["properties"]["cluster_id"]
        groups[cid].append(feature)

    cluster_features = []
    for cid, feats in sorted(groups.items()):
        points = [feature_representative_point(f) for f in feats]
        centroid_lng = sum(p[0] for p in points) / len(points)
        centroid_lat = sum(p[1] for p in points) / len(points)

        categories = Counter(f["properties"]["category"] for f in feats)
        dominant_category = categories.most_common(1)[0][0]

        sectors = Counter(f["properties"]["sector"] for f in feats)
        dominant_sector = sectors.most_common(1)[0][0]

        cluster_name = most_common_clustname(feats)
        country = feats[0]["properties"]["country"]
        fatal_flaw = any(f["properties"].get("fatal_flaw") for f in feats)

        summary_bits = ", ".join(f"{n} {cat}" for cat, n in categories.items())
        summary = f"{len(feats)} projects across this cluster ({summary_bits})."

        cluster_features.append({
            "type": "Feature",
            "geometry": {"type": "Point", "coordinates": [centroid_lng, centroid_lat]},
            "properties": {
                "id": cid,
                "name": f"Cluster {cid}: {cluster_name}" if cluster_name else f"Cluster {cid}",
                "cluster_name": cluster_name,
                "country": country,
                "category": dominant_category,
                "sector": dominant_sector,
                "num_projects": len(feats),
                "fatal_flaw": fatal_flaw,
                "summary": summary,
                "pim_link": f"cluster.html?id={cid}"
            }
        })

    out = {"type": "FeatureCollection", "features": cluster_features}
    with open(CLUSTERS_OUT_PATH, "w") as f:
        json.dump(out, f, indent=2)

    print(f"Wrote {len(cluster_features)} clusters to {CLUSTERS_OUT_PATH}")


if __name__ == "__main__":
    main()
