import { svg } from 'lit';
import { Template } from './types';

/** What differs between the mowers in the scene. All are seen from above, front up. */
export interface Drawing {
  defs: Template;
  station: Template;
  mower: (name: string) => Template;
  /** The part of the station that reaches over the mower. */
  lid?: Template;
}

/** X50i, X60i, X80i and X100i have the same body. */
export const X_SERIES: Drawing = {
  defs: svg`        <pattern
          id="tread"
          width="400"
          height="20"
          patternUnits="userSpaceOnUse"
        >
          <path d="M9 5h50v9H9zM341 5h50v9h-50z" fill="#3a3e43" />
        </pattern>
        <clipPath id="wl">
          <rect x="9" y="314" width="50" height="182" rx="10" />
          <rect x="341" y="314" width="50" height="182" rx="10" />
        </clipPath>
`,
  station: svg`          <g class="only-docked">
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
`,
  mower: (name) => svg`          <g transform="translate(100 58)">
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
              ${name}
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
`,
};

/** AMIRO 350i and 400i, to scale with the X series. */
export const AMIRO: Drawing = {
  defs: svg`<pattern id="tread" width="400" height="20" patternUnits="userSpaceOnUse"><path d="M18 4h54v10H18zM328 4h54v10h-54z" fill="#3a3e43"/></pattern><clipPath id="wl"><rect x="20" y="292" width="54" height="158" rx="9"/><rect x="326" y="292" width="54" height="158" rx="9"/></clipPath>`,
  station: svg`<g class="only-docked"><path d="M138 70h324l34 60v430q0 22-22 22H126q-22 0-22-22V130z" fill="#24272b" stroke="#3a3f45" stroke-width="2"/><path d="M150 330q26-60 20-190M450 330q-26-60-20-190" fill="none" stroke="#3d4249" stroke-width="10" stroke-linecap="round"/><rect x="118" y="470" width="364" height="98" rx="8" fill="url(#mat)"/><g fill="#d9dce0"><rect x="122" y="536" width="16" height="7" rx="3"/><rect x="462" y="536" width="16" height="7" rx="3"/></g></g>
`,
  mower: (name) => svg`<g transform="translate(100 100)">
<path d="M52 24L348 24L384 84L380 250L390 300L388 446L330 452L318 440H82L70 452L12 446L10 300L20 250L16 84Z" fill="#0d2a0b" opacity=".3" stroke="#0d2a0b" stroke-width="12" stroke-linejoin="round"/>
<g clip-path="url(#wl)"><path d="M26 292h48v158H26zM326 292h48v158h-48z" fill="#15171a"/><rect class="tread" y="260" width="400" height="220" fill="url(#tread)"/><path d="M20 292h54v158H20zM326 292h54v158h-54z" fill="url(#tyre)"/></g>
<path d="M84 12H316L352 60L366 160L352 424Q350 434 338 435Q200 446 62 435Q50 434 48 424L34 160L48 60Z" fill="url(#body)"/>
<path d="M88 8H312L318 38Q200 30 82 38Z" fill="#141619"/>
<g fill="#050607" stroke="#4a4f55" stroke-width="1.5"><rect x="112" y="13" width="46" height="13" rx="6"/><rect x="242" y="13" width="46" height="13" rx="6"/></g>
<path d="M172 10v14M186 9v14M200 9v14M214 9v14M228 10v14" stroke="#4a4f55" stroke-width="4" stroke-linecap="round"/>
<path d="M86 40Q200 31 314 40L306 96H94Z" fill="#4a4f55" opacity=".75"/>
<g id="side"><path d="M310 5L346 9Q356 10 361 19L385 70Q389 80 389 92Q388 260 362 424Q361 432 352 432L344 431Q350 330 347 210Q345 130 334 86Q330 74 322 68Z" fill="url(#org)"/><path d="M310 5L346 9Q356 10 361 19L372 44L322 68Z" fill="#ffb45c" opacity=".55"/><path d="M369 74Q374 200 354 414" fill="none" stroke="#ffc274" stroke-width="4" stroke-linecap="round" opacity=".75"/><path d="M322 68Q330 74 334 86Q345 130 347 210Q350 330 344 431" fill="none" stroke="#a84705" stroke-width="3"/></g>
<use href="#side" transform="matrix(-1 0 0 1 400 0)"/>
<path d="M112 96Q200 86 288 96Q316 250 306 422H94Q84 250 112 96Z" fill="#202327" stroke="#0f1113" stroke-width="3"/>
<g id="pod"><g transform="translate(9 0)"><path d="M285 96L318 92L336 250L322 262Z" fill="#17191c" stroke="#5a6067" stroke-width="1.5" stroke-linejoin="round"/><path d="M318 92L336 250L329 256Z" fill="#6a7077"/><circle cx="302" cy="102" r="18" fill="#17191c" stroke="#5a6067" stroke-width="2"/><circle cx="302" cy="100" r="9" fill="#050607" stroke="#6a7077" stroke-width="2"/></g></g>
<use href="#pod" transform="matrix(-1 0 0 1 400 0)"/>
<path d="M122 100Q200 92 278 100Q286 101 287 110L294 196L276 208L269 148Q268 142 261 141Q200 135 139 141Q132 142 131 148L124 208L106 196L113 110Q114 101 122 100Z" fill="url(#sil)" stroke="#7d828a" stroke-width="1.5"/>
<text x="200" y="125" text-anchor="middle" font-family="Arial,sans-serif" font-weight="800" font-size="22" letter-spacing=".5" fill="#2a2d31">${name}</text>
<path d="M139 144Q200 138 261 144Q266 145 267 150Q276 210 270 258Q269 266 260 266H140Q131 266 130 258Q124 210 133 150Q134 145 139 144Z" fill="url(#hood)" stroke="#0f1113" stroke-width="3"/>
<path d="M180 248H220L226 274Q200 280 174 274Z" fill="#101214" stroke="#4a4f55" stroke-width="1.5"/>
<path d="M148 279H252Q259 279 261 286L273 408Q273 417 264 417H136Q127 417 127 408L139 286Q141 279 148 279Z" fill="url(#sil)" stroke="#7d828a" stroke-width="1.5"/>
<rect x="149" y="284" width="102" height="44" rx="7" fill="#141b33" stroke="#7883a3" stroke-width="1.5"/>
<g transform="translate(-40 -212) scale(1.2)">
<g class="only-mowing" fill="#7ee787"><circle cx="180" cy="432" r="5"/><circle cx="200" cy="432" r="5"/><circle cx="220" cy="432" r="5"/></g>
<path class="only-returning" d="M184 433l16-13 16 13h-5v11h-22v-11z" fill="#ffe27a"/>
<path class="only-charging pulse" d="M203 418l-13 16h9l-3 13 14-17h-9z" fill="#7ee787"/>
<path class="only-paused" d="M190 421h7v22h-7zM204 421h7v22h-7z" fill="#fff"/>
<path class="only-error pulse" d="M200 418l16 27h-32zM198.500 427h3v9h-3zM198.500 438.500h3v3h-3z" fill="#ff6b5e" fill-rule="evenodd"/>
</g>
<g fill="#1b1d20"><rect x="143" y="333" width="35" height="25" rx="3"/><rect x="182" y="333" width="36" height="25" rx="3"/><rect x="222" y="333" width="35" height="25" rx="3"/></g>
<g fill="#fff"><path d="M155 338l13 7.500-13 7.500z"/><path d="M193 345h14v9h-14z"/><path d="M196 345v-3a4 4 0 0 1 8 0" fill="none" stroke="#fff" stroke-width="2.500"/><path d="M239.500 337l10 8.500h-3v8h-14v-8h-3z"/></g>
<path d="M141 363H259L263 407H137Z" fill="#d3221c" stroke="#7e120d" stroke-width="2" stroke-linejoin="round"/>
<text x="200" y="396" text-anchor="middle" font-family="Arial,sans-serif" font-weight="800" font-size="31" letter-spacing="1.500" fill="#fff">STOP</text>
<path class="only-error pulse" d="M52 -2L348 -2Q362 0 368 12L394 66Q398 78 398 92L388 290L390 456L326 460L316 446H84L74 460L10 456L12 290L2 92Q2 78 6 66L32 12Q38 0 52 -2Z" fill="none" stroke="#ff3b2f" stroke-width="8" stroke-linejoin="round"/>
</g>`,
  lid: svg`<g class="only-docked"><path d="M214 22Q300 12 386 22Q396 24 398 34L406 92Q407 104 396 106Q300 116 204 106Q193 104 194 92L202 34Q204 24 214 22Z" fill="url(#org)" stroke="#b94e06" stroke-width="2"/><path d="M212 30Q300 20 388 30" fill="none" stroke="#ffd09a" stroke-width="4" stroke-linecap="round" opacity=".8"/><rect x="246" y="38" width="108" height="50" rx="11" fill="#3a3632" stroke="#1b1d20" stroke-width="2"/><rect x="270" y="59" width="60" height="8" rx="4" fill="#4ade80" class="station-light"/></g>`,
};
