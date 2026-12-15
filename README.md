# Battery Stack Card for Home Assistant

Compare battery charge, power, temperature and cell spread side by side.
Select **Show cells** to see which cells are highest, lowest or balancing.

[![Open Battery Stack Card in Home Assistant Marketplace](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=mneveroff&repository=battery-stack-card&category=plugin)

[Installation](#installation) · [Configure sensors](#configure-sensors) · [Sponsor](https://github.com/sponsors/mneveroff)

![Four packs in Home Assistant with sample readings](docs/overview.png)

## Installation

This is a dashboard card for existing Home Assistant sensors.
It needs no other custom card.

1. [Open Battery Stack Card in Marketplace](https://my.home-assistant.io/redirect/marketplace_repository/?owner=mneveroff&repository=battery-stack-card&category=plugin).
   If asked, connect GitHub and select **Add** to add the repository.
2. Select **Install**, confirm and reload your browser.
3. Edit your dashboard, select **Add card** and search for **Battery Stack Card**.
4. Check the pack count and select **Save**.
   Use a wide section to see four packs side by side.

You can also open **Settings → Marketplace → Add from link** and enter `mneveroff/battery-stack-card`.
Choose **Dashboard** if Home Assistant asks for the type.
Marketplace manages updates and registers the dashboard resource automatically unless you manage resources in YAML.

<details>
<summary>Manual installation without Marketplace</summary>

Use one installation method to avoid loading the card twice.

1. Download [battery-stack-card.js](https://github.com/mneveroff/battery-stack-card/releases/latest/download/battery-stack-card.js) and save it in the `www` folder next to `configuration.yaml`.
   If you just created the folder, restart Home Assistant once.
2. Open **Settings → Dashboards → ⋮ → Resources → Add resource**.
   Enter `/local/battery-stack-card.js?v=0.1.1` and select **JavaScript module**.
3. Reload your browser.
   Edit your dashboard, select **Add card**, search for **Battery Stack Card** and select it.
4. Check the pack count and select **Save**.
   For four packs side by side, give the card enough width in a wide section.

To update, replace the file, change the version in the resource URL and reload your browser.
If you manage resources in YAML, follow [Home Assistant’s resource guide](https://contributors.home-assistant.io/frontend/custom-ui/resources/).

</details>

## Configure sensors

With the default [Seplos V3 USB](https://github.com/mneveroff/seplos-v3-rs485) or [Seplos V3 Bluetooth](https://github.com/mneveroff/seplos-v3-ble) primary MQTT entities, the card finds each numbered pair of `sensor.battery_pack1_soc` and `sensor.battery_pack1_cell_delta_mv` automatically.
A pack counts as reporting if its charge is between 0 and 100%.
The card relies on Home Assistant for sensor availability.

For other batteries or renamed entities, enter the first charge sensor in the visual editor.
Add the other sensors you have, then add each remaining pack by charge sensor.
Use **Edit detected packs** to customise the discovered list.
Manual selections replace discovery until you switch back.

**Show cells on open** starts off.
Turn it on in the editor to save an expanded view.
The **Show cells** and **Hide cells** buttons only change the current view.

![Cell voltages with sample data and one balancing cell](docs/cells.png)

### YAML examples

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

## Development

Use Node.js 24 and run `npm ci`.
Run `CHROMIUM=/path/to/chromium npm test` to build the card and run the unit and browser tests.
