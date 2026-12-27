import { html } from 'lit';
import { Template } from './types';

export type SceneState =
  'mowing' | 'returning' | 'docked' | 'paused' | 'error' | 'offline';

export interface SceneOptions {
  state: SceneState;
  charging: boolean;
  animated: boolean;
  /** Only the mower, without the lawn around it. */
  compact: boolean;
  label: string;
}

/**
 * The X50i seen from above, front up. Its parts are inlined so that styles can
 * move them; what each state shows is decided in mower-scene.css.
 */
export function mowerScene(options: SceneOptions): Template {
  const { state, charging, animated, compact, label } = options;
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
        <pattern
          id="tread"
          width="400"
          height="20"
          patternUnits="userSpaceOnUse"
        >
          <path d="M9 5h50v9H9zM341 5h50v9h-50z" fill="#3a3e43" />
        </pattern>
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
        <clipPath id="wl">
          <rect x="9" y="314" width="50" height="182" rx="10" />
          <rect x="341" y="314" width="50" height="182" rx="10" />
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
          <g class="only-docked">
            <path
              d="M112 74h376l36 40v494q0 14-14 14H90q-14 0-14-14V114z"
              fill="#2c3035"
            />
            <rect
              x="92"
              y="300"
              width="416"
              height="308"
              rx="8"
              fill="url(#mat)"
            />
            <path
              d="M196 24h208q14 0 16 14l8 64H172l8-64q2-14 16-14z"
              fill="#17191c"
            />
            <rect
              x="262"
              y="42"
              width="76"
              height="9"
              rx="4.5"
              fill="#4ade80"
              class="station-light"
            />
          </g>
          <g class="chips only-mowing" fill="#e0f7b8">
            <rect x="190" y="572" width="13" height="5" rx="2" />
            <rect x="255" y="580" width="11" height="5" rx="2" />
            <rect x="330" y="574" width="13" height="5" rx="2" />
            <rect x="395" y="578" width="11" height="5" rx="2" />
          </g>
        </g>
        <g class="mower">
          <g transform="translate(100 58)">
            <path
              d="M70 22Q200-6 330 22Q388 44 390 150L392 320L390 494L330 500L318 518Q200 526 82 518L70 500L10 494L8 320L10 150Q12 44 70 22Z"
              fill="#0d2a0b"
              opacity=".3"
              stroke="#0d2a0b"
              stroke-width="10"
              stroke-linejoin="round"
            />
            <g clip-path="url(#wl)">
              <path d="M15 314h38v182H15zM347 314h38v182h-38z" fill="#15171a" />
              <rect
                class="tread"
                y="280"
                width="400"
                height="240"
                fill="url(#tread)"
              />
              <path
                d="M9 314h50v182H9zM341 314h50v182h-50z"
                fill="url(#tyre)"
              />
            </g>
            <!-- bumper, body and rear box -->
            <path
              d="M74 24Q200-2 326 24Q384 44 387 140L380 190H20L13 140Q16 44 74 24Z"
              fill="#141619"
            />
            <path
              d="M76 30Q200 5 324 30"
              fill="none"
              stroke="#3d4147"
              stroke-width="3"
            />
            <path
              d="M88 440H312L316 494Q316 512 298 514Q200 522 102 514Q84 512 84 494Z"
              fill="#17191c"
              stroke="#34383d"
              stroke-width="2"
            />
            <path
              d="M116 500Q200 507 284 500"
              fill="none"
              stroke="#3d4147"
              stroke-width="4"
              stroke-linecap="round"
            />
            <path
              d="M78 40Q200 16 322 40L346 150L340 470L310 488Q200 497 90 488L60 470L54 150Z"
              fill="url(#body)"
            />
            <!-- sensors on the front edge, seen from above -->
            <path
              d="M126 33Q200 24 274 33L270 45Q200 37 130 45Z"
              fill="#0b0c0e"
              stroke="#4a4f55"
              stroke-width="1.5"
            />
            <path
              d="M144 31.5q12-4 24-3v7q-12 0-24 3zM256 31.5q-12-4-24-3v7q12 0 24 3z"
              fill="#6a7077"
            />
            <!-- front deck -->
            <path d="M124 56Q200 48 276 56L288 112H112Z" fill="#4a4f55" />
            <path
              d="M124 56L112 112L84 200M276 56L288 112L316 200"
              fill="none"
              stroke="#1a1c1f"
              stroke-width="3"
            />
            <!-- orange sides -->
            <g id="side">
              <path
                d="M298 33Q318 36 334 42Q366 58 375 100Q381 130 380 170Q378 300 364 441L340 483L329 476L338 180Q338 150 328 130Q314 106 307 90Q301 78 300 64Z"
                fill="url(#org)"
              />
              <path
                d="M350 72Q367 100 367 160Q365 290 351 436"
                fill="none"
                stroke="#ffc274"
                stroke-width="4"
                stroke-linecap="round"
                opacity=".7"
              />
              <path
                d="M351 436L364 441L340 483L332 478Z"
                fill="#c95407"
                opacity=".6"
              />
              <path d="M338 180L329 476" stroke="#a84705" stroke-width="3" />
            </g>
            <use href="#side" transform="matrix(-1 0 0 1 400 0)" />
            <g fill="#0b0c0e" stroke="#4a4f55" stroke-width="2">
              <circle cx="84" cy="164" r="7" />
              <circle cx="316" cy="164" r="7" />
            </g>
            <!-- hood -->
            <path
              d="M94 196L126 146H274L306 196Q314 330 300 420L284 476Q200 486 116 476L100 420Q86 330 94 196Z"
              fill="#202327"
              stroke="#0f1113"
              stroke-width="3"
            />
            <path
              d="M127 160H273Q282 270 269 371Q267 383 257 383H143Q133 383 131 371Q118 270 127 160Z"
              fill="url(#hood)"
              stroke="#0f1113"
              stroke-width="3"
            />
            <path
              d="M144 107Q200 102 256 107Q268 109 274 119L308 196L299 210L272 165Q200 160 128 165L101 210L92 196L126 119Q132 109 144 107Z"
              fill="url(#sil)"
              stroke="#7d828a"
              stroke-width="1.5"
            />
            <text
              x="200"
              y="146"
              text-anchor="middle"
              font-family="Arial,sans-serif"
              font-weight="800"
              font-size="28"
              letter-spacing="1"
              fill="#2a2d31"
            >
              X50i
            </text>
            <!-- display -->
            <rect
              x="148"
              y="311"
              width="104"
              height="51"
              rx="8"
              fill="#141b33"
              stroke="#7883a3"
              stroke-width="2"
            />
            <g transform="translate(-60 -225) scale(1.3)">
              <g class="only-mowing" fill="#7ee787">
                <circle cx="180" cy="432" r="5" />
                <circle cx="200" cy="432" r="5" />
                <circle cx="220" cy="432" r="5" />
              </g>
              <path
                class="only-returning"
                d="M184 433l16-13 16 13h-5v11h-22v-11z"
                fill="#ffe27a"
              />
              <path
                class="only-charging pulse"
                d="M203 418l-13 16h9l-3 13 14-17h-9z"
                fill="#7ee787"
              />
              <path
                class="only-paused"
                d="M190 421h7v22h-7zM204 421h7v22h-7z"
                fill="#fff"
              />
              <path
                class="only-error pulse"
                d="M200 418l16 27h-32zM198.5 427h3v9h-3zM198.5 438.5h3v3h-3z"
                fill="#ff6b5e"
                fill-rule="evenodd"
              />
            </g>
            <!-- stop and rear handle -->
            <rect
              x="154"
              y="400"
              width="92"
              height="42"
              rx="5"
              fill="#e2401b"
              stroke="#8f220a"
              stroke-width="2"
            />
            <text
              x="200"
              y="430"
              text-anchor="middle"
              font-family="Arial,sans-serif"
              font-weight="800"
              font-size="25"
              letter-spacing="1.5"
              fill="#fff"
            >
              STOP
            </text>
            <path
              d="M146 454Q200 459 254 454L246 468Q200 472 154 468Z"
              fill="#0b0c0e"
              stroke="#4a4f55"
              stroke-width="1.5"
            />
            <path
              class="only-error pulse"
              d="M70 18Q200-10 330 18Q392 42 394 150L397 320L395 500L332 506L320 524Q200 534 80 524L68 506L5 500L3 320L6 150Q8 42 70 18Z"
              fill="none"
              stroke="#ff3b2f"
              stroke-width="8"
            />
          </g>
        </g>
      </g>
    </svg>
  `;
}
