import { HomeAssistant } from 'custom-card-helpers';
import { HassEntity } from './types';

/** The parts of the frontend's `hass` that custom-card-helpers doesn't type. */
export type FrontendHass = Omit<HomeAssistant, 'config' | 'locale'> & {
  entities?: Record<string, { device_id?: string; translation_key?: string }>;
  devices?: Record<string, { model?: string | null }>;
  locale?: { language?: string; time_zone?: string };
  config?: { time_zone?: string };
  formatEntityState?: (entity: HassEntity) => string;
};

/**
 * Entities of ha-yardforce-x50i by translation key, which stays the same when
 * the user renames an entity. The mower may lack any of the settings.
 */
export interface MowerEntities {
  battery?: string;
  state?: string;
  next_start?: string;
  schedule?: string;
  ultrasonic?: string;
  ultrasonic_distance?: string;
  edge_cut?: string;
  edge_width?: string;
  rain_sensor?: string;
  rain_delay?: string;
  set_clock?: string;
}

const DOMAINS: Record<Exclude<keyof MowerEntities, 'battery'>, string> = {
  state: 'sensor',
  next_start: 'sensor',
  schedule: 'switch',
  ultrasonic: 'switch',
  ultrasonic_distance: 'number',
  edge_cut: 'switch',
  edge_width: 'number',
  rain_sensor: 'switch',
  rain_delay: 'number',
  set_clock: 'button',
};

/** Find the entities that belong to the same device as the mower. */
export function findMowerEntities(
  hass: HomeAssistant,
  mower: string,
): MowerEntities {
  const entities = (hass as unknown as FrontendHass).entities ?? {};
  const deviceId = entities[mower]?.device_id;
  const found: MowerEntities = {};
  if (!deviceId) {
    return found;
  }

  for (const [id, entry] of Object.entries(entities)) {
    const entity = hass.states[id];
    if (entry.device_id !== deviceId || !entity) {
      continue;
    }
    const domain = id.split('.')[0];
    const key = entry.translation_key as keyof typeof DOMAINS | undefined;
    if (key && DOMAINS[key] === domain) {
      found[key] = id;
    } else if (
      domain === 'sensor' &&
      entity.attributes.device_class === 'battery'
    ) {
      found.battery ??= id;
    }
  }
  return found;
}

export function isAvailable(entity?: HassEntity): entity is HassEntity {
  return !!entity && !['unavailable', 'unknown'].includes(entity.state);
}

/** Format a timestamp in the language and time zone of the user's profile. */
export function formatDateTime(hass: HomeAssistant, value: string): string {
  const { locale, config } = hass as unknown as FrontendHass;
  const date = new Date(value);
  if (isNaN(date.getTime())) {
    return '';
  }
  return new Intl.DateTimeFormat(locale?.language, {
    weekday: 'short',
    day: 'numeric',
    month: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    timeZone: locale?.time_zone === 'server' ? config?.time_zone : undefined,
  }).format(date);
}
