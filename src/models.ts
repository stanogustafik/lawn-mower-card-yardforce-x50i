import { HomeAssistant } from 'custom-card-helpers';
import { FrontendHass } from './yardforce';

/** The same keys as in the integration. */
export const MODELS = {
  x50i: 'X50i',
  x60i: 'X60i',
  x80i: 'X80i',
  x100i: 'X100i',
  amiro_350i: 'AMIRO 350i',
  amiro_400i: 'AMIRO 400i',
} as const;

export type Model = keyof typeof MODELS;

const DEFAULT_MODEL: Model = 'x50i';

export function isAmiro(model: Model): boolean {
  return model.startsWith('amiro');
}

/** Accept a key as well as a name, such as amiro_400i and AMIRO 400i. */
export function findModel(text?: string | null): Model | undefined {
  const plain = (value: string) =>
    value.toLowerCase().replace(/[^a-z0-9]/g, '');
  return (Object.keys(MODELS) as Model[]).find(
    (model) => text && plain(model) === plain(String(text)),
  );
}

/** The model that the user chose in the integration. */
export function integrationModel(hass: HomeAssistant, mower: string): Model {
  const { entities, devices } = hass as unknown as FrontendHass;
  const device = devices?.[entities?.[mower]?.device_id ?? ''];
  return findModel(device?.model) ?? DEFAULT_MODEL;
}
