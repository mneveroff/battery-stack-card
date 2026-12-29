# Battery Stack Card for Home Assistant

[![Battery Stack Card release](https://img.shields.io/github/v/release/mneveroff/battery-stack-card?label=release)](https://github.com/mneveroff/battery-stack-card/releases)
[![Card validation](https://img.shields.io/github/actions/workflow/status/mneveroff/battery-stack-card/validate.yml?branch=main&event=push&label=validation)](https://github.com/mneveroff/battery-stack-card/actions/workflows/validate.yml)
[![MIT licence](https://img.shields.io/badge/licence-MIT-blue)](LICENSE)
[![Sponsor on GitHub](https://img.shields.io/badge/Sponsor-mneveroff-ea4aaa)](https://github.com/sponsors/mneveroff)

Compare battery charge, power, temperature and cell spread side by side.
Select **Show cells** to see the highest and lowest voltages.
The card highlights balancing cells when the BMS reports them.
You need existing battery sensors and an editable dashboard.

[![Open Battery Stack Card in Home Assistant Marketplace](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=mneveroff&repository=battery-stack-card&category=plugin)

[Installation](#installation) · [Configure sensors](#configure-sensors) · [YAML examples](#yaml-examples) · [Report a problem](https://github.com/mneveroff/battery-stack-card/issues/new) · [Support](#support-my-work)

[![Four packs in Home Assistant with sample readings](docs/overview.png)](#configure-sensors)

## Installation

1. As an administrator, open **Settings → Marketplace** and search for **Battery Stack Card**.
2. Select **Install** and confirm.
   Restart Home Assistant if prompted.

Marketplace handles updates and registers the card automatically unless you manage [dashboard resources in YAML](https://contributors.home-assistant.io/frontend/custom-ui/resources/).

<details>
<summary>Manual installation without Marketplace</summary>

1. Save [battery-stack-card.js](https://github.com/mneveroff/battery-stack-card/releases/latest/download/battery-stack-card.js) in the `www` folder next to `configuration.yaml`.
   If you created the folder, restart Home Assistant.
2. Open **Settings → Dashboards → ⋮ → Resources → Add resource**.
   Enter `/local/battery-stack-card.js?v=0.1.2` and select **JavaScript module**.

To update, replace the file and change the version in the resource URL.
If you switch to Marketplace, remove the manual resource first to avoid loading the card twice.

</details>

### Add the card to a dashboard

1. Reload your browser and edit a dashboard or [create one](https://my.home-assistant.io/redirect/lovelace_dashboards/).
2. Select **Add card** and search for **Battery Stack Card**.
3. Check the pack count.
   If a pack is missing, [choose its sensors](#configure-sensors).
   Select **Save**.

A wide section fits four packs side by side.

## Configure sensors

The card finds packs from [Seplos USB](https://github.com/mneveroff/seplos-v3-rs485#installation) or [Seplos Bluetooth in primary mode](https://github.com/mneveroff/seplos-v3-ble#installation).
It looks for numbered pairs such as `sensor.battery_pack1_soc` and `sensor.battery_pack1_cell_delta_mv`.
Bluetooth shadow mode skips discovery.

Select **Show cells on open** to start with the cell voltages visible.
On the dashboard, **Show cells** and **Hide cells** only change the current view.

![Battery Stack Card editor with four detected packs and Show cells on open selected](docs/editor.png)

### Choose sensors manually

- To keep the packs the card found and change individual sensors, select **Edit detected packs**.
- To start from scratch, enter a charge sensor under **Start manual setup with a charge sensor**.
- Use **Add pack by charge sensor** for each remaining pack.
  Power, temperature and cell readings are optional.

Manual selections replace automatic discovery.
Select **Remove manual packs and use discovery** to switch back.
A pack counts as reporting when its charge sensor reads between 0% and 100%.

![Cell voltages with sample data and one balancing cell](docs/cells.png)

### YAML examples

After installation, paste one example into **Add card → Manual** on an editable dashboard.

To use discovery and start with cells visible, use this configuration.

```yaml
type: custom:battery-stack-card
show_cells: true
```

For manual setup, only the charge sensor is required per pack.
Use your own entity IDs.

```yaml
type: custom:battery-stack-card
title: Garage batteries
packs:
  - name: House
    soc: sensor.house_soc
    power: sensor.house_power
    temperature: sensor.house_temperature
    balancing: binary_sensor.house_balancing
    problem: binary_sensor.house_problem
    cells: sensor.house_bms
    attribute: cells
    unit: V
  - name: Shed
    soc: sensor.shed_soc
    cells:
      - sensor.shed_cell_1
      - sensor.shed_cell_2
```

A single cell source needs a list of voltages in an attribute.
The default attribute is `cells` in volts.
The optional `balancing_cells` attribute lists cell numbers starting at 1.
Separate cell sensors use their own units.
Set `unit` to `V` or `mV` to override them.
The card hides the spread if a cell reading is missing from a configured list.

## Help

[Report a card problem](https://github.com/mneveroff/battery-stack-card/issues/new) with the card version, Home Assistant version and a short example using fictional entity IDs.
For a new battery model, [report the reader and hardware](https://github.com/mneveroff/home-assistant-apps#hardware-compatibility).

## Development

Use Node.js 24 and run `npm ci`.
Run `CHROMIUM=/path/to/chromium npm test` to build the card and run the unit and browser tests.

## Support my work

If you found this useful, you can [sponsor me](https://github.com/sponsors/mneveroff), [buy me a pint](https://donate.stripe.com/dR6fZJ5Tu4yA2pq145) or [see other ways to help](https://github.com/mneveroff/home-assistant-apps/blob/main/SUPPORT.md).

## Licence

[MIT](LICENSE)
