/**
 * Delivery batching: orders in the same/nearby area go to one rider.
 * 1) group orders by area, 2) merge the closest groups (within rider capacity)
 * until there are no more groups than riders, 3) order stops by nearest-neighbour from the hub.
 */
export interface DOrder {
  id: string;
  area: string;
  addr_bn: string;
  kg: number;
  lat: number;
  lon: number;
}
export interface Rider {
  id: string;
  name_bn: string;
  color: string;
}
export interface Route {
  rider: Rider;
  areas: string[];
  stops: DOrder[];
  kg: number;
  km: number;
}

const toRad = (d: number) => (d * Math.PI) / 180;
export function km(a: [number, number], b: [number, number]) {
  const R = 6371;
  const dLat = toRad(b[0] - a[0]);
  const dLon = toRad(b[1] - a[1]);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a[0])) * Math.cos(toRad(b[0])) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

function centroid(os: DOrder[]): [number, number] {
  return [os.reduce((s, o) => s + o.lat, 0) / os.length, os.reduce((s, o) => s + o.lon, 0) / os.length];
}

export function planRoutes(orders: DOrder[], riders: Rider[], hub: [number, number], capacityKg = 20): Route[] {
  const byArea = new Map<string, DOrder[]>();
  for (const o of orders) byArea.set(o.area, [...(byArea.get(o.area) ?? []), o]);
  let groups = [...byArea.entries()].map(([area, os]) => ({ areas: [area], os }));

  while (groups.length > riders.length) {
    let best: [number, number] | null = null;
    let bestD = Infinity;
    for (let i = 0; i < groups.length; i++)
      for (let j = i + 1; j < groups.length; j++) {
        const kg = [...groups[i].os, ...groups[j].os].reduce((s, o) => s + o.kg, 0);
        if (kg > capacityKg) continue;
        const d = km(centroid(groups[i].os), centroid(groups[j].os));
        if (d < bestD) {
          bestD = d;
          best = [i, j];
        }
      }
    if (!best) break;
    const [i, j] = best;
    const merged = { areas: [...groups[i].areas, ...groups[j].areas], os: [...groups[i].os, ...groups[j].os] };
    groups = groups.filter((_, k) => k !== i && k !== j).concat(merged);
  }

  return groups.map((g, idx) => {
    // nearest-neighbour stop order starting at the hub
    const left = [...g.os];
    const stops: DOrder[] = [];
    let cur = hub;
    let dist = 0;
    while (left.length) {
      left.sort((a, b) => km(cur, [a.lat, a.lon]) - km(cur, [b.lat, b.lon]));
      const nxt = left.shift()!;
      dist += km(cur, [nxt.lat, nxt.lon]);
      cur = [nxt.lat, nxt.lon];
      stops.push(nxt);
    }
    return {
      rider: riders[idx % riders.length],
      areas: g.areas,
      stops,
      kg: g.os.reduce((s, o) => s + o.kg, 0),
      km: Math.round(dist * 10) / 10,
    };
  });
}

/** Distance if every order were a separate hub→customer→hub trip. */
export function separateTripsKm(orders: DOrder[], hub: [number, number]) {
  return Math.round(orders.reduce((s, o) => s + 2 * km(hub, [o.lat, o.lon]), 0) * 10) / 10;
}
