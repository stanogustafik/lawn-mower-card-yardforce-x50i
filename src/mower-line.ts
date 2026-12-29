import { html, svg } from 'lit';
import { isAmiro, MODELS } from './models';
import { SceneOptions } from './mower-scene';
import { Template } from './types';

const X_SERIES = (
  name: string,
) => svg`<g transform="translate(140 80)"><clipPath id="wl"><rect x="9" y="314" width="50" height="182" rx="9"/><rect x="341" y="314" width="50" height="182" rx="9"/></clipPath><g fill="#fff"><rect x="9" y="314" width="50" height="182" rx="9"/><rect x="341" y="314" width="50" height="182" rx="9"/></g><g clip-path="url(#wl)"><path class="tread" d="M9 294h50M341 294h50M9 314h50M341 314h50M9 334h50M341 334h50M9 354h50M341 354h50M9 374h50M341 374h50M9 394h50M341 394h50M9 414h50M341 414h50M9 434h50M341 434h50M9 454h50M341 454h50M9 474h50M341 474h50M9 494h50M341 494h50" fill="none" stroke="#aaa" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/></g><g fill="none" stroke="#666" stroke-width="5"><rect x="9" y="314" width="50" height="182" rx="9"/><rect x="341" y="314" width="50" height="182" rx="9"/></g>
<path d="M88 440H312L316 494Q316 512 298 514Q200 522 102 514Q84 512 84 494Z" fill="#fff" stroke="#666" stroke-width="5" stroke-linejoin="round"/>
<path d="M74 24Q200-2 326 24Q384 44 387 140L380 190H20L13 140Q16 44 74 24Z" fill="#fff" stroke="#666" stroke-width="5" stroke-linejoin="round"/>
<path d="M66 42Q200 14 334 42Q366 58 375 100Q381 130 380 170Q378 300 364 441L340 483L310 488Q200 497 90 488L60 483L36 441Q22 300 20 170Q19 130 25 100Q34 58 66 42Z" fill="#fff" stroke="#666" stroke-width="5" stroke-linejoin="round"/>
<g class="disc" stroke="#e2e2e2" stroke-width="2"><circle cx="200" cy="268" r="100" fill="none" stroke="none"/><circle cx="200" cy="268" r="82" fill="#f1f1f1"/><circle cx="200" cy="268" r="56" fill="none"/><circle cx="200" cy="268" r="22" fill="none"/><g transform="rotate(0 200 268)"><g><rect x="191" y="170" width="18" height="40" rx="4" fill="#fff"/><circle cx="200" cy="200" r="4.5" fill="#fff"/></g></g><g transform="rotate(120 200 268)"><g><rect x="191" y="170" width="18" height="40" rx="4" fill="#fff"/><circle cx="200" cy="200" r="4.5" fill="#fff"/></g></g><g transform="rotate(240 200 268)"><g><rect x="191" y="170" width="18" height="40" rx="4" fill="#fff"/><circle cx="200" cy="200" r="4.5" fill="#fff"/></g></g></g>
<path d="M126 33Q200 24 274 33L270 45Q200 37 130 45Z" fill="none" stroke="#aaa" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M124 56L112 112L84 200M276 56L288 112L316 200M112 112H132M268 112H288" fill="none" stroke="#aaa" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
<g id="side"><path d="M298 36L300 64Q301 78 307 90Q314 106 328 130Q338 150 338 180L329 484" fill="none" stroke="#666" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M350 72Q367 100 367 160Q365 290 351 436L364 441M351 436L332 478" fill="none" stroke="#aaa" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/><circle cx="316" cy="164" r="7" fill="none" stroke="#aaa" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/></g><use href="#side" transform="matrix(-1 0 0 1 400 0)"/>
<path d="M101 210L100 420L116 476Q200 486 284 476L300 420L299 210" fill="none" stroke="#aaa" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M128 165Q118 270 131 371Q133 383 143 383H257Q267 383 269 371Q282 270 272 165" fill="none" stroke="#666" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M144 107Q200 102 256 107Q268 109 274 119L308 196L299 210L272 165Q200 160 128 165L101 210L92 196L126 119Q132 109 144 107Z" fill="#fff" stroke="#666" stroke-width="5" stroke-linejoin="round"/>
<text x="200" y="146" text-anchor="middle" font-family="Roboto,Arial,sans-serif" font-weight="700" font-size="28" letter-spacing="1" fill="#666">${name}</text>
<rect x="148" y="311" width="104" height="51" rx="8" fill="#fff" stroke="#666" stroke-width="3.5"/><g transform="translate(200 337) scale(1.3) translate(-200 -432)" fill="#666"><g class="only-mowing"><circle cx="180" cy="432" r="5"/><circle cx="200" cy="432" r="5"/><circle cx="220" cy="432" r="5"/></g><path class="only-returning" d="M184 433l16-13 16 13h-5v11h-22v-11z"/><path class="only-charging pulse" d="M203 418l-13 16h9l-3 13 14-17h-9z"/><path class="only-paused" d="M190 421h7v22h-7zM204 421h7v22h-7z"/><path class="only-error pulse" d="M200 418l16 27h-32zM198.5 427h3v9h-3zM198.5 438.5h3v3h-3z" fill="red" fill-rule="evenodd"/></g>
<rect x="150" y="398" width="100" height="46" rx="10" fill="#fff" stroke="#666" stroke-width="4"/><text x="200" y="430" text-anchor="middle" font-family="Roboto,Arial,sans-serif" font-weight="700" font-size="27" letter-spacing="1" fill="red">STOP</text>
<path d="M146 454Q200 459 254 454L246 468Q200 472 154 468Z" fill="none" stroke="#aaa" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/></g>`;

const AMIRO = (
  name: string,
) => svg`<g transform="translate(140 115)"><clipPath id="wl"><rect x="20" y="292" width="54" height="158" rx="9"/><rect x="326" y="292" width="54" height="158" rx="9"/></clipPath><g fill="#fff"><rect x="20" y="292" width="54" height="158" rx="9"/><rect x="326" y="292" width="54" height="158" rx="9"/></g><g clip-path="url(#wl)"><path class="tread" d="M20 272h54M326 272h54M20 292h54M326 292h54M20 312h54M326 312h54M20 332h54M326 332h54M20 352h54M326 352h54M20 372h54M326 372h54M20 392h54M326 392h54M20 412h54M326 412h54M20 432h54M326 432h54" fill="none" stroke="#aaa" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/></g><g fill="none" stroke="#666" stroke-width="5"><rect x="20" y="292" width="54" height="158" rx="9"/><rect x="326" y="292" width="54" height="158" rx="9"/></g>
<path d="M54 9L90 5L88 10H312L310 5L346 9Q356 10 361 19L385 70Q389 80 389 92Q388 260 362 424Q361 432 352 432L338 434Q200 446 62 434L48 432Q39 432 38 424Q12 260 11 92Q11 80 15 70L39 19Q44 10 54 9Z" fill="#fff" stroke="#666" stroke-width="5" stroke-linejoin="round"/>
<g class="disc" stroke="#e2e2e2" stroke-width="2"><circle cx="200" cy="210" r="98" fill="none" stroke="none"/><circle cx="200" cy="210" r="80" fill="#f1f1f1"/><circle cx="200" cy="210" r="54" fill="none"/><circle cx="200" cy="210" r="22" fill="none"/><g transform="rotate(0 200 210)"><g><rect x="191" y="114" width="18" height="40" rx="4" fill="#fff"/><circle cx="200" cy="144" r="4.5" fill="#fff"/></g></g><g transform="rotate(120 200 210)"><g><rect x="191" y="114" width="18" height="40" rx="4" fill="#fff"/><circle cx="200" cy="144" r="4.5" fill="#fff"/></g></g><g transform="rotate(240 200 210)"><g><rect x="191" y="114" width="18" height="40" rx="4" fill="#fff"/><circle cx="200" cy="144" r="4.5" fill="#fff"/></g></g></g>
<path d="M84 38Q200 30 316 38" fill="none" stroke="#aaa" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/><g fill="none" stroke="#aaa" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"><rect x="112" y="15" width="46" height="13" rx="6"/><rect x="242" y="15" width="46" height="13" rx="6"/><path d="M172 15v13M186 14v14M200 14v14M214 14v14M228 15v13"/></g>
<g id="side"><path d="M310 5L322 68Q330 74 334 86Q345 130 347 210Q350 330 344 431" fill="none" stroke="#666" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M372 44L322 68M369 74Q374 200 354 414" fill="none" stroke="#aaa" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M322 112L345 240L331 262L303 118" fill="none" stroke="#aaa" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/><circle cx="311" cy="101" r="17" fill="#fff" stroke="#666" stroke-width="3.5"/><circle cx="311" cy="100" r="8" fill="none" stroke="#aaa" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/></g><use href="#side" transform="matrix(-1 0 0 1 400 0)"/>
<path d="M106 200Q88 300 94 422H306Q312 300 294 200" fill="none" stroke="#aaa" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M131 148Q124 210 130 258Q131 266 140 266H260Q269 266 270 258Q276 210 269 148" fill="none" stroke="#666" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M122 100Q200 92 278 100Q286 101 287 110L294 196L276 208L269 148Q268 142 261 141Q200 135 139 141Q132 142 131 148L124 208L106 196L113 110Q114 101 122 100Z" fill="#fff" stroke="#666" stroke-width="5" stroke-linejoin="round"/>
<text x="200" y="126" text-anchor="middle" font-family="Roboto,Arial,sans-serif" font-weight="700" font-size="21" letter-spacing="0.5" fill="#666">${name}</text>
<path d="M180 248H220L226 274Q200 280 174 274Z" fill="#fff" stroke="#aaa" stroke-width="2.5"/>
<path d="M148 279H252Q259 279 261 286L273 408Q273 417 264 417H136Q127 417 127 408L139 286Q141 279 148 279Z" fill="#fff" stroke="#666" stroke-width="4"/>
<rect x="149" y="286" width="102" height="42" rx="7" fill="none" stroke="#aaa" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/><g transform="translate(200 307) scale(1.15) translate(-200 -432)" fill="#666"><g class="only-mowing"><circle cx="180" cy="432" r="5"/><circle cx="200" cy="432" r="5"/><circle cx="220" cy="432" r="5"/></g><path class="only-returning" d="M184 433l16-13 16 13h-5v11h-22v-11z"/><path class="only-charging pulse" d="M203 418l-13 16h9l-3 13 14-17h-9z"/><path class="only-paused" d="M190 421h7v22h-7zM204 421h7v22h-7z"/><path class="only-error pulse" d="M200 418l16 27h-32zM198.5 427h3v9h-3zM198.5 438.5h3v3h-3z" fill="red" fill-rule="evenodd"/></g>
<g fill="none" stroke="#aaa" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"><rect x="143" y="333" width="35" height="25" rx="3"/><rect x="182" y="333" width="36" height="25" rx="3"/><rect x="222" y="333" width="35" height="25" rx="3"/></g>
<g fill="#aaa"><path d="M155 338l13 7.5-13 7.5z"/><path d="M193 345h14v9h-14z"/><path d="M196 345v-3a4 4 0 0 1 8 0" fill="none" stroke="#aaa" stroke-width="2.5"/><path d="M239.500 337l10 8.5h-3v8h-14v-8h-3z"/></g>
<path d="M141 364H259L263 406H137Z" fill="none" stroke="#666" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/><text x="200" y="396" text-anchor="middle" font-family="Roboto,Arial,sans-serif" font-weight="700" font-size="31" letter-spacing="1.5" fill="red">STOP</text></g>`;

/** Black and white mower in the manner of the original lawn-mower-card, without a lawn. */
export function mowerLine(options: SceneOptions): Template {
  const { model, state, charging, animated, compact, label } = options;
  const classes = [
    'line',
    state,
    charging ? 'charging' : '',
    animated ? 'animated' : '',
  ].join(' ');

  return html`
    <svg
      class="${classes}"
      viewBox="${compact ? '130 70 420 540' : '0 0 680 680'}"
      role="img"
      aria-label="${label}"
    >
      <g class="mower">${(isAmiro(model) ? AMIRO : X_SERIES)(MODELS[model])}</g>
    </svg>
  `;
}
