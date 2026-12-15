import { LitElement, html, css, nothing } from "lit";
import { discover, type Config, type Pack, type States } from "./model.ts";
class Editor extends LitElement {
  static properties = { hass: { attribute: false }, config: { state: true } };
  declare hass: { states: States };
  declare config: Config;
  setConfig(c: Config) {
    this.config = c;
  }
  static styles = css`
    label {
      display: block;
      margin: 10px 0;
    }
    input:not([type="checkbox"]),
    select,
    button {
      box-sizing: border-box;
      color: var(--primary-text-color);
      background: var(--card-background-color);
      border: 1px solid var(--divider-color);
      border-radius: 6px;
      padding: 9px;
      font: inherit;
    }
    input:not([type="checkbox"]) {
      display: block;
      width: 100%;
    }
    fieldset {
      min-width: 0;
      border: 1px solid var(--divider-color);
      margin: 14px 0;
    }
    button {
      cursor: pointer;
    }
  `;
  updateConfig(patch: Partial<Config>) {
    const config = { ...this.config, ...patch };
    if (!config.packs?.length) delete config.packs;
    this.config = config;
    this.dispatchEvent(
      new CustomEvent("config-changed", {
        bubbles: true,
        composed: true,
        detail: { config },
      }),
    );
  }
  render() {
    if (!this.hass || !this.config) return nothing;
    const c = this.config,
      packs = c.packs ?? [],
      found = discover(this.hass.states);
    const list = Object.keys(this.hass.states)
      .filter((k) => /^(binary_)?sensor\./.test(k))
      .sort();
    const input = (
      label: string,
      value: string,
      fn: (s: string) => void,
      entities = false,
    ) =>
      html`<label
        >${label}<input
          list=${entities ? "entities" : nothing}
          .value=${value}
          @change=${(e: Event) => fn((e.target as HTMLInputElement).value.trim())}
      /></label>`;
    return html`${input("Title", c.title ?? "", (title) => this.updateConfig({ title }))}
      <label
        ><input
          type="checkbox"
          .checked=${!!c.show_cells}
          @change=${() => this.updateConfig({ show_cells: !c.show_cells })}
        />
        Show cells on open</label
      >
      <datalist id="entities">
        ${list.map((id) => html`<option value=${id}></option>`)}
      </datalist>
      ${
        packs.length
          ? html`<button
              @click=${() => this.updateConfig({ packs: undefined })}
            >
              Remove manual packs and use discovery
            </button>`
          : html`<p>Automatic discovery found ${found.length} packs.</p>
              ${found.length ? html`<button @click=${() => this.updateConfig({ packs: found })}>Edit detected packs</button>` : nothing}`
      }
      ${packs.map((p, i) => {
        const change = (patch: Partial<Pack>) =>
          this.updateConfig({
            packs: packs.map((v, j) => (i === j ? { ...v, ...patch } : v)),
          });
        const fields = {
          name: "Name",
          soc: "Charge (%)",
          power: "Power",
          temperature: "Temperature",
          state: "State",
          balancing: "Balancing (binary)",
          problem: "Alarm (binary)",
        };
        return html`<fieldset>
          <legend>Pack ${i + 1}</legend>
          ${(Object.keys(fields) as (keyof typeof fields)[]).map((k) =>
            input(
              fields[k],
              p[k] ?? "",
              (v) => {
                if (v || k !== "soc") change({ [k]: v });
              },
              k !== "name",
            ),
          )}
          ${input(
            "Cells (one attribute source or comma-separated sensors)",
            Array.isArray(p.cells) ? p.cells.join(", ") : (p.cells ?? ""),
            (v) =>
              change({
                cells: v.includes(",")
                  ? v
                      .split(",")
                      .map((s) => s.trim())
                      .filter(Boolean)
                  : v,
              }),
            true,
          )}
          ${Array.isArray(p.cells) ? nothing : input("Cell attribute", p.attribute ?? "cells", (attribute) => change({ attribute }))}
          <label
            >Cell units
            <select
              @change=${(e: Event) => change({ unit: ((e.target as HTMLSelectElement).value || undefined) as Pack["unit"] })}
            >
              ${["", "V", "mV"].map((u) => html`<option .selected=${u === (p.unit ?? "")} value=${u}>${u || "Auto"}</option>`)}
            </select></label
          >
          <button
            @click=${() => this.updateConfig({ packs: packs.filter((_, j) => i !== j) })}
          >
            Remove pack
          </button>
        </fieldset>`;
      })}
      ${input(
        packs.length
          ? "Add pack by charge sensor"
          : "Start manual setup with a charge sensor",
        "",
        (soc) => {
          if (soc) this.updateConfig({ packs: [...packs, { soc }] });
        },
        true,
      )} `;
  }
}
customElements.define("battery-stack-card-editor", Editor);
