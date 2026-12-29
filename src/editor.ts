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

@customElement('lawn-mower-card-yardforce-x50i-editor')
export class LawnMowerCardEditor
  extends LitElement
  implements LovelaceCardEditor
{
  @property({ attribute: false }) public hass!: HomeAssistant;

  @state() private config!: LawnMowerCardConfig;

  @state() private image? = undefined;
  @state() private compact_view = false;
  @state() private show_name = true;
  @state() private show_status = true;
  @state() private show_toolbar = true;
  @state() private show_shortcuts = true;
  @state() private show_settings = true;
  @state() private settings_collapsed = false;
  @state() private animated = true;

  setConfig(config: LovelaceCardConfig & LawnMowerCardConfig): void {
    this.config = config;
  }

  protected render(): Template {
    if (!this.hass || !this.config) {
      return nothing;
    }

    return html`
      <div class="card-config">
        <div class="option">
          <ha-selector
            .hass=${this.hass}
            .selector=${{
              entity: {
                domain: 'lawn_mower',
              },
            }}
            .label=${localize('editor.entity')}
            .value=${this.config.entity}
            .required=${true}
            @value-changed=${this.valueChanged}
            .configValue=${'entity'}
          ></ha-selector>
        </div>

        <div class="option">
          <ha-selector
            .hass=${this.hass}
            .selector=${{
              select: {
                mode: 'dropdown',
                options: [
                  {
                    value: 'auto',
                    label: `${localize('editor.model_auto')} (${
                      MODELS[integrationModel(this.hass, this.config.entity)]
                    })`,
                  },
                  ...Object.entries(MODELS).map(([value, label]) => ({
                    value,
                    label,
                  })),
                ],
              },
            }}
            .label=${localize('editor.model')}
            .value=${findModel(this.config.model) ?? 'auto'}
            .required=${true}
            @value-changed=${this.valueChanged}
            .configValue=${'model'}
          ></ha-selector>
        </div>

        <div class="option">
          <ha-selector
            .hass=${this.hass}
            .selector=${{
              select: {
                mode: 'dropdown',
                options: ['color', 'black_white'].map((value) => ({
                  value,
                  label: localize(`editor.drawing_${value}`),
                })),
              },
            }}
            .label=${localize('editor.drawing')}
            .value=${this.config.drawing ?? 'color'}
            .required=${true}
            @value-changed=${this.valueChanged}
            .configValue=${'drawing'}
          ></ha-selector>
        </div>

        <div class="option">
          <ha-selector
            .hass=${this.hass}
            .selector=${{
              entity: {
                domain: 'sensor',
                device_class: 'battery',
              },
            }}
            .label=${localize('editor.battery')}
            .value=${this.config.battery || findMowerEntities(this.hass, this.config.entity).battery}
            @value-changed=${this.valueChanged}
            .configValue=${'battery'}
          ></ha-selector>
        </div>

        <div class="option">
          <ha-selector
            .hass=${this.hass}
            .selector=${{
              entity: {
                domain: ['camera', 'image'],
              },
            }}
            .label=${localize('editor.map')}
            .value=${this.config.map}
            @value-changed=${this.valueChanged}
            .configValue=${'map'}
          ></ha-selector>
        </div>

        <div class="option">
          <ha-selector
            .hass=${this.hass}
            .selector=${{ text: {} }}
            .label=${localize('editor.image')}
            .value=${this.config.image ?? this.image}
            .required=${false}
            @value-changed=${this.valueChanged}
            .configValue=${'image'}
          ></ha-selector>
        </div>

        <div class="option">
          <ha-switch
            aria-label=${localize(
              this.compact_view
                ? 'editor.compact_view_aria_label_off'
                : 'editor.compact_view_aria_label_on',
            )}
            .checked=${Boolean(this.config.compact_view ?? this.compact_view)}
            .configValue=${'compact_view'}
            @change=${this.valueChanged}
          >
          </ha-switch>
          ${localize('editor.compact_view')}
        </div>

        <div class="option">
          <ha-switch
            aria-label=${localize(
              this.show_name
                ? 'editor.show_name_aria_label_off'
                : 'editor.show_name_aria_label_on',
            )}
            .checked=${Boolean(this.config.show_name ?? this.show_name)}
            .configValue=${'show_name'}
            @change=${this.valueChanged}
          >
          </ha-switch>
          ${localize('editor.show_name')}
        </div>

        <div class="option">
          <ha-switch
            aria-label=${localize(
              this.show_status
                ? 'editor.show_status_aria_label_off'
                : 'editor.show_status_aria_label_on',
            )}
            .checked=${Boolean(this.config.show_status ?? this.show_status)}
            .configValue=${'show_status'}
            @change=${this.valueChanged}
          >
          </ha-switch>
          ${localize('editor.show_status')}
        </div>

        <div class="option">
          <ha-switch
            aria-label=${localize(
              this.show_toolbar
                ? 'editor.show_toolbar_aria_label_off'
                : 'editor.show_toolbar_aria_label_on',
            )}
            .checked=${Boolean(this.config.show_toolbar ?? this.show_toolbar)}
            .configValue=${'show_toolbar'}
            @change=${this.valueChanged}
          >
          </ha-switch>
          ${localize('editor.show_toolbar')}
        </div>

        <div class="option">
          <ha-switch
            aria-label=${localize(
              this.show_shortcuts
                ? 'editor.show_shortcuts_aria_label_off'
                : 'editor.show_shortcuts_aria_label_on',
            )}
            .checked=${Boolean(
              this.config.show_shortcuts ?? this.show_shortcuts,
            )}
            .configValue=${'show_shortcuts'}
            @change=${this.valueChanged}
          >
          </ha-switch>
          ${localize('editor.show_shortcuts')}
        </div>

        <div class="option">
          <ha-switch
            aria-label=${localize('editor.show_settings')}
            .checked=${Boolean(this.config.show_settings ?? this.show_settings)}
            .configValue=${'show_settings'}
            @change=${this.valueChanged}
          >
          </ha-switch>
          ${localize('editor.show_settings')}
        </div>

        <div class="option">
          <ha-switch
            aria-label=${localize('editor.settings_collapsed')}
            .checked=${Boolean(this.config.settings_collapsed ?? this.settings_collapsed)}
            .configValue=${'settings_collapsed'}
            @change=${this.valueChanged}
          >
          </ha-switch>
          ${localize('editor.settings_collapsed')}
        </div>

        <div class="option">
          <ha-switch
            aria-label=${localize(
              this.animated
                ? 'editor.animated_aria_label_off'
                : 'editor.animated_aria_label_on',
            )}
            .checked=${Boolean(this.config.animated ?? this.animated)}
            .configValue=${'animated'}
            @change=${this.valueChanged}
          >
          </ha-switch>
          ${localize('editor.animated')}
        </div>

        <strong>${localize('editor.code_only_note')}</strong>
      </div>
    `;
  }

  private valueChanged(event: Event): void {
    if (!this.config || !this.hass || !event.target) {
      return;
    }
    const target = event.target as HTMLElement & {
      configValue?: string;
      dataset?: { configValue?: string };
      checked?: boolean;
    };
    const configValue = target.configValue || target.dataset?.configValue;

    // A cleared selector sends an event without a value.
    const value =
      event.type === 'value-changed'
        ? (event as CustomEvent<{ value?: string }>).detail.value
        : target.checked;

    if (
      !configValue ||
      this.config[configValue as keyof LawnMowerCardConfig] === value
    ) {
      return;
    }

    // Deep copy to avoid read-only property issues
    const newConfig = JSON.parse(JSON.stringify(this.config));
    if (value === undefined || value === '') {
      delete newConfig[configValue];
    } else {
      newConfig[configValue] = value;
    }
    this.config = newConfig;

    fireEvent(this, 'config-changed', { config: this.config });
  }

  static get styles() {
    return styles;
  }
}
