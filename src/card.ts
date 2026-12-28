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
    expanded: { state: true },
  };
  declare hass: { states: States };
  declare config: Config;
  declare expanded: boolean;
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
    article {
      min-width: 0;
    }
    .line {
      margin-bottom: 9px;
    }
    h3,
    .state,
    .reading,
    .controls {
      display: flex;
      align-items: center;
      gap: 7px;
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

    .reading ha-icon {
      margin: 0 3px;
    }
    .track {
      height: 8px;
      background: color-mix(in srgb, var(--accent) 20%, transparent);
      border-radius: 9px;
      margin-top: 6px;
      overflow: hidden;
    }
    .fill {
      height: 100%;
      background: var(--accent);
    }
    .metrics {
      display: grid;
      margin: 7px 0 0;
    }
    .value {
      font-size: 18px;
      font-weight: 600;
    }
    .label {
      font-size: 12px;
      color: var(--muted);
    }
    .quantity {
      font-size: 15px;
      font-weight: 550;
    }
    .grid {
      display: grid;
      margin: 18px 0 8px;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 168px), 1fr));
      gap: 10px;
    }
    article {
      border: 1px solid var(--line);
      padding: 12px;
      border-radius: 14px;
    }
    .line {
      display: block;
    }
    .state {
      margin: 6px 0;
    }
    .charge .label {
      display: none;
    }
    .metrics {
      grid-template-columns: 1fr;
      gap: 0;
    }
    .metrics > div {
      border-radius: 0;
      border-top: 1px solid var(--line);
      padding: 8px 0;
    }
    .reading {
      gap: 6px;
    }
    article {
      container: pack / inline-size;
    }
    .metrics .reading > div {
      display: flex;
      flex: 1;
      align-items: center;
      justify-content: space-between;
      gap: 4px;
      flex-wrap: wrap;
    }
    .quantity {
      margin: 0;
    }
    .metrics,
    .line,
    .charge {
      line-height: 1.35;
    }
    @container pack (max-width:185px) {
      .metrics ha-icon {
        display: none;
      }
      .metrics > div {
        padding: 6px 0;
      }
      .quantity {
        font-size: 14px;
      }
      .state {
        font-size: 12px;
      }
    }

    @container stack (max-width:425px) {
      .grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 6px;
      }
      article {
        padding: 7px;
      }
      .reading ha-icon {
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
    }
    .grid:has(article:only-child) {
      grid-template-columns: 1fr;
    }
    .warn {
      color: var(--error-color, #d44736);
      font-weight: 600;
    }
    .cells {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      display: grid;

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
    @container pack (max-width:140px) {
      .cell {
        font-size: 11px;
      }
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
    }
  `;
  render() {
    if (!this.hass || !this.config) return nothing;
    const states = this.hass.states;
    const packs = this.config.packs ?? discover(states);
    const data = packs.map((p) => read(states, p));
    const alarms = data.filter((d) => d.alarm === "on").length;
    return html`<ha-card
      ><main>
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
    documentationURL: string;
  }>;
};
(w.customCards ??= []).push({
  type: "battery-stack-card",
  name: "Battery Stack Card",
  description: "Compare battery packs and individual cells.",
  preview: true,
  documentationURL:
    "https://github.com/mneveroff/battery-stack-card#configure-sensors",
});
