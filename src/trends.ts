import { CREATURES, REGIONS, type FolkRegion, type Theme } from './data/atlas';

export interface Trend {
  name: string;
  tweet_count: number | null;
  url: string;
}

export interface TrendRegion {
  woeid: number;
  name: string;
  country_code?: string;
  trends: Trend[];
  error?: string;
}

export interface TrendFile {
  generated_at: string;
  source?: string;
  regions: Record<string, TrendRegion>;
}

export interface SpawnOrder {
  creatureId: string;
  regionId: string;
  anchorName: string;
  lat: number;
  lon: number;
  trend: Trend;
  ascended: boolean;
  signal: string;
}

const THEMES: Record<Theme, RegExp> = {
  storm: /storm|hurricane|typhoon|thunder|lightning|cyclone|monsoon|tornado|blizzard|flood|tsunami|\bdana\b|quake|weather/i,
  sport: /lakers|spurs|\bluka\b|wemby|\bnba\b|chelsea|motogp|bronson|wrestling|olympic|football|soccer|fifa|cricket|tennis|hockey|\bufc\b|\bnfl\b|\bcup\b|\brace\b|sports?|reaves|kessler|fofana|alonso|ducati|davis|goal|\bmatch\b|\bfc\b|hookem|athlet|starlympics|sports day|大会|スポーツ/i,
  tech: /\bai\b|robot|space\b|nasa|quantum|cyber|software|\bgpt\b|iphone|\bnano\b|star\s*rail|pokemon|ポケ/i,
  music: /song|music|concert|live in|residency|orchestra|singer|\balbum\b|spotify|\bbts\b|\bbini\b|\btour\b|melody|swan|スワンソング/i,
  oracle: /elect|vote|vota|senate|senado|debate|minister|president|labour|parliament|gobierno|politic|\bbill\b|referendum|vicvotes|presupuesto|mayor|delimitation|ballot/i,
  guardian: /earthquake|wildfire|disaster|crash|accident|condolence|famine|drought|rescue|\bwar\b|attack/i,
  water: /ocean|\bsea\b|river|\blake\b|flood|\bwave\b|\bship\b|isla/i,
  night: /ghost|moon|\bnight\b|horror|halloween|eclipse|lunar/i,
  forest: /forest|jungle|amazon|timber|wildfire/i,
};

export function hashString(value: string): number {
  let h = 2166136261;
  for (let i = 0; i < value.length; i++) {
    h ^= value.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function matchThemes(name: string): Theme[] {
  const found: Theme[] = [];
  for (const theme of Object.keys(THEMES) as Theme[]) {
    if (THEMES[theme].test(name)) found.push(theme);
  }
  return found;
}

export function freshness(data: TrendFile, now = Date.now()): { mode: 'LIVE' | 'SNAPSHOT'; ageMs: number } {
  const ageMs = now - Date.parse(data.generated_at);
  const source = (data.source ?? '').toLowerCase();
  const marked = source.includes('snapshot') || source.includes('sample') || source.includes('seed');
  const stale = !Number.isFinite(ageMs) || ageMs >= 24 * 60 * 60 * 1000 || ageMs < 0;
  return { mode: marked || stale ? 'SNAPSHOT' : 'LIVE', ageMs: Number.isFinite(ageMs) ? Math.max(0, ageMs) : 0 };
}

export function ageLabel(ageMs: number): string {
  const min = Math.round(ageMs / 60000);
  if (min >= 1440) return `${Math.floor(min / 1440)}d ago`;
  if (min < 90) return `${min} min ago`;
  const hr = Math.max(1, Math.round(min / 60));
  return `${hr} hr ago`;
}

export function formatCount(count: number | null): string {
  if (count == null) return '—';
  if (count >= 1_000_000) return `${(count / 1_000_000).toFixed(1)}M`;
  if (count >= 10_000) return `${Math.round(count / 1000)}k`;
  return count.toLocaleString('en-US');
}

function resolveSignal(region: FolkRegion, data: TrendFile): string | null {
  for (const key of region.signals) {
    const bucket = data.regions[key];
    if (bucket && Array.isArray(bucket.trends) && bucket.trends.length > 0) return key;
  }
  return null;
}

export function planSpawns(data: TrendFile): SpawnOrder[] {
  const groups = new Map<string, FolkRegion[]>();
  for (const region of REGIONS) {
    const signal = resolveSignal(region, data);
    if (!signal) continue;
    const list = groups.get(signal) ?? [];
    list.push(region);
    groups.set(signal, list);
  }
  const orders: SpawnOrder[] = [];
  for (const [signal, regions] of groups) {
    const trends = data.regions[signal].trends;
    const sum = trends.reduce((acc, trend) => acc + (typeof trend.tweet_count === 'number' ? trend.tweet_count : 0), 0);
    const log = Math.log10(sum + 1);
    let slots = Math.round(Math.max(regions.length, Math.min(regions.length * 3, log + 1)));
    slots = Math.min(8, Math.max(regions.length, slots));
    const ranked = [...trends].sort((a, b) => (b.tweet_count ?? 0) - (a.tweet_count ?? 0));
    for (let i = 0; i < slots; i++) {
      const region = regions[i % regions.length];
      const pool = CREATURES.filter((creature) => creature.regionId === region.id);
      if (!pool.length || !ranked.length) continue;
      const trend = ranked[i % ranked.length];
      const themes = matchThemes(trend.name);
      const themed = pool.filter((creature) => creature.tags.some((tag) => themes.includes(tag)));
      const choices = themed.length ? themed : pool;
      const pick = hashString(`${signal}|${trend.name}|${region.id}|${i}`) % choices.length;
      const creature = choices[pick];
      const anchor = region.anchors[hashString(`${creature.id}|${trend.name}|${i}`) % region.anchors.length];
      const jx = (hashString(`${anchor.name}|${creature.id}|x|${i}`) % 100) / 100 - 0.5;
      const jy = (hashString(`${anchor.name}|${creature.id}|y|${i}`) % 100) / 100 - 0.5;
      orders.push({
        creatureId: creature.id,
        regionId: region.id,
        anchorName: anchor.name,
        lat: anchor.lat + jy * 0.8,
        lon: anchor.lon + jx * 1.1,
        trend,
        ascended: themes.includes('tech') && creature.tags.includes('tech'),
        signal,
      });
    }
  }
  return orders;
}
