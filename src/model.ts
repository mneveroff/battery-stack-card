export type State = { state: string; attributes: Record<string, unknown> };
export type States = Record<string, State>;
export type Pack = {
  name?: string;
  soc: string;
  power?: string;
  temperature?: string;
  state?: string;
  balancing?: string;
  problem?: string;
  cells?: string | string[];
  attribute?: string;
  unit?: "V" | "mV";
};
export type Config = {
  type: string;
  title?: string;
  layout?: "tiles" | "rows" | "compare";
  preview?: boolean;
  packs?: Pack[];
  show_cells?: boolean;
};

export function discover(states: States): Pack[] {
  return Object.keys(states)
    .flatMap((id) => {
      const n = /^sensor\.battery_pack(\d+)_soc$/.exec(id)?.[1];
      return n && states["sensor.battery_pack" + n + "_cell_delta_mv"]
        ? [+n]
        : [];
    })
    .sort((a, b) => a - b)
    .map((n) => {
      const p = "battery_pack" + n + "_";
      const s = "sensor." + p;
      return {
        name: "Pack " + n,
        soc: s + "soc",
        power: s + "power",
        state: s + "state",
        cells: s + "cell_delta_mv",
        temperature: s + "temp_max",
        balancing: "binary_sensor." + p + "balancing",
        problem: "binary_sensor." + p + "problem",
      };
    });
}

export function numberOf(v: unknown) {
  if (typeof v !== "number" && (typeof v !== "string" || !v.trim()))
    return null;
  return Number.isFinite(+v) ? +v : null;
}

export function read(states: States, p: Pack) {
  const get = (id?: string) => (id ? states[id] : undefined);
  const val = (id?: string) => get(id)?.state;
  const metric = (id?: string) => {
    const n = numberOf(val(id));
    return n === null
      ? "N/A"
      : n.toLocaleString(undefined, { maximumFractionDigits: 2 }) +
          " " +
          (get(id)?.attributes.unit_of_measurement ?? "");
  };
  const soc = numberOf(val(p.soc));
  const online = soc !== null && soc >= 0 && soc <= 100;
  const source = typeof p.cells === "string" ? get(p.cells) : undefined;
  const attrs =
    source && !["unknown", "unavailable"].includes(source.state)
      ? source.attributes
      : {};
  const ids = Array.isArray(p.cells) ? p.cells : undefined;
  const raw = ids ? ids.map(val) : attrs[p.attribute || "cells"];
  const cells = (Array.isArray(raw) ? raw : []).map((v, i) => {
    const n = numberOf(v);
    const unit =
      p.unit ?? (ids ? get(ids[i])?.attributes.unit_of_measurement : "V");
    return n === null ? null : Math.round(n * (unit === "mV" ? 1 : 1000));
  });
  const complete = cells.length > 0 && cells.every((v) => v !== null);
  const low = complete ? Math.min(...cells) : null;
  const high = complete ? Math.max(...cells) : null;
  const spread = high !== null && low !== null ? high - low : null;
  const balance = Array.isArray(attrs.balancing_cells)
    ? attrs.balancing_cells
    : [];
  const status = val(p.state);
  const alarm = val(p.problem);
  return {
    online,
    soc,
    power: metric(p.power),
    temp: metric(p.temperature),
    alarm,
    status: !online
      ? "SOC unavailable"
      : status && !["unknown", "unavailable"].includes(status)
        ? status
        : "",
    balancing: val(p.balancing),
    cells,
    low,
    high,
    spread,
    balance,
  };
}
