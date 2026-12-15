# Battery Stack Card for Home Assistant

Compare charge, power, temperature, cell spread and balancing for each battery.
Choose **Show cells** to check the individual cell voltages.

This is a private preview.
The release and Marketplace submission are on hold.

## Preview

Use the default Seplos V3 MQTT entities or select your own charge sensors in the visual editor.
The preview switch changes the layout for the current view.

```yaml
type: custom:battery-stack-card
preview: true
layout: tiles
show_cells: false
```

Choose `tiles`, `rows` or `compare` for the initial layout.
Automatic discovery looks for matching `sensor.battery_pack1_soc` and `sensor.battery_pack1_cell_delta_mv` entities for each pack number.
The spread sensor supplies the cell voltages in its `cells` attribute and the active cell numbers in `balancing_cells`.
A pack counts as reporting when its charge is between 0 and 100%.
The card relies on Home Assistant for availability.

## Development

Use Node.js 24 and run `npm ci`.
Run `CHROMIUM=/path/to/chromium npm test` to build the card and run the unit and browser tests.
