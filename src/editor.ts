import { LitElement, html, nothing } from 'lit';
import { HomeAssistant, fireEvent } from 'custom-card-helpers';
import { LovelaceCardConfig, LovelaceCardEditor } from './declarations';
import localize from './localize';
import { customElement, property, state } from 'lit/decorators.js';
import { Template } from './types';
import { LawnMowerCardConfig } from './types';
import styles from './editor.css';
import { findMowerEntities } from './yardforce';
import { findModel, integrationModel, MODELS } from './models';

type FormData = Record<string, unknown>;

/** What the card does when an option is not in its configuration. */
const DEFAULTS = {
  drawing: 'color',
  compact_view: false,
  show_name: true,
  show_status: true,
  show_toolbar: true,
  show_shortcuts: true,
  show_settings: true,
  settings_collapsed: false,
  animated: true,
};

@customElement('lawn-mower-card-yardforce-x50i-editor')
export class LawnMowerCardEditor
  extends LitElement
  implements LovelaceCardEditor
{
  @property({ attribute: false }) public hass!: HomeAssistant;

  @state() private config!: LawnMowerCardConfig;

  setConfig(config: LovelaceCardConfig & LawnMowerCardConfig): void {
    this.config = config;
  }

  private get data(): FormData {
    return {
      ...DEFAULTS,
      ...this.config,
      model: findModel(this.config.model) ?? 'auto',
      battery:
        this.config.battery ||
        findMowerEntities(this.hass, this.config.entity).battery,
    };
  }

  private get schema() {
    const select = (options: { value: string; label?: string }[]) => ({
      select: { mode: 'dropdown', options },
    });
    const switches = (...names: (keyof typeof DEFAULTS)[]) =>
      names.map((name) => ({ name, selector: { boolean: {} } }));
    const model = MODELS[integrationModel(this.hass, this.config.entity)];

    return [
      {
        name: 'entity',
        required: true,
        selector: { entity: { domain: 'lawn_mower' } },
      },
      {
        name: '',
        type: 'grid',
        schema: [
          {
            name: 'model',
            required: true,
            selector: select([
              {
                value: 'auto',
                label: `${localize('editor.model_auto')} (${model})`,
              },
              ...Object.entries(MODELS).map(([value, label]) => ({
                value,
                label,
              })),
            ]),
          },
          {
            name: 'drawing',
            required: true,
            selector: select(
              ['color', 'black_white'].map((value) => ({
                value,
                label: localize(`editor.drawing_${value}`),
              })),
            ),
          },
        ],
      },
      {
        name: '',
        type: 'grid',
        schema: switches(
          'compact_view',
          'animated',
          'show_name',
          'show_status',
          'show_toolbar',
          'show_shortcuts',
          'show_settings',
          'settings_collapsed',
        ),
      },
      {
        name: 'battery',
        selector: { entity: { domain: 'sensor', device_class: 'battery' } },
      },
      { name: 'map', selector: { entity: { domain: ['camera', 'image'] } } },
      { name: 'image', selector: { text: {} } },
    ];
  }

  protected render(): Template {
    if (!this.hass || !this.config) {
      return nothing;
    }

    return html`
      <ha-form
        .hass=${this.hass}
        .data=${this.data}
        .schema=${this.schema}
        .computeLabel=${({ name }: { name: string }) =>
          localize(`editor.${name}`)}
        @value-changed=${this.valueChanged}
      ></ha-form>
      <p class="note">${localize('editor.code_only_note')}</p>
    `;
  }

  /** Write only what the user changed, so that defaults stay out of the configuration. */
  private valueChanged(event: CustomEvent<{ value: FormData }>): void {
    event.stopPropagation();
    const before = this.data;
    const config = { ...this.config } as unknown as FormData;
    let changed = false;

    for (const [key, value] of Object.entries(event.detail.value)) {
      if (value === before[key]) {
        continue;
      }
      changed = true;
      if (value === undefined || value === '') {
        delete config[key];
      } else {
        config[key] = value;
      }
    }
    for (const key of Object.keys(before)) {
      if (!(key in event.detail.value) && key in config) {
        changed = true;
        delete config[key];
      }
    }

    if (changed) {
      this.config = config as unknown as LawnMowerCardConfig;
      fireEvent(this, 'config-changed', { config: this.config });
    }
  }

  static get styles() {
    return styles;
  }
}
