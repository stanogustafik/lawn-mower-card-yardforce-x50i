import { CSSResultGroup, LitElement, PropertyValues, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { live } from 'lit/directives/live.js';
import {
  fireEvent,
  HomeAssistant,
  ServiceCallRequest,
} from 'custom-card-helpers';
import registerTemplates from 'ha-template';
import get from 'lodash/get';
import localize, { localizeValue } from './localize';
import styles from './styles.css';
import sceneStyles from './mower-scene.css';
import lineStyles from './mower-line.css';
import { mowerScene, SceneState } from './mower-scene';
import { mowerLine } from './mower-line';
import { findModel, integrationModel } from './models';
import {
  findMowerEntities,
  formatDateTime,
  FrontendHass,
  isAvailable,
  MowerEntities,
} from './yardforce';
import buildConfig from './config';
import {
  Template,
  LawnMowerCardAction,
  LawnMowerCardConfig,
  LawnMowerEntity,
  HassEntity,
  LawnMowerEntityState,
  LawnMowerServiceCallParams,
  LawnMowerActionParams,
} from './types';

registerTemplates();

// String in the right side will be replaced by Rollup
const PKG_VERSION = 'PKG_VERSION_VALUE';

console.info(
  `%c ZAPNY-MOWER-CARD %c ${PKG_VERSION}`,
  'color: #ffb400; background: #0f1b2d; font-weight: 700;',
  'color: #0f1b2d; background: #ffb400; font-weight: 700;',
);

if (!customElements.get('ha-icon-button')) {
  customElements.define(
    'ha-icon-button',
    class extends (customElements.get('paper-icon-button') ?? HTMLElement) {},
  );
}

@customElement('lawn-mower-card-yardforce-x50i')
export class LawnMowerCard extends LitElement {
  @property({ attribute: false }) public hass!: HomeAssistant;

  @state() private config!: LawnMowerCardConfig;
  @state() private requestInProgress = false;
  /** Settings that are being written to the mower. */
  @state() private pending: ReadonlySet<string> = new Set();
  @state() private thumbUpdater: ReturnType<typeof setInterval> | null = null;

  static get styles(): CSSResultGroup {
    return [styles, sceneStyles, lineStyles] as unknown as CSSResultGroup;
  }

  public static async getConfigElement() {
    await import('./editor');
    return document.createElement('lawn-mower-card-yardforce-x50i-editor');
  }

  static getStubConfig(_: unknown, entities: string[]) {
    const [lawnMowerEntity] = entities.filter((eid) =>
      eid.startsWith('lawn_mower'),
    );

    return {
      entity: lawnMowerEntity ?? '',
    };
  }

  get entity(): LawnMowerEntity | undefined {
    if (!this.hass || !this.config?.entity) {
      return undefined;
    }
    return this.hass.states[this.config.entity] as LawnMowerEntity;
  }

  get map(): HassEntity | null {
    if (!this.hass || !this.config.map) {
      return null;
    }
    return this.hass.states[this.config.map];
  }

  public setConfig(config: LawnMowerCardConfig): void {
    this.config = buildConfig(config);
  }

  public getCardSize(): number {
    if (!this.config) {
      return 3;
    }
    return this.config.compact_view ? 3 : 8;
  }

  public getGridOptions() {
    return { columns: 12, min_columns: 6, rows: 'auto' };
  }

  public shouldUpdate(changedProps: PropertyValues): boolean {
    if (!this.config) {
      return false;
    }
    const old = changedProps.get('hass') as FrontendHass | undefined;
    if (!old || changedProps.size > 1) {
      return true;
    }
    const hass = this.hass as unknown as FrontendHass;
    return (
      old.entities !== hass.entities ||
      old.devices !== hass.devices ||
      old.locale !== hass.locale ||
      this.watchedEntities.some((id) => old.states[id] !== hass.states[id])
    );
  }

  private get mowerEntities(): MowerEntities {
    return findMowerEntities(this.hass, this.config.entity);
  }

  private get watchedEntities(): string[] {
    const { entity, map, battery, temperature, humidity, stats } = this.config;
    return [
      entity,
      map,
      battery,
      temperature,
      humidity,
      ...Object.values(stats)
        .flat()
        .map((stat) => stat.entity_id ?? ''),
      ...Object.values(this.mowerEntities),
    ].filter(Boolean);
  }

  protected updated(changedProps: PropertyValues) {
    if (!this.config) {
      return;
    }
    const old = changedProps.get('hass') as HomeAssistant | undefined;
    if (
      old &&
      old.states[this.config.entity]?.state !==
        this.hass.states[this.config.entity]?.state
    ) {
      this.requestInProgress = false;
    }
  }

  public connectedCallback() {
    super.connectedCallback();
    if (!this.config) {
      return;
    }
    if (!this.config.compact_view && this.map) {
      this.requestUpdate();
      this.thumbUpdater = setInterval(
        () => this.requestUpdate(),
        this.config.map_refresh * 1000,
      );
    }
  }

  public disconnectedCallback() {
    super.disconnectedCallback();
    if (this.map && this.thumbUpdater) {
      clearInterval(this.thumbUpdater);
    }
  }

  private handleMore(entityId: string = this.entity?.entity_id || ''): void {
    fireEvent(
      this,
      'hass-more-info',
      {
        entityId,
      },
      {
        bubbles: false,
        composed: true,
      },
    );
  }

  private callService(action: LawnMowerCardAction) {
    const { service, service_data } = action;
    const [domain, name] = service.split('.');
    this.hass.callService(domain, name, service_data);
  }

  private callLawnMowerService(
    service: ServiceCallRequest['service'],
    params: LawnMowerServiceCallParams = { request: true },
    options: ServiceCallRequest['serviceData'] = {},
  ) {
    if (!this.config?.entity) {
      return;
    }
    const call = this.hass.callService('lawn_mower', service, {
      entity_id: this.config.entity,
      ...options,
    });

    if (params.request) {
      this.requestInProgress = true;
      // Home Assistant itself tells the user why a call failed.
      Promise.resolve(call)
        .catch(() => undefined)
        .finally(() => {
          this.requestInProgress = false;
        });
    }
  }

  private handleLawnMowerAction(
    action: string,
    params: LawnMowerActionParams = { request: true },
  ) {
    return () => {
      if (!this.config.actions[action]) {
        return this.callLawnMowerService(
          params.defaultService || action,
          params,
        );
      }

      this.callService(this.config.actions[action]);
    };
  }

  private getAttributes(entity: LawnMowerEntity) {
    const { status, state, activity } = entity.attributes;

    return {
      ...entity.attributes,
      // Use activity attribute (Gardena) or raw_activity (other brands) for detailed status
      raw_activity: entity.attributes.raw_activity ?? activity,
      // Prefer entity.state (HA mapped state like "docked", "mowing") over
      // attributes.status/state which may be device-level (e.g. Gardena "OK")
      status: status ?? state ?? entity.state,
    };
  }

  private getBatteryIcon(level: number, isCharging: boolean): string {
    const prefix = isCharging ? 'mdi:battery-charging' : 'mdi:battery';
    if (level > 90)
      return isCharging ? 'mdi:battery-charging-100' : 'mdi:battery';
    if (level < 10)
      return isCharging
        ? 'mdi:battery-charging-outline'
        : 'mdi:battery-outline';
    const iconLevel = Math.floor(level / 10) * 10;
    return `${prefix}-${iconLevel}`;
  }

  /** The mower's own state, which says more than the lawn_mower entity. */
  private get detailedState(): HassEntity | undefined {
    const { state } = this.mowerEntities;
    const entity = state ? this.hass.states[state] : undefined;
    return isAvailable(entity) ? entity : undefined;
  }

  private get isCharging(): boolean {
    return (
      this.detailedState?.state === 'charging' ||
      this.entity?.attributes?.battery_state === 'CHARGING'
    );
  }

  private renderBattery(): Template {
    let battery_level;
    let battery_icon;
    let entityId: string | undefined = this.config.battery;
    const isCharging = this.isCharging;

    if (entityId) {
      battery_level = Number(this.hass.states[entityId]?.state);
      if (isNaN(battery_level)) {
        return nothing;
      }

      battery_icon = this.getBatteryIcon(battery_level, isCharging);
    } else {
      ({ battery_level, battery_icon } = this.getAttributes(this.entity!));

      // Calculate icon from battery_level if no battery_icon attribute (e.g. Gardena)
      if (!battery_icon && battery_level != null) {
        const level = Number(battery_level);
        if (isNaN(level)) {
          return nothing;
        }
        battery_icon = this.getBatteryIcon(level, isCharging);
      }

      // Auto-detect battery sensor on same device if no level found
      if (battery_level == null) {
        entityId = this.mowerEntities.battery;
        if (entityId) {
          battery_level = Number(this.hass.states[entityId]?.state);
          if (!isNaN(battery_level)) {
            battery_icon = this.getBatteryIcon(battery_level, isCharging);
          }
        }
      }
    }

    if (battery_level == null || isNaN(Number(battery_level))) {
      return nothing;
    }

    return html`
      <button class="tip" @click="${() => this.handleMore(entityId)}">
        <ha-icon icon="${battery_icon}"></ha-icon>
        <span class="icon-title">${battery_level}%</span>
      </button>
    `;
  }

  private renderTemperature(): Template {
    let value;
    let icon;
    const entityId = this.config.temperature;

    if (entityId) {
      value = Number(this.hass.states[entityId]?.state);
      if (isNaN(value)) {
        return nothing;
      }
      icon = 'mdi:thermometer';
    } else {
      return nothing;
    }

    return html`
      <button class="tip" @click="${() => this.handleMore(entityId)}">
        <ha-icon icon="${icon}"></ha-icon>
        <span class="icon-title"
          >${value}${this.hass.states[entityId].attributes.unit_of_measurement ?? '°C'}</span
        >
      </button>
    `;
  }

  private renderHumidity(): Template {
    let value;
    let icon;
    const entityId = this.config.humidity;

    if (entityId) {
      value = Number(this.hass.states[entityId]?.state);
      if (isNaN(value)) {
        return nothing;
      }
      icon = 'mdi:water-percent';
    } else {
      return nothing;
    }

    return html`
      <button class="tip" @click="${() => this.handleMore(entityId)}">
        <ha-icon icon="${icon}"></ha-icon>
        <span class="icon-title">${value}%</span>
      </button>
    `;
  }

  private renderMapOrImage(state: LawnMowerEntityState): Template {
    if (!this.config.compact_view && this.map) {
      return this.map?.attributes?.entity_picture
        ? html`
            <img
              class="map"
              src="${this.map.attributes.entity_picture}&v=${Date.now()}"
              @click=${() => this.handleMore(this.config.map)}
            />
          `
        : nothing;
    }

    if (this.config.image !== 'default') {
      return html`
        <img
          class="lawn-mower ${state}"
          src="${this.config.image}"
          @click="${() => this.handleMore()}"
        />
      `;
    }

    const draw = this.config.drawing === 'black_white' ? mowerLine : mowerScene;
    return html`
      <div class="mower-scene" @click="${() => this.handleMore()}">
        ${draw({
          model:
            findModel(this.config.model) ??
            integrationModel(this.hass, this.config.entity),
          state: this.getSceneState(state),
          charging: this.isCharging,
          animated: this.config.animated,
          compact: this.config.compact_view,
          label: this.getStatusText(),
        })}
      </div>
    `;
  }

  private getSceneState(state: LawnMowerEntityState): SceneState {
    switch (state) {
      case 'mowing':
      case 'returning':
      case 'docked':
      case 'error':
        return state;
      case 'unavailable':
      case 'unknown':
        return 'offline';
      default:
        return 'paused';
    }
  }

  private renderStats(state: LawnMowerEntityState): Template {
    const statsList =
      this.config.stats[state] || this.config.stats.default || [];

    const stats = statsList.map(
      ({ entity_id, attribute, value_template, unit, subtitle }) => {
        if (!entity_id && !attribute) {
          return nothing;
        }

        let state = '';

        if (entity_id && attribute) {
          state = get(this.hass.states[entity_id]?.attributes, attribute);
        } else if (attribute) {
          state = get(this.entity?.attributes, attribute);
        } else if (entity_id) {
          state = this.hass.states[entity_id]?.state;
        } else {
          return nothing;
        }

        const localizedState = localizeValue(state);

        const value = value_template
          ? html`
              <ha-template
                hass=${this.hass}
                template=${value_template}
                value=${localizedState}
                variables=${{ value: localizedState }}
              ></ha-template>
            `
          : html`${localizedState}`;

        return html`
          <div class="stats-block" @click="${() => this.handleMore(entity_id)}">
            <span class="stats-value">${value}</span>
            ${unit}
            <div class="stats-subtitle">${subtitle}</div>
          </div>
        `;
      },
    );

    if (!stats.length) {
      return nothing;
    }

    return html`<div class="stats">${stats}</div>`;
  }

  private renderName(): Template {
    const { friendly_name } = this.getAttributes(this.entity!);

    if (!this.config.show_name) {
      return nothing;
    }

    return html` <div class="lawn-mower-name">${friendly_name}</div> `;
  }

  private getStatusText(): string {
    const { formatEntityState } = this.hass as unknown as FrontendHass;
    const { status, raw_activity } = this.getAttributes(this.entity!);
    const detailed = this.detailedState;
    if (detailed && formatEntityState && isAvailable(this.entity)) {
      return formatEntityState(detailed);
    }
    // raw_activity is more detailed than status
    const actual = raw_activity || status;
    return localize(`status.${actual.toLowerCase()}`) || actual;
  }

  /** A mark next to the text of the status: the mower works or needs help. */
  private renderStatusMark(): Template {
    const state = this.entity?.state;
    if (state === 'error') {
      return html`<ha-icon
        class="status-error"
        icon="mdi:alert-circle-outline"
      ></ha-icon>`;
    }
    return state === 'mowing' || state === 'returning' || this.isCharging
      ? html`<span class="status-dot"></span>`
      : nothing;
  }

  private renderStatus(): Template {
    if (!this.config.show_status) {
      return nothing;
    }
    const status = this.getStatusText();

    return html`
      <div class="status" role="status">
        ${this.renderStatusMark()}
        <span class="status-text" title="${status}">${status}</span>
        ${this.requestInProgress ? html`<span class="spinner"></span>` : ''}
      </div>
    `;
  }

  private renderShortcuts(): Template {
    if (!this.config.show_shortcuts) {
      return nothing;
    }

    if (!this.config.shortcuts.length) {
      return nothing;
    }

    const buttons = this.config.shortcuts.map(
      ({ name, service, icon, service_data, link }) => {
        if (link) {
          return html` <ha-icon-button label="${name}">
            <a
              rel="noreferrer"
              href="${link}"
              target="_blank"
              style="--icon-primary-color: var(--vc-toolbar-icon-color); color: var(--vc-toolbar-icon-color);"
            >
              <ha-icon
                icon="${icon}"
                style="--icon-primary-color: var(--vc-toolbar-icon-color); color: var(--vc-toolbar-icon-color);"
              ></ha-icon>
            </a>
          </ha-icon-button>`;
        } else {
          const execute = () => {
            if (service) {
              return this.callService({ service, service_data });
            }
          };
          return html`
            <ha-icon-button label="${name}" @click="${execute}">
              <ha-icon icon="${icon}"></ha-icon>
            </ha-icon-button>
          `;
        }
      },
    );

    return html` <div class="shortcuts">${buttons}</div> `;
  }

  private renderAction(
    action: string,
    icon: string,
    label: string,
    defaultService: string,
  ): Template {
    return html`
      <button
        class="action ${defaultService === 'start_mowing' ? 'primary' : ''}"
        ?disabled=${this.entity?.state === 'unavailable'}
        @click="${this.handleLawnMowerAction(action, {
          defaultService,
          request: true,
        })}"
      >
        <ha-icon icon="${icon}"></ha-icon>
        ${localize(`common.${label}`)}
      </button>
    `;
  }

  private renderToolbar(state: LawnMowerEntityState): Template {
    if (!this.config.show_toolbar) {
      return nothing;
    }

    const start = this.renderAction(
      'start',
      'mdi:play',
      'start',
      'start_mowing',
    );
    const resume = this.renderAction(
      'resume',
      'mdi:play',
      'continue',
      'start_mowing',
    );
    const pause = this.renderAction('pause', 'mdi:pause', 'pause', 'pause');
    const dock = this.renderAction(
      'dock',
      'mdi:home-import-outline',
      'return_to_base',
      'dock',
    );
    // Home Assistant has no such actions for mowers, so they need a service.
    const { stop, locate } = this.config.actions;
    const extra = html`
      ${stop ? this.renderAction('stop', 'mdi:stop', 'stop', 'stop') : ''}
      ${
        locate
          ? this.renderAction('locate', 'mdi:map-marker', 'locate', 'locate')
          : ''
      }
    `;

    let buttons;
    switch (state) {
      case 'mowing':
        buttons = html`${pause} ${dock}`;
        break;
      case 'returning':
        buttons = html`${resume} ${pause}`;
        break;
      case 'paused':
        buttons = html`${resume} ${dock}`;
        break;
      case 'docked':
        buttons = start;
        break;
      default:
        buttons = html`${start} ${dock}`;
    }

    return html`<div class="toolbar">${buttons} ${extra}</div>`;
  }

  /** Write a setting and block its control until the mower answers. */
  private async changeSetting(
    entityId: string,
    service: string,
    data: Record<string, unknown> = {},
  ): Promise<void> {
    this.pending = new Set([...this.pending, entityId]);
    try {
      await this.hass.callService(entityId.split('.')[0], service, {
        entity_id: entityId,
        ...data,
      });
    } catch {
      // Home Assistant shows the error, and the control returns to the value
      // that the mower reports.
    } finally {
      this.pending = new Set([...this.pending].filter((id) => id !== entityId));
    }
  }

  private isBlocked(entityId: string): boolean {
    return (
      this.pending.has(entityId) || !isAvailable(this.hass.states[entityId])
    );
  }

  private renderSwitch(entityId: string, label: string): Template {
    const on = this.hass.states[entityId].state === 'on';
    return html`
      <button
        class="switch"
        role="switch"
        aria-label="${label}"
        aria-checked="${on}"
        ?disabled=${this.isBlocked(entityId)}
        @click="${() =>
          this.changeSetting(entityId, on ? 'turn_off' : 'turn_on')}"
      ></button>
    `;
  }

  private renderNumber(entityId: string, label: string): Template {
    const { state, attributes } = this.hass.states[entityId];
    const { min, max, step, unit_of_measurement: unit } = attributes;

    const change = (event: Event) => {
      const input = event.target as HTMLInputElement;
      if (input.value === '' || !input.checkValidity()) {
        input.reportValidity();
        input.value = state;
        return;
      }
      if (Number(input.value) !== Number(state)) {
        this.changeSetting(entityId, 'set_value', {
          value: Number(input.value),
        });
      }
    };

    return html`
      <label class="number">
        <input
          type="number"
          aria-label="${label}"
          min="${min}"
          max="${max}"
          step="${step}"
          .value=${live(isAvailable(this.hass.states[entityId]) ? state : '')}
          ?disabled=${this.isBlocked(entityId)}
          @change="${change}"
        />
        ${unit}
      </label>
    `;
  }

  private renderSetting(
    icon: string,
    key: string,
    control: (label: string) => Template,
    entityId: string,
    detail = '',
  ): Template {
    const label = localize(`settings.${key}`) ?? key;
    return html`
      <div class="setting">
        <ha-icon icon="${icon}"></ha-icon>
        <button class="label" @click="${() => this.handleMore(entityId)}">
          ${label}${detail ? html`<small>${detail}</small>` : ''}
        </button>
        ${control(label)}
      </div>
    `;
  }

  private getNextStart(entityId?: string): string {
    const entity = entityId ? this.hass.states[entityId] : undefined;
    if (!isAvailable(entity)) {
      return '';
    }
    return `${localize('settings.next_start')} ${formatDateTime(this.hass, entity.state)}`;
  }

  private renderSettings(): Template {
    if (!this.config.show_settings) {
      return nothing;
    }

    const found = this.mowerEntities;
    const toggle = (
      key: 'schedule' | 'ultrasonic' | 'edge_cut' | 'rain_sensor',
      icon: string,
      detail = '',
    ) => {
      const id = found[key];
      return id
        ? [
            this.renderSetting(
              icon,
              key,
              (label) => this.renderSwitch(id, label),
              id,
              detail,
            ),
          ]
        : [];
    };
    const number = (
      key: 'edge_width' | 'ultrasonic_distance' | 'rain_delay',
      icon: string,
    ) => {
      const id = found[key];
      return id
        ? [
            this.renderSetting(
              icon,
              key,
              (label) => this.renderNumber(id, label),
              id,
            ),
          ]
        : [];
    };
    const clock = found.set_clock;

    const rows = [
      ...toggle(
        'schedule',
        'mdi:calendar-clock',
        this.getNextStart(found.next_start),
      ),
      ...toggle('edge_cut', 'mdi:border-outside'),
      ...number('edge_width', 'mdi:arrow-collapse-horizontal'),
      ...toggle('ultrasonic', 'mdi:signal-distance-variant'),
      ...number('ultrasonic_distance', 'mdi:arrow-expand-horizontal'),
      ...toggle('rain_sensor', 'mdi:weather-rainy'),
      ...number('rain_delay', 'mdi:timer-sand'),
      ...(clock
        ? [
            this.renderSetting(
              'mdi:clock-check-outline',
              'set_clock',
              () => html`
                <button
                  class="press"
                  ?disabled=${
                    this.pending.has(clock) ||
                    this.hass.states[clock].state === 'unavailable'
                  }
                  @click="${() => this.changeSetting(clock, 'press')}"
                >
                  ${localize('settings.set_clock_action')}
                </button>
              `,
              clock,
            ),
          ]
        : []),
    ];

    if (!rows.length) {
      return nothing;
    }

    return html`
      <details class="settings" ?open=${!this.config.settings_collapsed}>
        <summary>
          <ha-icon icon="mdi:tune-variant"></ha-icon>
          ${localize('settings.title')}
          <ha-icon class="chevron" icon="mdi:chevron-down"></ha-icon>
        </summary>
        ${rows}
      </details>
    `;
  }

  private renderUnavailable(): Template {
    return html`
      <ha-card>
        <div class="preview not-available">
          <div class="metadata">
            <div class="not-available">${localize('common.not_available')}</div>
          </div>
        </div>
      </ha-card>
    `;
  }

  protected render(): Template {
    if (!this.config || !this.hass) {
      return nothing;
    }
    if (!this.config.entity) {
      return this.renderUnavailable();
    }
    if (!this.entity) {
      return this.renderUnavailable();
    }

    if (this.config.compact_view) {
      return html`
        <ha-card class="preview-compact">
          <div class="preview">
            <div class="header">
              <div class="tips">
                ${this.renderMapOrImage(this.entity?.state || '')}
                ${this.renderStatus()} ${this.renderTemperature()}
                ${this.renderHumidity()} ${this.renderBattery()}
              </div>
              <ha-icon-button
                class="more-info"
                label="${localize('common.more_info')}"
                icon="mdi:dots-vertical"
                ?more-info="true"
                @click="${() => this.handleMore()}"
                ><ha-icon icon="mdi:dots-vertical"></ha-icon
              ></ha-icon-button>
            </div>
          </div>
          ${this.renderToolbar(this.entity?.state || '')}
          ${this.renderSettings()} ${this.renderShortcuts()}
        </ha-card>
      `;
    }

    return html`
      <ha-card>
        <div class="preview">
          <div class="header">
            <div class="tips">
              ${this.renderTemperature()} ${this.renderHumidity()}
              ${this.renderBattery()}
            </div>
            <ha-icon-button
              class="more-info"
              label="${localize('common.more_info')}"
              icon="mdi:dots-vertical"
              ?more-info="true"
              @click="${() => this.handleMore()}"
              ><ha-icon icon="mdi:dots-vertical"></ha-icon
            ></ha-icon-button>
          </div>

          ${this.renderMapOrImage(this.entity?.state || '')}

          <div class="metadata">
            ${this.renderName()} ${this.renderStatus()}
          </div>

          ${this.renderStats(this.entity?.state || '')}
        </div>

        ${this.renderToolbar(this.entity?.state || '')} ${this.renderSettings()}
        ${this.renderShortcuts()}
      </ha-card>
    `;
  }
}

declare global {
  interface Window {
    customCards?: unknown[];
  }
}

window.customCards = window.customCards || [];
window.customCards.push({
  preview: true,
  type: 'lawn-mower-card-yardforce-x50i',
  name: 'Zapny Yardforce Mower Card',
  description: localize('common.description'),
});
