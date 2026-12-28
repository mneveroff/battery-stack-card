import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { chromium } from "playwright-core";
import { discover, read, type States, type Config } from "../src/model.ts";

const states: States = {};
for (let n = 1; n <= 4; n++) {
  const id = "sensor.battery_pack" + n + "_";
  const values = {
    soc: [88, 84, 86, 82][n - 1],
    power: 420 + n * 8,
    temp_max: 28 + n / 2,
    state: "Charging",
    cell_delta_mv: 6,
  };
  for (const [key, v] of Object.entries(values))
    states[id + key] = {
      state: String(v),
      attributes: { unit_of_measurement: key === "power" ? "W" : "°C" },
    };
  states[id + "cell_delta_mv"].attributes = {
    cells: Array.from(
      { length: 16 },
      (_, i) => 3.34 + ((i * 3 + n) % 7) / 1000,
    ),
    balancing_cells: n === 2 ? [7] : [],
  };
  for (const k of ["balancing", "problem"])
    states["binary_sensor.battery_pack" + n + "_" + k] = {
      state: k === "balancing" && n === 2 ? "on" : "off",
      attributes: {},
    };
}
test("discovery requires matching entities and sorts pack numbers", () => {
  const more = JSON.parse(
    JSON.stringify(states).replaceAll("pack1_", "pack10_"),
  ) as States;
  assert.deepEqual(
    discover(more).map((p) => p.name),
    ["Pack 2", "Pack 3", "Pack 4", "Pack 10"],
  );
  assert.equal(
    discover({ [discover(states)[0].soc]: states[discover(states)[0].soc] })
      .length,
    0,
  );
});
test("balancing indices and voltage spread", () => {
  const v = read(states, discover(states)[1]);
  assert.equal(v.spread, 6);
  assert.deepEqual(v.balance, [7]);
});
test("manual mapping handles zero charge, different units and incomplete cells", () => {
  const s: States = {
    a: { state: "0", attributes: {} },
    b: { state: "3.3", attributes: {} },
    c: { state: "3304", attributes: { unit_of_measurement: "mV" } },
  };
  const p = { soc: "a", cells: ["b", "c"] };
  assert.equal(read(s, p).spread, 4);
  assert.equal(read(s, p).online, true);
  s.b.state = "unavailable";
  assert.equal(read(s, p).spread, null);
  s.a.state = "unknown";
  assert.equal(read(s, p).online, false);
});
test("unavailable cell source hides old attributes", () => {
  assert.deepEqual(
    read(
      { x: { state: "unavailable", attributes: { cells: [3, 4] } } },
      { soc: "x", cells: "x" },
    ).cells,
    [],
  );
});
type ElementWithConfig = HTMLElement & {
  setConfig(c: Config): void;
  hass: { states: States };
};
test(
  "browser renders packs, handles controls, mobile and the visual editor",
  { skip: !process.env.CHROMIUM },
  async () => {
    const browser = await chromium.launch({
      executablePath: process.env.CHROMIUM,
      args: ["--disable-gpu"],
    });
    try {
      const page = await browser.newPage({
        viewport: { width: 710, height: 900 },
        deviceScaleFactor: 2,
      });
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message));
      await page.setContent(
        "<style>body{font-family:Arial,sans-serif;margin:16px;background:#eff3f6}ha-card{border-radius:22px;background:white}body.dark{--bg:#192531;background:#101820;--primary-text-color:#eef6ff;--secondary-text-color:#b5c6d2;--divider-color:#38485b;--teal-color:#52d9b3}body.dark ha-card{background:#192531}</style>",
      );
      await page.addScriptTag({
        path: "dist/battery-stack-card.js",
        type: "module",
      });
      await page.evaluate(async (data) => {
        customElements.define(
          "ha-card",
          class extends HTMLElement {
            constructor() {
              super();
              this.style.cssText =
                "border-radius:22px;background:var(--bg,white)";
            }
          },
        );
        await customElements.whenDefined("battery-stack-card");
        for (const name of [
          "battery-stack-card",
          "battery-stack-card-editor",
        ]) {
          const e = document.createElement(name) as ElementWithConfig;
          e.hass = { states: data };
          e.setConfig({ type: "custom:battery-stack-card" });
          document.body.append(e);
        }
      }, states);
      const guide = await page.evaluate(() => {
        const { customCards } = window as Window & {
          customCards?: { type: string; documentationURL?: string }[];
        };
        return customCards?.find((c) => c.type === "battery-stack-card")
          ?.documentationURL;
      });
      assert.equal(
        guide,
        "https://github.com/mneveroff/battery-stack-card#configure-sensors",
      );
      const card = page.locator("battery-stack-card");
      assert.equal(await card.locator("article").count(), 4);
      assert.equal(
        await card
          .locator(".grid")
          .evaluate((e) => getComputedStyle(e).display),
        "grid",
      );
      const editor = page.locator("battery-stack-card-editor");
      await editor.getByText("Automatic discovery found 4 packs.").waitFor();
      if (process.env.SHOTS) {
        await card.screenshot({ path: "docs/overview.png" });
        await page.addStyleTag({
          content: `battery-stack-card-editor {
            display: block; max-width: 440px; padding: 16px 24px;
            background: white; --card-background-color: white;
            --primary-text-color: #212121; --divider-color: #adb5bd;
            line-height: 1.5; accent-color: #0078a5;
          }`,
        });
        await editor.getByLabel("Title").fill("Garage batteries");
        await editor.getByLabel("Show cells on open").check();
        await editor.screenshot({ path: "docs/editor.png" });
        await editor.getByLabel("Show cells on open").uncheck();
      }
      await card.getByText("Show cells").click();
      assert.equal(await card.locator(".cell").count(), 64);
      assert.equal(await card.locator(".active").count(), 1);
      await page.evaluate(() => document.body.classList.add("dark"));
      if (process.env.SHOTS) await card.screenshot({ path: "docs/cells.png" });
      await page.setViewportSize({ width: 320, height: 700 });
      assert.ok(await card.evaluate((e) => e.scrollWidth <= e.clientWidth));
      await editor.evaluate((e) =>
        e.addEventListener("config-changed", (event) =>
          (
            document.querySelector("battery-stack-card") as ElementWithConfig
          ).setConfig((event as CustomEvent<{ config: Config }>).detail.config),
        ),
      );
      const toggle = editor.getByRole("checkbox", {
        name: "Show cells on open",
      });
      await card.getByText("Hide cells").click();
      await toggle.check();
      assert.equal(await card.locator(".cell").count(), 64);
      await card.getByText("Hide cells").click();
      assert.equal(await toggle.isChecked(), true);
      await toggle.uncheck();
      assert.equal(await card.locator(".cell").count(), 0);
      await editor.getByText("Edit detected packs").click();
      await editor.getByText("Remove pack", { exact: true }).first().click();
      assert.equal(await card.locator("article").count(), 3);
      await editor.getByText("Remove manual packs and use discovery").click();
      if (process.env.SNAPSHOT) {
        const data = JSON.parse(
          readFileSync(process.env.SNAPSHOT, "utf8"),
        ) as States;
        await card.evaluate((e, s) => {
          (e as ElementWithConfig).hass = { states: s };
        }, data);
        await card.getByText("Show cells").click();
        assert.equal(await card.locator(".cell").count(), 64);
        assert.match(
          await card.locator("header").innerText(),
          /4 of 4 reporting/,
        );
      }
      assert.deepEqual(errors, []);
    } finally {
      await browser.close();
    }
  },
);
