<p align="center">
  <img src="assets/icon.png" width="128" alt="Zapny Yardforce Mower Card">
</p>

<h1 align="center">Zapny Yardforce Mower Card</h1>

<p align="center">
  English · <a href="https://github.com/zapny-ha/zapny-yardforce-mower-card/blob/main/README.sk.md">Slovensky</a> · <a href="https://zapny.eu">zapny.eu</a>
</p>

<p align="center">
  <a href="https://www.home-assistant.io/integrations/marketplace/"><img src="https://img.shields.io/badge/Marketplace-Custom-orange.svg" alt="Marketplace: custom repository"></a>
  <img src="https://img.shields.io/github/v/release/zapny-ha/zapny-yardforce-mower-card" alt="Release">
</p>

---

**Zapny Yardforce Mower Card** is a dashboard card for [Home Assistant][home-assistant] with an
animated Yard Force mower and the controls of the [Zapny Yardforce][integration] integration. It
is part of the [Zapny](https://zapny.eu) family: small, dependable add-ons for Home
Assistant.

Based on [cociweb/lawn-mower-card][upstream] 1.6.1 (MIT).

<img src="assets/card.png" alt="The card in the light and the dark theme" width="600">

## Mowers

<img src="assets/models.png" alt="Six mowers, in color and in black and white" width="700">

The card draws the X50i, X60i, X80i, X100i, AMIRO 350i and AMIRO 400i, in color or in black
and white. It takes the model from the integration (0.7.0 or newer). You can choose another
one in the card's editor. The model only changes the drawing.

The X models share one body, and so do the two AMIRO models. They differ in the label.

## What it shows

- The mower from above. It mows, follows the wire home, charges in its station, pauses,
  reports a fault or turns grey when it is unavailable.
- Buttons to start, pause and send the mower to its station.
- The settings that the integration offers:

| Setting                    | Control            |
| -------------------------- | ------------------ |
| Mowing schedule            | switch, next start |
| Edge cutting               | switch             |
| Edge width                 | centimetres        |
| Ultrasonic sensor          | switch             |
| Ultrasonic sensor distance | 30 to 60 cm        |
| Rain sensor                | switch             |
| Delay after rain           | minutes            |
| Mower clock                | synchronize button |

The card finds these entities by itself, also after you rename them. It leaves out those
that your mower doesn't have. The settings need integration 0.4.0 or newer, edge width 0.5.0. To edit the
schedule itself, use the integration's own panel or schedule card.

## Installation

1. Go to **Settings > Marketplace**, select **Add from link** and enter
   `https://github.com/zapny-ha/zapny-yardforce-mower-card`.
2. Install **Zapny Yardforce Mower Card** and reload the page.
3. Edit a dashboard, choose **Add card** and find **Zapny Yardforce Mower Card**.

On Home Assistant 2026.10 or older, add the same link in HACS under **Custom repositories**,
type **Dashboard**.

**Updating from 0.4.0 or older:** the card has a new name and a new file since 0.5.0.

1. Update the card in the Marketplace and reload the page.
2. In **Settings > Dashboards > Resources**, keep the entry that ends with
   `zapny-yardforce-mower-card.js` and delete entries
   that end with `lawn-mower-card-yardforce-x50i.js`.
3. In your dashboard, change `type: custom:lawn-mower-card-yardforce-x50i` to
   `type: custom:zapny-yardforce-mower-card`. The other options stay.

To install by hand, copy `zapny-yardforce-mower-card.js` to `config/www` and add
`/local/zapny-yardforce-mower-card.js` as a JavaScript module in
**Settings > Dashboards > Resources**.

## Configuration

Most options are in the visual editor. In YAML:

```yaml
type: custom:zapny-yardforce-mower-card
entity: lawn_mower.yard_force_x50i
```

| Name                 |   Type    | Default      | Description                                                                                    |
| -------------------- | :-------: | ------------ | ---------------------------------------------------------------------------------------------- |
| `entity`             | `string`  | **Required** | The `lawn_mower` entity.                                                                       |
| `show_settings`      | `boolean` | `true`       | Show the settings of the mower.                                                                |
| `settings_collapsed` | `boolean` | `false`      | Fold the settings until you open them.                                                         |
| `compact_view`       | `boolean` | `false`      | Small mower in one row with the status.                                                        |
| `animated`           | `boolean` | `true`       | Animate the mower. The system setting to reduce motion wins.                                   |
| `model`              | `string`  | `auto`       | `x50i`, `x60i`, `x80i`, `x100i`, `amiro_350i` or `amiro_400i`. `auto` follows the integration. |
| `drawing`            | `string`  | `color`      | `color` or `black_white`.                                                                      |
| `image`              | `string`  | Optional     | Path to your own image instead of the mower. It is not animated.                               |
| `battery`            | `string`  | found        | Battery sensor, if it is not on the mower's device.                                            |
| `temperature`        | `string`  | Optional     | Temperature sensor.                                                                            |
| `humidity`           | `string`  | Optional     | Humidity sensor.                                                                               |
| `map`                | `string`  | Optional     | Camera or image to show instead of the mower.                                                  |
| `map_refresh`        | `integer` | `5`          | Seconds between map updates.                                                                   |
| `show_name`          | `boolean` | `true`       | Show the name.                                                                                 |
| `show_status`        | `boolean` | `true`       | Show the status.                                                                               |
| `show_toolbar`       | `boolean` | `true`       | Show the buttons.                                                                              |
| `show_shortcuts`     | `boolean` | `true`       | Show the shortcuts.                                                                            |
| `stats`              | `object`  | Optional     | Custom statistics for each state.                                                              |
| `actions`            | `object`  | Optional     | Your own services for the buttons.                                                             |
| `shortcuts`          |  `array`  | Optional     | Extra buttons with your own services.                                                          |

### `stats` object

You can use any attribute of lawn mower or even any entity by `entity_id` to display by stats section. You can also combine `attribute` with `entity_id` to extract an attribute value of specific entity:

| Name             |   Type   | Default  | Description                                                                                          |
| ---------------- | :------: | -------- | ---------------------------------------------------------------------------------------------------- |
| `entity_id`      | `string` | Optional | An entity_id with state, i.e. `sensor.lawn-mower`.                                                   |
| `attribute`      | `string` | Optional | Attribute name of the stat, i.e. `filter_left`.                                                      |
| `value_template` | `string` | Optional | Jinja2 template returning a value. `value` variable represents the `entity_id` or `attribute` state. |
| `unit`           | `string` | Optional | Unit of measure, i.e. `hours`.                                                                       |
| `subtitle`       | `string` | Optional | Friendly name of the stat, i.e. `Filter`.                                                            |

### `actions` object

You can call your own service instead of a button's default action. The buttons are `start`, `pause`, `resume` and `dock`. Home Assistant has no `stop` and `locate` for mowers, so these two buttons appear only when you set their service here.

| Name           |   Type   | Default                           | Description                                    |
| -------------- | :------: | --------------------------------- | ---------------------------------------------- |
| `service`      | `string` | Optional                          | A service to call, i.e. `script.mow_backyard`. |
| `service_data` | `object` | `service_data` for `service` call |

### `shortcuts` object

You can defined [custom scripts][ha-scripts] for custom actions i.e mowing specific areas and add them to this card with `shortcuts` option.

| Name           |   Type   | Default                           | Description                                       |
| -------------- | :------: | --------------------------------- | ------------------------------------------------- |
| `name`         | `string` | Optional                          | Friendly name of the action, i.e. `mow backyard`. |
| `service`      | `string` | Optional                          | A service to call, i.e. `script.mow_backyard`.    |
| `icon`         | `string` | Optional                          | Any icon for action button.                       |
| `link`         | `string` | Optional                          | A link to navigate to instead of an action.       |
| `service_data` | `object` | `service_data` for `service` call |

## Theming

The card takes its colors from the Home Assistant theme and adds the Zapny amber for what is
switched on. To change it, set `zapny-theme-accent` in your theme.

This card can be styled by changing the values of these CSS properties (globally or per-card via [`card-mod`][card-mod]):

| Variable                    | Default value                                                    | Description                          |
| --------------------------- | ---------------------------------------------------------------- | ------------------------------------ |
| `--vc-background`           | `var(--ha-card-background, var(--card-background-color, white))` | Background of the card               |
| `--vc-primary-text-color`   | `var(--primary-text-color)`                                      | Lawn Mower name, stats values, etc   |
| `--vc-secondary-text-color` | `var(--secondary-text-color)`                                    | Status, stats units and titles, etc  |
| `--vc-icon-color`           | `var(--secondary-text-color)`                                    | Colors of icons                      |
| `--vc-toolbar-background`   | `var(--vc-background)`                                           | Background of the toolbar            |
| `--vc-toolbar-text-color`   | `var(--primary-text-color)`                                      | Color of the toolbar texts           |
| `--vc-toolbar-icon-color`   | `var(--primary-text-color)`                                      | Color of the toolbar icons           |
| `--vc-divider-color`        | `var(--entities-divider-color, var(--divider-color))`            | Color of dividers                    |
| `--vc-spacing`              | `10px`                                                           | Paddings and margins inside the card |

### Styling via theme

Here is an example of customization via theme. Read more in the [Frontend documentation](https://www.home-assistant.io/integrations/frontend/).

```yaml
my-custom-theme:
  zapny-theme-accent: '#4caf50'
  vc-background: '#17A8F4'
  vc-spacing: 5px
```

### Styling via card-mod

You can use [`card-mod`][card-mod] to customize the card on per-card basis, like this:

```yaml
type: 'custom:zapny-yardforce-mower-card'
style: |
  ha-card {
    --vc-background: #17A8F4;
    --vc-spacing: 5px;
  }
  ...
```

## Languages

The card has the translations of the original card and Slovak. English, Slovak and Czech were
revised for Zapny. The settings are translated
to English and Slovak; other languages show them in English.

## Support

- Bugs and ideas: [Issues](https://github.com/zapny-ha/zapny-yardforce-mower-card/issues)
- Please include your Home Assistant version, the card's version and errors from the browser
  console.
- Docs and news: [zapny.eu](https://zapny.eu)

## Development

```sh
npm install --ignore-scripts --legacy-peer-deps
npm test
```

`npm test` checks the code and builds `zapny-yardforce-mower-card.js`. The Marketplace installs that
file from the repository, so commit it with every change.

## Credits

- [cociweb/lawn-mower-card][upstream], which this card is based on
- [Benedikt Hübschen][bhuebschen], who first turned the vacuum card into a mower card
- [Denys Dovhan][denysdovhan], author of the vacuum card

The drawings of the mowers are original. The black and white ones follow the style and
movement of the drawing in cociweb/lawn-mower-card. This project is not affiliated with Yard Force.

## License

[MIT](LICENSE.md)

---

<sub>Zapny is an independent project and is not affiliated with Home Assistant, Nabu Casa or Yard Force.</sub>

[home-assistant]: https://www.home-assistant.io/
[integration]: https://github.com/zapny-ha/zapny-yardforce
[upstream]: https://github.com/cociweb/lawn-mower-card
[ha-scripts]: https://www.home-assistant.io/docs/scripts/
[card-mod]: https://github.com/thomasloven/lovelace-card-mod
[denysdovhan]: https://denysdovhan.com
[bhuebschen]: https://github.com/bhuebschen/lawn-mower-card
