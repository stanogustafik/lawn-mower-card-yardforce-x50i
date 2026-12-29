import { html } from 'lit';
import { AMIRO, X_SERIES } from './drawings-color';
import { isAmiro, Model, MODELS } from './models';
import { Template } from './types';

export type SceneState =
  'mowing' | 'returning' | 'docked' | 'paused' | 'error' | 'offline';

export interface SceneOptions {
  model: Model;
  state: SceneState;
  charging: boolean;
  animated: boolean;
  /** Only the mower, without the lawn around it. */
  compact: boolean;
  label: string;
}

/**
 * The mower on its lawn. Its parts are inlined so that styles can move them; what
 * each state shows is decided in mower-scene.css.
 */
export function mowerScene(options: SceneOptions): Template {
  const { model, state, charging, animated, compact, label } = options;
  const drawing = isAmiro(model) ? AMIRO : X_SERIES;
  const classes = [
    'scene',
    state,
    charging ? 'charging' : '',
    animated ? 'animated' : '',
  ].join(' ');

  return html`
    <svg
      class="${classes}"
      viewBox="${compact ? '90 56 420 532' : '0 0 600 640'}"
      role="img"
      aria-label="${label}"
    >
      <defs>
        <linearGradient id="org" x1="0" x2="1">
          <stop offset="0" stop-color="#ffa336" />
          <stop offset=".45" stop-color="#fb8a17" />
          <stop offset="1" stop-color="#dd5f08" />
        </linearGradient>
        <linearGradient id="body" x1="0" x2="1">
          <stop offset="0" stop-color="#1b1d20" />
          <stop offset=".3" stop-color="#43474c" />
          <stop offset=".7" stop-color="#43474c" />
          <stop offset="1" stop-color="#1b1d20" />
        </linearGradient>
        <linearGradient id="hood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#3b3f45" />
          <stop offset="1" stop-color="#24272b" />
        </linearGradient>
        <linearGradient id="sil" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#f4f5f7" />
          <stop offset="1" stop-color="#a9adb4" />
        </linearGradient>
        <pattern id="tall" width="48" height="80" patternUnits="userSpaceOnUse">
          <rect width="48" height="80" fill="#3f8f35" />
          <g
            fill="none"
            stroke="#2f7529"
            stroke-width="3"
            stroke-linecap="round"
          >
            <path
              d="M8 26q-1-9-5-13M9 26q1-10 5-15M32 66q-1-9-5-13M33 66q1-10 5-15"
            />
          </g>
          <g
            fill="none"
            stroke="#5fb04f"
            stroke-width="3"
            stroke-linecap="round"
          >
            <path d="M32 24q0-9-3-13M8 64q0-8 4-13" />
          </g>
        </pattern>
        <pattern id="cut" width="40" height="80" patternUnits="userSpaceOnUse">
          <rect width="40" height="80" fill="#7cc261" />
          <g stroke="#69b04f" stroke-width="3" stroke-linecap="round">
            <path d="M8 18v6M28 36v6M12 56v6M32 72v5" />
          </g>
        </pattern>
        ${drawing.defs}
        <linearGradient id="tyre" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#000" stop-opacity=".75" />
          <stop offset=".3" stop-color="#000" stop-opacity="0" />
          <stop offset=".7" stop-color="#000" stop-opacity="0" />
          <stop offset="1" stop-color="#000" stop-opacity=".75" />
        </linearGradient>
        <pattern id="mat" width="14" height="14" patternUnits="userSpaceOnUse">
          <rect width="14" height="14" fill="#23262a" />
          <circle cx="7" cy="7" r="2.6" fill="#454a51" />
        </pattern>
        <clipPath id="frame">
          <rect width="600" height="640" rx="28" />
        </clipPath>
      </defs>
      <g clip-path="url(#frame)">
        <g class="lawn">
          <rect
            class="scroll"
            y="-80"
            width="600"
            height="800"
            fill="url(#tall)"
          />
          <g class="only-mowing">
            <rect
              class="scroll"
              x="128"
              y="240"
              width="344"
              height="480"
              fill="url(#cut)"
            />
          </g>
          <g class="only-returning">
            <path d="M300-20V660" stroke="#1d5a1b" stroke-width="7" />
            <path
              class="wire"
              d="M300 660V-20"
              stroke="#ffe27a"
              stroke-width="5"
              stroke-dasharray="22 18"
            />
          </g>
          ${drawing.station}
          <g class="chips only-mowing" fill="#e0f7b8">
            <rect x="190" y="572" width="13" height="5" rx="2" />
            <rect x="255" y="580" width="11" height="5" rx="2" />
            <rect x="330" y="574" width="13" height="5" rx="2" />
            <rect x="395" y="578" width="11" height="5" rx="2" />
          </g>
        </g>
        <g class="mower">${drawing.mower(MODELS[model])}</g>
        ${drawing.lid}
      </g>
    </svg>
  `;
}
