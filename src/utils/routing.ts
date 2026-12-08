import { SIM_LINKS, SIM_NODES, SimLink, SimNode } from '../data/networkData';

export interface RouteResult {
  reachable: boolean;
  pathIds: string[];
  pathNodes: SimNode[];
  hops: SimLink[];
  totalLatencyMs: number;
  encryptedEndToEnd: boolean;
}

/**
 * Computes the minimum-latency path between two WAN nodes using Dijkstra's algorithm,
 * excluding any simulated broken links.
 */
export function findOptimalRoute(
  sourceId: string,
  targetId: string,
  disabledLinkIds: Set<string> = new Set()
): RouteResult {
  if (sourceId === targetId) {
    const node = SIM_NODES.find((n) => n.id === sourceId);
    return {
      reachable: Boolean(node),
      pathIds: node ? [node.id] : [],
      pathNodes: node ? [node] : [],
      hops: [],
      totalLatencyMs: 0,
      encryptedEndToEnd: true
    };
  }

  const dist: Record<string, number> = {};
  const prevNode: Record<string, string | null> = {};
  const prevLink: Record<string, SimLink | null> = {};
  const unvisited = new Set<string>();

  for (const node of SIM_NODES) {
    dist[node.id] = Infinity;
    prevNode[node.id] = null;
    prevLink[node.id] = null;
    unvisited.add(node.id);
  }
  dist[sourceId] = 0;

  while (unvisited.size > 0) {
    let u: string | null = null;
    let bestDist = Infinity;
    for (const id of unvisited) {
      if (dist[id] < bestDist) {
        bestDist = dist[id];
        u = id;
      }
    }

    if (u === null || bestDist === Infinity) break;
    if (u === targetId) break;
    unvisited.delete(u);

    const neighbors = SIM_LINKS.filter(
      (l) => !disabledLinkIds.has(l.id) && (l.from === u || l.to === u)
    );

    for (const link of neighbors) {
      const v = link.from === u ? link.to : link.from;
      if (!unvisited.has(v)) continue;
      const alt = dist[u] + link.latencyMs;
      if (alt < dist[v]) {
        dist[v] = alt;
        prevNode[v] = u;
        prevLink[v] = link;
      }
    }
  }

  if (dist[targetId] === Infinity) {
    return {
      reachable: false,
      pathIds: [],
      pathNodes: [],
      hops: [],
      totalLatencyMs: 0,
      encryptedEndToEnd: false
    };
  }

  const pathIds: string[] = [];
  const hops: SimLink[] = [];
  let curr: string | null = targetId;

  while (curr !== null) {
    pathIds.unshift(curr);
    const link = prevLink[curr];
    if (link) hops.unshift(link);
    curr = prevNode[curr];
  }

  const pathNodes = pathIds
    .map((id) => SIM_NODES.find((n) => n.id === id))
    .filter((n): n is SimNode => Boolean(n));

  return {
    reachable: true,
    pathIds,
    pathNodes,
    hops,
    totalLatencyMs: dist[targetId],
    encryptedEndToEnd: hops.every((h) => h.encrypted)
  };
}
