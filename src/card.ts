import { LitElement, html, css, nothing } from "lit";
import {
  discover,
  read,
  type Config,
  type States,
  type Pack,
} from "./model.ts";
import "./editor.ts";

class Stack extends LitElement {
  static properties = {
    hass: { attribute: false },
    config: { state: true },
    layout: { state: true },
    expanded: { state: true },
  };
  declare hass: { states: States };
  declare config: Config;
  declare expanded: boolean;
  declare layout: NonNullable<Config["layout"]>;
  static getConfigElement() {
    return document.createElement("battery-stack-card-editor");
  }
  static getStubConfig() {
    return { type: "custom:battery-stack-card" };
  }
  setConfig(c: Config) {
    if (
      c.packs !== undefined &&
      (!Array.isArray(c.packs) ||
        c.packs.some(
          (p) =>
            !p ||
            typeof p.soc !== "string" ||
            !p.soc.trim() ||
            (p.cells != null &&
              typeof p.cells !== "string" &&
              !Array.isArray(p.cells)),
        ))
    )
      throw Error(
        "Each pack needs a charge sensor. Use one entity or a list for cells.",
      );
    this.config = c;
    this.layout = c.layout ?? "tiles";
    this.expanded = c.show_cells ?? false;
  }
  getCardSize() {
    return 2 + (this.config?.packs?.length ?? 4) * (this.expanded ? 6 : 3);
  }
  getGridOptions() {
    return { columns: 12, rows: "auto" };
  }
  static styles = css`
    :host {
      display: block;
      --ink: var(--primary-text-color, #172936);
      --muted: var(--secondary-text-color, #586d78);
      --line: var(--divider-color, #dbe4e9);
      --accent: var(--teal-color, #0ca590);
    }
    ha-card {
      display: block;
      container: stack / inline-size;
      color: var(--ink);
      font-size: 14px;
      font-variant-numeric: tabular-nums;
    }
    main {
      padding: 18px;
    }
    header,
    .line {
      display: flex;
      justify-content: space-between;
      gap: 8px;
      align-items: center;
      flex-wrap: wrap;
    }
    h2,
    h3 {
      margin: 0;
      overflow-wrap: anywhere;
      font-weight: 600;
    }
    h2 {
      font-size: 20px;
    }
    h3 {
      font-size: 16px;
    }
    button {
      font: inherit;
      color: inherit;
      cursor: pointer;
      background: transparent;
      border: 1px solid var(--line);
      border-radius: 24px;
      padding: 8px 14px;
    }
    button:hover {
      background: color-mix(in srgb, var(--accent) 12%, transparent);
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 315px), 1fr));
      gap: 20px;
      margin: 18px 0 8px;
    }
    article {
      min-width: 0;
    }
    .line {
      margin-bottom: 9px;
    }
    h3,
    .state,
    .reading,
    .controls,
    .buttons {
      display: flex;
      align-items: center;
      gap: 7px;
    }
    .buttons {
      gap: 2px;
      border-radius: 24px;
      background: var(--secondary-background-color, #edf2f5);
      padding: 3px;
    }
    .buttons button {
      border: 0;
      padding: 7px 12px;
      font-size: 13px;
    }
    .buttons button[aria-pressed="true"] {
      background: var(--card-background-color, white);
      box-shadow: 0 1px 4px #0002;
      color: var(--primary-color, #0277bd);
      font-weight: 600;
    }
    .controls {
      flex-wrap: wrap;
    }
    ha-icon {
      --mdc-icon-size: 21px;
      flex: none;
    }
    .state ha-icon {
      --mdc-icon-size: 16px;
    }
    .state {
      gap: 4px;
    }
    .reading {
      gap: 10px;
    }
    .reading ha-icon {
      margin: 0 3px;
    }
    .charge,
    .metrics > div {
      padding: 11px;
      border: 1px solid var(--line);
      border-radius: var(--ha-card-border-radius, 12px);
      background: var(
        --ha-card-background,
        var(--card-background-color, white)
      );
    }
    .track {
      height: 25px;
      background: color-mix(in srgb, var(--accent) 20%, transparent);
      border-radius: 9px;
      margin-top: 10px;
      overflow: hidden;
    }
    .fill {
      height: 100%;
      background: var(--accent);
    }
    .metrics {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 7px;
      margin: 7px 0 0;
    }
    .label {
      font-weight: 600;
      color: inherit;
      font-size: 14px;
    }
    .quantity,
    .value {
      margin: 2px 0 0;
      font-size: 13px;
    }
    .rows .grid {
      grid-template-columns: 1fr;
      gap: 0;
    }
    .rows article {
      display: grid;
      grid-template-columns: 1.1fr 1fr 4fr;
      align-items: center;
      gap: 12px;
      border-top: 1px solid var(--line);
      padding: 14px 0;
    }
    .rows .line {
      margin: 0;
      display: block;
    }
    .rows .state {
      margin-top: 4px;
    }
    .rows .metrics {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      margin: 0;
      gap: 5px;
    }
    .rows .charge,
    .rows .metrics > div,
    .compare .charge,
    .compare .metrics > div {
      background: none;
      border: none;
      padding: 0;
    }
    .rows .charge ha-icon,
    .rows .charge .label,
    .rows h3 ha-icon {
      display: none;
    }
    .rows .reading {
      gap: 1px;
    }
    .rows .value,
    .compare .value {
      font-size: 18px;
      font-weight: 600;
    }
    .rows .label,
    .compare .label {
      font-size: 12px;
      font-weight: 400;
      color: var(--muted);
    }
    .rows .quantity,
    .compare .quantity {
      font-size: 15px;
      font-weight: 550;
    }
    .rows .track,
    .compare .track {
      margin: 6px 0 0;
      height: 8px;
    }
    .rows .cells {
      grid-column: 1/-1;
      margin-top: 2px;
    }
    .compare .grid {
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 168px), 1fr));
      gap: 10px;
    }
    .compare article {
      border: 1px solid var(--line);
      padding: 12px;
      border-radius: 14px;
    }
    .compare .line {
      display: block;
    }
    .compare .state {
      margin: 6px 0;
    }
    .compare .charge .label {
      display: none;
    }
    .compare .metrics {
      grid-template-columns: 1fr;
      gap: 0;
    }
    .compare .metrics > div {
      border-radius: 0;
      border-top: 1px solid var(--line);
      padding: 8px 0;
    }
    .compare .reading {
      gap: 6px;
    }
    .compare article {
      container: pack / inline-size;
    }
    .compare .metrics .reading > div {
      display: flex;
      flex: 1;
      align-items: center;
      justify-content: space-between;
      gap: 4px;
      flex-wrap: wrap;
    }
    .compare .quantity {
      margin: 0;
    }
    .compare .metrics,
    .compare .line,
    .compare .charge {
      line-height: 1.35;
    }
    @container pack (max-width:185px) {
      .compare .metrics ha-icon {
        display: none;
      }
      .compare .metrics > div {
        padding: 6px 0;
      }
      .compare .quantity {
        font-size: 14px;
      }
      .compare .state {
        font-size: 12px;
      }
    }
    .compare .cells {
      grid-template-columns: repeat(2, 1fr);
    }
    @container (max-width:765px) {
      .rows article {
        grid-template-columns: 1fr 1fr;
      }
      .rows .metrics {
        grid-column: 1/-1;
      }
      .rows .metrics ha-icon {
        display: none;
      }
    }
    @container stack (max-width:425px) {
      .rows .metrics {
        grid-template-columns: 1fr 1fr;
      }
      .rows .metrics ha-icon {
        display: inline-block;
      }
      .compare .grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 6px;
      }
      .compare article {
        padding: 7px;
      }
      .compare .reading ha-icon {
        display: none;
      }
      .state {
        flex-wrap: wrap;
      }
      .reading {
        gap: 2px;
      }
      .controls {
        margin-top: 6px;
      }
      .compare .cell {
        font-size: 11px;
      }
    }
    .warn {
      color: var(--error-color, #d44736);
      font-weight: 600;
    }
    .cells {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(54px, 1fr));
      gap: 4px;
      margin-top: 12px;
    }
    .cell {
      text-align: center;
      padding: 6px 0;
      border-radius: 6px;
      background: color-mix(in srgb, currentColor 5%, transparent);
      font-size: 13px;
    }
    .low {
      background: color-mix(in srgb, #379cf7 22%, transparent);
    }
    .high {
      background: color-mix(in srgb, #ffa01c 27%, transparent);
    }
    .active {
      box-shadow: inset 0 0 0 2px var(--accent);
    }
    .hint {
      margin-top: 6px;
    }
    .cell small {
      display: block;
      font-size: 11px;
      margin-bottom: 2px;
    }
    @container stack (max-width:380px) {
      main {
        padding: 12px;
      }
      article {
        padding: 12px;
      }
    }
  `;
  render() {
    if (!this.hass || !this.config) return nothing;
    const states = this.hass.states;
    const packs = this.config.packs ?? discover(states);
    const data = packs.map((p) => read(states, p));
    const alarms = data.filter((d) => d.alarm === "on").length;
    return html`<ha-card
      ><main class=${this.layout}>
        <header>
          <div>
            <h2>${this.config.title || "Battery stack"}</h2>
            <div class="hint">
              ${data.filter((d) => d.online).length} of ${packs.length}
              reporting
              ${alarms ? html`<span class="warn"> · Alarms: ${alarms}</span>` : nothing}
            </div>
          </div>
          <div class="controls">
            ${this.config.preview ? html`<div class="buttons">${(["tiles", "rows", "compare"] as const).map((layout) => html`<button aria-pressed=${this.layout === layout} @click=${() => (this.layout = layout)}>${layout[0].toUpperCase() + layout.slice(1)}</button>`)}</div>` : nothing}
            ${packs.some((p) => p.cells) ? html`<button aria-expanded=${this.expanded} @click=${() => (this.expanded = !this.expanded)}>${this.expanded ? "Hide cells" : "Show cells"}</button>` : nothing}
          </div>
        </header>
        ${!packs.length ? html`<p>No packs found. Check the Seplos entities or select your sensors in the card editor.</p>` : nothing}
        <div class="grid">${packs.map((p, i) => this.tile(p, data[i], i))}</div>
        ${this.expanded && packs.some((p) => p.cells) ? html`<div class="hint">Cell voltages in V · Blue L = lowest · Amber H = highest · Outline = balancing</div>` : nothing}
      </main></ha-card
    >`;
  }
  tile(p: Pack, d: ReturnType<typeof read>, i: number) {
    const icon = (name: string, color = "currentColor") =>
      html`<ha-icon style=${"color:" + color} icon=${"mdi:" + name}></ha-icon>`;
    const metric = (
      label: string,
      value: string,
      name: string,
      color: string,
    ) =>
      html`<div class="reading">
        ${icon(name, color)}
        <div>
          <div class="label">${label}</div>
          <div class="quantity">${value}</div>
        </div>
      </div>`;
    return html`<article>
      <div class="line">
        <h3>${icon("battery-outline")}${p.name || "Pack " + (i + 1)}</h3>
        <small class="state"
          >${d.status}
          ${d.alarm === "on" ? html`<strong class="warn" role="alert">Alarm</strong>` : p.problem ? (d.alarm === "off" ? html`${icon("check-circle")} OK` : "Alarm unknown") : nothing}</small
        >
      </div>
      <div class="charge">
        <div class="reading">
          ${icon("battery", "var(--accent)")}
          <div>
            <div class="label">State of charge</div>
            <div class="value">
              ${d.online ? Number(d.soc!.toFixed(2)) + "%" : "N/A"}
            </div>
          </div>
        </div>
        <div class="track">
          <div
            class="fill"
            style=${"width:" + (d.online ? d.soc : 0) + "%"}
          ></div>
        </div>
      </div>
      <div class="metrics">
        ${p.power ? metric("Power", d.power, "lightning-bolt", "#ffb300") : nothing}${p.temperature ? metric(p.temperature.endsWith("_temp_max") ? "Hottest cell" : "Temperature", d.temp, "thermometer", "#ff642b") : nothing}
        ${p.cells ? metric("Cell spread", d.spread === null ? "N/A" : d.spread + " mV", "arrow-expand-vertical", "#2196f3") : nothing}
        ${p.balancing ? metric("Balancing", d.balancing === "on" ? "On" : d.balancing === "off" ? "Off" : "N/A", "scale-balance", d.balancing === "on" ? "#a967dc" : "var(--muted)") : nothing}
      </div>
      ${
        this.expanded && p.cells
          ? d.cells.length
            ? html`<div class="cells">
                ${d.cells.map((v, j) => {
                  const tag =
                    d.spread && v === d.high
                      ? "high"
                      : d.spread && v === d.low
                        ? "low"
                        : "";
                  const active = d.balance.includes(j + 1);
                  return html`<span
                    class=${"cell " + tag + (active ? " active" : "")}
                    ><small
                      >${j + 1}${tag ? " " + tag[0].toUpperCase() : ""}${active ? " B" : ""}</small
                    >${v === null ? "N/A" : (v / 1000).toFixed(3)}</span
                  >`;
                })}
              </div>`
            : html`<p>Cell readings unavailable</p>`
          : nothing
      }
    </article>`;
  }
}
customElements.define("battery-stack-card", Stack);
const w = window as Window & {
  customCards?: Array<{
    type: string;
    name: string;
    description: string;
    preview: boolean;
  }>;
};
(w.customCards ??= []).push({
  type: "battery-stack-card",
  name: "Battery Stack Card",
  description: "Compare battery packs and individual cells.",
  preview: true,
});
