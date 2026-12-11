"use strict";Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const a=require("solid-js/web"),s=require("solid-js"),K=require("@opencode/plugin/gui"),et=require("effect"),RA=K.Ipc.define({id:"retro-skins.host",methods:{setNativeHidden:{input:et.Schema.Boolean,output:et.Schema.Boolean},windowAction:{input:et.Schema.Literals(["close","minimize","maximize"])}}}),GA=K.Ipc.define({id:"retro-skins.surface",methods:{setBackgroundColor:{input:et.Schema.NullOr(et.Schema.String),output:et.Schema.Boolean}}}),UA=["none","xp-luna","macos-aqua","macos-brushed-metal","aim-classic","win95-classic","macos9-platinum","winamp-classic","nextstep","amber-crt"],PA=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none">
  <rect x="1.5" y="2" width="13" height="12" rx="1" stroke="currentColor" stroke-width="1.25" />
  <line x1="1.5" y1="5.25" x2="14.5" y2="5.25" stroke="currentColor" stroke-width="1.25" />
  <rect x="3" y="3.1" width="1.3" height="1.1" fill="currentColor" />
  <rect x="5" y="3.1" width="1.3" height="1.1" fill="currentColor" />
  <path d="M4.5 9.8h2.5M4.5 11.6h4.5" stroke="currentColor" stroke-width="1.15" stroke-linecap="square" />
  <rect x="10.2" y="7.4" width="2.3" height="2.3" stroke="currentColor" stroke-width="1" />
</svg>
`,OA={skin:"xp-luna",showTaskbar:!0,showTitlebarButton:!0,customWindowControls:!0,useRetroFonts:!0,playSounds:!0,crtScanlines:!0},LA=K.Plugin.define({icons:{retro:PA},stores:{prefs:K.Store.global(et.Schema.Struct({skin:et.Schema.Literals([...UA]),showTaskbar:et.Schema.Boolean,showTitlebarButton:et.Schema.Boolean,customWindowControls:et.Schema.Boolean,useRetroFonts:et.Schema.Boolean,playSounds:et.Schema.Boolean,crtScanlines:et.Schema.Boolean}),OA)},i18n:{en:{"plugin.title":"Retro Skins","plugin.description":"Transform OpenCode Desktop with pixel-accurate classic OS and Y2K app skins.","group.title":"Retro Skins","command.pick":"Switch Retro Skin...","command.next":"Next Retro Skin","command.off":"Turn Off Retro Skin (Default UI)","command.settings":"Open Retro Skins Settings","command.slash.desc":"Switch OpenCode Desktop retro skin (xp, aqua, metal, aim, win95, macos9, winamp, nextstep, crt, off)","picker.title":"Choose a Retro Skin","picker.placeholder":"Search skins (XP, Aqua, Brushed Metal, AIM, Win95, Mac OS 9, Winamp, NeXTSTEP, CRT...)","settings.section.skins":"Skin Gallery","settings.section.chrome":"Chrome & Authenticity","settings.windowControls.title":"Skin-matched window buttons (replace macOS stoplights)","settings.windowControls.description":"Hides the native macOS traffic lights and renders era-accurate Close/Minimize/Maximize buttons for each skin.","settings.taskbar.title":"Retro bottom chrome (taskbar / status bar)","settings.taskbar.description":"Shows each OS/app's authentic bottom chrome (XP/Win95 Start taskbar, Aqua status bar, iTunes 4 LCD metal footer, NeXTSTEP resize bar, Winamp transport, VT220 status line).","settings.titlebar.title":"Sidebar / titlebar skin switcher button","settings.titlebar.description":"Adds a one-click skin switcher button to the titlebar or sidebar footer.","settings.fonts.title":"Authentic system fonts","settings.fonts.description":"Applies era-accurate fonts (Tahoma, Trebuchet MS, Lucida Grande, Geneva, Microsoft Sans Serif, Helvetica, Monaco).","settings.sounds.title":"Authentic OS notification sounds","settings.sounds.description":"Replaces OpenCode's default chimes (turn finished, permissions, questions, errors) with real historical sounds from the active skin's OS.","settings.sounds.testAgent":"Turn done","settings.sounds.testPerm":"Alert","settings.sounds.testError":"Error","settings.scanlines.title":"CRT scanlines (VT220 Amber)","settings.scanlines.description":"Renders subtle non-blocking phosphor scanlines when using the VT220 Amber CRT skin.","toast.switched":"Skin: {{name}}","toast.off":"Retro skin turned off","toast.unknown":'Unknown skin "{{query}}". Try: xp, aqua, metal, aim, win95, macos9, winamp, nextstep, crt, off.'}}}),Mt="opencode-retro-skins-handoff",iA=Symbol.for("opencode.retro-skins.surface-handoff"),KA=1500,$A=".rs-bar";function _A(){const t=globalThis,A=t[iA],e=typeof document<"u"&&document.documentElement.dataset.colorScheme==="light"?"light":"dark";if(!A||typeof A!="object"){const n={timer:void 0,handoffObserver:void 0,fallbackHostMode:e,skinId:void 0,scheme:void 0};return t[iA]=n,n}return A.fallbackHostMode!=="light"&&A.fallbackHostMode!=="dark"&&(A.fallbackHostMode=A.hostColorScheme==="light"||A.hostColorScheme==="dark"?A.hostColorScheme:e),A}function sA(t){t.timer!==void 0&&(clearTimeout(t.timer),t.timer=void 0)}function Ut(t){t.handoffObserver&&(t.handoffObserver.disconnect(),t.handoffObserver=void 0)}function Nt(){typeof document>"u"||document.getElementById(Mt)?.remove()}function dA(t){if(typeof document>"u"||!document.head)return;let A=document.getElementById(Mt);A instanceof HTMLStyleElement||(A?.remove(),A=document.createElement("style"),A.id=Mt,document.head.appendChild(A)),A.textContent!==t&&(A.textContent=t)}function lA(t){if(typeof document>"u"||!document.head)return!1;const A=document.head.querySelectorAll('style[data-plugin="retro-skins"]'),e=`[data-retro-skin="${t}"]`;let n=!1,r=!1;for(const o of A){const d=o.textContent;if(d&&(!n&&d.includes($A)&&(n=!0),!r&&d.includes(e)&&(r=!0),n&&r))return!0}return!1}function Pt(t,A){if(typeof document>"u")return;const e=document.documentElement;delete e.dataset.retroSkin,e.dataset.colorScheme!==A&&(e.dataset.colorScheme=A),t.skinId=void 0,t.scheme=void 0}function ta(t){const A=_A();let e,n,r;const o=()=>{try{const u=t.getHostMode();if(u==="light"||u==="dark")return A.fallbackHostMode=u,u}catch{}return A.fallbackHostMode},d=()=>{r!==void 0&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(r),r=void 0,n&&(n.disconnect(),n=void 0)},i=u=>{if(typeof document>"u")return;const k=document.documentElement;k.dataset.colorScheme!==u&&(k.dataset.colorScheme=u)},f=u=>{if(typeof document>"u"||typeof MutationObserver>"u")return;const k=document.documentElement,h=new MutationObserver(()=>{k.dataset.colorScheme!==u&&(k.dataset.colorScheme=u)});return h.observe(k,{attributes:!0,attributeFilter:["data-color-scheme"]}),h},j=u=>{if(d(),typeof document>"u"||!document.head||!document.getElementById(Mt))return;const k=()=>lA(u)?(d(),Nt(),!0):!1;k()||(typeof MutationObserver<"u"&&(n=new MutationObserver(()=>{k()}),n.observe(document.head,{childList:!0,subtree:!0,characterData:!0})),typeof requestAnimationFrame=="function"&&(r=requestAnimationFrame(()=>{r=void 0,k()})))};return{apply(u,k){if(typeof document>"u")return;sA(A),Ut(A),e?.disconnect(),e=void 0;const h=document.documentElement;if(!u){d(),Nt(),Pt(A,o());return}o(),document.getElementById(Mt)&&A.skinId!==u.id&&k&&!lA(u.id)&&dA(k),A.skinId=u.id,A.scheme=u.palette.scheme,h.dataset.retroSkin!==u.id&&(h.dataset.retroSkin=u.id),i(u.palette.scheme),e=f(u.palette.scheme),j(u.id)},beginUnloadHandoff(u,k,h){if(d(),e?.disconnect(),e=void 0,sA(A),Ut(A),typeof document>"u")return;const y=o();if(!u||!k){Nt(),Pt(A,y);return}dA(k);const M=document.documentElement;M.dataset.retroSkin!==u.id&&(M.dataset.retroSkin=u.id),i(u.palette.scheme),A.handoffObserver=f(u.palette.scheme),A.timer=window.setTimeout(()=>{A.timer=void 0,Ut(A),Nt(),Pt(A,A.fallbackHostMode),h?.()},KA)}}}const pA=Symbol.for("opencode.retro-skins.main-handoff.v2"),cA=Symbol.for("opencode.retro-skins.main-handoff"),bA=1500;function Aa(){const t=globalThis;let A;const e=t[cA];e&&typeof e=="object"&&(e.timer!==void 0&&(clearTimeout(e.timer),e.timer=void 0),e.origBg instanceof WeakMap&&(A=e.origBg),delete t[cA]);const n=t[pA];if(n&&n.version===2&&n.byWin instanceof WeakMap&&n.tracked instanceof Set)return A&&!n.legacyOrigBg&&(n.legacyOrigBg=A),n;const r={version:2,byWin:new WeakMap,tracked:new Set,legacyOrigBg:A};return t[pA]=r,r}function mA(t,A){let e=t.byWin.get(A);if(e||(e={origBg:void 0,hidden:!1,bgApplied:!1,buttonsTimer:void 0,bgTimer:void 0,watched:!1},t.byWin.set(A,e)),!e.watched){e.watched=!0;const n=()=>{Jt(e),qt(e),t.tracked.delete(A),e.hidden=!1,e.bgApplied=!1,e.origBg=void 0};A.once?.("closed",n);const r=()=>{aa(t,A)};typeof A.webContents?.on=="function"?A.webContents.on("render-process-gone",r):A.webContents?.once?.("render-process-gone",r)}return e}function Jt(t){t.buttonsTimer!==void 0&&(clearTimeout(t.buttonsTimer),t.buttonsTimer=void 0)}function qt(t){t.bgTimer!==void 0&&(clearTimeout(t.bgTimer),t.bgTimer=void 0)}function Zt(t,A,e){e.hidden||e.bgApplied?t.tracked.add(A):t.tracked.delete(A)}function TA(t,A){if(!t||t.isDestroyed()||typeof t.setWindowButtonVisibility!="function")return!1;try{return t.setWindowButtonVisibility(A),!0}catch{return!1}}function NA(t,A,e,n){if(!t||t.isDestroyed()||typeof t.setBackgroundColor!="function")return!1;try{if(A!==null){if(e.origBg===void 0){const o=n?.get(t);if(o)e.origBg=o,n?.delete(t);else if(typeof t.getBackgroundColor=="function"){const d=t.getBackgroundColor();d&&(e.origBg=d)}}return t.setBackgroundColor(A),e.bgApplied=!0,!0}const r=e.origBg??n?.get(t);return r!==void 0&&(t.setBackgroundColor(r),e.origBg=void 0,n?.delete(t)),e.bgApplied=!1,!0}catch{return!1}}function zA(t,A){const e=t.byWin.get(A);if(!e){t.tracked.delete(A);return}Jt(e),!A.isDestroyed()&&e.hidden&&TA(A,!0),e.hidden=!1,Zt(t,A,e)}function VA(t,A){const e=t.byWin.get(A);if(!e){t.tracked.delete(A);return}qt(e),!A.isDestroyed()&&e.bgApplied&&NA(A,null,e,t.legacyOrigBg),e.bgApplied=!1,e.origBg=void 0,Zt(t,A,e)}function aa(t,A){zA(t,A),VA(t,A)}function ea(t,A){const e=t.byWin.get(A);if(!e||!e.hidden&&!e.bgApplied){t.tracked.delete(A);return}if(e.hidden){Jt(e);const n=setTimeout(()=>{e.buttonsTimer=void 0,zA(t,A)},bA);n.unref?.(),e.buttonsTimer=n}if(e.bgApplied){qt(e);const n=setTimeout(()=>{e.bgTimer=void 0,VA(t,A)},bA);n.unref?.(),e.bgTimer=n}}const oa=t=>{const A=Aa();t.provide(RA,{setNativeHidden:(e,n)=>{const r=t.windows.get(n.window);if(!r||r.isDestroyed())return!1;const o=mA(A,r);Jt(o);const d=TA(r,!e);return o.hidden=e&&d,Zt(A,r,o),d},windowAction:(e,n)=>{const r=t.windows.get(n.window);!r||r.isDestroyed()||(e==="close"?r.close():e==="minimize"?r.minimize():e==="maximize"&&(r.isFullScreen()?r.setFullScreen(!1):r.isMaximized()?r.unmaximize():r.maximize()))}}),t.provide(GA,{setBackgroundColor:(e,n)=>{const r=t.windows.get(n.window);if(!r||r.isDestroyed())return!1;const o=mA(A,r);qt(o);const d=NA(r,e,o,A.legacyOrigBg);return Zt(A,r,o),d}}),t.onCleanup(()=>{for(const e of Array.from(A.tracked))ea(A,e)})},Q=":is([data-scrollable], [data-slot=vertical-tabs-scroll], pre, textarea, .rs-sm-all-list, .rs-grp-list)",p=":is(span, a, button, svg, [data-slot=tab-title], [data-slot=icon-svg], h1, h2, h3, p, bdi, strong, small, code, kbd)",na=["button","input","select","textarea","pre","code","[data-titlebar-tab]","[data-titlebar-tab-action]","[data-slot=vertical-tabs-scroll]","[data-slot=tabs-trigger-wrapper]","[data-slot=tabs-v2-trigger-wrapper]","[data-slot=tabs-trigger]","[data-slot=tabs-v2-trigger]","[data-slot=titlebar-update]","[data-slot=dialog-container]","[data-slot=dialog-close-button]","[data-slot=search-list-row]","[data-slot=switch-control]","[data-slot=switch-thumb]","[data-slot=user-message-text]","[data-slot=tab-close]","[data-component=composer]","[data-component=button-v2]","[data-component=icon-button-v2]","[data-component=text-input-v2]","[data-component=textarea-v2]","[data-component=select-v2]","[data-component=menu-v2-content]","[data-component=menu-v2-item]","[data-component=popover-content]","[data-component=theme-picker-popover]","[data-component=tooltip-v2]","[data-component=hover-card-content]","[data-component=markdown-code]","[data-component=bash-output]","[data-component=settings-list]","[data-component=browser-address]","[data-component=card]",".toast-v2",".sd-seg",".sd-seg-btn",".sd-filter-pill",".sd-rowline",".sd-ctx-menu",".sd-agent"],ra=["[data-slot=tab-status-dot]","[data-slot=tab-avatar-unread-dot]","[data-slot=project-avatar-unread-dot]"];function Qt(t){return`${t} {
  --radius-xs: 0px !important;
  --radius-sm: 0px !important;
  --radius-md: 0px !important;
  --radius-lg: 0px !important;
  --radius-xl: 0px !important;
}
${na.map(A=>`${t} ${A}`).join(`,
`)} {
  border-radius: 0 !important;
}
${ra.map(A=>`${t} ${A}`).join(`,
`)} {
  border-radius: 9999px !important;
}`}function gA(t){const A=[];let e=0,n=0,r=null,o=0;for(let d=0;d<t.length;d++){const i=t[d];if(r){i==="\\"&&d+1<t.length?d++:i===r&&(r=null);continue}i==='"'||i==="'"?r=i:i==="("?e++:i===")"?e>0&&e--:i==="["?n++:i==="]"?n>0&&n--:i===","&&e===0&&n===0&&(A.push(t.slice(o,d)),o=d+1)}return A.push(t.slice(o)),A}function ia(t){const A=e=>{const n=[];let r=!1;for(const o of e){if(!o)continue;let d=0,i=0,f=-1;for(let h=0;h<o.length;h++){const y=o[h];y==="("?d++:y===")"?d--:y==="["?i++:y==="]"?i--:d===0&&i===0&&(y===" "||y===">"||y==="+"||y==="~")&&(f=h)}const j=o.slice(0,f+1),k=o.slice(f+1).match(/^(.*?):is\(([^()]+)\)(.*)$/);if(k){const[,h,y,M]=k,I=gA(y).map(X=>X.trim()).filter(Boolean);if(I.length>1){r=!0;for(const X of I)n.push(`${j}${h}${X}${M}`);continue}}n.push(o)}return{out:n,changed:r}};return t.replace(/(^|[}\n])([^{}@/\n][^{}@]*?)\{/g,(e,n,r)=>{if(!r.includes(":is("))return e;let o=gA(r).map(i=>i.trim()).filter(Boolean),d=!1;for(let i=0;i<3;i++){const f=A(o);if(o=f.out,!f.changed)break;d=!0}return d?`${n}${o.join(`,
`)} {`:e})}function sa(t,A,e){const n=A.scheme==="dark",r=n?"plus-lighter":"multiply",o=n?{0:"rgba(255,255,255,0)",10:"rgba(255,255,255,0.10)",12:"rgba(255,255,255,0.12)",14:"rgba(255,255,255,0.14)",20:"rgba(255,255,255,0.20)",24:"rgba(255,255,255,0.24)",100:"rgba(255,255,255,0.9)"}:{0:"rgba(255,255,255,0)",10:"rgba(255,255,255,0.10)",12:"rgba(255,255,255,0.12)",14:"rgba(255,255,255,0.14)",20:"rgba(255,255,255,0.22)",24:"rgba(255,255,255,0.28)",100:"rgba(255,255,255,1)"},d=e.useRetroFonts?`
  --font-family-sans: ${A.fonts.sans} !important;
  --font-family-text: ${A.fonts.sans} !important;
  --font-sans: ${A.fonts.sans} !important;
  --v2-font-family-sans: ${A.fonts.sans} !important;
  --font-family-mono: ${A.fonts.mono} !important;
  --font-mono: ${A.fonts.mono} !important;
  --v2-font-family-mono: ${A.fonts.mono} !important;
  --v2-font-family-code: ${A.fonts.mono} !important;
  --retro-font-title: ${A.fonts.title};`:`
  --retro-font-title: var(--font-family-sans);`;return`${t} {
  color-scheme: ${A.scheme};
  --text-mix-blend-mode: ${r};
  background-color: ${A.bgDeep} !important;
${d}

  /* V2 Grey Ramp */
  --v2-grey-50: ${A.grey[50]};
  --v2-grey-100: ${A.grey[100]};
  --v2-grey-200: ${A.grey[200]};
  --v2-grey-300: ${A.grey[300]};
  --v2-grey-400: ${A.grey[400]};
  --v2-grey-500: ${A.grey[500]};
  --v2-grey-600: ${A.grey[600]};
  --v2-grey-700: ${A.grey[700]};
  --v2-grey-800: ${A.grey[800]};
  --v2-grey-900: ${A.grey[900]};
  --v2-grey-1000: ${A.grey[1e3]};
  --v2-grey-1100: ${A.grey[1100]};
  --v2-grey-1200: ${A.grey[1200]};

  /* V2 Alpha Light helpers */
  --v2-alpha-light-0: ${o[0]};
  --v2-alpha-light-10: ${o[10]};
  --v2-alpha-light-12: ${o[12]};
  --v2-alpha-light-14: ${o[14]};
  --v2-alpha-light-20: ${o[20]};
  --v2-alpha-light-24: ${o[24]};
  --v2-alpha-light-100: ${o[100]};

  /* V2 Backgrounds */
  --v2-background-bg-deep: ${A.bgDeep};
  --v2-background-bg-base: ${A.bgBase};
  --v2-background-bg-muted: ${A.bgLayer1};
  --v2-background-bg-elevated: ${A.bgLayer1};
  --v2-background-bg-layer-01: ${A.bgLayer1};
  --v2-background-bg-layer-02: ${A.bgLayer2};
  --v2-background-bg-layer-03: ${A.bgLayer3};
  --v2-background-bg-layer-04: ${A.bgLayer4};
  --v2-background-bg-button-neutral: ${A.bgButtonNeutral};
  --v2-background-bg-contrast: ${A.bgContrast};
  --v2-background-bg-icon-button-contrast: ${A.bgIconContrast};
  --v2-background-bg-inverse: ${A.bgInverse};
  --v2-background-bg-accent: ${A.bgAccent};
  --v2-background-bg-code-path: ${A.bgCodePath};
  --color-v2-background-bg-deep: ${A.bgDeep};
  --color-v2-background-bg-base: ${A.bgBase};
  --color-v2-background-bg-layer-01: ${A.bgLayer1};
  --color-v2-background-bg-layer-02: ${A.bgLayer2};
  --color-v2-background-bg-layer-03: ${A.bgLayer3};
  --color-v2-background-bg-layer-04: ${A.bgLayer4};
  --color-v2-background-bg-accent: ${A.bgAccent};
  --color-v2-background-bg-inverse: ${A.bgInverse};

  /* V2 Text */
  --v2-text-text-base: ${A.textBase};
  --v2-text-text-muted: ${A.textMuted};
  --v2-text-text-faint: ${A.textFaint};
  --v2-text-text-inverse: ${A.textInverse};
  --v2-text-text-contrast: ${A.textContrast};
  --v2-text-text-accent: ${A.textAccent};
  --v2-text-text-accent-hover: ${A.textAccentHover};
  --v2-text-text-code-accent: ${A.textCodeAccent};
  --v2-text-text-code-path: ${A.textCodePath};
  --color-v2-text-text-base: ${A.textBase};
  --color-v2-text-text-muted: ${A.textMuted};
  --color-v2-text-text-faint: ${A.textFaint};
  --color-v2-text-text-contrast: ${A.textContrast};
  --color-v2-text-text-accent: ${A.textAccent};
  --color-v2-text-text-accent-hover: ${A.textAccentHover};
  --color-v2-text-text-code-accent: ${A.textCodeAccent};

  /* V2 Icons */
  --v2-icon-icon-base: ${A.iconBase};
  --v2-icon-icon-muted: ${A.iconMuted};
  --v2-icon-icon-faint: ${A.iconFaint};
  --v2-icon-icon-inverse: ${A.iconInverse};
  --v2-icon-icon-contrast: ${A.iconContrast};
  --v2-icon-icon-accent: ${A.iconAccent};
  --v2-icon-icon-accent-hover: ${A.iconAccentHover};
  --color-v2-icon-icon-base: ${A.iconBase};
  --color-v2-icon-icon-muted: ${A.iconMuted};
  --color-v2-icon-icon-faint: ${A.iconFaint};
  --color-v2-icon-icon-contrast: ${A.iconContrast};
  --color-v2-icon-icon-accent: ${A.iconAccent};

  /* V2 Borders */
  --v2-border-border-muted: ${A.borderMuted};
  --v2-border-border-base: ${A.borderBase};
  --v2-border-border-strong: ${A.borderStrong};
  --v2-border-border-inverse: ${A.borderInverse};
  --v2-border-border-focus: ${A.borderFocus};
  --color-v2-border-border-muted: ${A.borderMuted};
  --color-v2-border-border-base: ${A.borderBase};
  --color-v2-border-border-strong: ${A.borderStrong};
  --color-v2-border-border-focus: ${A.borderFocus};

  /* V2 Overlays */
  --v2-overlay-simple-overlay-hover: ${A.overlayHover};
  --v2-overlay-simple-overlay-pressed: ${A.overlayPressed};
  --v2-overlay-simple-overlay-contrast-hover: ${A.overlayContrastHover};
  --v2-overlay-simple-overlay-contrast-pressed: ${A.overlayContrastPressed};
  --v2-overlay-simple-overlay-scrim: ${A.overlayScrim};
  --v2-overlay-simple-tab-active-scrim: transparent;
  --v2-overlay-simple-tab-hover-scrim: transparent;
  --v2-overlay-simple-tab-scrim: transparent;
  --color-v2-overlay-simple-overlay-hover: ${A.overlayHover};
  --color-v2-overlay-simple-overlay-pressed: ${A.overlayPressed};

  /* V2 States & Plugin Palette Hooks */
  --v2-blue-600: ${A.textAccent};
  --v2-green-600: ${A.stateSuccessFg};
  --v2-orange-600: ${A.stateWarningFg};
  --v2-red-600: ${A.stateDangerFg};
  --v2-state-bg-success: ${A.stateSuccessBg};
  --v2-state-fg-success: ${A.stateSuccessFg};
  --v2-state-border-success: ${A.stateSuccessBorder};
  --v2-state-bg-warning: ${A.stateWarningBg};
  --v2-state-fg-warning: ${A.stateWarningFg};
  --v2-state-border-warning: ${A.stateWarningBorder};
  --v2-state-bg-danger: ${A.stateDangerBg};
  --v2-state-fg-danger: ${A.stateDangerFg};
  --v2-state-border-danger: ${A.stateDangerBorder};
  --v2-state-bg-info: ${A.stateInfoBg};
  --v2-state-fg-info: ${A.stateInfoFg};
  --v2-state-border-info: ${A.stateInfoBorder};
  --color-v2-state-bg-danger: ${A.stateDangerBg};
  --color-v2-state-fg-danger: ${A.stateDangerFg};
  --color-v2-state-fg-info: ${A.stateInfoFg};
  --color-v2-state-fg-success: ${A.stateSuccessFg};
  --color-v2-state-fg-warning: ${A.stateWarningFg};

  /* V2 Elevations */
  --v2-elevation-raised: ${A.elevationRaised};
  --v2-elevation-floating: ${A.elevationFloating};
  --v2-elevation-overlay: ${A.elevationOverlay};
  --v2-elevation-input: ${A.elevationInput};
  --v2-elevation-button-neutral: ${A.elevationButtonNeutral};
  --v2-elevation-button-contrast: ${A.elevationButtonContrast};
  --v2-elevation-elements: ${A.elevationElements};

  /* Legacy / Shared Surface & Background Tokens */
  --background-base: ${A.bgBase};
  --background-weak: ${A.bgDeep};
  --background-strong: ${A.bgBase};
  --background-stronger: ${A.bgLayer1};
  --color-background-base: ${A.bgBase};
  --color-background-stronger: ${A.bgLayer1};
  --surface-base: ${A.bgLayer1};
  --surface-base-hover: ${A.overlayHover};
  --surface-base-active: ${A.overlayPressed};
  --surface-base-interactive-active: ${A.overlayPressed};
  --surface-inset-base: ${A.bgLayer2};
  --surface-inset-base-hover: ${A.bgLayer3};
  --surface-inset-strong: ${A.bgLayer3};
  --surface-raised-base: ${A.bgLayer1};
  --surface-raised-base-hover: ${A.overlayHover};
  --surface-raised-base-active: ${A.overlayPressed};
  --surface-raised-strong: ${A.bgBase};
  --surface-raised-strong-hover: ${A.bgLayer1};
  --surface-raised-stronger: ${A.bgLayer1};
  --surface-raised-stronger-non-alpha: ${A.bgLayer1};
  --surface-float-base: ${A.bgLayer1};
  --surface-float-base-hover: ${A.overlayHover};
  --surface-weak: ${A.bgLayer2};
  --surface-weaker: ${A.bgLayer3};
  --surface-strong: ${A.bgBase};
  --surface-stronger-non-alpha: ${A.bgLayer1};
  --surface-interactive-base: ${A.stateInfoBg};
  --surface-interactive-hover: ${A.overlayHover};
  --surface-interactive-weak: ${A.bgLayer2};
  --color-surface-base: ${A.bgLayer1};
  --color-surface-base-hover: ${A.overlayHover};
  --color-surface-raised-base: ${A.bgLayer1};
  --color-surface-raised-stronger-non-alpha: ${A.bgLayer1};

  /* Legacy Text & Icon & Border Tokens */
  --text-base: ${A.textBase};
  --text-strong: ${A.textBase};
  --text-weak: ${A.textMuted};
  --text-weaker: ${A.textFaint};
  --text-interactive-base: ${A.textAccent};
  --color-text-base: ${A.textBase};
  --color-text-strong: ${A.textBase};
  --color-text-weak: ${A.textMuted};
  --color-text-interactive-base: ${A.textAccent};

  --icon-base: ${A.iconBase};
  --icon-hover: ${A.iconBase};
  --icon-active: ${A.iconAccent};
  --icon-strong-base: ${A.iconBase};
  --icon-weak-base: ${A.iconMuted};
  --icon-weak-hover: ${A.iconBase};
  --icon-weaker: ${A.iconFaint};
  --icon-interactive-base: ${A.iconAccent};
  --icon-success-base: ${A.stateSuccessFg};
  --icon-warning-base: ${A.stateWarningFg};
  --icon-critical-base: ${A.stateDangerFg};
  --icon-info-base: ${A.stateInfoFg};
  --color-icon-base: ${A.iconBase};
  --color-icon-strong-base: ${A.iconBase};
  --color-icon-weak-base: ${A.iconMuted};
  --color-icon-success-base: ${A.stateSuccessFg};
  --color-icon-warning-base: ${A.stateWarningFg};
  --color-icon-critical-base: ${A.stateDangerFg};
  --color-icon-info-active: ${A.stateInfoFg};

  --border-weaker-base: ${A.borderMuted};
  --border-weak-base: ${A.borderMuted};
  --border-base: ${A.borderBase};
  --border-strong-base: ${A.borderStrong};
  --border-hover: ${A.borderStrong};
  --border-weak-hover: ${A.borderBase};
  --border-focus: ${A.borderFocus};
  --border-weak-focus: ${A.borderFocus};
  --border-selected: ${A.borderFocus};
  --border-weak-selected: ${A.borderFocus};
  --color-border-weak-base: ${A.borderMuted};

  --input-base: ${A.bgBase};
  --input-hover: ${A.bgBase};
  --input-focus: ${A.bgBase};
  --input-active: ${A.bgBase};
  --button-primary-base: ${A.bgAccent};
  --button-secondary-base: ${A.bgButtonNeutral};
  --button-secondary-hover: ${A.bgLayer2};
  --button-ghost-hover: ${A.overlayHover};

  --shadow-xs: ${A.elevationElements};
  --shadow-md: ${A.elevationFloating};
  --shadow-lg: ${A.elevationOverlay};
  --shadow-xs-border: ${A.elevationInput};
  --shadow-xs-border-base: ${A.elevationInput};
  --shadow-lg-border-base: ${A.elevationFloating};

  /* Diff Tokens */
  --surface-diff-add-base: ${A.diff.addBase};
  --surface-diff-add-weak: ${A.diff.addWeak};
  --surface-diff-add-weaker: ${A.diff.addWeak};
  --surface-diff-add-strong: ${A.diff.addStrong};
  --surface-diff-add-stronger: ${A.diff.addStrong};
  --surface-diff-delete-base: ${A.diff.delBase};
  --surface-diff-delete-weak: ${A.diff.delWeak};
  --surface-diff-delete-weaker: ${A.diff.delWeak};
  --surface-diff-delete-strong: ${A.diff.delStrong};
  --surface-diff-delete-stronger: ${A.diff.delStrong};
  --text-diff-add-base: ${A.diff.addText};
  --text-diff-add-strong: ${A.diff.addText};
  --text-diff-delete-base: ${A.diff.delText};
  --text-diff-delete-strong: ${A.diff.delText};
  --syntax-diff-add: ${A.diff.addText};
  --syntax-diff-delete: ${A.diff.delText};

  /* Syntax Highlighting */
  --syntax-comment: ${A.syntax.comment};
  --syntax-keyword: ${A.syntax.keyword};
  --syntax-string: ${A.syntax.string};
  --syntax-regexp: ${A.syntax.string};
  --syntax-primitive: ${A.syntax.primitive};
  --syntax-variable: ${A.syntax.variable};
  --syntax-property: ${A.syntax.property};
  --syntax-type: ${A.syntax.type};
  --syntax-constant: ${A.syntax.constant};
  --syntax-operator: ${A.syntax.operator};
  --syntax-punctuation: ${A.syntax.punctuation};
  --syntax-object: ${A.syntax.object};
  --syntax-critical: ${A.syntax.critical};
  --syntax-info: ${A.syntax.info};
  --syntax-success: ${A.stateSuccessFg};
  --syntax-warning: ${A.stateWarningFg};
  --color-syntax-property: ${A.syntax.property};
  --color-syntax-type: ${A.syntax.type};

  /* Markdown */
  --markdown-heading: ${A.markdown.heading};
  --markdown-text: ${A.textBase};
  --markdown-link: ${A.markdown.link};
  --markdown-link-text: ${A.markdown.linkText};
  --markdown-code: ${A.markdown.code};
  --markdown-code-background: ${A.markdown.codeBg};
  --markdown-block-quote: ${A.markdown.blockQuote};
  --markdown-emph: ${A.markdown.emph};
  --markdown-strong: ${A.markdown.strong};
  --markdown-horizontal-rule: ${A.markdown.hr};
  --markdown-list-item: ${A.markdown.listItem};
  --markdown-list-enumeration: ${A.markdown.listEnum};
  --markdown-image: ${A.markdown.image};
  --markdown-image-text: ${A.markdown.linkText};
  --markdown-code-block: ${A.textBase};
  --markdown-shell-code-background: ${A.markdown.codeBg};
  --markdown-shell-code-border: ${A.borderBase};
  --markdown-shell-code-color: ${A.textBase};
}

${t} body {
  background-color: ${A.bgDeep} !important;
  color: ${A.textBase} !important;
${e.useRetroFonts?`  font-family: ${A.fonts.sans} !important;`:""}
}

/* Direct :root::selection inherits via CSS Highlight Inheritance without triggering Blink's universal *::selection recalc cliff */
${t}::selection {
  background-color: ${A.selectionBg} !important;
  color: ${A.selectionFg} !important;
}`}const W="inset -1px -1px 0 #404040, inset 1px 1px 0 #FFFFFF, inset -2px -2px 0 #808080, inset 2px 2px 0 #DFDFDF",Et="inset -1px -1px 0 #FFFFFF, inset 1px 1px 0 #404040, inset -2px -2px 0 #DFDFDF, inset 2px 2px 0 #808080",ut="inset -1px -1px 0 #FFFFFF, inset 1px 1px 0 #808080, inset -2px -2px 0 #D4D0C8, inset 2px 2px 0 #404040",Ct="linear-gradient(180deg, #16449C 0%, #0E317D 48%, #0A246A 100%)",da={id:"aim-classic",name:"AIM — Classic 4.7 / 5.9",shortName:"AIM",era:"2000",group:"Retro Apps & Workstations",description:"Y2K AOL Instant Messenger Buddy List & IM window: Win2K #D4D0C8 bevels, #0A246A blue gradient & AIM gold.",aliases:["aim","aol","buddy","icq","im","y2k"],palette:{scheme:"light",grey:{50:"#FFFFFF",100:"#F6F5F1",200:"#D4D0C8",300:"#C4C0B8",400:"#A6A29A",500:"#808080",600:"#5C5C5C",700:"#404040",800:"#2A2A2A",900:"#1A1A1A",1e3:"#101010",1100:"#000000",1200:"#000000"},bgDeep:"#D4D0C8",bgBase:"#FFFFFF",bgLayer1:"#ECEAE4",bgLayer2:"#D4D0C8",bgLayer3:"#C4C0B8",bgLayer4:"#B0ACA4",bgButtonNeutral:"#D4D0C8",bgContrast:"#003399",bgIconContrast:"#003399",bgInverse:"#0A246A",bgAccent:"#0A246A",bgCodePath:"#FFF7CC",textBase:"#000000",textMuted:"#444444",textFaint:"#6E6E6E",textInverse:"#FFFFFF",textContrast:"#FFFFFF",textAccent:"#0000CC",textAccentHover:"#CC0000",textCodeAccent:"#0000AA",textCodePath:"#0A246A",iconBase:"#0A246A",iconMuted:"#505050",iconFaint:"#808080",iconInverse:"#FFFFFF",iconContrast:"#FFCC00",iconAccent:"#003399",iconAccentHover:"#CC0000",borderMuted:"#B8B4AC",borderBase:"#808080",borderStrong:"#404040",borderInverse:"#0A246A",borderFocus:"#0A246A",overlayHover:"rgba(10, 36, 106, 0.10)",overlayPressed:"rgba(10, 36, 106, 0.20)",overlayContrastHover:"rgba(255, 204, 0, 0.22)",overlayContrastPressed:"rgba(0, 0, 0, 0.25)",overlayScrim:"rgba(10, 20, 48, 0.38)",stateSuccessBg:"#E6F4E6",stateSuccessFg:"#006600",stateSuccessBorder:"#4A9E4A",stateWarningBg:"#FFF8C6",stateWarningFg:"#7A4D00",stateWarningBorder:"#D4A017",stateDangerBg:"#FCE4E4",stateDangerFg:"#CC0000",stateDangerBorder:"#CC4444",stateInfoBg:"#E5EEFB",stateInfoFg:"#0A246A",stateInfoBorder:"#5C8ECA",selectionBg:"#0A246A",selectionFg:"#FFFFFF",elevationRaised:W,elevationFloating:`${W}, 2px 2px 0 rgba(0, 0, 0, 0.25)`,elevationOverlay:`${W}, 4px 4px 0 rgba(0, 0, 0, 0.30)`,elevationInput:ut,elevationButtonNeutral:W,elevationButtonContrast:W,elevationElements:W,diff:{addBase:"#E3F6E3",addWeak:"#EFFBEF",addStrong:"#C0E8C0",delBase:"#FDE4E4",delWeak:"#FFF1F1",delStrong:"#F7C0C0",addText:"#006600",delText:"#CC0000"},syntax:{comment:"#008000",keyword:"#0000CC",string:"#AA0000",primitive:"#000099",variable:"#000000",property:"#0A246A",type:"#006666",constant:"#993300",operator:"#333333",punctuation:"#444444",object:"#003366",critical:"#CC0000",info:"#003399"},markdown:{heading:"#0A246A",link:"#0000EE",linkText:"#0000EE",code:"#CC0000",codeBg:"#F7F5EE",blockQuote:"#4A4A4A",emph:"#003399",strong:"#000000",hr:"#808080",listItem:"#003399",listEnum:"#CC0000",image:"#800080"},fonts:{sans:'"Tahoma", "Microsoft Sans Serif", "Arial", sans-serif',title:'"Tahoma", "Arial", sans-serif',mono:'"Courier New", "Monaco", monospace'}},preview:{chromeBg:"#D4D0C8",titlebarBg:Ct,titlebarFg:"#FFFFFF",canvasBg:"#FFFFFF",sidebarBg:"#FFFFFF",accentBg:"#FFCC00",accentFg:"#002266",borderColor:"#404040",radius:"0px"},buildChromeCss:t=>`
/* ===== AIM CLASSIC 4.7 / 5.9 — Y2K BUDDY LIST & IM (2000) ===== */
${t} #root {
  background: #D4D0C8 !important;
}

${Qt(t)}

${t} [data-slot=session-header-drag] {
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
}

/* Top titlebar: Win2K / AIM navy gradient with AIM gold rule */
${t} [data-slot=titlebar-v2] {
  background: ${Ct} !important;
  border-bottom: 2px solid #FFCC00 !important;
  color: #FFFFFF !important;
}
${t} [data-slot=titlebar-v2] :is(button, span, [data-slot=icon-svg]) {
  color: #FFFFFF;
}
${t} [data-slot=titlebar-v2] [data-slot=titlebar-tab-item] [data-titlebar-tab] {
  background: #D4D0C8 !important;
  box-shadow: ${W} !important;
  color: #000000 !important;
}
${t} [data-slot=titlebar-v2] [data-slot=titlebar-tab-item] [data-titlebar-tab] ${p} {
  color: #000000 !important;
}
${t} [data-slot=titlebar-v2] [data-slot=titlebar-tab-item] [data-titlebar-tab]:is([data-active=true], [aria-current=page], [data-selected]) {
  background: #FFFFFF !important;
  box-shadow: ${Et} !important;
  border-top: 2px solid #FFCC00 !important;
}
${t} [data-slot=titlebar-tabs-fade-left],
${t} [data-slot=titlebar-tabs-fade-right] {
  display: none !important;
}

/* Buddy List Sidebar: classic recessed white list framed in #D4D0C8 */
${t} #vertical-tabs-sidebar,
${t} [data-slot=vertical-tabs-panel],
${t} [data-slot=vertical-tabs-mount],
${t} [data-slot=vertical-tabs-peek-surface] {
  background: #D4D0C8 !important;
}
${t} [data-slot=vertical-tabs-mount] {
  padding-top: 0 !important;
  padding-inline: 0 !important;
}
${t} [data-slot=vertical-tabs-mount]::after,
${t} #review-panel::before {
  background: #808080 !important;
}
${t} [data-slot=home-panel]::before,
${t} [data-component=new-session]::before,
${t} .settings-screen::before,
${t} #review-panel::after,
${t} [data-slot=automations-header] {
  background: ${Ct} !important;
  border-bottom: 2px solid #FFCC00 !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.22) !important;
  color: #FFFFFF !important;
}
${t} [data-slot=automations-header] ${p} {
  color: #FFFFFF !important;
}
${t} [data-slot=sidebar-header] {
  background: ${Ct} !important;
  border-bottom: 2px solid #FFCC00 !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.22) !important;
  padding-inline: 8px !important;
  color: #FFFFFF !important;
}
${t} [data-slot=sidebar-header] :is(button, span, [data-slot=icon-svg]),
${t} [data-slot=collapsed-sidebar-toggle] :is(button, span, [data-slot=icon-svg]),
${t} #review-panel [data-slot=session-review-panel-toggle] :is(button, span, [data-slot=icon-svg]) {
  color: #FFCC00 !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab-action] {
  --tab-base: transparent !important;
  background: transparent !important;
  color: #000000 !important;
  margin-inline: 6px !important;
  width: calc(100% - 12px) !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab-action] ${p} {
  color: #000000 !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab-action]:hover {
  background: #ECEAE4 !important;
  box-shadow: ${W} !important;
}
${t} [data-slot=vertical-tabs-scroll] {
  background: #FFFFFF !important;
  margin: 6px !important;
  box-shadow: ${ut} !important;
  padding: 5px 4px !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab] {
  --tab-base: transparent !important;
  background: transparent !important;
  color: #000000 !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab] [data-slot=tab-title] {
  color: #000000 !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab]:hover {
  background: #EEF4FF !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab]:is([data-active=true], [aria-current=page], [data-selected]),
${t} [data-titlebar-tab-slot][data-active=true] [data-titlebar-tab],
${t} [data-slot=navigation-row]:is([data-selected], [data-active=true]) [data-titlebar-tab] {
  --tab-base: #0A246A !important;
  background: #0A246A !important;
  color: #FFFFFF !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab]:is([data-active=true], [aria-current=page], [data-selected]) ${p},
${t} [data-titlebar-tab-slot][data-active=true] [data-titlebar-tab] ${p},
${t} [data-slot=navigation-row]:is([data-selected], [data-active=true]) [data-titlebar-tab] ${p} {
  color: #FFFFFF !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab]:not([data-active=true]) [data-slot=tab-close] {
  background: transparent !important;
}
${t} [data-slot=tab-status-dot] {
  background: #FFCC00 !important;
  border: 1px solid #0A246A !important;
}

/* Bottom-left sidebar skin button */
${t} [data-slot=titlebar-update] {
  background: #D4D0C8 !important;
  box-shadow: ${W} !important;
  margin-inline: 6px !important;
}
${t} [data-slot=titlebar-update] button,
${t} [data-slot=titlebar-update] [data-slot=icon-svg] {
  color: #0A246A !important;
}

/* Main IM window frame: flush inside continuous AIM chrome */
${t} [data-slot=session-chat-panel] > div:first-child:not([data-slot=session-header-drag]),
${t} #review-panel,
${t} #bottom-panel {
  background: #FFFFFF !important;
  border-left: none !important;
  border-right: none !important;
  overflow: hidden !important;
}
${t} #bottom-panel {
  border-top: 2px solid #808080 !important;
}

/* Panel tab strip: authentic Win2K / AIM #D4D0C8 toolbar sitting BELOW the titlebar */
${t} :is(#review-panel, #bottom-panel) .session-review-v2-tabs-bar {
  background: #D4D0C8 !important;
  border-bottom: 1px solid #808080 !important;
  color: #000000 !important;
}
${t} :is(#review-panel, #bottom-panel) [data-slot=tabs-list] {
  background: transparent !important;
  border-bottom: none !important;
}
${t} #review-panel .session-review-v2-tabs-bar [data-slot=tabs-list] > .sticky button {
  width: 24px !important;
  height: 24px !important;
  background: #D4D0C8 !important;
  box-shadow: ${W} !important;
  color: #000000 !important;
}
${t} :is(#review-panel, #bottom-panel) [data-component=tabs] [data-slot=tabs-trigger-wrapper] {
  background: #D4D0C8 !important;
  box-shadow: ${W} !important;
  border: none !important;
  color: #000000 !important;
}
${t} :is(#review-panel, #bottom-panel) [data-component=tabs] [data-slot=tabs-trigger-wrapper]:has(> [data-selected]) {
  background: #FFFFFF !important;
  box-shadow: inset 1px 0 0 #FFFFFF, inset -1px 0 0 #404040, inset 2px 0 0 #DFDFDF, inset -2px 0 0 #808080, inset 0 2px 0 #FFCC00 !important;
  font-weight: 700 !important;
}
${t} :is(#review-panel, #bottom-panel) [data-slot=tabs-trigger-wrapper]:has(> [data-selected]) [data-slot=tabs-trigger] {
  color: #000000 !important;
}
${t} [data-component=browser-address] {
  background: #FFFFFF !important;
  box-shadow: ${ut} !important;
  border: none !important;
  color: #000000 !important;
}
${t} #review-panel [data-scrollable] button[type=button].bg-v2-background-bg-layer-01 {
  background: #D4D0C8 !important;
  box-shadow: ${W} !important;
  border: none !important;
}
${t} #review-panel [data-scrollable] button[type=button].bg-v2-background-bg-layer-01:active {
  box-shadow: ${Et} !important;
}
${t} [data-component=tabs] [data-slot=tabs-trigger],
${t} [data-component=tabs-v2] [data-slot=tabs-v2-trigger] {
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
}

/* Session header: AIM IM window blue gradient bar with gold rule */
${t} [data-session-title] {
  padding-bottom: 0 !important;
}
${t} [data-session-title] > div {
  background: ${Ct} !important;
  border-bottom: 2px solid #FFCC00 !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.22) !important;
  color: #FFFFFF !important;
  font-weight: 700 !important;
}
${t} [data-session-title] > div :is(button, span, [data-slot=icon-svg], a, h1, bdi) {
  color: #FFFFFF !important;
  text-shadow: 0 1px 1px rgba(0, 12, 48, 0.7) !important;
}

/* IM Message Styling — authentic inline left-aligned AIM 5.9 transcript (Red You: + Blue OpenCode:) */
${t} [data-component=user-message] {
  align-items: flex-start !important;
}
${t} [data-component=user-message] > div {
  align-self: flex-start !important;
  margin-inline-start: 0 !important;
}
${t} [data-component=user-message] [data-slot=user-message-text] {
  background: transparent !important;
  border: none !important;
  border-bottom: 1px dotted #DFDDD4 !important;
  padding: 4px 2px 8px !important;
  margin-inline-start: 0 !important;
  width: 100% !important;
  max-width: 100% !important;
  text-align: left !important;
  color: #000000 !important;
}
${t} [data-component=user-message] [data-slot=user-message-text]::before {
  content: "You: ";
  color: #CC0000;
  font-weight: 700;
}
${t} [data-component=text-part] [data-slot=text-part-body]::before {
  content: "OpenCode:";
  display: block;
  color: #0000CC;
  font-weight: 700;
  margin-bottom: 2px;
}
${t} [data-component=session-activity-chips] button {
  background: #D4D0C8 !important;
  box-shadow: ${W} !important;
  border: none !important;
  color: #0A246A !important;
}
${t} [data-component=hover-card-content] {
  background: #FFFFE1 !important;
  color: #000000 !important;
  border: 1px solid #000000 !important;
  box-shadow: 2px 2px 0 rgba(0, 0, 0, 0.25) !important;
}

/* IM Composer: classic sunken white IM input box + Win2K AIM formatting toolbar */
${t} [data-component=composer] {
  background: #FFFFFF !important;
  box-shadow: ${ut} !important;
  border: 2px solid #D4D0C8 !important;
}
${t} [data-component=composer] > div:has(> [data-slot=composer-controls]) {
  background: #D4D0C8 !important;
  border-top: 1px solid #808080 !important;
  box-shadow: inset 0 1px 0 #FFFFFF !important;
}
${t} [data-component=composer] > div:has(> [data-slot=composer-controls]) button:not([data-variant=submit]):not([data-variant=contrast]) {
  background: #D4D0C8 !important;
  box-shadow: ${W} !important;
  color: #000000 !important;
  padding-inline: 6px !important;
}
${t} [data-component=composer] > div:has(> [data-slot=composer-controls]) button:not([data-variant=submit]):not([data-variant=contrast]):active {
  box-shadow: ${Et} !important;
}

/* Inspector / Tree panel: Win2K / AIM 3D controls & #0A246A selection */
${t} .sd-seg {
  background: #D4D0C8 !important;
  box-shadow: ${ut} !important;
  padding: 2px !important;
}
${t} .sd-seg-btn {
  color: #000000 !important;
}
${t} .sd-seg-active {
  background: #D4D0C8 !important;
  box-shadow: ${W} !important;
  color: #0A246A !important;
  font-weight: 700 !important;
}
${t} .sd-filter-pill {
  background: #D4D0C8 !important;
  box-shadow: ${W} !important;
  border: none !important;
  color: #000000 !important;
}
${t} .sd-filter-on {
  background: #ECEAE4 !important;
  box-shadow: ${Et} !important;
  color: #0A246A !important;
}
${t} .sd-rowline.sd-current {
  background: #0A246A !important;
  color: #FFFFFF !important;
}
${t} .sd-rowline.sd-current :is(.sd-title, .sd-num, .sd-chevron, .sd-branch-badge, svg) {
  color: #FFFFFF !important;
}
${t} .sd-ctx-menu {
  background: #D4D0C8 !important;
  box-shadow: ${W}, 2px 2px 0 rgba(0, 0, 0, 0.25) !important;
  border: none !important;
}

/* Code blocks */
${t} [data-component=markdown-code],
${t} [data-component=bash-output] {
  background: #F8F7F2 !important;
  box-shadow: ${ut} !important;
  border: none !important;
}
${t} [data-component=markdown-code] :is(pre, [data-slot=markdown-code-content]) {
  background: #F8F7F2 !important;
}

/* Classic Win2K / AIM 3D Beveled Buttons */
${t} :is([data-component=button-v2], [data-component=icon-button-v2])[data-variant=neutral] {
  background: #D4D0C8 !important;
  box-shadow: ${W} !important;
  color: #000000 !important;
}
${t} :is([data-component=button-v2], [data-component=icon-button-v2])[data-variant=neutral]:active:not(:disabled) {
  box-shadow: ${Et} !important;
  transform: translate(1px, 1px);
}
${t} :is([data-component=button-v2], [data-component=icon-button-v2]):is([data-variant=contrast], [data-variant=submit]) {
  background: linear-gradient(180deg, #FFE04A 0%, #FFCC00 100%) !important;
  box-shadow: ${W} !important;
  color: #001B5E !important;
  font-weight: 700 !important;
  text-shadow: none !important;
}
${t} :is([data-component=button-v2], [data-component=icon-button-v2]):is([data-variant=contrast], [data-variant=submit]) [data-slot=icon-svg] {
  color: #001B5E !important;
}
${t} :is([data-component=button-v2], [data-component=icon-button-v2]):is([data-variant=contrast], [data-variant=submit]):active:not(:disabled) {
  box-shadow: ${Et} !important;
}

/* Inputs & Selects */
${t} :is([data-component=text-input-v2], [data-component=textarea-v2], [data-component=select-v2]):not(.question-custom-field) {
  background: #FFFFFF !important;
  box-shadow: ${ut} !important;
}

/* Dialogs */
${t} [data-component=dialog-v2] [data-slot=dialog-container] {
  background: #D4D0C8 !important;
  box-shadow: ${W}, 4px 4px 0 rgba(0, 0, 0, 0.28) !important;
  padding: 3px !important;
}
${t} [data-component=dialog-v2] [data-slot=dialog-header] {
  background: ${Ct} !important;
  padding: 6px 10px !important;
  border-bottom: 2px solid #FFCC00 !important;
}
${t} [data-component=dialog-v2] [data-slot=dialog-header] :is([data-slot=dialog-title], [data-slot=dialog-header-title]) {
  color: #FFFFFF !important;
  font-weight: 700 !important;
}
${t} [data-component=dialog-v2] [data-slot=dialog-close-button] {
  background: #D4D0C8 !important;
  color: #000000 !important;
  box-shadow: ${W} !important;
}

/* Menus, Popovers, Tooltips */
${t} [data-component=menu-v2-content],
${t} [data-component=popover-content],
${t} [data-component=theme-picker-popover] {
  background: #D4D0C8 !important;
  box-shadow: ${W}, 2px 2px 0 rgba(0, 0, 0, 0.25) !important;
  padding: 3px !important;
}
${t} [data-component=menu-v2-item]:is(:hover, [data-highlighted]),
${t} [data-slot=search-list-row]:is([data-active=true], [data-selected], [aria-selected=true]) {
  background: #0A246A !important;
  color: #FFFFFF !important;
}
${t} [data-component=menu-v2-item]:is(:hover, [data-highlighted]) ${p},
${t} [data-slot=search-list-row]:is([data-active=true], [data-selected], [aria-selected=true]) ${p} {
  color: #FFFFFF !important;
}
${t} [data-component=tooltip-v2],
${t} .toast-v2 {
  background: #FFFFE1 !important;
  color: #000000 !important;
  border: 1px solid #000000 !important;
  box-shadow: 2px 2px 0 rgba(0, 0, 0, 0.25) !important;
}

/* Settings & Search Dialog Headers */
${t} .settings-screen {
  background: #D4D0C8 !important;
  border: none !important;
  box-shadow: none !important;
}
${t} .settings-tab-header {
  background: #D4D0C8 !important;
}
${t} .settings-tab-header::before {
  display: none !important;
}
${t} .settings-nav-groups [data-slot=tabs-v2-trigger-wrapper]:has(> [data-selected]) {
  background: #0A246A !important;
  color: #FFFFFF !important;
}
${t} .settings-nav-groups [data-slot=tabs-v2-trigger-wrapper]:has(> [data-selected]) ${p} {
  color: #FFFFFF !important;
}
${t} [data-component=settings-list] {
  background: #ECEAE4 !important;
  box-shadow: ${ut} !important;
}
${t} [data-component=search-list] {
  --search-list-surface: #D4D0C8 !important;
}
${t} [data-component=search-list] [data-slot=search-list-header] {
  background: #D4D0C8 !important;
  color: #0A246A !important;
  font-weight: 700 !important;
}
${t} [data-component=search-list] [data-slot=search-list-header]::after,
${t} [data-component=search-list] [data-slot=search-list-fade] {
  display: none !important;
}

/* Scrollbars */
${t} ${Q}::-webkit-scrollbar {
  width: 16px !important;
  height: 16px !important;
}
${t} ${Q}::-webkit-scrollbar-track {
  background: #E8E5DE !important;
}
${t} ${Q}::-webkit-scrollbar-thumb {
  background: #D4D0C8 !important;
  box-shadow: ${W} !important;
  border-radius: 0 !important;
  border: none !important;
}
${t} .scroll-view__thumb {
  opacity: 0.94 !important;
}
${t} .scroll-view__thumb[data-orientation=vertical] {
  width: 15px !important;
  background: #E8E5DE !important;
  border-left: 1px solid #B8B4AC !important;
}
${t} .scroll-view__thumb[data-orientation=vertical]::after {
  width: 13px !important;
  background: #D4D0C8 !important;
  box-shadow: ${W} !important;
  border-radius: 0 !important;
  backdrop-filter: none !important;
}
`},la={id:"amber-crt",name:"VT220 — Amber Phosphor CRT",shortName:"Amber CRT",era:"1983",group:"Retro Apps & Workstations",description:"P3 amber phosphor on warm obsidian CRT glass, crisp 1px wireframe boxes, monospace everywhere & subtle scanlines.",aliases:["crt","amber","vt220","ibm","terminal","phosphor","retro"],palette:{scheme:"dark",grey:{50:"#FFE699",100:"#FFCC4D",200:"#FFB000",300:"#E09600",400:"#B87A00",500:"#926000",600:"#704A00",700:"#4D3300",800:"#332200",900:"#221600",1e3:"#170F00",1100:"#0E0900",1200:"#080500"},bgDeep:"#080500",bgBase:"#0E0900",bgLayer1:"#160F00",bgLayer2:"#1F1500",bgLayer3:"#2B1D00",bgLayer4:"#3B2800",bgButtonNeutral:"#181000",bgContrast:"#FFB000",bgIconContrast:"#FFB000",bgInverse:"#FFB000",bgAccent:"#FFB000",bgCodePath:"#241800",textBase:"#FFC438",textMuted:"#E0A422",textFaint:"#B88216",textInverse:"#080500",textContrast:"#080500",textAccent:"#FFE082",textAccentHover:"#FFF0B3",textCodeAccent:"#FFD566",textCodePath:"#FFDA66",iconBase:"#FFB822",iconMuted:"#D99A18",iconFaint:"#A87410",iconInverse:"#080500",iconContrast:"#080500",iconAccent:"#FFE082",iconAccentHover:"#FFF0B3",borderMuted:"#4D3400",borderBase:"#825800",borderStrong:"#FFB000",borderInverse:"#FFB000",borderFocus:"#FFD566",overlayHover:"rgba(255, 176, 0, 0.14)",overlayPressed:"rgba(255, 176, 0, 0.24)",overlayContrastHover:"rgba(255, 255, 255, 0.20)",overlayContrastPressed:"rgba(0, 0, 0, 0.28)",overlayScrim:"rgba(5, 3, 0, 0.78)",stateSuccessBg:"#241900",stateSuccessFg:"#FFD566",stateSuccessBorder:"#996A00",stateWarningBg:"#2B1E00",stateWarningFg:"#FFE082",stateWarningBorder:"#B88400",stateDangerBg:"#2E0F05",stateDangerFg:"#FF7A45",stateDangerBorder:"#A83B18",stateInfoBg:"#241900",stateInfoFg:"#FFE082",stateInfoBorder:"#996A00",selectionBg:"#FFB000",selectionFg:"#080500",elevationRaised:"0 0 0 1px #704B00",elevationFloating:"0 0 0 1px #FFB000, 0 0 14px rgba(255, 176, 0, 0.16)",elevationOverlay:"0 0 0 1px #FFB000, 0 0 24px rgba(255, 176, 0, 0.22)",elevationInput:"inset 0 0 0 1px #8A5D00",elevationButtonNeutral:"inset 0 0 0 1px #8A5D00",elevationButtonContrast:"inset 0 0 0 1px #FFD566",elevationElements:"0 0 0 1px #704B00",diff:{addBase:"#192408",addWeak:"#131C06",addStrong:"#27380D",delBase:"#2D1107",delWeak:"#220D05",delStrong:"#441A0B",addText:"#A8E64A",delText:"#FF7043"},syntax:{comment:"#8F6210",keyword:"#FFE082",string:"#C5E86C",primitive:"#FFCC55",variable:"#FFB822",property:"#FFD066",type:"#FF9A2E",constant:"#FFE699",operator:"#C28412",punctuation:"#9C6B0E",object:"#FFCA4B",critical:"#FF6B3D",info:"#FFD566"},markdown:{heading:"#FFE082",link:"#FFD566",linkText:"#FFD566",code:"#FFE699",codeBg:"#1F1500",blockQuote:"#C28412",emph:"#FFD066",strong:"#FFF0B3",hr:"#704B00",listItem:"#FFB000",listEnum:"#FFD566",image:"#FF9A2E"},fonts:{sans:'"Monaco", "Andale Mono", "Courier New", monospace',title:'"Monaco", "Andale Mono", monospace',mono:'"Monaco", "Andale Mono", "Courier New", monospace'}},preview:{chromeBg:"#080500",titlebarBg:"#1A1100",titlebarFg:"#FFB000",canvasBg:"#0E0900",sidebarBg:"#120B00",accentBg:"#FFB000",accentFg:"#080500",borderColor:"#8A5D00",radius:"0px",crtGlow:!0},buildChromeCss:(t,A)=>`
/* ===== VT220 / IBM 3270 — AMBER PHOSPHOR CRT (1983) ===== */
${t} #root {
  background: #080500 !important;
  box-shadow: inset 0 0 56px rgba(0, 0, 0, 0.55) !important;
}
/* Strict monochrome P3 amber phosphor on avatars, favicons & color media (never on animated dots) */
${t} :is([data-slot=tab-avatar], [data-slot=session-location-project], img) {
  filter: grayscale(1) sepia(1) saturate(5) hue-rotate(4deg) brightness(1.04) !important;
}

${Qt(t)}

${t} [data-slot=session-header-drag] {
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
}

/* Scope phosphor glow to chrome & headers rather than inheriting blurred text-shadow onto every transcript glyph */
${t} [data-slot=titlebar-v2],
${t} [data-slot=sidebar-header],
${t} [data-session-title] > div,
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab],
${t} [data-slot=automations-header],
${t} [data-component=dialog-v2] [data-slot=dialog-header] {
  text-shadow: 0 0 4px rgba(255, 176, 0, 0.24);
}

${A.crtScanlines?`/* Subtle non-blocking CRT scanlines promoted to its own static GPU layer */
${t} body::after {
  content: "";
  position: fixed;
  inset: 0;
  z-index: 99999;
  pointer-events: none;
  contain: strict;
  transform: translateZ(0);
  background: repeating-linear-gradient(
    180deg,
    rgba(0, 0, 0, 0) 0px,
    rgba(0, 0, 0, 0) 2px,
    rgba(0, 0, 0, 0.09) 2px,
    rgba(0, 0, 0, 0.09) 3px
  );
}`:""}

/* Titlebar */
${t} [data-slot=titlebar-v2] {
  background: #140D00 !important;
  border-bottom: 1px solid #8A5D00 !important;
  color: #FFB000 !important;
}
${t} [data-slot=titlebar-v2] [data-slot=titlebar-tab-item] [data-titlebar-tab] {
  border: 1px solid #4D3300 !important;
  background: #0E0900 !important;
  color: #C28412 !important;
}
${t} [data-slot=titlebar-v2] [data-slot=titlebar-tab-item] [data-titlebar-tab]:is([data-active=true], [aria-current=page], [data-selected]) {
  background: #FFB000 !important;
  border-color: #FFD566 !important;
  color: #080500 !important;
  text-shadow: none !important;
}
${t} [data-slot=titlebar-v2] [data-slot=titlebar-tab-item] [data-titlebar-tab]:is([data-active=true], [aria-current=page], [data-selected]) ${p} {
  color: #080500 !important;
  text-shadow: none !important;
}
${t} [data-slot=titlebar-tabs-fade-left],
${t} [data-slot=titlebar-tabs-fade-right] {
  display: none !important;
}

/* Sidebar */
${t} #vertical-tabs-sidebar,
${t} [data-slot=vertical-tabs-panel],
${t} [data-slot=vertical-tabs-mount],
${t} [data-slot=vertical-tabs-peek-surface] {
  background: #0B0700 !important;
}
${t} [data-slot=vertical-tabs-mount] {
  padding-top: 0 !important;
  padding-inline: 0 !important;
}
${t} [data-slot=vertical-tabs-mount]::after,
${t} #review-panel::before {
  background: #704B00 !important;
}
${t} [data-slot=home-panel]::before,
${t} [data-component=new-session]::before,
${t} .settings-screen::before,
${t} #review-panel::after,
${t} [data-slot=automations-header] {
  background: #140D00 !important;
  border-bottom: 1px solid #8A5D00 !important;
  color: #FFB000 !important;
}
${t} [data-slot=sidebar-header] {
  background: #140D00 !important;
  border-bottom: 1px solid #8A5D00 !important;
  padding-inline: 8px !important;
}
${t} [data-slot=sidebar-header] :is(button, span, [data-slot=icon-svg]),
${t} [data-slot=collapsed-sidebar-toggle] :is(button, span, [data-slot=icon-svg]),
${t} #review-panel [data-slot=session-review-panel-toggle] :is(button, span, [data-slot=icon-svg]) {
  color: #FFB822 !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab-action] {
  --tab-base: transparent !important;
  background: transparent !important;
  color: #D9961A !important;
  margin-inline: 6px !important;
  width: calc(100% - 12px) !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab-action] ${p} {
  color: #D9961A !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab-action]:hover,
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab-action]:hover ${p} {
  color: #FFE082 !important;
}
${t} [data-slot=vertical-tabs-scroll] {
  padding: 4px 6px !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab] {
  --tab-base: transparent !important;
  background: transparent !important;
  color: #FFC438 !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab] [data-slot=tab-title] {
  color: #FFC438 !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab]:is([data-active=true], [aria-current=page], [data-selected]),
${t} [data-titlebar-tab-slot][data-active=true] [data-titlebar-tab],
${t} [data-slot=navigation-row]:is([data-selected], [data-active=true]) [data-titlebar-tab] {
  --tab-base: #FFB000 !important;
  background: #FFB000 !important;
  color: #080500 !important;
  text-shadow: none !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab]:is([data-active=true], [aria-current=page], [data-selected]) ${p},
${t} [data-titlebar-tab-slot][data-active=true] [data-titlebar-tab] ${p},
${t} [data-slot=navigation-row]:is([data-selected], [data-active=true]) [data-titlebar-tab] ${p} {
  color: #080500 !important;
  text-shadow: none !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab]:not([data-active=true]) [data-slot=tab-close] {
  background: transparent !important;
}

/* Bottom-left sidebar skin button */
${t} [data-slot=titlebar-update] {
  background: #140D00 !important;
  border: 1px solid #8A5D00 !important;
  margin-inline: 6px !important;
}
${t} [data-slot=titlebar-update] button,
${t} [data-slot=titlebar-update] [data-slot=icon-svg] {
  color: #FFB000 !important;
}

/* Main terminal windows: flush inside seamless CRT screen */
${t} [data-slot=session-chat-panel] > div:first-child:not([data-slot=session-header-drag]),
${t} #review-panel,
${t} #bottom-panel {
  background: #0E0900 !important;
  border-left: none !important;
  border-right: none !important;
  overflow: hidden !important;
}
${t} #bottom-panel {
  border-top: 1px solid #704B00 !important;
}

/* Right side panel tab strip, CRT tabs, browser address bar & launcher cards */
${t} :is(#review-panel, #bottom-panel) .session-review-v2-tabs-bar {
  background: #140D00 !important;
  border-bottom: 1px solid #8A5D00 !important;
}
${t} #review-panel .session-review-v2-tabs-bar > :not([data-slot=tabs-list]) :is(button, [data-slot=icon-svg]),
${t} #review-panel .session-review-v2-tabs-bar [data-slot=tabs-list] > .sticky :is(button, [data-slot=icon-svg]) {
  color: #FFB000 !important;
}
${t} :is(#review-panel, #bottom-panel) [data-slot=tabs-list] {
  background: transparent !important;
  border-bottom: none !important;
}
${t} :is(#review-panel, #bottom-panel) [data-component=tabs] [data-slot=tabs-trigger-wrapper] {
  background: #0E0900 !important;
  border: 1px solid #704B00 !important;
  color: #C28412 !important;
}
${t} :is(#review-panel, #bottom-panel) [data-component=tabs] [data-slot=tabs-trigger-wrapper]:has(> [data-selected]) {
  background: #FFB000 !important;
  border-color: #FFD566 !important;
  color: #080500 !important;
  text-shadow: none !important;
}
${t} :is(#review-panel, #bottom-panel) [data-component=tabs] [data-slot=tabs-trigger-wrapper]:has(> [data-selected]) ${p},
${t} :is(#review-panel, #bottom-panel) [data-slot=tabs-trigger-wrapper]:has(> [data-selected]) [data-slot=tabs-trigger] {
  color: #080500 !important;
  text-shadow: none !important;
}
${t} [data-component=browser-address] {
  background: #140D00 !important;
  border: 1px solid #8A5D00 !important;
  color: #FFB822 !important;
}
${t} [data-component=browser-address] ${p} {
  color: #FFB822 !important;
}
${t} #review-panel [data-scrollable] button[type=button].bg-v2-background-bg-layer-01 {
  background: #140D00 !important;
  border: 1px solid #8A5D00 !important;
}
${t} #review-panel [data-scrollable] button[type=button].bg-v2-background-bg-layer-01:hover {
  background: #241700 !important;
  border-color: #FFB000 !important;
}
${t} .settings-screen {
  background: #0E0900 !important;
  border: none !important;
}
${t} .settings-tab-header {
  background: #0E0900 !important;
}
${t} .settings-tab-header::before {
  display: none !important;
}
${t} .settings-nav-groups [data-slot=tabs-v2-trigger-wrapper]:has(> [data-selected]) {
  background: #FFB000 !important;
  color: #080500 !important;
  text-shadow: none !important;
}
${t} .settings-nav-groups [data-slot=tabs-v2-trigger-wrapper]:has(> [data-selected]) ${p} {
  color: #080500 !important;
  text-shadow: none !important;
}
${t} [data-component=search-list] {
  --search-list-surface: #120C00 !important;
}
${t} [data-component=search-list] [data-slot=search-list-header] {
  background: #120C00 !important;
  color: #FFD566 !important;
}
${t} [data-component=search-list] [data-slot=search-list-header]::after,
${t} [data-component=search-list] [data-slot=search-list-fade] {
  display: none !important;
}
${t} [data-component=tabs] [data-slot=tabs-trigger],
${t} [data-component=tabs-v2] [data-slot=tabs-v2-trigger] {
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
}

${t} #review-panel .session-review-v2-tabs-bar [data-slot=tabs-list] > .sticky button {
  width: 24px !important;
  height: 24px !important;
  background: #140D00 !important;
  border: 1px solid #8A5D00 !important;
  color: #FFB822 !important;
}
${t} [data-session-title] {
  padding-bottom: 0 !important;
}
${t} [data-session-title] > div {
  background: #140D00 !important;
  border-bottom: 1px solid #8A5D00 !important;
  color: #FFC438 !important;
}
${t} [data-session-title] > div :is(button, span, [data-slot=icon-svg], a, h1, bdi) {
  color: #FFC438 !important;
}

/* Composer + VT220 command bar */
${t} [data-component=composer] {
  background: #120C00 !important;
  border: 1px solid #8A5D00 !important;
  box-shadow: none !important;
}
${t} [data-component=composer]:focus-within {
  border-color: #FFB000 !important;
  box-shadow: 0 0 10px rgba(255, 176, 0, 0.22) !important;
}
${t} [data-component=composer] [data-component=composer-editor]::before {
  color: #C98E1A !important;
}
${t} [data-component=composer] > div:has(> [data-slot=composer-controls]) {
  background: #181000 !important;
  border-top: 1px solid #704B00 !important;
}
${t} [data-component=composer] > div:has(> [data-slot=composer-controls]) button:not([data-variant=submit]):not([data-variant=contrast]) {
  background: #120C00 !important;
  border: 1px solid #8A5D00 !important;
  color: #FFC438 !important;
  padding-inline: 6px !important;
}
${t} [data-component=composer] > div:has(> [data-slot=composer-controls]) button:not([data-variant=submit]):not([data-variant=contrast]) ${p} {
  color: #FFC438 !important;
}
${t} [data-component=composer] > div:has(> [data-slot=composer-controls]) button:not([data-variant=submit]):not([data-variant=contrast]):hover {
  background: #2B1D00 !important;
  border-color: #FFB000 !important;
}

/* Inspector / Tree panel: strict monochrome amber phosphor + reverse-video selection */
${t} .sd-seg {
  background: #120C00 !important;
  border: 1px solid #8A5D00 !important;
  padding: 2px !important;
}
${t} .sd-seg-btn {
  color: #DDA020 !important;
}
${t} .sd-seg-active {
  background: #FFB000 !important;
  color: #080500 !important;
  text-shadow: none !important;
  font-weight: 700 !important;
}
${t} .sd-filter-pill {
  background: #140D00 !important;
  border: 1px solid #8A5D00 !important;
  color: #FFC438 !important;
}
${t} .sd-filter-on {
  background: #FFB000 !important;
  border-color: #FFD566 !important;
  color: #080500 !important;
  text-shadow: none !important;
  font-weight: 700 !important;
}
${t} .sd-filter-on ${p} {
  color: #080500 !important;
  text-shadow: none !important;
}
${t} .sd-dot-running,
${t} .sd-dot-succeeded,
${t} .sd-dot-attention {
  background: #FFD566 !important;
}
${t} .sd-footer-live,
${t} .sd-branch-running {
  color: #FFE082 !important;
}
${t} .sd-rowline.sd-current {
  background: #FFB000 !important;
  color: #080500 !important;
  text-shadow: none !important;
}
${t} .sd-rowline.sd-current :is(.sd-title, .sd-num, .sd-chevron, .sd-branch-badge, svg) {
  color: #080500 !important;
  text-shadow: none !important;
}
${t} .sd-rowline.sd-current .sd-dot {
  background: #080500 !important;
}
${t} .sd-ctx-menu {
  background: #120C00 !important;
  border: 1px solid #FFB000 !important;
  box-shadow: 0 0 14px rgba(255, 176, 0, 0.22) !important;
}

/* User message: crisp high-contrast monochrome terminal prompt entry (no gray transition bleed) */
${t} [data-component=user-message] [data-slot=user-message-text] {
  background: #160F00 !important;
  border: 1px solid #8A5D00 !important;
  border-left: 3px solid #FFB000 !important;
  padding: 6px 10px !important;
  color: #FFE699 !important;
  transition: none !important;
}
${t} [data-component=user-message] [data-slot=user-message-text]::before {
  content: "> ";
  color: #FFB000;
  font-weight: 700;
}
${t} [data-component=session-activity-chips] button {
  background: #140D00 !important;
  border: 1px solid #8A5D00 !important;
  color: #FFC438 !important;
}

/* Code blocks */
${t} [data-component=markdown-code],
${t} [data-component=bash-output] {
  background: #140D00 !important;
  border: 1px solid #704B00 !important;
}

/* Buttons */
${t} :is([data-component=button-v2], [data-component=icon-button-v2])[data-variant=neutral] {
  background: #160F00 !important;
  border: 1px solid #8A5D00 !important;
  box-shadow: none !important;
  color: #FFB822 !important;
}
${t} :is([data-component=button-v2], [data-component=icon-button-v2])[data-variant=neutral]:hover:not(:disabled) {
  background: #2B1D00 !important;
  border-color: #FFB000 !important;
}
${t} :is([data-component=button-v2], [data-component=icon-button-v2]):is([data-variant=contrast], [data-variant=submit]) {
  background: #FFB000 !important;
  border: 1px solid #FFD566 !important;
  color: #080500 !important;
  text-shadow: none !important;
  box-shadow: 0 0 8px rgba(255, 176, 0, 0.30) !important;
}
${t} :is([data-component=button-v2], [data-component=icon-button-v2]):is([data-variant=contrast], [data-variant=submit]) [data-slot=icon-svg] {
  color: #080500 !important;
}

/* Inputs */
${t} :is([data-component=text-input-v2], [data-component=textarea-v2], [data-component=select-v2]):not(.question-custom-field) {
  background: #120C00 !important;
  border: 1px solid #8A5D00 !important;
  box-shadow: none !important;
}
${t} :is([data-component=text-input-v2], [data-component=textarea-v2], [data-component=select-v2]):not(.question-custom-field):focus-within {
  border-color: #FFB000 !important;
}

/* Dialogs & Menus */
${t} [data-component=dialog-v2] [data-slot=dialog-container],
${t} [data-component=menu-v2-content],
${t} [data-component=popover-content],
${t} [data-component=hover-card-content],
${t} [data-component=theme-picker-popover] {
  background: #120C00 !important;
  border: 1px solid #FFB000 !important;
  box-shadow: 0 0 18px rgba(255, 176, 0, 0.22) !important;
}
${t} [data-component=dialog-v2] [data-slot=dialog-header] {
  background: #FFB000 !important;
  color: #080500 !important;
  text-shadow: none !important;
}
${t} [data-component=dialog-v2] [data-slot=dialog-header] ${p} {
  color: #080500 !important;
  text-shadow: none !important;
}
${t} [data-component=menu-v2-item]:is(:hover, [data-highlighted]),
${t} [data-slot=search-list-row]:is([data-active=true], [data-selected], [aria-selected=true]) {
  background: #FFB000 !important;
  color: #080500 !important;
  text-shadow: none !important;
}
${t} [data-component=menu-v2-item]:is(:hover, [data-highlighted]) ${p},
${t} [data-slot=search-list-row]:is([data-active=true], [data-selected], [aria-selected=true]) ${p} {
  color: #080500 !important;
  text-shadow: none !important;
}

/* Scrollbars */
${t} ${Q}::-webkit-scrollbar {
  width: 11px !important;
  height: 11px !important;
}
${t} ${Q}::-webkit-scrollbar-track {
  background: #0A0600 !important;
  border-left: 1px solid #4D3300 !important;
}
${t} ${Q}::-webkit-scrollbar-thumb {
  background: #996600 !important;
  border: 1px solid #FFB000 !important;
  border-radius: 0 !important;
}
${t} .scroll-view__thumb {
  opacity: 0.92 !important;
}
${t} .scroll-view__thumb[data-orientation=vertical] {
  width: 11px !important;
  background: #0A0600 !important;
  border-left: 1px solid #4D3300 !important;
}
${t} .scroll-view__thumb[data-orientation=vertical]::after {
  width: 7px !important;
  background: #FFB000 !important;
  border-radius: 0 !important;
  backdrop-filter: none !important;
}
`},pt="repeating-linear-gradient(180deg, #F5F5F5 0px, #F5F5F5 1px, #E0E0E0 1px, #E0E0E0 2px)",zt="linear-gradient(180deg, #FAFAFA 0%, #E7E7E7 49%, #D7D7D7 50%, #E3E3E3 100%)",xt="linear-gradient(180deg, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0.34) 45%, rgba(255,255,255,0) 48%), linear-gradient(180deg, #6EB6FF 0%, #2B84F2 48%, #156EE0 52%, #6AC8FF 100%)",uA="linear-gradient(180deg, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.42) 45%, rgba(255,255,255,0) 48%), linear-gradient(180deg, #7EC2FF 0%, #3790FA 48%, #1F78EB 52%, #7CD2FF 100%)",ct="linear-gradient(180deg, #FFFFFF 0%, #F1F1F1 47%, #DEDEDE 51%, #F5F5F5 100%)",pa="linear-gradient(180deg, #64A5F5 0%, #236EDC 100%)",ca={id:"macos-aqua",name:"Mac OS X — Aqua",shortName:"Aqua",era:"2002",group:"Classic Desktop",description:"Jaguar/Panther horizontal pinstripes, glossy pulsing blue gel pills, Panther source list & blue glass tube scrollbars.",aliases:["aqua","osx","macos","jaguar","panther","tiger","mac"],palette:{scheme:"light",grey:{50:"#FFFFFF",100:"#F4F4F4",200:"#EAEAEA",300:"#DCDCDC",400:"#B8B8B8",500:"#8E8E8E",600:"#6B6B6B",700:"#4A4A4A",800:"#333333",900:"#222222",1e3:"#141414",1100:"#000000",1200:"#000000"},bgDeep:"#E8E8E8",bgBase:"#FFFFFF",bgLayer1:"#F4F4F4",bgLayer2:"#EAEAEA",bgLayer3:"#DCDCDC",bgLayer4:"#C9C9C9",bgButtonNeutral:"#F3F3F3",bgContrast:"#1E73E8",bgIconContrast:"#1E73E8",bgInverse:"#1C4F99",bgAccent:"#2A7EEB",bgCodePath:"#E6F1FE",textBase:"#111111",textMuted:"#4C4C4C",textFaint:"#787878",textInverse:"#FFFFFF",textContrast:"#FFFFFF",textAccent:"#1862C9",textAccentHover:"#0E4CA8",textCodeAccent:"#185BB8",textCodePath:"#185BB8",iconBase:"#2D2D2D",iconMuted:"#5E5E5E",iconFaint:"#8A8A8A",iconInverse:"#FFFFFF",iconContrast:"#FFFFFF",iconAccent:"#1E73E8",iconAccentHover:"#0F5CC4",borderMuted:"#C8C8C8",borderBase:"#9E9E9E",borderStrong:"#6D6D6D",borderInverse:"#1C5199",borderFocus:"#4694F2",overlayHover:"rgba(42, 126, 235, 0.12)",overlayPressed:"rgba(42, 126, 235, 0.22)",overlayContrastHover:"rgba(255, 255, 255, 0.22)",overlayContrastPressed:"rgba(0, 35, 95, 0.20)",overlayScrim:"rgba(0, 0, 0, 0.30)",stateSuccessBg:"#E3F6E8",stateSuccessFg:"#1B6B2E",stateSuccessBorder:"#6CC07F",stateWarningBg:"#FFF6DB",stateWarningFg:"#8C5800",stateWarningBorder:"#E0A834",stateDangerBg:"#FDE7E8",stateDangerFg:"#B21B22",stateDangerBorder:"#E06D73",stateInfoBg:"#E4F1FF",stateInfoFg:"#1856AD",stateInfoBorder:"#7BB4F5",selectionBg:"#B5D5FF",selectionFg:"#000000",elevationRaised:"0 2px 6px rgba(0, 0, 0, 0.14), 0 0 0 1px #A4A4A4",elevationFloating:"0 8px 22px rgba(0, 0, 0, 0.24), 0 0 0 1px rgba(0, 0, 0, 0.22)",elevationOverlay:"0 14px 36px rgba(0, 0, 0, 0.34), 0 0 0 1px rgba(0, 0, 0, 0.24)",elevationInput:"inset 0 1px 2px rgba(0, 0, 0, 0.20), 0 0 0 1px #959595",elevationButtonNeutral:"0 1px 1px rgba(0, 0, 0, 0.18), inset 0 1px 0 #FFFFFF, 0 0 0 1px #8C8C8C",elevationButtonContrast:"0 1px 2px rgba(0, 0, 0, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.85)",elevationElements:"0 1px 2px rgba(0, 0, 0, 0.22)",diff:{addBase:"#E3F7E7",addWeak:"#EFFBF1",addStrong:"#C3ECCB",delBase:"#FDE8E8",delWeak:"#FFF3F3",delStrong:"#F6C8C8",addText:"#156327",delText:"#A61C1C"},syntax:{comment:"#007400",keyword:"#AA0D91",string:"#C41A16",primitive:"#1C00CF",variable:"#111111",property:"#3F6E74",type:"#5C2699",constant:"#1C00CF",operator:"#333333",punctuation:"#444444",object:"#26474B",critical:"#C41A16",info:"#1862C9"},markdown:{heading:"#1A4D99",link:"#1862C9",linkText:"#1862C9",code:"#8E1B6A",codeBg:"#F3F5F8",blockQuote:"#555555",emph:"#5C2699",strong:"#000000",hr:"#BDBDBD",listItem:"#1E73E8",listEnum:"#1862C9",image:"#8E1B6A"},fonts:{sans:'"Lucida Grande", "Helvetica Neue", "Helvetica", sans-serif',title:'"Lucida Grande", "Helvetica Neue", sans-serif',mono:'"Monaco", "Menlo", monospace'}},preview:{chromeBg:pt,titlebarBg:zt,titlebarFg:"#222222",canvasBg:"#FFFFFF",sidebarBg:"#DCE5F2",accentBg:xt,accentFg:"#FFFFFF",borderColor:"#8E8E8E",radius:"8px",pinstripe:!0},buildChromeCss:t=>`
/* ===== MAC OS X AQUA — JAGUAR / PANTHER (2002) ===== */
${t} #root {
  background: ${pt} !important;
}

${t} [data-slot=session-header-drag] {
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
}

/* Top titlebar: Panther brushed metallic / Aqua gloss bar */
${t} [data-slot=titlebar-v2] {
  background: ${zt} !important;
  border-bottom: 1px solid #8E8E8E !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.9) !important;
  color: #1F1F1F !important;
  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.85) !important;
}
${t} [data-slot=titlebar-v2] [data-slot=titlebar-tab-item] [data-titlebar-tab] {
  background: ${ct} !important;
  border: 1px solid #969696 !important;
  border-radius: 5px !important;
  box-shadow: inset 0 1px 0 #FFFFFF, 0 1px 1px rgba(0, 0, 0, 0.1) !important;
}
${t} [data-slot=titlebar-v2] [data-slot=titlebar-tab-item] [data-titlebar-tab]:is([data-active=true], [aria-current=page], [data-selected]) {
  background: ${xt} !important;
  border-color: #1C5199 !important;
  color: #FFFFFF !important;
  text-shadow: 0 -1px 0 rgba(0, 32, 85, 0.55) !important;
}
${t} [data-slot=titlebar-v2] [data-slot=titlebar-tab-item] [data-titlebar-tab]:is([data-active=true], [aria-current=page], [data-selected]) ${p} {
  color: #FFFFFF !important;
}

/* Sidebar: authentic Panther/Tiger blue-tinted Finder source list */
${t} #vertical-tabs-sidebar,
${t} [data-slot=vertical-tabs-panel],
${t} [data-slot=vertical-tabs-mount],
${t} [data-slot=vertical-tabs-peek-surface] {
  background: linear-gradient(180deg, #E6EDF6 0%, #D6E1EF 100%) !important;
}
${t} [data-slot=vertical-tabs-mount] {
  padding-top: 0 !important;
  padding-inline: 0 !important;
}
${t} [data-slot=vertical-tabs-mount]::after {
  background: #9DA7B6 !important;
}
${t} #review-panel::before {
  background: #A4A4A4 !important;
}
${t} [data-slot=home-panel]::before,
${t} [data-component=new-session]::before,
${t} .settings-screen::before,
${t} #review-panel::after,
${t} [data-slot=automations-header] {
  background:
    linear-gradient(180deg, rgba(255,255,255,0.58) 0%, rgba(235,235,235,0.28) 49%, rgba(205,205,205,0.36) 50%, rgba(228,228,228,0.4) 100%),
    ${pt} !important;
  border-bottom: 1px solid #969696 !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.92) !important;
}
${t} [data-slot=sidebar-header] {
  background:
    linear-gradient(180deg, rgba(255,255,255,0.58) 0%, rgba(235,235,235,0.28) 49%, rgba(205,205,205,0.36) 50%, rgba(228,228,228,0.4) 100%),
    ${pt} !important;
  border-bottom: 1px solid #969696 !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.92) !important;
  padding-inline: 8px !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab-action] {
  --tab-base: transparent !important;
  background: transparent !important;
  color: #1D2939 !important;
  margin-inline: 6px !important;
  width: calc(100% - 12px) !important;
  border-radius: 5px !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab-action]:hover {
  background: rgba(255, 255, 255, 0.55) !important;
}
${t} [data-slot=vertical-tabs-scroll] {
  padding: 4px 6px !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab] {
  --tab-base: transparent !important;
  background: transparent !important;
  border-radius: 5px !important;
  color: #1C2736 !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab]:hover {
  background: rgba(255, 255, 255, 0.52) !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab]:is([data-active=true], [aria-current=page], [data-selected]),
${t} [data-titlebar-tab-slot][data-active=true] [data-titlebar-tab],
${t} [data-slot=navigation-row]:is([data-selected], [data-active=true]) [data-titlebar-tab] {
  --tab-base: #367EE2 !important;
  background: linear-gradient(180deg, #5A9AF0 0%, #276DD2 100%) !important;
  border: none !important;
  border-radius: 3px !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.22) !important;
  color: #FFFFFF !important;
  text-shadow: 0 1px 1px rgba(0, 25, 75, 0.4) !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab]:is([data-active=true], [aria-current=page], [data-selected]) ${p},
${t} [data-titlebar-tab-slot][data-active=true] [data-titlebar-tab] ${p},
${t} [data-slot=navigation-row]:is([data-selected], [data-active=true]) [data-titlebar-tab] ${p} {
  color: #FFFFFF !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab]:not([data-active=true]) [data-slot=tab-close] {
  background: transparent !important;
}

/* Bottom-left sidebar skin pill */
${t} [data-slot=titlebar-update] {
  background: ${ct} !important;
  border: 1px solid #8E8E8E !important;
  border-radius: 9999px !important;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.16), inset 0 1px 0 #FFFFFF !important;
  margin-inline: 8px !important;
}
${t} [data-slot=titlebar-update] button,
${t} [data-slot=titlebar-update] [data-slot=icon-svg] {
  color: #1862C9 !important;
}

/* Main workspace windows */
${t} [data-slot=session-chat-panel] > div:first-child:not([data-slot=session-header-drag]),
${t} #review-panel,
${t} #bottom-panel {
  border-left: none !important;
  border-right: none !important;
  background: #FFFFFF !important;
  overflow: hidden !important;
}
${t} #bottom-panel {
  border-top: 1px solid #A4A4A4 !important;
}

/* Panel tab strips: brushed Aqua silver toolbar BELOW the window titlebar */
${t} :is(#review-panel, #bottom-panel) .session-review-v2-tabs-bar {
  background: ${zt} !important;
  border-bottom: 1px solid #9A9A9A !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.85) !important;
}
${t} :is(#review-panel, #bottom-panel) [data-slot=tabs-list] {
  background: transparent !important;
  border-bottom: none !important;
}
${t} :is(#review-panel, #bottom-panel) [data-slot=tabs-trigger-wrapper]:has(> [data-selected]) [data-slot=tabs-trigger],
${t} :is(#review-panel, #bottom-panel) [data-slot=tabs-trigger-wrapper]:has(> [data-selected]) [data-slot=tabs-trigger] ${p} {
  color: #FFFFFF !important;
}
${t} [data-component=browser-address] {
  border-radius: 9999px !important;
  border: 1px solid #8E8E8E !important;
  background: #FFFFFF !important;
  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.18) !important;
  color: #111111 !important;
}
${t} [data-component=browser-address]:focus-within {
  border-color: #3A84DF !important;
  box-shadow: 0 0 0 3px rgba(69, 146, 238, 0.50), inset 0 1px 2px rgba(0, 0, 0, 0.12) !important;
}
${t} #review-panel [data-scrollable] button[type=button].bg-v2-background-bg-layer-01 {
  border-radius: 6px !important;
  border: 1px solid #A4A4A4 !important;
  background: ${ct} !important;
  box-shadow: 0 1px 1px rgba(0, 0, 0, 0.12), inset 0 1px 0 #FFFFFF !important;
}

/* Session header: authentic Jaguar/Panther metallic pinstripe bar */
${t} [data-session-title] {
  padding-bottom: 0 !important;
}
${t} [data-session-title] > div {
  background:
    linear-gradient(180deg, rgba(255,255,255,0.58) 0%, rgba(235,235,235,0.28) 49%, rgba(205,205,205,0.36) 50%, rgba(228,228,228,0.4) 100%),
    ${pt} !important;
  border-bottom: 1px solid #969696 !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.92) !important;
  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.85) !important;
}
${t} #review-panel [data-slot=session-review-panel-toggle] :is(button, [data-slot=icon-svg]) {
  color: #1F1F1F !important;
}

/* Composer: recessed Aqua text well with blue focus halo & brushed toolbar footer */
${t} [data-component=composer] {
  border-radius: 7px !important;
  border: 1px solid #8F8F8F !important;
  background: #FFFFFF !important;
  box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.16) !important;
}
${t} [data-component=composer]:focus-within {
  border-color: #3A84DF !important;
  box-shadow: 0 0 0 3px rgba(69, 146, 238, 0.50), inset 0 1px 2px rgba(0, 0, 0, 0.12) !important;
}
${t} [data-component=composer] > div:has(> [data-slot=composer-controls]) {
  background: linear-gradient(180deg, #F6F7F9 0%, #E7E9EE 100%) !important;
  border-top: 1px solid #C6C9CF !important;
}
${t} [data-component=composer] > div:has(> [data-slot=composer-controls]) button:not([data-variant=submit]):not([data-variant=contrast]) {
  border-radius: 9999px !important;
  border: 1px solid #A4A4A4 !important;
  background: ${ct} !important;
  color: #1F1F1F !important;
  padding-inline: 8px !important;
  box-shadow: 0 1px 1px rgba(0, 0, 0, 0.08), inset 0 1px 0 #FFFFFF !important;
}

/* Inspector / Tree panel: Mac OS X Aqua segmented & Finder list styling */
${t} .sd-seg {
  border-radius: 9999px !important;
  background: #E4E7EC !important;
  border: 1px solid #A4A4A4 !important;
  padding: 2px !important;
}
${t} .sd-seg-btn {
  border-radius: 9999px !important;
  color: #333333 !important;
}
${t} .sd-seg-active {
  background: ${xt} !important;
  color: #FFFFFF !important;
  text-shadow: 0 -1px 0 rgba(0, 36, 95, 0.5) !important;
}
${t} .sd-filter-pill {
  border-radius: 9999px !important;
  border: 1px solid #969696 !important;
  background: ${ct} !important;
  color: #1F1F1F !important;
}
${t} .sd-filter-on {
  border-color: #1C5199 !important;
  background: ${xt} !important;
  color: #FFFFFF !important;
}
${t} .sd-rowline.sd-current {
  background: linear-gradient(180deg, #5A9AF0 0%, #276DD2 100%) !important;
  border-radius: 4px !important;
  color: #FFFFFF !important;
}
${t} .sd-rowline.sd-current :is(.sd-title, .sd-num, .sd-chevron, .sd-branch-badge, svg) {
  color: #FFFFFF !important;
}

/* User messages: iconic iChat / Aqua glossy blue glass bubble */
${t} [data-component=user-message] [data-slot=user-message-text] {
  background: linear-gradient(180deg, #E8F3FF 0%, #CFE5FF 52%, #DCEEFF 100%) !important;
  border: 1px solid #7BAEE8 !important;
  border-radius: 14px !important;
  box-shadow: 0 1px 2px rgba(0, 35, 90, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.9) !important;
  color: #0B1F3A !important;
}

/* Code blocks */
${t} [data-component=markdown-code],
${t} [data-component=bash-output] {
  border: 1px solid #B5BCC6 !important;
  border-radius: 5px !important;
  background: #F7F9FC !important;
}

/* Neutral Aqua White Gel Pill Buttons */
${t} [data-component=button-v2][data-variant=neutral] {
  border-radius: 9999px !important;
  border: 1px solid #8A8A8A !important;
  background: ${ct} !important;
  box-shadow: 0 1px 1px rgba(0, 0, 0, 0.16), inset 0 1px 0 #FFFFFF !important;
  color: #111111 !important;
  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.85) !important;
}
${t} [data-component=button-v2][data-variant=neutral]:hover:not(:disabled) {
  background: linear-gradient(180deg, #FFFFFF 0%, #F7F7F7 47%, #E6E6E6 51%, #FAFAFA 100%) !important;
}
${t} [data-component=button-v2][data-variant=neutral]:active:not(:disabled) {
  background: ${xt} !important;
  border-color: #1C5199 !important;
  color: #FFFFFF !important;
  text-shadow: 0 -1px 0 rgba(0, 32, 85, 0.5) !important;
}
${t} [data-component=icon-button-v2][data-variant=neutral] {
  border-radius: 6px !important;
  border: 1px solid #8E8E8E !important;
  background: ${ct} !important;
  box-shadow: 0 1px 1px rgba(0, 0, 0, 0.14), inset 0 1px 0 #FFFFFF !important;
}

/* Lickable Aqua Blue Gel Default/Submit Buttons (static glossy glass, 0% idle GPU) */
${t} :is([data-component=button-v2], [data-component=icon-button-v2]):is([data-variant=contrast], [data-variant=submit]) {
  border-radius: 9999px !important;
  border: 1px solid #1C5199 !important;
  background: ${xt} !important;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.88), inset 0 -2px 3px rgba(130, 220, 255, 0.55) !important;
  color: #FFFFFF !important;
  text-shadow: 0 -1px 0 rgba(0, 36, 95, 0.6) !important;
}
${t} :is([data-component=button-v2], [data-component=icon-button-v2]):is([data-variant=contrast], [data-variant=submit]):hover:not(:disabled) {
  background: ${uA} !important;
}
${t} :is([data-component=button-v2], [data-component=icon-button-v2]):is([data-variant=contrast], [data-variant=submit]) [data-slot=icon-svg] {
  color: #FFFFFF !important;
}

/* Aqua Inputs & Focus Ring */
${t} :is([data-component=text-input-v2], [data-component=textarea-v2], [data-component=select-v2]):not(.question-custom-field) {
  border-radius: 5px !important;
  border: 1px solid #8E8E8E !important;
  background: #FFFFFF !important;
  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.18) !important;
}
${t} :is([data-component=text-input-v2], [data-component=textarea-v2], [data-component=select-v2]):not(.question-custom-field):focus-within {
  border-color: #3A84DF !important;
  outline: none !important;
  box-shadow: 0 0 0 3px rgba(69, 146, 238, 0.55), inset 0 1px 2px rgba(0, 0, 0, 0.12) !important;
}

/* Aqua Tabs — style outer wrapper as glossy gel pill, keep inner trigger clean */
${t} :is(#review-panel, #bottom-panel) [data-component=tabs] [data-slot=tabs-trigger-wrapper],
${t} [data-component=tabs-v2]:not(.settings) [data-slot=tabs-v2-trigger-wrapper] {
  border-radius: 9999px !important;
  border: 1px solid #969696 !important;
  background: ${ct} !important;
  box-shadow: 0 1px 1px rgba(0, 0, 0, 0.12), inset 0 1px 0 #FFFFFF !important;
  color: #1F1F1F !important;
}
${t} :is(#review-panel, #bottom-panel) [data-component=tabs] [data-slot=tabs-trigger-wrapper]:has(> [data-selected]),
${t} [data-component=tabs-v2] [data-slot=tabs-v2-trigger-wrapper]:has(> [data-selected]) {
  background: ${xt} !important;
  border: 1px solid #1C5199 !important;
  border-radius: 9999px !important;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.24), inset 0 1px 0 rgba(255, 255, 255, 0.8) !important;
  color: #FFFFFF !important;
  text-shadow: 0 -1px 0 rgba(0, 36, 95, 0.55) !important;
}
${t} :is(#review-panel, #bottom-panel) [data-component=tabs] [data-slot=tabs-trigger-wrapper]:has(> [data-selected]) ${p},
${t} [data-component=tabs-v2] [data-slot=tabs-v2-trigger-wrapper]:has(> [data-selected]) ${p} {
  color: #FFFFFF !important;
}
${t} [data-component=tabs] [data-slot=tabs-trigger],
${t} [data-component=tabs-v2] [data-slot=tabs-v2-trigger] {
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
}

/* Aqua Sheet Dialogs — Jaguar pinstripes + deep sheet shadow */
${t} [data-component=dialog-v2] [data-slot=dialog-container] {
  background: ${pt} !important;
  border: 1px solid #8B8B8B !important;
  border-radius: 8px !important;
  box-shadow: 0 18px 42px rgba(0, 0, 0, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.85) !important;
}
${t} [data-component=dialog-v2] [data-slot=dialog-header] {
  background: ${zt} !important;
  border-bottom: 1px solid #969696 !important;
  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.85) !important;
}

/* Aqua Menus, Popovers, Hovercards, Tooltips */
${t} [data-component=menu-v2-content],
${t} [data-component=popover-content],
${t} [data-component=hover-card-content],
${t} [data-component=theme-picker-popover] {
  background: rgba(252, 252, 252, 0.95) !important;
  border: 1px solid rgba(0, 0, 0, 0.24) !important;
  border-radius: 6px !important;
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.26), inset 0 1px 0 #FFFFFF !important;
}
${t} [data-component=session-activity-chips] button {
  border-radius: 9999px !important;
  border: 1px solid #969696 !important;
  background: ${ct} !important;
  box-shadow: 0 1px 1px rgba(0, 0, 0, 0.12), inset 0 1px 0 #FFFFFF !important;
  color: #1F1F1F !important;
}
${t} [data-component=menu-v2-item]:is(:hover, [data-highlighted]),
${t} [data-slot=search-list-row]:is([data-active=true], [data-selected], [aria-selected=true]) {
  background: ${pa} !important;
  color: #FFFFFF !important;
  border-radius: 4px !important;
}
${t} [data-component=menu-v2-item]:is(:hover, [data-highlighted]) ${p},
${t} [data-slot=search-list-row]:is([data-active=true], [data-selected], [aria-selected=true]) ${p} {
  color: #FFFFFF !important;
}

/* Settings on Jaguar pinstripes + Search Dialog headers */
${t} .settings-screen {
  background: ${pt} !important;
  border: none !important;
  border-radius: 0 !important;
}
${t} .settings-tab-header {
  background: ${pt} !important;
}
${t} .settings-tab-header::before {
  display: none !important;
}
${t} [data-component=settings-list] {
  background: rgba(255, 255, 255, 0.84) !important;
  border: 1px solid #B8B8B8 !important;
  border-radius: 8px !important;
  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.08), 0 1px 0 rgba(255, 255, 255, 0.85) !important;
}
${t} [data-component=search-list] {
  --search-list-surface: #EBEBEB !important;
}
${t} [data-component=search-list] [data-slot=search-list-header] {
  background: ${pt} !important;
  color: #4A4A4A !important;
  font-weight: 600 !important;
}
${t} [data-component=search-list] [data-slot=search-list-header]::after,
${t} [data-component=search-list] [data-slot=search-list-fade] {
  display: none !important;
}

/* Switch -> authentic Mac OS X Aqua pill groove + concentric pearl glass orb */
${t} [data-component=switch] [data-slot=switch-control] {
  box-sizing: border-box !important;
  width: 34px !important;
  height: 18px !important;
  padding: 1px !important;
  border-radius: 9999px !important;
  border: 1px solid #8A8E94 !important;
  background: linear-gradient(180deg, #BFC4CA 0%, #D9DCE1 44%, #ECEEF1 82%, #F7F8F9 100%) !important;
  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.26), inset 0 -1px 0 rgba(255, 255, 255, 0.72), 0 1px 0 rgba(255, 255, 255, 0.80) !important;
  overflow: visible !important;
}
${t} [data-component=switch]:hover:not([data-disabled],[data-readonly]) [data-slot=switch-control] {
  border-color: #74787F !important;
  background: linear-gradient(180deg, #C6CBD1 0%, #E0E3E7 44%, #F2F3F5 82%, #FAFAFB 100%) !important;
}
${t} [data-component=switch][data-checked] [data-slot=switch-control],
${t} [data-component=switch] [data-slot=switch-control][data-checked] {
  background: ${xt} !important;
  border-color: #1B529E !important;
  box-shadow: inset 0 1px 2px rgba(8, 36, 94, 0.34), inset 0 -1px 1px rgba(175, 228, 255, 0.58), 0 1px 0 rgba(255, 255, 255, 0.80) !important;
}
${t} [data-component=switch][data-checked]:hover:not([data-disabled],[data-readonly]) [data-slot=switch-control] {
  background: ${uA} !important;
  border-color: #164890 !important;
}
${t} [data-component=switch] [data-slot=switch-thumb],
${t} [data-component=switch]:hover:not([data-disabled],[data-readonly]) [data-slot=switch-thumb] {
  box-sizing: border-box !important;
  width: 14px !important;
  height: 14px !important;
  border-radius: 9999px !important;
  border: 1px solid rgba(90, 95, 102, 0.52) !important;
  background: radial-gradient(ellipse 64% 38% at 50% 22%, rgba(255, 255, 255, 1) 0%, rgba(255, 255, 255, 0.48) 70%, rgba(255, 255, 255, 0) 100%), linear-gradient(180deg, #FFFFFF 0%, #EFEFEF 46%, #DCDCDC 58%, #F6F6F6 100%) !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.98), inset 0 -1px 1px rgba(0, 0, 0, 0.14), 0 1px 2px rgba(0, 0, 0, 0.34) !important;
  transform: translateX(0) !important;
  transition: transform 120ms cubic-bezier(0.22, 1, 0.36, 1), border-color 120ms ease-out !important;
}
${t} [data-component=switch][data-checked] [data-slot=switch-thumb],
${t} [data-component=switch] [data-slot=switch-thumb][data-checked],
${t} [data-component=switch][data-checked]:hover:not([data-disabled],[data-readonly]) [data-slot=switch-thumb] {
  width: 14px !important;
  height: 14px !important;
  border-radius: 9999px !important;
  border: 1px solid rgba(16, 62, 136, 0.42) !important;
  background: radial-gradient(ellipse 64% 38% at 50% 22%, rgba(255, 255, 255, 1) 0%, rgba(255, 255, 255, 0.52) 70%, rgba(255, 255, 255, 0) 100%), linear-gradient(180deg, #FFFFFF 0%, #F2F6FC 46%, #E2E9F4 58%, #F8FBFF 100%) !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.98), inset 0 -1px 1px rgba(14, 52, 118, 0.16), 0 1px 2px rgba(8, 34, 84, 0.42) !important;
  transform: translateX(16px) !important;
}
${t} [data-component=switch]:dir(rtl)[data-checked] [data-slot=switch-thumb],
${t} [data-component=switch]:dir(rtl)[data-checked]:hover:not([data-disabled],[data-readonly]) [data-slot=switch-thumb] {
  transform: translateX(-16px) !important;
}
${t} [data-component=switch]:not([data-readonly]) [data-slot=switch-input]:focus-visible ~ [data-slot=switch-control] {
  outline: 2px solid #4694F2 !important;
  outline-offset: 1px !important;
}

/* Iconic Mac OS X 10.2 Jaguar Aqua Blue Glass Tube Scrollbar with visible grooved trough */
${t} ${Q}::-webkit-scrollbar {
  width: 15px !important;
  height: 15px !important;
}
${t} ${Q}::-webkit-scrollbar-track {
  background: linear-gradient(90deg, #CECECE 0%, #E7E7E7 32%, #F3F3F3 72%, #E1E1E1 100%) !important;
  border-left: 1px solid #A8A8A8 !important;
  box-shadow: inset 1px 0 2px rgba(0, 0, 0, 0.12) !important;
}
${t} ${Q}::-webkit-scrollbar-thumb {
  background: linear-gradient(90deg, #4393EC 0%, #B4DFFF 28%, #2278E2 54%, #7CC7FF 92%, #3C88E0 100%) !important;
  border: 1px solid #205CA8 !important;
  border-radius: 9999px !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.85), inset 0 -1px 0 rgba(12, 55, 130, 0.35) !important;
}
${t} .scroll-view__thumb {
  opacity: 0.96 !important;
}
${t} .scroll-view__thumb[data-orientation=vertical] {
  width: 15px !important;
  background: linear-gradient(90deg, #CECECE 0%, #E7E7E7 32%, #F3F3F3 72%, #E1E1E1 100%) !important;
  border-left: 1px solid #A8A8A8 !important;
  box-shadow: inset 1px 0 2px rgba(0, 0, 0, 0.12) !important;
}
${t} .scroll-view__thumb[data-orientation=vertical]::after {
  width: 12px !important;
  background: linear-gradient(90deg, #4393EC 0%, #B4DFFF 28%, #2278E2 54%, #7CC7FF 92%, #3C88E0 100%) !important;
  border: 1px solid #205CA8 !important;
  border-radius: 9999px !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.85), inset 0 -1px 0 rgba(12, 55, 130, 0.35) !important;
  backdrop-filter: none !important;
}
`},Ot="data:image/png;base64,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",Lt="linear-gradient(90deg, rgba(0,0,0,0.14) 0%, rgba(0,0,0,0.05) 14%, rgba(255,255,255,0.03) 34%, rgba(255,255,255,0.11) 50%, rgba(255,255,255,0.03) 66%, rgba(0,0,0,0.05) 86%, rgba(0,0,0,0.14) 100%)",ba=`
  background-color: #C7C7C7 !important;
  background-image: var(--rs-metal-bg) !important;
  background-size: 100vw 100%, 512px 128px !important;
  background-repeat: no-repeat, repeat !important;
  background-attachment: fixed, fixed !important;
  background-position: 0 0, 0 0 !important;`,vt=`
  background-color: #C7C7C7 !important;
  background-image: var(--rs-metal-bg) !important;
  background-size: 100% 100%, 512px 128px !important;
  background-repeat: no-repeat, repeat !important;
  background-attachment: scroll, scroll !important;
  background-position: 0 0, 0 0 !important;`,ht="linear-gradient(180deg, #FFFFFF 0%, #F4F4F4 22%, #E3E3E3 64%, #D3D3D3 92%, #DFDFDF 100%)",xA="linear-gradient(180deg, #FFFFFF 0%, #FAFAFA 24%, #ECECEC 66%, #DCDCDC 92%, #E8E8E8 100%)",hA="linear-gradient(180deg, #B2B2B2 0%, #C4C4C4 55%, #CFCFCF 100%)",bt="inset 0 1px 0 rgba(255, 255, 255, 0.92), inset 0 -1px 1px rgba(0, 0, 0, 0.10), 0 1px 0 rgba(255, 255, 255, 0.62)",Vt="linear-gradient(180deg, #CBE6FE 0%, #99CBF8 50%, #7BB9F4 55%, #B0DFFE 100%)",ma="linear-gradient(180deg, #FCFCFC 0%, #ECECEC 48%, #DEDEDE 52%, #EAEAEA 100%)",Kt="linear-gradient(180deg, rgba(255,255,255,0.72) 0%, rgba(255,255,255,0.22) 44%, rgba(255,255,255,0) 52%), linear-gradient(180deg, #6EB6FF 0%, #3384EB 48%, #166EE0 60%, #6AC8FF 100%)",FA="linear-gradient(180deg, rgba(255,255,255,0.82) 0%, rgba(255,255,255,0.30) 44%, rgba(255,255,255,0) 52%), linear-gradient(180deg, #7EC2FF 0%, #3E90F5 48%, #1E79EB 60%, #7AD2FF 100%)",jt="linear-gradient(180deg, #63A0E6 0%, #4684DC 52%, #296BD4 100%)",jA="#6C6C6C",rt=`1px solid ${jA}`,vA="0 1px 0 rgba(255, 255, 255, 0.68), 1px 0 0 rgba(255, 255, 255, 0.42), inset 0 1px 1px rgba(0, 0, 0, 0.08)",ga={id:"macos-brushed-metal",name:"Mac OS X — Brushed Metal",shortName:"Brushed Metal",era:"2003",group:"Classic Desktop",description:"Panther 10.3 / iTunes 4 / Finder brushed aluminum chassis, aligned recessed white panes with splitter dimples, soft silver controls & Aqua blue highlights.",aliases:["metal","brushed","brushed-metal","itunes","itunes4","safari","panther-metal","aluminum","aluminium"],palette:{scheme:"light",grey:{50:"#FFFFFF",100:"#F4F4F4",200:"#E8E8E8",300:"#D6D6D6",400:"#B8B8B8",500:"#8E8E8E",600:"#666666",700:"#484848",800:"#303030",900:"#1F1F1F",1e3:"#121212",1100:"#000000",1200:"#000000"},bgDeep:"#C4C4C4",bgBase:"#FFFFFF",bgLayer1:"#F2F2F2",bgLayer2:"#E5E5E5",bgLayer3:"#D4D4D4",bgLayer4:"#BDBDBD",bgButtonNeutral:"#E8E8E8",bgContrast:"#2478E6",bgIconContrast:"#2478E6",bgInverse:"#1D5AB5",bgAccent:"#296BD4",bgCodePath:"#EAF2FC",textBase:"#141414",textMuted:"#4B4B4B",textFaint:"#767676",textInverse:"#FFFFFF",textContrast:"#FFFFFF",textAccent:"#1B62C8",textAccentHover:"#0E4BA6",textCodeAccent:"#1B58B2",textCodePath:"#1B58B2",iconBase:"#2B2B2B",iconMuted:"#585858",iconFaint:"#848484",iconInverse:"#FFFFFF",iconContrast:"#FFFFFF",iconAccent:"#2478E6",iconAccentHover:"#135CC4",borderMuted:"#CCCCCC",borderBase:"#8E8E8E",borderStrong:"#666666",borderInverse:"#1A4D9B",borderFocus:"#4892F0",overlayHover:"rgba(36, 120, 230, 0.11)",overlayPressed:"rgba(36, 120, 230, 0.22)",overlayContrastHover:"rgba(255, 255, 255, 0.22)",overlayContrastPressed:"rgba(0, 32, 85, 0.22)",overlayScrim:"rgba(0, 0, 0, 0.34)",stateSuccessBg:"#E3F5E7",stateSuccessFg:"#1B682E",stateSuccessBorder:"#6BBC7E",stateWarningBg:"#FAF4DC",stateWarningFg:"#82540A",stateWarningBorder:"#D6A846",stateDangerBg:"#FBE7E8",stateDangerFg:"#AC1E24",stateDangerBorder:"#DC7076",stateInfoBg:"#E6F1FC",stateInfoFg:"#1B55AA",stateInfoBorder:"#7BB1EE",selectionBg:"#B5D5FF",selectionFg:"#000000",elevationRaised:"0 2px 6px rgba(0, 0, 0, 0.16), 0 0 0 1px #7A7A7A",elevationFloating:"0 10px 24px rgba(0, 0, 0, 0.26), 0 0 0 1px rgba(0, 0, 0, 0.26)",elevationOverlay:"0 16px 38px rgba(0, 0, 0, 0.36), 0 0 0 1px rgba(0, 0, 0, 0.28)",elevationInput:"inset 0 1px 3px rgba(0, 0, 0, 0.24), 0 0 0 1px #6E6E6E",elevationButtonNeutral:bt,elevationButtonContrast:"0 1px 2px rgba(0, 0, 0, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.80)",elevationElements:"0 1px 2px rgba(0, 0, 0, 0.20)",diff:{addBase:"#E3F6E7",addWeak:"#EFFBF1",addStrong:"#C3ECCB",delBase:"#FCE8E8",delWeak:"#FFF3F3",delStrong:"#F5C6C6",addText:"#166128",delText:"#A31C1C"},syntax:{comment:"#007400",keyword:"#AA0D91",string:"#C41A16",primitive:"#1C00CF",variable:"#141414",property:"#3F6E74",type:"#5C2699",constant:"#1C00CF",operator:"#333333",punctuation:"#4A4A4A",object:"#26474B",critical:"#C41A16",info:"#1B62C8"},markdown:{heading:"#1A4D99",link:"#1B62C8",linkText:"#1B62C8",code:"#8E1B6A",codeBg:"#F3F5F8",blockQuote:"#555555",emph:"#5C2699",strong:"#000000",hr:"#BDBDBD",listItem:"#2478E6",listEnum:"#1B62C8",image:"#8E1B6A"},fonts:{sans:'"Lucida Grande", "Helvetica Neue", "Helvetica", sans-serif',title:'"Lucida Grande", "Helvetica Neue", sans-serif',mono:'"Monaco", "Menlo", monospace'}},preview:{chromeBg:`${Lt} 0 0 / 100% 100% no-repeat, url("${Ot}") 0 0 / 256px 64px repeat`,titlebarBg:`${Lt} 0 0 / 100% 100% no-repeat, url("${Ot}") 0 0 / 256px 64px repeat`,titlebarFg:"#141414",canvasBg:"#FFFFFF",sidebarBg:"#FFFFFF",accentBg:Kt,accentFg:"#FFFFFF",borderColor:"#6C6C6C",radius:"5px"},buildChromeCss:t=>`
/* ===== MAC OS X 10.3 PANTHER / iTUNES 4 / FINDER / ADDRESS BOOK BRUSHED METAL (2003) ===== */
${t} {
  --rs-metal-bg: ${Lt}, url("${Ot}");
}

/* Paint the continuous brushed-aluminum chassis ONCE on viewport-sized #root (GPU-composited,
   no scrolling) and let intermediate pane wrappers stay transparent so animating panel widths never
   forces multi-layer background-attachment: fixed CPU rasterization across 5K displays. */
${t} #root {
  background-color: #C7C7C7 !important;
  background-image: var(--rs-metal-bg) !important;
  background-size: 100vw 100%, 512px 128px !important;
  background-repeat: no-repeat, repeat !important;
  background-attachment: scroll, scroll !important;
  background-position: 0 0, 0 0 !important;
}
${t} #root > div,
${t} [data-pane-row] {
  background: transparent !important;
}
/* ONE single full-window top 40px aluminum bevel + 1px top highlight across ALL panes & gutters (zero breaks!) */
${t} #root::before {
  content: "";
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 39px;
  background: linear-gradient(
    180deg,
    rgba(255, 255, 255, 0.22) 0%,
    rgba(255, 255, 255, 0.04) 26%,
    rgba(0, 0, 0, 0) 72%,
    rgba(0, 0, 0, 0.04) 100%
  );
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.82);
  pointer-events: none;
  z-index: 42;
}

${t} [data-slot=session-header-drag] {
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
}

/* Continuous brushed-aluminum 40px top chassis */
${t} [data-slot=titlebar-v2] {
  ${vt}
  border-bottom: none !important;
  box-shadow: none !important;
  color: #141414 !important;
  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.56) !important;
}
${t} [data-slot=titlebar-v2] [data-slot=titlebar-tab-item] [data-titlebar-tab] {
  background: ${ht} !important;
  border: 1px solid #6E6E6E !important;
  border-radius: 4px !important;
  box-shadow: ${bt} !important;
  color: #181818 !important;
}
${t} [data-slot=titlebar-v2] [data-slot=titlebar-tab-item] [data-titlebar-tab]:is([data-active=true], [aria-current=page], [data-selected]) {
  background: ${Vt} !important;
  border-color: #4E76A8 !important;
  color: #111111 !important;
  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.52) !important;
}
${t} [data-slot=titlebar-tabs-fade-left],
${t} [data-slot=titlebar-tabs-fade-right] {
  display: none !important;
}

/* === UNIFIED 3-PANE MACHINED FRAME: 9px outer bezels, equal 9px splitters, centered dimples, common y=39px top & common bottom === */
${t} #vertical-tabs-sidebar,
${t} [data-slot=vertical-tabs-panel],
${t} [data-slot=vertical-tabs-mount] {
  background: transparent !important;
}
${t} [data-slot=vertical-tabs-peek-surface] {
  ${vt}
}
${t} [data-slot=vertical-tabs-mount] {
  padding-top: 0 !important;
  padding-inline: 0 !important;
  padding-bottom: 0 !important;
}
/* Remove bottom footer spacing when empty so sidebar aligns pixel-for-pixel with Chat and Review bottom! */
${t} [data-slot=vertical-tabs-footer] {
  margin-top: 0 !important;
  padding: 0 !important;
}
${t} [data-slot=vertical-tabs-footer]:empty {
  display: none !important;
}

/* Dead-centered 5px Panther circular dimple dots inside BOTH equal 9px brushed-metal vertical splitters */
${t} [data-slot=vertical-tabs-mount]::after {
  top: calc(50% + 18px) !important;
  bottom: auto !important;
  right: 2px !important;
  width: 5px !important;
  height: 5px !important;
  border-radius: 9999px !important;
  background: radial-gradient(circle at 32% 32%, #4A4A4A 0%, #868686 62%, #EFEFEF 100%) !important;
  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.72) !important;
}
${t} #review-panel:not([aria-hidden="true"])::before {
  display: block !important;
  top: calc(50% + 18px) !important;
  bottom: auto !important;
  left: -7px !important;
  width: 5px !important;
  height: 5px !important;
  border-radius: 9999px !important;
  background: radial-gradient(circle at 32% 32%, #4A4A4A 0%, #868686 62%, #EFEFEF 100%) !important;
  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.72) !important;
  z-index: 45 !important;
}
${t} #review-panel[aria-hidden="true"]::before {
  display: none !important;
}

${t} [data-slot=home-panel]::before,
${t} [data-component=new-session]::before,
${t} .settings-screen::before,
${t} [data-slot=automations-header] {
  ${vt}
  border-bottom: none !important;
  box-shadow: none !important;
  color: #141414 !important;
  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.56) !important;
}
/* Sidebar header and right-panel top cap sit directly over #root's brushed aluminum sheet with no scrolled content underneath */
${t} #review-panel::after,
${t} [data-slot=sidebar-header] {
  background: transparent !important;
  border-bottom: none !important;
  box-shadow: none !important;
  color: #141414 !important;
  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.56) !important;
}
${t} [data-slot=sidebar-header] {
  padding-inline: 9px !important;
  margin-bottom: 0 !important;
}
${t} [data-slot=sidebar-header] :is(button, span, [data-slot=icon-svg]),
${t} [data-slot=collapsed-sidebar-toggle] :is(button, span, [data-slot=icon-svg]),
${t} #review-panel [data-slot=session-review-panel-toggle] :is(button, span, [data-slot=icon-svg]) {
  color: #202020 !important;
}

/* Pane 1 (Sidebar): unified PURE WHITE Finder 10.3 cavity starting at y=39px, ending 2px above bottom chassis */
${t} [data-slot=vertical-tabs-mount] [data-slot=sidebar-header] + div {
  position: relative !important;
  background: #FFFFFF !important;
  border-top: ${rt} !important;
  border-left: ${rt} !important;
  border-right: ${rt} !important;
  border-bottom: none !important;
  border-radius: 0px !important;
  margin: -1px 9px 0 9px !important;
  width: auto !important;
  padding: 5px 5px 7px !important;
  box-shadow: 1px 0 0 rgba(255, 255, 255, 0.42), inset 0 1px 1px rgba(0, 0, 0, 0.08) !important;
}
${t} [data-slot=vertical-tabs-mount] [data-slot=sidebar-header] + div::after {
  content: "";
  position: absolute;
  left: 9px;
  right: 9px;
  bottom: 0;
  height: 1px;
  background: #D6D6D6;
  pointer-events: none;
}
${t} [data-slot=vertical-tabs-mount] [data-slot=sidebar-header] + div + div[aria-hidden=true] {
  display: none !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab-action] {
  --tab-base: transparent !important;
  background: transparent !important;
  color: #141414 !important;
  font-weight: 400 !important;
  text-shadow: none !important;
  margin-inline: 0 !important;
  width: 100% !important;
  border-radius: 3px !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab-action]:hover {
  background: #EDF4FC !important;
}

/* Sidebar conversations list: crisp near-black regular weight (enabled, never gray-disabled!) */
${t} [data-slot=vertical-tabs-scroll] {
  background: #FFFFFF !important;
  border-top: none !important;
  border-left: ${rt} !important;
  border-right: ${rt} !important;
  border-bottom: ${rt} !important;
  border-radius: 0px !important;
  margin: 0 9px 2px 9px !important;
  width: auto !important;
  padding: 5px 0 !important;
  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.68), 1px 0 0 rgba(255, 255, 255, 0.42) !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab] {
  --tab-base: transparent !important;
  background: transparent !important;
  border-radius: 0px !important;
  color: #141414 !important;
  font-weight: 400 !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab] [data-slot=tab-title] {
  color: #141414 !important;
  font-weight: 400 !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab]:hover {
  background: #EDF4FC !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab]:is([data-active=true], [aria-current=page], [data-selected]),
${t} [data-titlebar-tab-slot][data-active=true] [data-titlebar-tab],
${t} [data-slot=navigation-row]:is([data-selected], [data-active=true]) [data-titlebar-tab] {
  --tab-base: #4684DC !important;
  background: ${jt} !important;
  border-top: 1px solid #4A82CE !important;
  border-bottom: 1px solid #1E54B3 !important;
  border-left: none !important;
  border-right: none !important;
  border-radius: 0px !important;
  color: #FFFFFF !important;
  text-shadow: 0 1px 1px rgba(0, 22, 68, 0.42) !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab]:is([data-active=true], [aria-current=page], [data-selected]) ${p},
${t} [data-titlebar-tab-slot][data-active=true] [data-titlebar-tab] ${p},
${t} [data-slot=navigation-row]:is([data-selected], [data-active=true]) [data-titlebar-tab] ${p} {
  color: #FFFFFF !important;
  font-weight: 600 !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab]:not([data-active=true]) [data-slot=tab-close] {
  background: transparent !important;
}

/* Bottom-left sidebar skin button (when footer bar disabled) */
${t} [data-slot=titlebar-update] {
  background: ${ht} !important;
  border: 1px solid #6E6E6E !important;
  border-radius: 4px !important;
  box-shadow: ${bt} !important;
  margin-inline: 9px !important;
}
${t} [data-slot=titlebar-update] button,
${t} [data-slot=titlebar-update] [data-slot=icon-svg] {
  color: #181818 !important;
}

/* Pane 2 (Chat): unbroken 40px top aluminum bar + etched cavity rim ONLY below y=39px, zero extra right gap */
${t} [data-slot=session-chat-panel] {
  background: transparent !important;
  padding-inline: 0 !important;
  margin-inline: 0 !important;
}
${t} [data-slot=session-chat-panel] > div:first-child:not([data-slot=session-header-drag]) {
  position: relative !important;
  background: #FFFFFF !important;
  border: none !important;
  border-bottom: ${rt} !important;
  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.68) !important;
  margin-inline: 0 !important;
  margin-bottom: 2px !important;
  overflow: hidden !important;
}
${t} [data-slot=session-chat-panel] > div:first-child:not([data-slot=session-header-drag])::before,
${t} [data-slot=session-chat-panel] > div:first-child:not([data-slot=session-header-drag])::after {
  content: "";
  position: absolute;
  top: 39px;
  bottom: 0;
  width: 1px;
  background: ${jA};
  pointer-events: none;
  z-index: 35;
}
${t} [data-slot=session-chat-panel] > div:first-child:not([data-slot=session-header-drag])::before {
  left: 0;
}
${t} [data-slot=session-chat-panel] > div:first-child:not([data-slot=session-header-drag])::after {
  right: 0;
}
/* Consistent 9px right brushed-aluminum bezel (forms Gutter 2 when right panel is open and outer right bezel when closed) */
${t} [data-slot=session-chat-panel] > div:first-child:not([data-slot=session-header-drag]) {
  margin-right: 9px !important;
}
/* Collapse OpenCode's extra horizontal resize gutter wrapper so Gutter 2 === Gutter 1 === 9px */
${t} [data-pane-row] > [data-component=resize-handle] {
  width: 0px !important;
  margin: 0 !important;
}

/* Pane 3 (Right Panel): shared y=39px top rim, native 9px left splitter (dimple via ::before at -7px) + 8px right bezel matching OpenCode's contentWidth() */
${t} #review-panel {
  background: transparent !important;
  padding-top: 39px !important;
  padding-left: 0px !important;
  padding-right: 8px !important;
  padding-bottom: 2px !important;
  margin-left: 0 !important;
  overflow: visible !important;
}
${t} #review-panel[aria-hidden="true"] {
  padding: 0 !important;
}
${t} #review-panel::after {
  height: 39px !important;
}
${t} #review-panel > [data-slot=session-review-content] {
  background: #FFFFFF !important;
  border: ${rt} !important;
  box-shadow: ${vA} !important;
  box-sizing: border-box !important;
  overflow: hidden !important;
}
${t} #review-panel [data-slot=tabs-content] {
  background: #FFFFFF !important;
  border: none !important;
  box-shadow: none !important;
}
${t} #bottom-panel {
  background: #FFFFFF !important;
  border-top: ${rt} !important;
  overflow: hidden !important;
}

/* Inside top of Right Pane: full-bleed iTunes 4 / Address Book glossy column-header bar (flush top-to-bottom!) */
${t} :is(#review-panel, #bottom-panel) .session-review-v2-tabs-bar {
  height: 28px !important;
  min-height: 28px !important;
  max-height: 28px !important;
  background: ${ma} !important;
  border-bottom: 1px solid #A4A4A4 !important;
  box-shadow: inset 0 1px 0 #FFFFFF !important;
  padding: 0 !important;
  overflow: hidden !important;
  color: #141414 !important;
}
${t} :is(#review-panel, #bottom-panel) .session-review-v2-tabs-bar [data-slot=tabs-list] {
  background: transparent !important;
  border-bottom: none !important;
  height: 27px !important;
  min-height: 27px !important;
  align-items: stretch !important;
  gap: 0 !important;
  padding: 0 !important;
  margin: 0 !important;
}
${t} #review-panel .session-review-v2-tabs-bar [data-slot=tabs-list] > .sticky {
  height: 27px !important;
  align-self: stretch !important;
  margin: 0 !important;
  padding: 0 !important;
  background: transparent !important;
}
${t} #review-panel .session-review-v2-tabs-bar [data-slot=tabs-list] > .sticky button {
  width: 26px !important;
  height: 27px !important;
  border-radius: 0 !important;
  border: none !important;
  border-right: 1px solid #B4B4B4 !important;
  background: transparent !important;
  box-shadow: none !important;
  color: #262626 !important;
}
${t} #review-panel .session-review-v2-tabs-bar [data-slot=tabs-list] > .sticky button:hover {
  background: rgba(0, 0, 0, 0.06) !important;
}
${t} :is(#review-panel, #bottom-panel) [data-component=tabs] [data-slot=tabs-trigger-wrapper],
${t} [data-component=tabs-v2]:not(.settings) [data-slot=tabs-v2-trigger-wrapper] {
  height: 27px !important;
  min-height: 27px !important;
  align-self: stretch !important;
  margin: 0 !important;
  padding: 0 6px 0 10px !important;
  gap: 6px !important;
  border-radius: 0 !important;
  border: none !important;
  border-right: 1px solid #B4B4B4 !important;
  background: transparent !important;
  box-shadow: inset 1px 0 0 rgba(255, 255, 255, 0.65) !important;
  color: #202020 !important;
  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.72) !important;
}
${t} :is(#review-panel, #bottom-panel) [data-component=tabs] [data-slot=tabs-trigger-wrapper]:hover:not(:has(> [data-selected])) {
  background: rgba(255, 255, 255, 0.45) !important;
}
${t} :is(#review-panel, #bottom-panel) [data-component=tabs] [data-slot=tabs-trigger-wrapper]:has(> [data-selected]),
${t} [data-component=tabs-v2]:not(.settings) [data-slot=tabs-v2-trigger-wrapper]:has(> [data-selected]) {
  background: ${Vt} !important;
  border-right: 1px solid #6E9AD0 !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.72) !important;
  color: #111111 !important;
  font-weight: 600 !important;
  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.52) !important;
}
${t} :is(#review-panel, #bottom-panel) [data-component=tabs] [data-slot=tabs-trigger-wrapper]:has(> [data-selected]) ${p},
${t} :is(#review-panel, #bottom-panel) [data-slot=tabs-trigger-wrapper]:has(> [data-selected]) [data-slot=tabs-trigger] {
  color: #111111 !important;
}
${t} #review-panel [data-component=tabs] [data-slot=tabs-list] [data-slot=tabs-trigger-wrapper] [data-slot=tabs-trigger],
${t} #bottom-panel [data-component=tabs] [data-slot=tabs-list] [data-slot=tabs-trigger-wrapper] [data-slot=tabs-trigger],
${t} [data-component=tabs-v2] [data-slot=tabs-v2-trigger] {
  height: 100% !important;
  min-height: 27px !important;
  margin: 0 !important;
  padding: 0 !important;
  border-radius: 0 !important;
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
}
${t} .settings-nav-groups [data-slot=tabs-v2-trigger-wrapper]:has(> [data-selected]) {
  background: ${jt} !important;
  border: 1px solid #1E54B3 !important;
  border-radius: 4px !important;
  box-shadow: none !important;
  color: #FFFFFF !important;
}
${t} .settings-nav-groups [data-slot=tabs-v2-trigger-wrapper]:has(> [data-selected]) ${p} {
  color: #FFFFFF !important;
}

/* Panther recessed white pill search/address bar */
${t} [data-component=browser-address] {
  border-radius: 9999px !important;
  border: 1px solid #6E6E6E !important;
  background: #FFFFFF !important;
  box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.24), 0 1px 0 rgba(255, 255, 255, 0.65) !important;
  color: #141414 !important;
}
${t} [data-component=browser-address]:focus-within {
  border-color: #367EE0 !important;
  box-shadow: 0 0 0 3px rgba(72, 146, 240, 0.45), inset 0 1px 2px rgba(0, 0, 0, 0.14) !important;
}
${t} #review-panel [data-scrollable] button[type=button].bg-v2-background-bg-layer-01 {
  border-radius: 4px !important;
  border: 1px solid #6E6E6E !important;
  background: ${ht} !important;
  box-shadow: ${bt} !important;
}

/* Session header: iconic iTunes 4 recessed olive-cream digital LCD pill milled directly into the brushed aluminum top bar */
${t} [data-session-title] {
  padding-bottom: 0 !important;
}
${t} [data-session-title] > div {
  ${ba}
  --session-header-inset-end: 14px !important;
  border-bottom: ${rt} !important;
  box-shadow: none !important;
  justify-content: center !important;
  padding-inline: 14px !important;
  color: #181818 !important;
  font-weight: 400 !important;
  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.56) !important;
}
${t} [data-session-title] > div > .min-w-0 {
  display: flex !important;
  justify-content: center !important;
  align-items: center !important;
  flex: 1 1 auto !important;
  min-width: 0 !important;
}
${t} .session-header-layout {
  height: 26px !important;
  block-size: 26px !important;
  width: min(500px, calc(100% - 28px)) !important;
  inline-size: min(500px, calc(100% - 28px)) !important;
  flex: none !important;
  margin-inline: auto !important;
  padding: 0 18px !important;
  justify-content: center !important;
  border-radius: 9999px !important;
  background: linear-gradient(180deg, #D9DEC5 0%, #DEE2CB 26%, #DEE2CB 84%, #E3E7D2 100%) !important;
  border-top: 1px solid #7D8172 !important;
  border-left: 1px solid #949888 !important;
  border-right: 1px solid #949888 !important;
  border-bottom: 1px solid #CDD1BC !important;
  box-shadow:
    inset 0 2px 3px rgba(52, 56, 40, 0.32),
    inset 0 1px 1px rgba(42, 46, 32, 0.36),
    inset 0 -1px 0 rgba(255, 255, 255, 0.45),
    0 1px 0 rgba(255, 255, 255, 0.78) !important;
  color: #262A1C !important;
  text-shadow: none !important;
}
${t} .session-header-location {
  flex: 0 1 auto !important;
  opacity: 0.78 !important;
  font-size: 11.5px !important;
}
${t} .session-header-title {
  flex: 0 1 auto !important;
  justify-content: center !important;
  min-width: 0 !important;
}
${t} [data-session-title] > div :is(button, span, [data-slot=icon-svg], a, h1, bdi) {
  color: #181818 !important;
  font-weight: 400 !important;
}
${t} .session-header-layout :is(button, span, [data-slot=icon-svg], a, h1, bdi) {
  color: #262A1C !important;
  text-shadow: none !important;
}
${t} .session-header-title bdi {
  font-weight: 600 !important;
}
${t} [data-session-title] > div [data-component=icon-button-v2]:hover,
${t} [data-session-title] > div [data-component=button-v2]:hover {
  background: rgba(255, 255, 255, 0.34) !important;
  box-shadow: inset 0 0 0 1px rgba(85, 85, 85, 0.40) !important;
}
${t} .session-header-layout :is([data-component=icon-button-v2], [data-component=button-v2]):hover {
  background: rgba(54, 60, 36, 0.11) !important;
  box-shadow: none !important;
}

/* Composer dock clears the 15px grooved scrollbar channel cleanly so the composer NEVER touches/overlaps the scrollbar! */
${t} [data-slot=session-chat-panel] [data-component=session-composer-dock] {
  padding-right: 16px !important;
}
/* Composer: recessed white well with brushed aluminum toolbar clipped cleanly inside its 4px corners */
${t} [data-component=composer] {
  border-radius: 4px !important;
  border: 1px solid #6E6E6E !important;
  background: #FFFFFF !important;
  box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.18), 0 1px 0 rgba(255, 255, 255, 0.62) !important;
  overflow: hidden !important;
}
${t} [data-component=composer]:focus-within {
  border-color: #367EE0 !important;
  box-shadow: 0 0 0 3px rgba(72, 146, 240, 0.44), inset 0 1px 2px rgba(0, 0, 0, 0.14) !important;
}
${t} [data-component=composer] > div:has(> [data-slot=composer-controls]) {
  ${vt}
  border-top: 1px solid #888888 !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.65) !important;
}
${t} [data-component=composer] > div:has(> [data-slot=composer-controls]) button:not([data-variant=submit]):not([data-variant=contrast]) {
  border-radius: 4px !important;
  border: 1px solid #6E6E6E !important;
  background: ${ht} !important;
  color: #181818 !important;
  padding-inline: 7px !important;
  box-shadow: ${bt} !important;
}
${t} [data-component=composer] > div:has(> [data-slot=composer-controls]) button:not([data-variant=submit]):not([data-variant=contrast]):hover {
  background: ${xA} !important;
}
${t} [data-component=composer] > div:has(> [data-slot=composer-controls]) button:not([data-variant=submit]):not([data-variant=contrast]):active {
  background: ${hA} !important;
  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.24) !important;
}

/* Inspector / Tree panel: shared-bevel Panther segmented control with internal 1px divider + quiet secondary role text */
${t} .sd-seg {
  border-radius: 4px !important;
  background: ${ht} !important;
  border: 1px solid #6E6E6E !important;
  padding: 0 !important;
  gap: 0 !important;
  overflow: hidden !important;
  box-shadow: ${bt} !important;
}
${t} .sd-seg-btn {
  border-radius: 0 !important;
  color: #1C1C1C !important;
  padding: 3px 9px !important;
}
${t} .sd-seg-btn + .sd-seg-btn {
  border-left: 1px solid #8A8A8A !important;
}
${t} .sd-seg-active {
  background: ${Vt} !important;
  color: #111111 !important;
  font-weight: 600 !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.72) !important;
}
${t} .sd-filter-pill {
  border-radius: 4px !important;
  border: 1px solid #6E6E6E !important;
  background: ${ht} !important;
  box-shadow: ${bt} !important;
  color: #181818 !important;
}
${t} .sd-filter-on {
  border-color: #4E76A8 !important;
  background: ${Vt} !important;
  color: #111111 !important;
}
/* Quiet native NSOutlineView secondary role labels instead of boxed badges */
${t} .sd-agent {
  background: transparent !important;
  border: none !important;
  border-radius: 0 !important;
  padding: 0 2px !important;
  color: #7D7D7D !important;
  font-size: 10.5px !important;
  font-weight: 400 !important;
}
${t} .sd-rowline.sd-current {
  background: ${jt} !important;
  border-radius: 0 !important;
  color: #FFFFFF !important;
}
${t} .sd-rowline.sd-current :is(.sd-title, .sd-num, .sd-chevron, .sd-branch-badge, .sd-agent, svg) {
  color: #FFFFFF !important;
}

/* User messages: crisp iTunes 4 blue-tint card */
${t} [data-component=user-message] [data-slot=user-message-text] {
  background: linear-gradient(180deg, #F0F6FE 0%, #E3EEFC 100%) !important;
  border: 1px solid #96B6DF !important;
  border-radius: 6px !important;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08), inset 0 1px 0 #FFFFFF !important;
  color: #111822 !important;
}

/* Activity chips ("1 shell", "25 subagents"): aligned equal-height soft Panther silver buttons */
${t} [data-component=session-activity-chips] {
  display: flex !important;
  align-items: center !important;
  gap: 6px !important;
}
${t} [data-component=session-activity-chips] button {
  height: 24px !important;
  min-height: 24px !important;
  padding: 0 9px !important;
  display: inline-flex !important;
  align-items: center !important;
  border-radius: 4px !important;
  border: 1px solid #6E6E6E !important;
  background: ${ht} !important;
  box-shadow: ${bt} !important;
  color: #181818 !important;
  line-height: 1 !important;
}

/* Code blocks */
${t} [data-component=markdown-code],
${t} [data-component=bash-output] {
  border: 1px solid #A8A8A8 !important;
  border-radius: 3px !important;
  background: #F7F8FA !important;
}

/* Unified Soft Panther Silver Buttons */
${t} :is([data-component=button-v2], [data-component=icon-button-v2])[data-variant=neutral] {
  border-radius: 4px !important;
  border: 1px solid #6E6E6E !important;
  background: ${ht} !important;
  box-shadow: ${bt} !important;
  color: #141414 !important;
  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.72) !important;
}
${t} :is([data-component=button-v2], [data-component=icon-button-v2])[data-variant=neutral]:hover:not(:disabled) {
  background: ${xA} !important;
}
${t} :is([data-component=button-v2], [data-component=icon-button-v2])[data-variant=neutral]:active:not(:disabled) {
  background: ${hA} !important;
  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.24) !important;
}

/* Primary / Submit Panther Aqua Blue Gel Pill */
${t} :is([data-component=button-v2], [data-component=icon-button-v2]):is([data-variant=contrast], [data-variant=submit]) {
  border-radius: 9999px !important;
  border: 1px solid #1E54A3 !important;
  background: ${Kt} !important;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.82) !important;
  color: #FFFFFF !important;
  text-shadow: 0 -1px 0 rgba(0, 32, 88, 0.56) !important;
}
${t} :is([data-component=button-v2], [data-component=icon-button-v2]):is([data-variant=contrast], [data-variant=submit]):hover:not(:disabled) {
  background: ${FA} !important;
}
${t} :is([data-component=button-v2], [data-component=icon-button-v2]):is([data-variant=contrast], [data-variant=submit]) [data-slot=icon-svg] {
  color: #FFFFFF !important;
}

/* Inputs & Selects */
${t} :is([data-component=text-input-v2], [data-component=textarea-v2], [data-component=select-v2]):not(.question-custom-field) {
  border-radius: 3px !important;
  border: 1px solid #6E6E6E !important;
  background: #FFFFFF !important;
  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.22), 0 1px 0 rgba(255, 255, 255, 0.62) !important;
}
${t} :is([data-component=text-input-v2], [data-component=textarea-v2], [data-component=select-v2]):not(.question-custom-field):focus-within {
  border-color: #367EE0 !important;
  outline: none !important;
  box-shadow: 0 0 0 3px rgba(72, 146, 240, 0.45), inset 0 1px 2px rgba(0, 0, 0, 0.14) !important;
}

/* Dialogs: continuous machined brushed aluminum sheet dialogs */
${t} [data-component=dialog-v2] [data-slot=dialog-container] {
  ${vt}
  border: 1px solid #5E5E5E !important;
  border-radius: 7px !important;
  box-shadow: 0 18px 42px rgba(0, 0, 0, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.80) !important;
}
${t} [data-component=dialog-v2] [data-slot=dialog-header] {
  background: transparent !important;
  border-bottom: 1px solid rgba(90, 90, 90, 0.42) !important;
  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.60) !important;
}

/* Menus, Popovers, Hovercards */
${t} [data-component=menu-v2-content],
${t} [data-component=popover-content],
${t} [data-component=hover-card-content],
${t} [data-component=theme-picker-popover] {
  background: rgba(252, 252, 252, 0.96) !important;
  border: 1px solid rgba(0, 0, 0, 0.28) !important;
  border-radius: 5px !important;
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.26), inset 0 1px 0 #FFFFFF !important;
}
${t} [data-component=menu-v2-item]:is(:hover, [data-highlighted]),
${t} [data-slot=search-list-row]:is([data-active=true], [data-selected], [aria-selected=true]) {
  background: ${jt} !important;
  color: #FFFFFF !important;
  border-radius: 2px !important;
}
${t} [data-component=menu-v2-item]:is(:hover, [data-highlighted]) ${p},
${t} [data-slot=search-list-row]:is([data-active=true], [data-selected], [aria-selected=true]) ${p} {
  color: #FFFFFF !important;
}

/* Settings & Search Dialog on real brushed aluminum */
${t} .settings-screen {
  ${vt}
  border: none !important;
  border-radius: 0 !important;
}
${t} .settings-tab-header {
  background: transparent !important;
}
${t} .settings-tab-header::before {
  display: none !important;
}
${t} [data-component=settings-list] {
  background: #FFFFFF !important;
  border: ${rt} !important;
  border-radius: 4px !important;
  box-shadow: ${vA} !important;
}
${t} [data-component=search-list] {
  --search-list-surface: #C8C8C8 !important;
}
${t} [data-component=search-list] [data-slot=search-list-header] {
  ${vt}
  color: #1A1A1A !important;
  font-weight: 600 !important;
  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.60) !important;
}
${t} [data-component=search-list] [data-slot=search-list-header]::after,
${t} [data-component=search-list] [data-slot=search-list-fade] {
  display: none !important;
}

/* Switch -> Panther brushed-aluminum recessed pill groove + concentric machined silver-pearl orb */
${t} [data-component=switch] [data-slot=switch-control] {
  box-sizing: border-box !important;
  width: 34px !important;
  height: 18px !important;
  padding: 1px !important;
  border-radius: 9999px !important;
  border: 1px solid #686B70 !important;
  background: linear-gradient(180deg, #A4A7AC 0%, #C2C5CA 44%, #D9DBDF 82%, #E8E9EC 100%) !important;
  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.34), inset 0 -1px 0 rgba(255, 255, 255, 0.56), 0 1px 0 rgba(255, 255, 255, 0.65) !important;
  overflow: visible !important;
}
${t} [data-component=switch]:hover:not([data-disabled],[data-readonly]) [data-slot=switch-control] {
  border-color: #585B60 !important;
  background: linear-gradient(180deg, #AEB1B6 0%, #CACDD2 44%, #E0E2E6 82%, #EFEFF2 100%) !important;
}
${t} [data-component=switch][data-checked] [data-slot=switch-control],
${t} [data-component=switch] [data-slot=switch-control][data-checked] {
  background: ${Kt} !important;
  border-color: #1C509B !important;
  box-shadow: inset 0 1px 2px rgba(8, 36, 94, 0.38), inset 0 -1px 1px rgba(175, 225, 255, 0.52), 0 1px 0 rgba(255, 255, 255, 0.65) !important;
}
${t} [data-component=switch][data-checked]:hover:not([data-disabled],[data-readonly]) [data-slot=switch-control] {
  background: ${FA} !important;
  border-color: #16468C !important;
}
${t} [data-component=switch] [data-slot=switch-thumb],
${t} [data-component=switch]:hover:not([data-disabled],[data-readonly]) [data-slot=switch-thumb] {
  box-sizing: border-box !important;
  width: 14px !important;
  height: 14px !important;
  border-radius: 9999px !important;
  border: 1px solid rgba(72, 76, 82, 0.56) !important;
  background: radial-gradient(ellipse 64% 38% at 50% 22%, rgba(255, 255, 255, 0.98) 0%, rgba(255, 255, 255, 0.38) 72%, rgba(255, 255, 255, 0) 100%), linear-gradient(180deg, #FFFFFF 0%, #F2F2F2 30%, #DFDFDF 66%, #CECECE 90%, #E8E8E8 100%) !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.96), inset 0 -1px 1px rgba(0, 0, 0, 0.16), 0 1px 2px rgba(0, 0, 0, 0.38) !important;
  transform: translateX(0) !important;
  transition: transform 120ms cubic-bezier(0.22, 1, 0.36, 1), border-color 120ms ease-out !important;
}
${t} [data-component=switch][data-checked] [data-slot=switch-thumb],
${t} [data-component=switch] [data-slot=switch-thumb][data-checked],
${t} [data-component=switch][data-checked]:hover:not([data-disabled],[data-readonly]) [data-slot=switch-thumb] {
  width: 14px !important;
  height: 14px !important;
  border-radius: 9999px !important;
  border: 1px solid rgba(16, 60, 130, 0.44) !important;
  background: radial-gradient(ellipse 64% 38% at 50% 22%, rgba(255, 255, 255, 1) 0%, rgba(255, 255, 255, 0.44) 72%, rgba(255, 255, 255, 0) 100%), linear-gradient(180deg, #FFFFFF 0%, #F5F7FB 30%, #E4E9F2 66%, #D4DBE6 90%, #EEF2F9 100%) !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.98), inset 0 -1px 1px rgba(14, 50, 114, 0.18), 0 1px 2px rgba(8, 34, 84, 0.44) !important;
  transform: translateX(16px) !important;
}
${t} [data-component=switch]:dir(rtl)[data-checked] [data-slot=switch-thumb],
${t} [data-component=switch]:dir(rtl)[data-checked]:hover:not([data-disabled],[data-readonly]) [data-slot=switch-thumb] {
  transform: translateX(-16px) !important;
}
${t} [data-component=switch]:not([data-readonly]) [data-slot=switch-input]:focus-visible ~ [data-slot=switch-control] {
  outline: 2px solid #4694F2 !important;
  outline-offset: 1px !important;
}

/* Full-height recessed Panther grooved silver scrollbar channel on the REAL thumbContainer (so thumb travels 100% top to bottom!) */
${t} [data-slot=session-chat-panel] [data-slot=session-timeline-visible] {
  top: 40px !important;
  bottom: 0px !important;
  left: auto !important;
  right: 1px !important;
  width: 15px !important;
  background: linear-gradient(90deg, #CFCFCF 0%, #E7E7E7 34%, #F4F4F4 74%, #E3E3E3 100%) !important;
  border-left: 1px solid #B0B0B0 !important;
  box-shadow: inset 1px 0 2px rgba(0, 0, 0, 0.14) !important;
  z-index: 31 !important;
}
${t} [data-slot=session-chat-panel] [data-slot=session-timeline-scroll] > .scroll-view__viewport {
  padding-right: 16px !important;
}
${t} ${Q}::-webkit-scrollbar {
  width: 15px !important;
  height: 15px !important;
}
${t} ${Q}::-webkit-scrollbar-track {
  background: linear-gradient(90deg, #CFCFCF 0%, #E7E7E7 34%, #F4F4F4 74%, #E3E3E3 100%) !important;
  border-left: 1px solid #B0B0B0 !important;
  box-shadow: inset 1px 0 2px rgba(0, 0, 0, 0.14) !important;
}
${t} ${Q}::-webkit-scrollbar-thumb {
  background: linear-gradient(90deg, #4393EC 0%, #B4DFFF 28%, #2278E2 54%, #7CC7FF 92%, #3C88E0 100%) !important;
  border: 1px solid #205CA8 !important;
  border-radius: 9999px !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.85), inset 0 -1px 0 rgba(12, 55, 130, 0.35) !important;
}
${t} .scroll-view__thumb {
  opacity: 0.96 !important;
  z-index: 32 !important;
}
${t} .scroll-view__thumb[data-orientation=vertical] {
  width: 14px !important;
  right: 0 !important;
  background: transparent !important;
  border-left: none !important;
  box-shadow: none !important;
}
${t} .scroll-view__thumb[data-orientation=vertical]::after {
  width: 11px !important;
  background: linear-gradient(90deg, #4393EC 0%, #B4DFFF 28%, #2278E2 54%, #7CC7FF 92%, #3C88E0 100%) !important;
  border: 1px solid #205CA8 !important;
  border-radius: 9999px !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.85), inset 0 -1px 0 rgba(12, 55, 130, 0.35) !important;
  backdrop-filter: none !important;
}
`},Bt="repeating-linear-gradient(180deg, #FFFFFF 0px, #FFFFFF 1px, #777777 1px, #777777 2px)",dt="inset 1px 1px 0 #FFFFFF, inset -1px -1px 0 #888888, inset 2px 2px 0 #EEEEEE, inset -2px -2px 0 #BBBBBB",wA="inset 1px 1px 0 #444444, inset -1px -1px 0 #888888, inset 2px 2px 0 #555555",ua="inset 1px 1px 0 #888888, inset -1px -1px 0 #FFFFFF, 0 0 0 1px #000000",xa={id:"macos9-platinum",name:"Mac OS 9 — Platinum",shortName:"Mac OS 9",era:"1999",group:"Classic Desktop",description:"Classic Apple Appearance Manager: 1px black frames, horizontal titlebar ridges, lavender scrollbars & double-ring default buttons.",aliases:["macos9","os9","os8","platinum","classic-mac","system9"],palette:{scheme:"light",grey:{50:"#FFFFFF",100:"#EEEEEE",200:"#DDDDDD",300:"#CCCCCC",400:"#AAAAAA",500:"#888888",600:"#666666",700:"#444444",800:"#333333",900:"#222222",1e3:"#111111",1100:"#000000",1200:"#000000"},bgDeep:"#CCCCCC",bgBase:"#FFFFFF",bgLayer1:"#DDDDDD",bgLayer2:"#EEEEEE",bgLayer3:"#CCCCCC",bgLayer4:"#BBBBBB",bgButtonNeutral:"#DDDDDD",bgContrast:"#666699",bgIconContrast:"#666699",bgInverse:"#000000",bgAccent:"#666699",bgCodePath:"#ECECFF",textBase:"#000000",textMuted:"#444444",textFaint:"#666666",textInverse:"#FFFFFF",textContrast:"#FFFFFF",textAccent:"#333377",textAccentHover:"#1A1A55",textCodeAccent:"#333377",textCodePath:"#333377",iconBase:"#000000",iconMuted:"#444444",iconFaint:"#777777",iconInverse:"#FFFFFF",iconContrast:"#FFFFFF",iconAccent:"#666699",iconAccentHover:"#333377",borderMuted:"#AAAAAA",borderBase:"#777777",borderStrong:"#000000",borderInverse:"#000000",borderFocus:"#666699",overlayHover:"rgba(102, 102, 153, 0.14)",overlayPressed:"rgba(102, 102, 153, 0.26)",overlayContrastHover:"rgba(255, 255, 255, 0.16)",overlayContrastPressed:"rgba(0, 0, 0, 0.24)",overlayScrim:"rgba(0, 0, 0, 0.32)",stateSuccessBg:"#E3F2E5",stateSuccessFg:"#1B5E20",stateSuccessBorder:"#4A8C4F",stateWarningBg:"#FFF6CC",stateWarningFg:"#7A4C00",stateWarningBorder:"#CC9900",stateDangerBg:"#FBE2E2",stateDangerFg:"#990000",stateDangerBorder:"#BB3333",stateInfoBg:"#E6E6FA",stateInfoFg:"#333366",stateInfoBorder:"#666699",selectionBg:"#CCCCFF",selectionFg:"#000000",elevationRaised:"0 0 0 1px #000000, inset 1px 1px 0 #FFFFFF, inset -1px -1px 0 #999999",elevationFloating:"2px 2px 0 rgba(0, 0, 0, 0.35), 0 0 0 1px #000000",elevationOverlay:"3px 3px 0 rgba(0, 0, 0, 0.42), 0 0 0 1px #000000",elevationInput:ua,elevationButtonNeutral:dt,elevationButtonContrast:`${dt}, 0 0 0 1px #DDDDDD, 0 0 0 2px #777777, 0 0 0 3px #000000`,elevationElements:"1px 1px 0 rgba(0, 0, 0, 0.25)",diff:{addBase:"#E3F4E4",addWeak:"#EFFAEF",addStrong:"#C0E4C2",delBase:"#FBE3E3",delWeak:"#FFF1F1",delStrong:"#F4BFBF",addText:"#165C1A",delText:"#991111"},syntax:{comment:"#556655",keyword:"#333399",string:"#991111",primitive:"#114488",variable:"#000000",property:"#444477",type:"#663377",constant:"#774400",operator:"#222222",punctuation:"#444444",object:"#222255",critical:"#AA0000",info:"#333377"},markdown:{heading:"#222266",link:"#2233AA",linkText:"#2233AA",code:"#663366",codeBg:"#F2F2F8",blockQuote:"#444444",emph:"#444488",strong:"#000000",hr:"#888888",listItem:"#333377",listEnum:"#666699",image:"#663377"},fonts:{sans:'"Geneva", "Helvetica", "Lucida Grande", sans-serif',title:'"Charcoal", "Chicago", "Geneva", "Helvetica", sans-serif',mono:'"Monaco", "Courier", monospace'}},preview:{chromeBg:"#DDDDDD",titlebarBg:Bt,titlebarFg:"#000000",canvasBg:"#FFFFFF",sidebarBg:"#DDDDDD",accentBg:"#666699",accentFg:"#FFFFFF",borderColor:"#000000",radius:"2px",platinumStripes:!0},buildChromeCss:t=>`
/* ===== CLASSIC MAC OS 8 / 9 — PLATINUM (1999) ===== */
${t} #root {
  background: #CCCCCC !important;
}

${t} [data-slot=session-header-drag] {
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
}

/* Titlebar: iconic 6-stripe Platinum ridges */
${t} [data-slot=titlebar-v2] {
  background:
    linear-gradient(180deg, #DDDDDD 0 5px, transparent 5px calc(100% - 5px), #DDDDDD calc(100% - 5px) 100%),
    ${Bt} !important;
  border-bottom: 1px solid #000000 !important;
  box-shadow: inset 0 1px 0 #FFFFFF, inset 0 -1px 0 #999999 !important;
  color: #000000 !important;
}
${t} [data-slot=titlebar-v2] [data-slot=titlebar-tab-item] [data-titlebar-tab] {
  background: #CCCCCC !important;
  border: 1px solid #000000 !important;
  border-radius: 3px 3px 0 0 !important;
  box-shadow: inset 1px 1px 0 #EEEEEE, inset -1px 0 0 #999999 !important;
  color: #000000 !important;
}
${t} [data-slot=titlebar-v2] [data-slot=titlebar-tab-item] [data-titlebar-tab]:is([data-active=true], [aria-current=page], [data-selected]) {
  background: #EEEEEE !important;
  box-shadow: inset 1px 1px 0 #FFFFFF, inset 0 2px 0 #666699 !important;
  font-weight: 700 !important;
}
${t} [data-slot=titlebar-tabs-fade-left],
${t} [data-slot=titlebar-tabs-fade-right] {
  display: none !important;
}

/* Sidebar: Platinum Finder panel */
${t} #vertical-tabs-sidebar,
${t} [data-slot=vertical-tabs-panel],
${t} [data-slot=vertical-tabs-mount],
${t} [data-slot=vertical-tabs-peek-surface] {
  background: #DDDDDD !important;
}
${t} [data-slot=vertical-tabs-mount] {
  padding-top: 0 !important;
  padding-inline: 0 !important;
}
${t} [data-slot=vertical-tabs-mount]::after,
${t} #review-panel::before {
  background: #000000 !important;
}
${t} [data-slot=home-panel]::before,
${t} [data-component=new-session]::before,
${t} .settings-screen::before,
${t} #review-panel::after,
${t} [data-slot=automations-header] {
  background:
    linear-gradient(180deg, #DDDDDD 0 calc(50% - 6px), transparent calc(50% - 6px) calc(50% + 6px), #DDDDDD calc(50% + 6px) 100%),
    ${Bt} !important;
  border-bottom: 1px solid #000000 !important;
  box-shadow: inset 0 1px 0 #FFFFFF, inset 0 -1px 0 #999999 !important;
}
${t} [data-slot=automations-header] > :is(div, span, h1, h2, button) {
  background: #DDDDDD !important;
  padding-inline: 6px !important;
}
${t} [data-slot=sidebar-header] {
  background:
    linear-gradient(180deg, #DDDDDD 0 calc(50% - 6px), transparent calc(50% - 6px) calc(50% + 6px), #DDDDDD calc(50% + 6px) 100%),
    ${Bt} !important;
  border-bottom: 1px solid #000000 !important;
  box-shadow: inset 0 1px 0 #FFFFFF, inset 0 -1px 0 #999999 !important;
  padding-inline: 8px !important;
}
${t} [data-slot=sidebar-header] button,
${t} [data-slot=collapsed-sidebar-toggle] button,
${t} #review-panel [data-slot=session-review-panel-toggle] button {
  width: 22px !important;
  height: 22px !important;
  background: #DDDDDD !important;
  border: 1px solid #000000 !important;
  border-radius: 2px !important;
  box-shadow: inset 1px 1px 0 #FFFFFF, inset -1px -1px 0 #888888 !important;
  color: #000000 !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab-action] {
  --tab-base: transparent !important;
  background: transparent !important;
  color: #000000 !important;
  margin-inline: 6px !important;
  width: calc(100% - 12px) !important;
  border-radius: 0 !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab-action] ${p} {
  color: #000000 !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab-action]:hover {
  background: #EEEEEE !important;
  box-shadow: inset 0 0 0 1px #888888 !important;
}
${t} [data-slot=vertical-tabs-scroll] {
  background: #FFFFFF !important;
  border: 1px solid #000000 !important;
  margin: 6px !important;
  box-shadow: inset 1px 1px 0 #999999 !important;
  padding: 4px 3px !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab] {
  --tab-base: transparent !important;
  background: transparent !important;
  border-radius: 0 !important;
  color: #000000 !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab]:hover {
  background: #ECECFF !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab]:is([data-active=true], [aria-current=page], [data-selected]),
${t} [data-titlebar-tab-slot][data-active=true] [data-titlebar-tab],
${t} [data-slot=navigation-row]:is([data-selected], [data-active=true]) [data-titlebar-tab] {
  --tab-base: #666699 !important;
  background: #666699 !important;
  color: #FFFFFF !important;
  border-radius: 0 !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab]:is([data-active=true], [aria-current=page], [data-selected]) ${p},
${t} [data-titlebar-tab-slot][data-active=true] [data-titlebar-tab] ${p},
${t} [data-slot=navigation-row]:is([data-selected], [data-active=true]) [data-titlebar-tab] ${p} {
  color: #FFFFFF !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab]:not([data-active=true]) [data-slot=tab-close] {
  background: transparent !important;
}

/* Bottom-left sidebar skin button */
${t} [data-slot=titlebar-update] {
  background: #DDDDDD !important;
  border: 1px solid #000000 !important;
  border-radius: 3px !important;
  box-shadow: ${dt} !important;
  margin-inline: 6px !important;
}
${t} [data-slot=titlebar-update] button,
${t} [data-slot=titlebar-update] [data-slot=icon-svg] {
  color: #000000 !important;
}

/* Main window panes: flush inside seamless Platinum window */
${t} [data-slot=session-chat-panel] > div:first-child:not([data-slot=session-header-drag]),
${t} #review-panel,
${t} #bottom-panel {
  border-left: none !important;
  border-right: none !important;
  background: #FFFFFF !important;
  overflow: hidden !important;
}
${t} #bottom-panel {
  border-top: 1px solid #000000 !important;
}

/* Panel tab strip: classic Mac OS 9 #DDDDDD Platinum tab bar sitting BELOW the 6-line titlebar */
${t} :is(#review-panel, #bottom-panel) .session-review-v2-tabs-bar {
  background: #DDDDDD !important;
  border-bottom: 1px solid #000000 !important;
  color: #000000 !important;
}
${t} :is(#review-panel, #bottom-panel) [data-slot=tabs-list] {
  background: transparent !important;
  border-bottom: none !important;
}
${t} #review-panel .session-review-v2-tabs-bar [data-slot=tabs-list] > .sticky button {
  width: 24px !important;
  height: 24px !important;
  background: #DDDDDD !important;
  border: 1px solid #000000 !important;
  border-radius: 2px !important;
  box-shadow: ${dt} !important;
  color: #000000 !important;
}
${t} :is(#review-panel, #bottom-panel) [data-component=tabs] [data-slot=tabs-trigger-wrapper] {
  background: #CCCCCC !important;
  border: 1px solid #000000 !important;
  border-radius: 3px 3px 0 0 !important;
  box-shadow: inset 1px 1px 0 #EEEEEE, inset -1px 0 0 #999999 !important;
  color: #000000 !important;
}
${t} :is(#review-panel, #bottom-panel) [data-component=tabs] [data-slot=tabs-trigger-wrapper]:has(> [data-selected]) {
  background: #FFFFFF !important;
  box-shadow: inset 1px 1px 0 #FFFFFF, inset 0 2px 0 #666699 !important;
  font-weight: 700 !important;
}
${t} :is(#review-panel, #bottom-panel) [data-slot=tabs-trigger-wrapper]:has(> [data-selected]) [data-slot=tabs-trigger] {
  color: #000000 !important;
}
${t} [data-component=browser-address] {
  border-radius: 0 !important;
  border: 1px solid #000000 !important;
  background: #FFFFFF !important;
  box-shadow: inset 1px 1px 0 #999999 !important;
  color: #000000 !important;
}
${t} #review-panel [data-scrollable] button[type=button].bg-v2-background-bg-layer-01 {
  border-radius: 3px !important;
  border: 1px solid #000000 !important;
  background: #DDDDDD !important;
  box-shadow: ${dt} !important;
}
${t} #review-panel [data-scrollable] button[type=button].bg-v2-background-bg-layer-01:hover {
  background: #ECECFF !important;
}
${t} [data-component=tabs] [data-slot=tabs-trigger],
${t} [data-component=tabs-v2] [data-slot=tabs-v2-trigger] {
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
}

/* Session header: authentic 6-line Mac OS 9 Platinum ridges with solid #DDDDDD cutout plates */
${t} [data-session-title] {
  padding-bottom: 0 !important;
}
${t} [data-session-title] > div {
  background:
    linear-gradient(180deg, #DDDDDD 0 calc(50% - 6px), transparent calc(50% - 6px) calc(50% + 6px), #DDDDDD calc(50% + 6px) 100%),
    ${Bt} !important;
  border-bottom: 1px solid #000000 !important;
  box-shadow: inset 0 1px 0 #FFFFFF, inset 0 -1px 0 #999999 !important;
}
${t} [data-session-title] .session-header-location,
${t} [data-session-title] .session-header-actions {
  background: #DDDDDD !important;
  padding-inline: 8px !important;
  height: 24px !important;
}
${t} [data-session-title] .session-title-rename,
${t} [data-session-title] [data-slot=session-title-child],
${t} [data-session-title] .session-header-title > button {
  background: #DDDDDD !important;
  padding-inline: 5px !important;
  color: #000000 !important;
}

/* Composer: crisp black-framed Platinum text area + #DDDDDD bottom toolbar */
${t} [data-component=composer] {
  border-radius: 0 !important;
  border: 1px solid #000000 !important;
  background: #FFFFFF !important;
  box-shadow: inset 1px 1px 0 #AAAAAA, 0 0 0 2px #DDDDDD !important;
}
${t} [data-component=composer]:focus-within {
  box-shadow: 0 0 0 2px #666699 !important;
}
${t} [data-component=composer] > div:has(> [data-slot=composer-controls]) {
  background: #DDDDDD !important;
  border-top: 1px solid #888888 !important;
  box-shadow: inset 0 1px 0 #FFFFFF !important;
}
${t} [data-component=composer] > div:has(> [data-slot=composer-controls]) button:not([data-variant=submit]):not([data-variant=contrast]) {
  border-radius: 3px !important;
  border: 1px solid #000000 !important;
  background: #DDDDDD !important;
  box-shadow: ${dt} !important;
  color: #000000 !important;
  padding-inline: 6px !important;
}

/* Inspector / Tree panel: Mac OS 9 Platinum controls & #666699 lavender selection */
${t} .sd-seg {
  border-radius: 2px !important;
  background: #CCCCCC !important;
  border: 1px solid #000000 !important;
  padding: 2px !important;
}
${t} .sd-seg-btn {
  border-radius: 1px !important;
  color: #000000 !important;
}
${t} .sd-seg-active {
  background: #EEEEEE !important;
  border: 1px solid #000000 !important;
  box-shadow: inset 1px 1px 0 #FFFFFF !important;
  color: #000000 !important;
  font-weight: 700 !important;
}
${t} .sd-filter-pill {
  border-radius: 2px !important;
  border: 1px solid #000000 !important;
  background: #DDDDDD !important;
  box-shadow: ${dt} !important;
  color: #000000 !important;
}
${t} .sd-filter-on {
  background: #CCCCFF !important;
  color: #222255 !important;
  font-weight: 700 !important;
}
${t} .sd-rowline {
  border-radius: 0 !important;
}
${t} .sd-rowline.sd-current {
  background: #666699 !important;
  color: #FFFFFF !important;
}
${t} .sd-rowline.sd-current :is(.sd-title, .sd-num, .sd-chevron, .sd-branch-badge, svg) {
  color: #FFFFFF !important;
}
${t} .sd-ctx-menu {
  border-radius: 2px !important;
  background: #DDDDDD !important;
  border: 1px solid #000000 !important;
  box-shadow: 2px 2px 0 rgba(0, 0, 0, 0.35) !important;
}

/* User message: pale Platinum card with lavender left accent (reserves solid lavender for selection) */
${t} [data-component=user-message] [data-slot=user-message-text] {
  background: #F6F6FA !important;
  border: 1px solid #888888 !important;
  border-left: 3px solid #666699 !important;
  border-radius: 2px !important;
  box-shadow: 1px 1px 0 rgba(0, 0, 0, 0.16) !important;
  color: #000000 !important;
}
${t} [data-component=session-activity-chips] button {
  border-radius: 3px !important;
  border: 1px solid #000000 !important;
  background: #DDDDDD !important;
  box-shadow: ${dt} !important;
  color: #000000 !important;
}
${t} [data-component=hover-card-content] {
  background: #FFFFEE !important;
  color: #000000 !important;
  border: 1px solid #000000 !important;
  border-radius: 4px !important;
  box-shadow: 2px 2px 0 rgba(0, 0, 0, 0.28) !important;
}

/* Code blocks */
${t} [data-component=markdown-code],
${t} [data-component=bash-output] {
  border: 1px solid #000000 !important;
  border-radius: 0 !important;
  background: #F4F4F8 !important;
}

/* Authentic Mac OS 9 Platinum Push Buttons */
${t} :is([data-component=button-v2], [data-component=icon-button-v2])[data-variant=neutral] {
  border-radius: 3px !important;
  border: 1px solid #000000 !important;
  background: #DDDDDD !important;
  box-shadow: ${dt} !important;
  color: #000000 !important;
}
${t} :is([data-component=button-v2], [data-component=icon-button-v2])[data-variant=neutral]:active:not(:disabled) {
  background: #666666 !important;
  color: #FFFFFF !important;
  box-shadow: ${wA} !important;
}

/* Default / Submit button: iconic Mac OS 9 double black default-action ring */
${t} :is([data-component=button-v2], [data-component=icon-button-v2]):is([data-variant=contrast], [data-variant=submit]) {
  border-radius: 3px !important;
  border: 1px solid #000000 !important;
  background: #DDDDDD !important;
  color: #000000 !important;
  font-weight: 700 !important;
  text-shadow: none !important;
  box-shadow: ${dt}, 0 0 0 1px #DDDDDD, 0 0 0 2px #777777, 0 0 0 3px #000000 !important;
}
${t} :is([data-component=button-v2], [data-component=icon-button-v2]):is([data-variant=contrast], [data-variant=submit]) [data-slot=icon-svg] {
  color: #000000 !important;
}
${t} :is([data-component=button-v2], [data-component=icon-button-v2]):is([data-variant=contrast], [data-variant=submit]):hover:not(:disabled) {
  background: #E8E8F4 !important;
}
${t} :is([data-component=button-v2], [data-component=icon-button-v2]):is([data-variant=contrast], [data-variant=submit]):active:not(:disabled) {
  background: #666699 !important;
  color: #FFFFFF !important;
  box-shadow: ${wA}, 0 0 0 1px #DDDDDD, 0 0 0 2px #777777, 0 0 0 3px #000000 !important;
}

/* Inputs & Selects */
${t} :is([data-component=text-input-v2], [data-component=textarea-v2], [data-component=select-v2]):not(.question-custom-field) {
  border-radius: 0 !important;
  border: 1px solid #000000 !important;
  background: #FFFFFF !important;
  box-shadow: inset 1px 1px 0 #999999 !important;
}
${t} :is([data-component=text-input-v2], [data-component=textarea-v2], [data-component=select-v2]):not(.question-custom-field):focus-within {
  box-shadow: 0 0 0 2px #666699 !important;
}

/* Platinum Dialogs */
${t} [data-component=dialog-v2] [data-slot=dialog-container] {
  border-radius: 2px !important;
  border: 1px solid #000000 !important;
  background: #DDDDDD !important;
  box-shadow: inset 1px 1px 0 #FFFFFF, inset -1px -1px 0 #999999, 3px 3px 0 rgba(0, 0, 0, 0.38) !important;
}
${t} [data-component=dialog-v2] [data-slot=dialog-header] {
  background:
    linear-gradient(180deg, #DDDDDD 0 5px, transparent 5px calc(100% - 5px), #DDDDDD calc(100% - 5px) 100%),
    ${Bt} !important;
  border-bottom: 1px solid #000000 !important;
  padding: 6px 12px !important;
}
${t} [data-component=dialog-v2] [data-slot=dialog-header] :is([data-slot=dialog-title], [data-slot=dialog-header-title]) {
  background: #DDDDDD !important;
  padding-inline: 8px !important;
  color: #000000 !important;
  font-weight: 700 !important;
}

/* Menus & Tooltips */
${t} [data-component=menu-v2-content],
${t} [data-component=popover-content],
${t} [data-component=theme-picker-popover] {
  border-radius: 0 !important;
  border: 1px solid #000000 !important;
  background: #DDDDDD !important;
  box-shadow: 2px 2px 0 rgba(0, 0, 0, 0.35), inset 1px 1px 0 #FFFFFF !important;
}
${t} [data-component=menu-v2-item]:is(:hover, [data-highlighted]),
${t} [data-slot=search-list-row]:is([data-active=true], [data-selected], [aria-selected=true]) {
  background: #666699 !important;
  color: #FFFFFF !important;
  border-radius: 0 !important;
}
${t} [data-component=menu-v2-item]:is(:hover, [data-highlighted]) ${p},
${t} [data-slot=search-list-row]:is([data-active=true], [data-selected], [aria-selected=true]) ${p} {
  color: #FFFFFF !important;
}
${t} [data-component=tooltip-v2],
${t} .toast-v2 {
  background: #FFFFCC !important;
  color: #000000 !important;
  border: 1px solid #000000 !important;
  border-radius: 4px !important;
  box-shadow: 2px 2px 0 rgba(0, 0, 0, 0.28) !important;
}

/* Settings & Search Dialog Headers */
${t} .settings-screen {
  background: #DDDDDD !important;
  border: none !important;
  border-radius: 0 !important;
}
${t} .settings-tab-header {
  background: #DDDDDD !important;
}
${t} .settings-tab-header::before {
  display: none !important;
}
${t} .settings-nav-groups [data-slot=tabs-v2-trigger-wrapper]:has(> [data-selected]) {
  background: #666699 !important;
  border-radius: 0 !important;
  color: #FFFFFF !important;
}
${t} .settings-nav-groups [data-slot=tabs-v2-trigger-wrapper]:has(> [data-selected]) ${p} {
  color: #FFFFFF !important;
}
${t} [data-component=settings-list] {
  background: #EEEEEE !important;
  border: 1px solid #777777 !important;
  border-radius: 2px !important;
  box-shadow: inset 1px 1px 0 #FFFFFF !important;
}
${t} [data-component=search-list] {
  --search-list-surface: #DDDDDD !important;
}
${t} [data-component=search-list] [data-slot=search-list-header] {
  background: #DDDDDD !important;
  color: #333366 !important;
  font-weight: 700 !important;
}
${t} [data-component=search-list] [data-slot=search-list-header]::after,
${t} [data-component=search-list] [data-slot=search-list-fade] {
  display: none !important;
}

/* Iconic Platinum Lavender-Blue Scrollbars with embossed 3-line thumb grip */
${t} ${Q}::-webkit-scrollbar {
  width: 15px !important;
  height: 15px !important;
}
${t} ${Q}::-webkit-scrollbar-track {
  background: #AAAAAA !important;
  border-left: 1px solid #000000 !important;
  box-shadow: inset 1px 0 0 #888888 !important;
}
${t} ${Q}::-webkit-scrollbar-thumb {
  background:
    linear-gradient(180deg, transparent calc(50% - 4px), #666699 calc(50% - 4px), #CCCCFF calc(50% - 3px), transparent calc(50% - 2px), #666699 calc(50% - 1px), #CCCCFF 50%, transparent calc(50% + 1px), #666699 calc(50% + 2px), #CCCCFF calc(50% + 3px), transparent calc(50% + 4px)),
    #9999CC !important;
  border: 1px solid #000000 !important;
  box-shadow: inset 1px 1px 0 #CCCCFF, inset -1px -1px 0 #666699 !important;
  border-radius: 0 !important;
}
${t} .scroll-view__thumb {
  opacity: 0.96 !important;
}
${t} .scroll-view__thumb[data-orientation=vertical] {
  width: 15px !important;
  background: #AAAAAA !important;
  border-left: 1px solid #000000 !important;
}
${t} .scroll-view__thumb[data-orientation=vertical]::after {
  width: 13px !important;
  background:
    linear-gradient(180deg, transparent calc(50% - 4px), #666699 calc(50% - 4px), #CCCCFF calc(50% - 3px), transparent calc(50% - 2px), #666699 calc(50% - 1px), #CCCCFF 50%, transparent calc(50% + 1px), #666699 calc(50% + 2px), #CCCCFF calc(50% + 3px), transparent calc(50% + 4px)),
    #9999CC !important;
  border: 1px solid #000000 !important;
  box-shadow: inset 1px 1px 0 #CCCCFF, inset -1px -1px 0 #666699 !important;
  border-radius: 0 !important;
  backdrop-filter: none !important;
}
`},P="inset 1px 1px 0 #FFFFFF, inset -1px -1px 0 #555555",$t="inset 1px 1px 0 #555555, inset -1px -1px 0 #FFFFFF",wt="inset 1px 1px 0 #555555, inset -1px -1px 0 #FFFFFF, inset 2px 2px 0 #888888",ha={id:"nextstep",name:"NeXTSTEP 3.3 — Workstation",shortName:"NeXTSTEP",era:"1994",group:"Retro Apps & Workstations",description:"Strict 4-shade NeXT grayscale (#AAAAAA, #555555, #000000, #FFFFFF), razor 1px black frames & pure black titlebars.",aliases:["next","nextstep","openstep","jobs","workstation"],palette:{scheme:"light",grey:{50:"#FFFFFF",100:"#EEEEEE",200:"#CCCCCC",300:"#AAAAAA",400:"#999999",500:"#777777",600:"#555555",700:"#444444",800:"#333333",900:"#222222",1e3:"#111111",1100:"#000000",1200:"#000000"},bgDeep:"#555555",bgBase:"#FFFFFF",bgLayer1:"#AAAAAA",bgLayer2:"#CCCCCC",bgLayer3:"#999999",bgLayer4:"#777777",bgButtonNeutral:"#AAAAAA",bgContrast:"#000000",bgIconContrast:"#000000",bgInverse:"#000000",bgAccent:"#000000",bgCodePath:"#E8E8E8",textBase:"#000000",textMuted:"#333333",textFaint:"#555555",textInverse:"#FFFFFF",textContrast:"#FFFFFF",textAccent:"#000000",textAccentHover:"#333333",textCodeAccent:"#000000",textCodePath:"#000000",iconBase:"#000000",iconMuted:"#333333",iconFaint:"#555555",iconInverse:"#FFFFFF",iconContrast:"#FFFFFF",iconAccent:"#000000",iconAccentHover:"#333333",borderMuted:"#777777",borderBase:"#555555",borderStrong:"#000000",borderInverse:"#000000",borderFocus:"#000000",overlayHover:"rgba(0, 0, 0, 0.08)",overlayPressed:"rgba(0, 0, 0, 0.18)",overlayContrastHover:"rgba(255, 255, 255, 0.16)",overlayContrastPressed:"rgba(255, 255, 255, 0.28)",overlayScrim:"rgba(0, 0, 0, 0.45)",stateSuccessBg:"#E6EFE6",stateSuccessFg:"#1B5E20",stateSuccessBorder:"#4A7A4D",stateWarningBg:"#F4EED8",stateWarningFg:"#6B4A00",stateWarningBorder:"#8A6D20",stateDangerBg:"#F4E2E2",stateDangerFg:"#8B0000",stateDangerBorder:"#A03333",stateInfoBg:"#E2E6EE",stateInfoFg:"#1A2E4D",stateInfoBorder:"#4A5E7A",selectionBg:"#000000",selectionFg:"#FFFFFF",elevationRaised:`0 0 0 1px #000000, ${P}`,elevationFloating:"0 0 0 1px #000000, 3px 3px 0 rgba(0, 0, 0, 0.35)",elevationOverlay:"0 0 0 1px #000000, 5px 5px 0 rgba(0, 0, 0, 0.42)",elevationInput:`0 0 0 1px #000000, ${wt}`,elevationButtonNeutral:`0 0 0 1px #000000, ${P}`,elevationButtonContrast:`0 0 0 1px #000000, ${P}`,elevationElements:"0 0 0 1px #000000",diff:{addBase:"#E3EFE3",addWeak:"#EEF6EE",addStrong:"#C2DEC2",delBase:"#F4E0E0",delWeak:"#FAF0F0",delStrong:"#E6BCBC",addText:"#16521A",delText:"#8C1111"},syntax:{comment:"#555555",keyword:"#000000",string:"#333333",primitive:"#1A1A1A",variable:"#000000",property:"#222222",type:"#000000",constant:"#444444",operator:"#333333",punctuation:"#555555",object:"#000000",critical:"#8B0000",info:"#1A2E4D"},markdown:{heading:"#000000",link:"#000000",linkText:"#000000",code:"#000000",codeBg:"#E6E6E6",blockQuote:"#444444",emph:"#222222",strong:"#000000",hr:"#000000",listItem:"#000000",listEnum:"#000000",image:"#333333"},fonts:{sans:'"Helvetica", "Helvetica Neue", "Arial", sans-serif',title:'"Helvetica", "Helvetica Neue", sans-serif',mono:'"Courier", "Monaco", monospace'}},preview:{chromeBg:"#555555",titlebarBg:"#000000",titlebarFg:"#FFFFFF",canvasBg:"#FFFFFF",sidebarBg:"#AAAAAA",accentBg:"#000000",accentFg:"#FFFFFF",borderColor:"#000000",radius:"0px"},buildChromeCss:t=>`
/* ===== NeXTSTEP 3.3 — INDUSTRIAL WORKSTATION (1993) ===== */
${t} #root {
  background: #555555 !important;
}

${Qt(t)}

${t} [data-slot=session-header-drag] {
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
}

/* Titlebar: iconic pure #000000 NeXT window bar */
${t} [data-slot=titlebar-v2] {
  background: #000000 !important;
  border-bottom: 1px solid #000000 !important;
  color: #FFFFFF !important;
}
${t} [data-slot=titlebar-v2] :is(button, span, [data-slot=icon-svg]) {
  color: #FFFFFF;
}
${t} [data-slot=titlebar-v2] [data-slot=titlebar-tab-item] [data-titlebar-tab] {
  background: #AAAAAA !important;
  border: 1px solid #000000 !important;
  box-shadow: ${P} !important;
  color: #000000 !important;
}
${t} [data-slot=titlebar-v2] [data-slot=titlebar-tab-item] [data-titlebar-tab] ${p} {
  color: #000000 !important;
}
${t} [data-slot=titlebar-v2] [data-slot=titlebar-tab-item] [data-titlebar-tab]:is([data-active=true], [aria-current=page], [data-selected]) {
  background: #FFFFFF !important;
  box-shadow: none !important;
  font-weight: 700 !important;
}
${t} [data-slot=titlebar-tabs-fade-left],
${t} [data-slot=titlebar-tabs-fade-right] {
  display: none !important;
}

/* Sidebar: authentic NeXT #AAAAAA light-gray Workspace Browser panel with crisp #000000 text */
${t} #vertical-tabs-sidebar,
${t} [data-slot=vertical-tabs-panel],
${t} [data-slot=vertical-tabs-mount],
${t} [data-slot=vertical-tabs-peek-surface] {
  background: #AAAAAA !important;
}
${t} [data-slot=vertical-tabs-mount] {
  padding-top: 0 !important;
  padding-inline: 0 !important;
}
${t} [data-slot=vertical-tabs-mount]::after,
${t} #review-panel::before {
  background: #000000 !important;
}
${t} [data-slot=home-panel]::before,
${t} [data-component=new-session]::before,
${t} .settings-screen::before,
${t} #review-panel::after,
${t} [data-slot=automations-header] {
  background: #000000 !important;
  border-bottom: 1px solid #000000 !important;
  color: #FFFFFF !important;
}
${t} [data-slot=automations-header] ${p} {
  color: #FFFFFF !important;
}
${t} [data-slot=sidebar-header] {
  background: #000000 !important;
  color: #FFFFFF !important;
  border-bottom: 1px solid #000000 !important;
  padding-inline: 8px !important;
}
${t} [data-slot=sidebar-header] :is(button, span, [data-slot=icon-svg]),
${t} [data-slot=collapsed-sidebar-toggle] :is(button, span, [data-slot=icon-svg]),
${t} #review-panel [data-slot=session-review-panel-toggle] :is(button, span, [data-slot=icon-svg]) {
  color: #FFFFFF !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab-action] {
  --tab-base: transparent !important;
  background: #AAAAAA !important;
  color: #000000 !important;
  border: 1px solid #000000 !important;
  box-shadow: ${P} !important;
  margin: 2px 6px !important;
  width: calc(100% - 12px) !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab-action] ${p} {
  color: #000000 !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab-action]:hover {
  background: #CCCCCC !important;
}
${t} [data-slot=vertical-tabs-scroll] {
  background: #CCCCCC !important;
  border: 1px solid #000000 !important;
  margin: 6px !important;
  box-shadow: ${wt} !important;
  padding: 4px 3px !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab] {
  --tab-base: transparent !important;
  background: transparent !important;
  color: #000000 !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab] ${p} {
  color: #000000 !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab]:hover {
  background: #DDDDDD !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab]:is([data-active=true], [aria-current=page], [data-selected]),
${t} [data-titlebar-tab-slot][data-active=true] [data-titlebar-tab],
${t} [data-slot=navigation-row]:is([data-selected], [data-active=true]) [data-titlebar-tab] {
  --tab-base: #FFFFFF !important;
  background: #FFFFFF !important;
  border-top: 1px solid #000000 !important;
  border-bottom: 1px solid #000000 !important;
  color: #000000 !important;
  font-weight: 700 !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab]:not([data-active=true]) [data-slot=tab-close] {
  background: transparent !important;
}

/* Bottom-left sidebar skin button */
${t} [data-slot=titlebar-update] {
  background: #AAAAAA !important;
  border: 1px solid #000000 !important;
  box-shadow: ${P} !important;
  margin-inline: 6px !important;
}
${t} [data-slot=titlebar-update] button,
${t} [data-slot=titlebar-update] [data-slot=icon-svg] {
  color: #000000 !important;
}

/* Main window panes: flush inside seamless NeXT workspace window */
${t} [data-slot=session-chat-panel] > div:first-child:not([data-slot=session-header-drag]),
${t} #review-panel,
${t} #bottom-panel {
  background: #FFFFFF !important;
  border-left: none !important;
  border-right: none !important;
  overflow: hidden !important;
}
${t} #bottom-panel {
  border-top: 1px solid #000000 !important;
}

/* Panel tab strip: NeXT #AAAAAA toolbar sitting BELOW the pure black titlebar */
${t} :is(#review-panel, #bottom-panel) .session-review-v2-tabs-bar {
  background: #AAAAAA !important;
  border-bottom: 1px solid #000000 !important;
  color: #000000 !important;
}
${t} :is(#review-panel, #bottom-panel) [data-slot=tabs-list] {
  background: transparent !important;
  border-bottom: none !important;
}
${t} #review-panel .session-review-v2-tabs-bar [data-slot=tabs-list] > .sticky button {
  width: 24px !important;
  height: 24px !important;
  background: #AAAAAA !important;
  border: 1px solid #000000 !important;
  box-shadow: ${P} !important;
  color: #000000 !important;
}
${t} :is(#review-panel, #bottom-panel) [data-component=tabs] [data-slot=tabs-trigger-wrapper] {
  background: #AAAAAA !important;
  border: 1px solid #000000 !important;
  box-shadow: ${P} !important;
  color: #000000 !important;
}
${t} :is(#review-panel, #bottom-panel) [data-component=tabs] [data-slot=tabs-trigger-wrapper]:has(> [data-selected]) {
  background: #FFFFFF !important;
  box-shadow: none !important;
  font-weight: 700 !important;
}
${t} :is(#review-panel, #bottom-panel) [data-slot=tabs-trigger-wrapper]:has(> [data-selected]) [data-slot=tabs-trigger] {
  color: #000000 !important;
}
${t} [data-component=browser-address] {
  background: #FFFFFF !important;
  border: 1px solid #000000 !important;
  box-shadow: ${wt} !important;
  color: #000000 !important;
}
${t} #review-panel [data-scrollable] button[type=button].bg-v2-background-bg-layer-01 {
  background: #CCCCCC !important;
  border: 1px solid #000000 !important;
  box-shadow: ${P} !important;
}
${t} #review-panel [data-scrollable] button[type=button].bg-v2-background-bg-layer-01:hover {
  background: #EEEEEE !important;
}
${t} [data-component=tabs] [data-slot=tabs-trigger],
${t} [data-component=tabs-v2] [data-slot=tabs-v2-trigger] {
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
}

/* Session header: pure #000000 NeXT caption bar */
${t} [data-session-title] {
  padding-bottom: 0 !important;
}
${t} [data-session-title] > div {
  background: #000000 !important;
  border-bottom: 1px solid #000000 !important;
  color: #FFFFFF !important;
  font-weight: 700 !important;
}
${t} [data-session-title] > div :is(button, span, [data-slot=icon-svg], a, h1, bdi) {
  color: #FFFFFF !important;
}
${t} [data-session-title] svg circle {
  stroke: #CCCCCC !important;
}
${t} a[href] {
  text-decoration: underline !important;
  text-underline-offset: 2px !important;
}
${t} [data-component=session-activity-chips] button {
  background: #AAAAAA !important;
  border: 1px solid #000000 !important;
  box-shadow: ${P} !important;
  color: #000000 !important;
}

/* Composer + NeXT #AAAAAA bottom toolbar */
${t} [data-component=composer] {
  background: #FFFFFF !important;
  border: 1px solid #000000 !important;
  box-shadow: ${wt} !important;
}
${t} [data-component=composer] > div:has(> [data-slot=composer-controls]) {
  background: #AAAAAA !important;
  border-top: 1px solid #000000 !important;
  box-shadow: inset 0 1px 0 #FFFFFF !important;
}
${t} [data-component=composer] > div:has(> [data-slot=composer-controls]) button:not([data-variant=submit]):not([data-variant=contrast]) {
  background: #AAAAAA !important;
  border: 1px solid #000000 !important;
  box-shadow: ${P} !important;
  color: #000000 !important;
  padding-inline: 6px !important;
}
${t} [data-component=composer] > div:has(> [data-slot=composer-controls]) button:not([data-variant=submit]):not([data-variant=contrast]):active {
  background: #FFFFFF !important;
  box-shadow: ${$t} !important;
}

/* Inspector / Tree panel: strict 4-shade NeXT controls & inverted #000000 selection */
${t} .sd-seg {
  background: #AAAAAA !important;
  border: 1px solid #000000 !important;
  box-shadow: ${wt} !important;
  padding: 2px !important;
}
${t} .sd-seg-btn {
  color: #000000 !important;
}
${t} .sd-seg-active {
  background: #FFFFFF !important;
  border: 1px solid #000000 !important;
  color: #000000 !important;
  font-weight: 700 !important;
}
${t} .sd-filter-pill {
  background: #AAAAAA !important;
  border: 1px solid #000000 !important;
  box-shadow: ${P} !important;
  color: #000000 !important;
}
${t} .sd-filter-on {
  background: #FFFFFF !important;
  box-shadow: ${$t} !important;
  color: #000000 !important;
  font-weight: 700 !important;
}
${t} .sd-rowline.sd-current {
  background: #000000 !important;
  color: #FFFFFF !important;
}
${t} .sd-rowline.sd-current :is(.sd-title, .sd-num, .sd-chevron, .sd-branch-badge, svg) {
  color: #FFFFFF !important;
}
${t} .sd-ctx-menu {
  background: #AAAAAA !important;
  border: 1px solid #000000 !important;
  box-shadow: ${P}, 3px 3px 0 rgba(0, 0, 0, 0.35) !important;
}

/* User message: crisp #E2E2E2 panel with 1px black outline */
${t} [data-component=user-message] [data-slot=user-message-text] {
  background: #E2E2E2 !important;
  border: 1px solid #000000 !important;
  box-shadow: ${P} !important;
  color: #000000 !important;
}

/* Code blocks */
${t} [data-component=markdown-code],
${t} [data-component=bash-output] {
  background: #F4F4F4 !important;
  border: 1px solid #000000 !important;
}
${t} [data-component=markdown-code] :is(pre, [data-slot=markdown-code-content]) {
  background: #F4F4F4 !important;
}

/* NeXT 2px White/DarkGray Bevel Buttons */
${t} :is([data-component=button-v2], [data-component=icon-button-v2])[data-variant=neutral] {
  background: #AAAAAA !important;
  border: 1px solid #000000 !important;
  box-shadow: ${P} !important;
  color: #000000 !important;
}
${t} :is([data-component=button-v2], [data-component=icon-button-v2])[data-variant=neutral]:active:not(:disabled) {
  background: #FFFFFF !important;
  box-shadow: ${$t} !important;
}
${t} :is([data-component=button-v2], [data-component=icon-button-v2]):is([data-variant=contrast], [data-variant=submit]) {
  background: #CCCCCC !important;
  border: 1px solid #000000 !important;
  box-shadow: ${P} !important;
  color: #000000 !important;
  font-weight: 700 !important;
  text-shadow: none !important;
}
${t} :is([data-component=button-v2], [data-component=icon-button-v2]):is([data-variant=contrast], [data-variant=submit]) [data-slot=icon-svg] {
  color: #000000 !important;
}
${t} :is([data-component=button-v2], [data-component=icon-button-v2]):is([data-variant=contrast], [data-variant=submit]):hover:not(:disabled) {
  background: #FFFFFF !important;
}

/* Inputs */
${t} :is([data-component=text-input-v2], [data-component=textarea-v2], [data-component=select-v2]):not(.question-custom-field) {
  background: #FFFFFF !important;
  border: 1px solid #000000 !important;
  box-shadow: ${wt} !important;
}

/* Dialogs & Menus */
${t} [data-component=dialog-v2] [data-slot=dialog-container],
${t} [data-component=menu-v2-content],
${t} [data-component=popover-content],
${t} [data-component=hover-card-content],
${t} [data-component=theme-picker-popover] {
  background: #AAAAAA !important;
  border: 1px solid #000000 !important;
  box-shadow: ${P}, 4px 4px 0 rgba(0, 0, 0, 0.35) !important;
}
${t} [data-component=dialog-v2] [data-slot=dialog-header] {
  background: #000000 !important;
  padding: 6px 10px !important;
}
${t} [data-component=dialog-v2] [data-slot=dialog-header] :is([data-slot=dialog-title], [data-slot=dialog-header-title]) {
  color: #FFFFFF !important;
  font-weight: 700 !important;
}
${t} [data-component=menu-v2-item]:is(:hover, [data-highlighted]),
${t} [data-slot=search-list-row]:is([data-active=true], [data-selected], [aria-selected=true]) {
  background: #FFFFFF !important;
  color: #000000 !important;
}

/* Settings & Search Dialog Headers */
${t} .settings-screen {
  background: #AAAAAA !important;
  border: none !important;
}
${t} .settings-tab-header {
  background: #AAAAAA !important;
}
${t} .settings-tab-header::before {
  display: none !important;
}
${t} .settings-nav-groups [data-slot=tabs-v2-trigger-wrapper]:has(> [data-selected]) {
  background: #FFFFFF !important;
  border: 1px solid #000000 !important;
  color: #000000 !important;
  font-weight: 700 !important;
}
${t} [data-component=settings-list] {
  background: #CCCCCC !important;
  border: 1px solid #000000 !important;
  box-shadow: ${wt} !important;
}
${t} [data-component=search-list] {
  --search-list-surface: #AAAAAA !important;
}
${t} [data-component=search-list] [data-slot=search-list-header] {
  background: #AAAAAA !important;
  color: #000000 !important;
  font-weight: 700 !important;
}
${t} [data-component=search-list] [data-slot=search-list-header]::after,
${t} [data-component=search-list] [data-slot=search-list-fade] {
  display: none !important;
}

/* NeXT Dark #555555 Scrollbar Wells with #AAAAAA Beveled Thumb + iconic NeXT centered circular dimple */
${t} ${Q}::-webkit-scrollbar {
  width: 16px !important;
  height: 16px !important;
}
${t} ${Q}::-webkit-scrollbar-track {
  background: #555555 !important;
  border-left: 1px solid #000000 !important;
}
${t} ${Q}::-webkit-scrollbar-thumb {
  background:
    radial-gradient(circle at center, #555555 0 2.5px, #FFFFFF 3px 4px, transparent 4.5px),
    #AAAAAA !important;
  border: 1px solid #000000 !important;
  box-shadow: ${P} !important;
  border-radius: 0 !important;
}
${t} .scroll-view__thumb {
  opacity: 0.96 !important;
}
${t} .scroll-view__thumb[data-orientation=vertical] {
  width: 16px !important;
  background: #555555 !important;
  border-left: 1px solid #000000 !important;
}
${t} .scroll-view__thumb[data-orientation=vertical]::after {
  width: 14px !important;
  background:
    radial-gradient(circle at center, #555555 0 2.5px, #FFFFFF 3px 4px, transparent 4.5px),
    #AAAAAA !important;
  border: 1px solid #000000 !important;
  box-shadow: ${P} !important;
  border-radius: 0 !important;
  backdrop-filter: none !important;
}
`},R="inset -1px -1px 0 #0A0A0A, inset 1px 1px 0 #FFFFFF, inset -2px -2px 0 #808080, inset 2px 2px 0 #DFDFDF",yt="inset -1px -1px 0 #FFFFFF, inset 1px 1px 0 #0A0A0A, inset -2px -2px 0 #DFDFDF, inset 2px 2px 0 #808080",mt="inset -1px -1px 0 #FFFFFF, inset 1px 1px 0 #808080, inset -2px -2px 0 #DFDFDF, inset 2px 2px 0 #0A0A0A",Wt="conic-gradient(#C0C0C0 90deg, #FFFFFF 90deg 180deg, #C0C0C0 180deg 270deg, #FFFFFF 270deg) 0 0 / 2px 2px",Fa={id:"win95-classic",name:"Windows 95 — Classic 3D",shortName:"Win 95",era:"1995",group:"Classic Desktop",description:"Pixel-exact #C0C0C0 double bevels, solid #000080 Navy titlebars, #008080 Teal desktop & checkered scrollbars.",aliases:["win95","95","win98","98","windows95","classic"],palette:{scheme:"light",grey:{50:"#FFFFFF",100:"#DFDFDF",200:"#C0C0C0",300:"#B0B0B0",400:"#969696",500:"#808080",600:"#606060",700:"#404040",800:"#2A2A2A",900:"#1C1C1C",1e3:"#101010",1100:"#000000",1200:"#000000"},bgDeep:"#008080",bgBase:"#FFFFFF",bgLayer1:"#C0C0C0",bgLayer2:"#DFDFDF",bgLayer3:"#B4B4B4",bgLayer4:"#9A9A9A",bgButtonNeutral:"#C0C0C0",bgContrast:"#000080",bgIconContrast:"#000080",bgInverse:"#000080",bgAccent:"#000080",bgCodePath:"#E8F4F4",textBase:"#000000",textMuted:"#3A3A3A",textFaint:"#5E5E5E",textInverse:"#FFFFFF",textContrast:"#FFFFFF",textAccent:"#000080",textAccentHover:"#0000CC",textCodeAccent:"#000080",textCodePath:"#005555",iconBase:"#000000",iconMuted:"#404040",iconFaint:"#787878",iconInverse:"#FFFFFF",iconContrast:"#FFFFFF",iconAccent:"#000080",iconAccentHover:"#008080",borderMuted:"#A0A0A0",borderBase:"#808080",borderStrong:"#0A0A0A",borderInverse:"#000080",borderFocus:"#000080",overlayHover:"rgba(0, 0, 128, 0.10)",overlayPressed:"rgba(0, 0, 128, 0.22)",overlayContrastHover:"rgba(255, 255, 255, 0.16)",overlayContrastPressed:"rgba(0, 0, 0, 0.25)",overlayScrim:"rgba(0, 0, 0, 0.36)",stateSuccessBg:"#E2F4E2",stateSuccessFg:"#006600",stateSuccessBorder:"#008000",stateWarningBg:"#FFFFD0",stateWarningFg:"#804000",stateWarningBorder:"#808000",stateDangerBg:"#FDE2E2",stateDangerFg:"#AA0000",stateDangerBorder:"#C00000",stateInfoBg:"#E0F2F2",stateInfoFg:"#005555",stateInfoBorder:"#008080",selectionBg:"#000080",selectionFg:"#FFFFFF",elevationRaised:R,elevationFloating:`${R}, 2px 2px 0 rgba(0, 0, 0, 0.30)`,elevationOverlay:`${R}, 4px 4px 0 rgba(0, 0, 0, 0.35)`,elevationInput:mt,elevationButtonNeutral:R,elevationButtonContrast:R,elevationElements:R,diff:{addBase:"#E0F4E0",addWeak:"#EFFAEF",addStrong:"#B8E6B8",delBase:"#FBE0E0",delWeak:"#FFF0F0",delStrong:"#F4B8B8",addText:"#006600",delText:"#990000"},syntax:{comment:"#008000",keyword:"#000080",string:"#800000",primitive:"#0000CC",variable:"#000000",property:"#006060",type:"#008080",constant:"#804000",operator:"#000000",punctuation:"#404040",object:"#000080",critical:"#C00000",info:"#008080"},markdown:{heading:"#000080",link:"#0000EE",linkText:"#0000EE",code:"#800000",codeBg:"#F2F2F2",blockQuote:"#404040",emph:"#006060",strong:"#000000",hr:"#808080",listItem:"#000080",listEnum:"#008080",image:"#800080"},fonts:{sans:'"Microsoft Sans Serif", "Tahoma", "Arial", sans-serif',title:'"Microsoft Sans Serif", "Tahoma", sans-serif',mono:'"Courier New", "Monaco", monospace'}},preview:{chromeBg:"#008080",titlebarBg:"#000080",titlebarFg:"#FFFFFF",canvasBg:"#FFFFFF",sidebarBg:"#C0C0C0",accentBg:"#C0C0C0",accentFg:"#000000",borderColor:"#000000",radius:"0px"},buildChromeCss:t=>`
/* ===== WINDOWS 95 CLASSIC 3D BEVEL (1995) ===== */
${t} #root {
  background: #008080 !important;
}

${Qt(t)}

${t} [data-slot=session-header-drag] {
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
}

/* Titlebar: iconic solid Win95 #000080 Navy */
${t} [data-slot=titlebar-v2] {
  background: #000080 !important;
  border-bottom: 2px solid #C0C0C0 !important;
  color: #FFFFFF !important;
}
${t} [data-slot=titlebar-v2] :is(button, span, [data-slot=icon-svg]) {
  color: #FFFFFF;
}
${t} [data-slot=titlebar-v2] [data-slot=titlebar-tab-item] [data-titlebar-tab] {
  background: #C0C0C0 !important;
  box-shadow: ${R} !important;
  color: #000000 !important;
}
${t} [data-slot=titlebar-v2] [data-slot=titlebar-tab-item] [data-titlebar-tab] ${p} {
  color: #000000 !important;
}
${t} [data-slot=titlebar-v2] [data-slot=titlebar-tab-item] [data-titlebar-tab]:is([data-active=true], [aria-current=page], [data-selected]) {
  background: ${Wt} !important;
  box-shadow: ${yt} !important;
  font-weight: 700 !important;
}
${t} [data-slot=titlebar-tabs-fade-left],
${t} [data-slot=titlebar-tabs-fade-right] {
  display: none !important;
}

/* Sidebar: authentic #C0C0C0 silver Explorer pane with pure white sunken tree well! */
${t} #vertical-tabs-sidebar,
${t} [data-slot=vertical-tabs-panel],
${t} [data-slot=vertical-tabs-mount],
${t} [data-slot=vertical-tabs-peek-surface] {
  background: #C0C0C0 !important;
}
${t} [data-slot=vertical-tabs-mount] {
  padding-top: 0 !important;
  padding-inline: 0 !important;
}
${t} [data-slot=vertical-tabs-mount]::after,
${t} #review-panel::before {
  background: #808080 !important;
}
${t} [data-slot=home-panel]::before,
${t} [data-component=new-session]::before,
${t} .settings-screen::before,
${t} #review-panel::after,
${t} [data-slot=automations-header] {
  background: #000080 !important;
  border-bottom: 2px solid #C0C0C0 !important;
  color: #FFFFFF !important;
}
${t} [data-slot=automations-header] ${p} {
  color: #FFFFFF !important;
}
${t} [data-slot=sidebar-header] {
  background: #000080 !important;
  color: #FFFFFF !important;
  border-bottom: 2px solid #C0C0C0 !important;
  padding-inline: 8px !important;
}
${t} [data-slot=sidebar-header] :is(button, span, [data-slot=icon-svg]),
${t} [data-slot=collapsed-sidebar-toggle] :is(button, span, [data-slot=icon-svg]),
${t} #review-panel [data-slot=session-review-panel-toggle] :is(button, span, [data-slot=icon-svg]) {
  color: #FFFFFF !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab-action] {
  --tab-base: transparent !important;
  background: transparent !important;
  color: #000000 !important;
  margin-inline: 6px !important;
  width: calc(100% - 12px) !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab-action] ${p} {
  color: #000000 !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab-action]:hover {
  background: #DFDFDF !important;
  box-shadow: ${R} !important;
}
${t} [data-slot=vertical-tabs-scroll] {
  background: #FFFFFF !important;
  margin: 6px !important;
  box-shadow: ${mt} !important;
  padding: 5px 4px !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab] {
  --tab-base: transparent !important;
  background: transparent !important;
  color: #000000 !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab] [data-slot=tab-title] {
  color: #000000 !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab]:hover {
  background: #E8E8F8 !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab]:is([data-active=true], [aria-current=page], [data-selected]),
${t} [data-titlebar-tab-slot][data-active=true] [data-titlebar-tab],
${t} [data-slot=navigation-row]:is([data-selected], [data-active=true]) [data-titlebar-tab] {
  --tab-base: #000080 !important;
  background: #000080 !important;
  color: #FFFFFF !important;
  outline: 1px dotted #FFFF00 !important;
  outline-offset: -1px !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab]:is([data-active=true], [aria-current=page], [data-selected]) ${p},
${t} [data-titlebar-tab-slot][data-active=true] [data-titlebar-tab] ${p},
${t} [data-slot=navigation-row]:is([data-selected], [data-active=true]) [data-titlebar-tab] ${p} {
  color: #FFFFFF !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab]:not([data-active=true]) [data-slot=tab-close] {
  background: transparent !important;
}

/* Bottom-left sidebar skin button */
${t} [data-slot=titlebar-update] {
  background: #C0C0C0 !important;
  box-shadow: ${R} !important;
  margin-inline: 6px !important;
}
${t} [data-slot=titlebar-update] button,
${t} [data-slot=titlebar-update] [data-slot=icon-svg] {
  color: #000000 !important;
}

/* Main windows: flush inside seamless Win95 application frame */
${t} [data-slot=session-chat-panel] > div:first-child:not([data-slot=session-header-drag]),
${t} #review-panel,
${t} #bottom-panel {
  background: #FFFFFF !important;
  border-left: none !important;
  border-right: none !important;
  overflow: hidden !important;
}
${t} #bottom-panel {
  border-top: 2px solid #808080 !important;
}

/* Panel tab strip: authentic Win95 #C0C0C0 folder-tab bar sitting BELOW the navy titlebar */
${t} :is(#review-panel, #bottom-panel) .session-review-v2-tabs-bar {
  background: #C0C0C0 !important;
  border-bottom: 1px solid #808080 !important;
  color: #000000 !important;
}
${t} :is(#review-panel, #bottom-panel) [data-slot=tabs-list] {
  background: transparent !important;
  border-bottom: none !important;
}
${t} #review-panel .session-review-v2-tabs-bar [data-slot=tabs-list] > .sticky button {
  width: 24px !important;
  height: 24px !important;
  background: #C0C0C0 !important;
  box-shadow: ${R} !important;
  color: #000000 !important;
}
${t} :is(#review-panel, #bottom-panel) [data-component=tabs] [data-slot=tabs-trigger-wrapper] {
  background: #C0C0C0 !important;
  box-shadow: ${R} !important;
  border: none !important;
  color: #000000 !important;
}
${t} :is(#review-panel, #bottom-panel) [data-component=tabs] [data-slot=tabs-trigger-wrapper]:has(> [data-selected]) {
  background: #FFFFFF !important;
  box-shadow: inset 1px 1px 0 #FFFFFF, inset -1px 0 0 #0A0A0A, inset 2px 2px 0 #DFDFDF, inset -2px 0 0 #808080 !important;
  font-weight: 700 !important;
}
${t} :is(#review-panel, #bottom-panel) [data-slot=tabs-trigger-wrapper]:has(> [data-selected]) [data-slot=tabs-trigger] {
  color: #000000 !important;
}
${t} [data-component=browser-address] {
  background: #FFFFFF !important;
  box-shadow: ${mt} !important;
  border: none !important;
  color: #000000 !important;
}
${t} #review-panel [data-scrollable] button[type=button].bg-v2-background-bg-layer-01 {
  background: #C0C0C0 !important;
  box-shadow: ${R} !important;
  border: none !important;
}
${t} #review-panel [data-scrollable] button[type=button].bg-v2-background-bg-layer-01:active {
  box-shadow: ${yt} !important;
}
${t} [data-component=tabs] [data-slot=tabs-trigger],
${t} [data-component=tabs-v2] [data-slot=tabs-v2-trigger] {
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
}

/* Session header: solid #000080 Win95 window caption bar */
${t} [data-session-title] {
  padding-bottom: 0 !important;
}
${t} [data-session-title] > div {
  background: #000080 !important;
  color: #FFFFFF !important;
  font-weight: 700 !important;
  border-bottom: 2px solid #C0C0C0 !important;
}
${t} [data-session-title] > div :is(button, span, [data-slot=icon-svg], a, h1, bdi) {
  color: #FFFFFF !important;
}

/* Composer: sunken Win95 multiline edit control + #C0C0C0 beveled control strip */
${t} [data-component=composer] {
  background: #FFFFFF !important;
  box-shadow: ${mt} !important;
  border: 2px solid #C0C0C0 !important;
}
${t} [data-component=composer] > div:has(> [data-slot=composer-controls]) {
  background: #C0C0C0 !important;
  border-top: 1px solid #808080 !important;
  box-shadow: inset 0 1px 0 #FFFFFF !important;
}
${t} [data-component=composer] > div:has(> [data-slot=composer-controls]) button:not([data-variant=submit]):not([data-variant=contrast]) {
  background: #C0C0C0 !important;
  box-shadow: ${R} !important;
  color: #000000 !important;
  padding-inline: 6px !important;
}
${t} [data-component=composer] > div:has(> [data-slot=composer-controls]) button:not([data-variant=submit]):not([data-variant=contrast]):active {
  box-shadow: ${yt} !important;
}

/* Inspector / Tree panel: Win95 3D buttons & solid #000080 Navy selection */
${t} .sd-seg {
  background: #C0C0C0 !important;
  box-shadow: ${mt} !important;
  padding: 2px !important;
}
${t} .sd-seg-btn {
  color: #000000 !important;
}
${t} .sd-seg-active {
  background: #C0C0C0 !important;
  box-shadow: ${R} !important;
  color: #000000 !important;
  font-weight: 700 !important;
}
${t} .sd-filter-pill {
  background: #C0C0C0 !important;
  box-shadow: ${R} !important;
  border: none !important;
  color: #000000 !important;
}
${t} .sd-filter-on {
  background: ${Wt} !important;
  box-shadow: ${yt} !important;
  color: #000080 !important;
  font-weight: 700 !important;
}
${t} .sd-rowline.sd-current {
  background: #000080 !important;
  color: #FFFFFF !important;
  outline: 1px dotted #FFFF00 !important;
  outline-offset: -1px !important;
}
${t} .sd-rowline.sd-current :is(.sd-title, .sd-num, .sd-chevron, .sd-branch-badge, svg) {
  color: #FFFFFF !important;
}
${t} .sd-ctx-menu {
  background: #C0C0C0 !important;
  box-shadow: ${R}, 2px 2px 0 rgba(0, 0, 0, 0.3) !important;
  border: none !important;
}

/* User message: classic raised silver note box + Win95 activity chips & pale yellow tooltips */
${t} [data-component=user-message] [data-slot=user-message-text] {
  background: #ECECEC !important;
  box-shadow: ${R} !important;
  color: #000000 !important;
}
${t} [data-component=session-activity-chips] button {
  background: #C0C0C0 !important;
  box-shadow: ${R} !important;
  border: none !important;
  color: #000000 !important;
}
${t} [data-component=hover-card-content] {
  background: #FFFFE1 !important;
  color: #000000 !important;
  border: 1px solid #000000 !important;
  box-shadow: 2px 2px 0 rgba(0, 0, 0, 0.28) !important;
}

/* Code blocks */
${t} [data-component=markdown-code],
${t} [data-component=bash-output] {
  background: #F5F5F5 !important;
  box-shadow: ${mt} !important;
  border: none !important;
}
${t} [data-component=markdown-code] :is(pre, [data-slot=markdown-code-content]) {
  background: #F5F5F5 !important;
}

/* Pixel-exact Win95 Buttons + 1px dotted focus rectangle */
${t} :is([data-component=button-v2], [data-component=icon-button-v2])[data-variant=neutral] {
  background: #C0C0C0 !important;
  box-shadow: ${R} !important;
  color: #000000 !important;
}
${t} :is([data-component=button-v2], [data-component=icon-button-v2])[data-variant=neutral]:active:not(:disabled) {
  box-shadow: ${yt} !important;
  transform: translate(1px, 1px);
}
${t} :is([data-component=button-v2], [data-component=icon-button-v2]):is([data-variant=contrast], [data-variant=submit]) {
  background: #C0C0C0 !important;
  color: #000000 !important;
  font-weight: 700 !important;
  text-shadow: none !important;
  border: 1px solid #000000 !important;
  box-shadow: ${R} !important;
}
${t} :is([data-component=button-v2], [data-component=icon-button-v2]):is([data-variant=contrast], [data-variant=submit]) [data-slot=icon-svg] {
  color: #000000 !important;
}
${t} :is([data-component=button-v2], [data-component=icon-button-v2]):is([data-variant=contrast], [data-variant=submit]):active:not(:disabled) {
  box-shadow: ${yt} !important;
}
${t} :is([data-component=button-v2], [data-component=icon-button-v2]):focus-visible {
  outline: 1px dotted #000000 !important;
  outline-offset: -4px !important;
}

/* Inputs & Selects */
${t} :is([data-component=text-input-v2], [data-component=textarea-v2], [data-component=select-v2]):not(.question-custom-field) {
  background: #FFFFFF !important;
  box-shadow: ${mt} !important;
}

/* Win95 Dialogs */
${t} [data-component=dialog-v2] [data-slot=dialog-container] {
  background: #C0C0C0 !important;
  box-shadow: ${R}, 4px 4px 0 rgba(0, 0, 0, 0.35) !important;
  padding: 3px !important;
}
${t} [data-component=dialog-v2] [data-slot=dialog-header] {
  background: #000080 !important;
  padding: 5px 8px !important;
}
${t} [data-component=dialog-v2] [data-slot=dialog-header] :is([data-slot=dialog-title], [data-slot=dialog-header-title]) {
  color: #FFFFFF !important;
  font-weight: 700 !important;
}
${t} [data-component=dialog-v2] [data-slot=dialog-close-button] {
  background: #C0C0C0 !important;
  color: #000000 !important;
  box-shadow: ${R} !important;
}

/* Menus, Popovers, Tooltips */
${t} [data-component=menu-v2-content],
${t} [data-component=popover-content],
${t} [data-component=theme-picker-popover] {
  background: #C0C0C0 !important;
  box-shadow: ${R} !important;
  padding: 3px !important;
}
${t} [data-component=menu-v2-item]:is(:hover, [data-highlighted]),
${t} [data-slot=search-list-row]:is([data-active=true], [data-selected], [aria-selected=true]) {
  background: #000080 !important;
  color: #FFFFFF !important;
}
${t} [data-component=menu-v2-item]:is(:hover, [data-highlighted]) ${p},
${t} [data-slot=search-list-row]:is([data-active=true], [data-selected], [aria-selected=true]) ${p} {
  color: #FFFFFF !important;
}
${t} [data-component=tooltip-v2],
${t} .toast-v2 {
  background: #FFFFE1 !important;
  color: #000000 !important;
  border: 1px solid #000000 !important;
  box-shadow: 2px 2px 0 rgba(0, 0, 0, 0.28) !important;
}

/* Settings screen on #C0C0C0 dialog sheet + Search Dialog headers */
${t} .settings-screen {
  background: #C0C0C0 !important;
  border: none !important;
  box-shadow: none !important;
}
${t} .settings-tab-header {
  background: #C0C0C0 !important;
}
${t} .settings-tab-header::before {
  display: none !important;
}
${t} .settings-nav-groups [data-slot=tabs-v2-trigger-wrapper]:has(> [data-selected]) {
  background: #000080 !important;
  color: #FFFFFF !important;
}
${t} .settings-nav-groups [data-slot=tabs-v2-trigger-wrapper]:has(> [data-selected]) ${p} {
  color: #FFFFFF !important;
}
${t} [data-component=settings-list] {
  background: #DFDFDF !important;
  box-shadow: ${mt} !important;
}
${t} [data-component=search-list] {
  --search-list-surface: #C0C0C0 !important;
}
${t} [data-component=search-list] [data-slot=search-list-header] {
  background: #C0C0C0 !important;
  color: #000080 !important;
  font-weight: 700 !important;
}
${t} [data-component=search-list] [data-slot=search-list-header]::after,
${t} [data-component=search-list] [data-slot=search-list-fade] {
  display: none !important;
}

/* Switch -> classic Win95 recessed box */
${t} [data-component=switch] [data-slot=switch-control] {
  box-sizing: border-box !important;
  width: 32px !important;
  height: 18px !important;
  padding: 2px !important;
  border: none !important;
  border-radius: 0 !important;
  background: #FFFFFF !important;
  box-shadow: ${mt} !important;
}
${t} [data-component=switch][data-checked] [data-slot=switch-control],
${t} [data-component=switch] [data-slot=switch-control][data-checked] {
  background: #008080 !important;
}
${t} [data-component=switch] [data-slot=switch-thumb],
${t} [data-component=switch]:hover:not([data-disabled],[data-readonly]) [data-slot=switch-thumb] {
  box-sizing: border-box !important;
  width: 14px !important;
  height: 14px !important;
  border-radius: 0 !important;
  background: #C0C0C0 !important;
  box-shadow: ${R} !important;
  border: none !important;
  transform: translateX(0) !important;
}
${t} [data-component=switch][data-checked] [data-slot=switch-thumb],
${t} [data-component=switch] [data-slot=switch-thumb][data-checked],
${t} [data-component=switch][data-checked]:hover:not([data-disabled],[data-readonly]) [data-slot=switch-thumb] {
  width: 14px !important;
  height: 14px !important;
  border-radius: 0 !important;
  transform: translateX(14px) !important;
}
${t} [data-component=switch]:dir(rtl)[data-checked] [data-slot=switch-thumb],
${t} [data-component=switch]:dir(rtl)[data-checked]:hover:not([data-disabled],[data-readonly]) [data-slot=switch-thumb] {
  transform: translateX(-14px) !important;
}

/* Authentic 2x2 pixel checkered Win95 Scrollbar */
${t} ${Q}::-webkit-scrollbar {
  width: 16px !important;
  height: 16px !important;
}
${t} ${Q}::-webkit-scrollbar-track {
  background: ${Wt} !important;
}
${t} ${Q}::-webkit-scrollbar-thumb {
  background: #C0C0C0 !important;
  box-shadow: ${R} !important;
  border-radius: 0 !important;
  border: none !important;
}
${t} .scroll-view__thumb {
  opacity: 0.96 !important;
}
${t} .scroll-view__thumb[data-orientation=vertical] {
  width: 16px !important;
  background: ${Wt} !important;
  border-left: 1px solid #808080 !important;
}
${t} .scroll-view__thumb[data-orientation=vertical]::after {
  width: 14px !important;
  background: #C0C0C0 !important;
  box-shadow: ${R} !important;
  border-radius: 0 !important;
  backdrop-filter: none !important;
}
`},O="inset 1px 1px 0 #56567C, inset -1px -1px 0 #0B0B14, inset 2px 2px 0 #3C3C5C, inset -2px -2px 0 #151524",lt="inset 1px 1px 0 #090910, inset -1px -1px 0 #4B4B6E, inset 2px 2px 0 #12121E",Ht="linear-gradient(180deg, #3C3C5E 0%, #272742 48%, #1C1C32 52%, #24243D 100%)",_t="repeating-linear-gradient(180deg, #F5C542 0px, #F5C542 1px, #23233A 1px, #23233A 3px)",va={id:"winamp-classic",name:"Winamp 2.91 — Classic Steel",shortName:"Winamp",era:"2003",group:"Retro Apps & Workstations",description:"Dark blue-steel metallic bevels, pitch-black playlist LCD, phosphor green accents, gold ridges & live EQ bar.",aliases:["winamp","amp","mp3","llama","skin"],palette:{scheme:"dark",grey:{50:"#F0F4FF",100:"#DCE3F2",200:"#B8C2D8",300:"#95A1BC",400:"#7884A2",500:"#5F6A88",600:"#4A5270",700:"#363A56",800:"#292942",900:"#202035",1e3:"#171728",1100:"#0D0D18",1200:"#05050A"},bgDeep:"#1B1B2E",bgBase:"#0A0C10",bgLayer1:"#23233A",bgLayer2:"#19192C",bgLayer3:"#2E2E4A",bgLayer4:"#3A3A5B",bgButtonNeutral:"#2E2E4A",bgContrast:"#00C838",bgIconContrast:"#00C838",bgInverse:"#F5C542",bgAccent:"#00D840",bgCodePath:"#0A2312",textBase:"#E8EFFC",textMuted:"#B8C4DF",textFaint:"#8E9CBD",textInverse:"#080810",textContrast:"#041408",textAccent:"#22FF55",textAccentHover:"#7AFF99",textCodeAccent:"#F5C542",textCodePath:"#22FF55",iconBase:"#D0DAF0",iconMuted:"#A2B0D0",iconFaint:"#7885A8",iconInverse:"#080810",iconContrast:"#041408",iconAccent:"#22FF55",iconAccentHover:"#F5C542",borderMuted:"#2E2E4A",borderBase:"#48486B",borderStrong:"#686896",borderInverse:"#F5C542",borderFocus:"#22FF55",overlayHover:"rgba(34, 255, 85, 0.12)",overlayPressed:"rgba(34, 255, 85, 0.22)",overlayContrastHover:"rgba(255, 255, 255, 0.22)",overlayContrastPressed:"rgba(0, 0, 0, 0.28)",overlayScrim:"rgba(4, 4, 12, 0.72)",stateSuccessBg:"#0A2412",stateSuccessFg:"#22FF55",stateSuccessBorder:"#147A30",stateWarningBg:"#2B2208",stateWarningFg:"#F5C542",stateWarningBorder:"#997618",stateDangerBg:"#2E0C10",stateDangerFg:"#FF5566",stateDangerBorder:"#9E2230",stateInfoBg:"#12223C",stateInfoFg:"#66CCFF",stateInfoBorder:"#336699",selectionBg:"#006622",selectionFg:"#22FF55",elevationRaised:O,elevationFloating:`${O}, 0 6px 18px rgba(0, 0, 0, 0.65)`,elevationOverlay:`${O}, 0 10px 28px rgba(0, 0, 0, 0.78)`,elevationInput:lt,elevationButtonNeutral:O,elevationButtonContrast:O,elevationElements:O,diff:{addBase:"#0B2413",addWeak:"#081C0E",addStrong:"#113D1E",delBase:"#2B0E14",delWeak:"#210B0F",delStrong:"#44151E",addText:"#33FF66",delText:"#FF6677"},syntax:{comment:"#6F7B99",keyword:"#F5C542",string:"#33FF66",primitive:"#66CCFF",variable:"#E4ECFA",property:"#88DDFF",type:"#FFBB44",constant:"#FF8855",operator:"#9BA7C4",punctuation:"#8490B0",object:"#DDE6FA",critical:"#FF5566",info:"#66CCFF"},markdown:{heading:"#F5C542",link:"#66CCFF",linkText:"#66CCFF",code:"#22FF55",codeBg:"#000000",blockQuote:"#9BA7C4",emph:"#F5C542",strong:"#FFFFFF",hr:"#48486B",listItem:"#22FF55",listEnum:"#F5C542",image:"#CC88FF"},fonts:{sans:'"Tahoma", "Verdana", "Arial", sans-serif',title:'"Verdana", "Tahoma", sans-serif',mono:'"Monaco", "Andale Mono", "Courier New", monospace'}},preview:{chromeBg:"#23233A",titlebarBg:Ht,titlebarFg:"#F5C542",canvasBg:"#05070A",sidebarBg:"#1D1D32",accentBg:"#00DD44",accentFg:"#001A08",borderColor:"#56567C",radius:"0px",winampBars:!0},buildChromeCss:t=>`
/* ===== WINAMP 2.x — CLASSIC DARK METALLIC SKIN (1999) ===== */
${t} #root {
  background: #1B1B2E !important;
}

${Qt(t)}

${t} [data-slot=session-header-drag] {
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
}

/* Titlebar: iconic brushed gunmetal with gold Winamp ridge accent */
${t} [data-slot=titlebar-v2] {
  background: ${Ht} !important;
  border-bottom: 1px solid #080810 !important;
  box-shadow: inset 0 1px 0 #56567C, inset 0 -2px 0 #F5C542 !important;
  color: #F5C542 !important;
}
${t} [data-slot=titlebar-v2] [data-slot=titlebar-tab-item] [data-titlebar-tab] {
  background: #23233A !important;
  box-shadow: ${O} !important;
  color: #B8C2D8 !important;
}
${t} [data-slot=titlebar-v2] [data-slot=titlebar-tab-item] [data-titlebar-tab]:is([data-active=true], [aria-current=page], [data-selected]) {
  background: #000000 !important;
  box-shadow: ${lt}, inset 0 2px 0 #22FF55 !important;
  color: #22FF55 !important;
}
${t} [data-slot=titlebar-v2] [data-slot=titlebar-tab-item] [data-titlebar-tab]:is([data-active=true], [aria-current=page], [data-selected]) ${p} {
  color: #22FF55 !important;
}
${t} [data-slot=titlebar-tabs-fade-left],
${t} [data-slot=titlebar-tabs-fade-right] {
  display: none !important;
}

/* Playlist Sidebar: recessed pitch-black playlist LCD framed in brushed gunmetal */
${t} #vertical-tabs-sidebar,
${t} [data-slot=vertical-tabs-panel],
${t} [data-slot=vertical-tabs-mount],
${t} [data-slot=vertical-tabs-peek-surface] {
  background: #23233A !important;
}
${t} [data-slot=vertical-tabs-mount] {
  padding-top: 0 !important;
  padding-inline: 0 !important;
}
${t} [data-slot=vertical-tabs-mount]::after,
${t} #review-panel::before {
  background: #48486B !important;
}
${t} [data-slot=home-panel]::before,
${t} [data-component=new-session]::before,
${t} .settings-screen::before,
${t} #review-panel::after,
${t} [data-slot=automations-header] {
  background:
    linear-gradient(180deg, #272742 0 calc(50% - 5px), transparent calc(50% - 5px) calc(50% + 5px), #1C1C32 calc(50% + 5px) 100%),
    ${_t} !important;
  border-bottom: 1px solid #080810 !important;
  box-shadow: inset 0 1px 0 #56567C !important;
  color: #F5C542 !important;
}
${t} [data-slot=automations-header] > :is(div, span, h1, h2, button) {
  background: #23233A !important;
  padding-inline: 6px !important;
  color: #F5C542 !important;
}
${t} [data-slot=sidebar-header] {
  background:
    linear-gradient(180deg, #272742 0 calc(50% - 5px), transparent calc(50% - 5px) calc(50% + 5px), #1C1C32 calc(50% + 5px) 100%),
    ${_t} !important;
  border-bottom: 1px solid #080810 !important;
  box-shadow: inset 0 1px 0 #56567C !important;
  padding-inline: 8px !important;
  color: #F5C542 !important;
}
${t} [data-slot=sidebar-header] button,
${t} [data-slot=collapsed-sidebar-toggle] button,
${t} #review-panel [data-slot=session-review-panel-toggle] button {
  background: #23233A !important;
  box-shadow: ${O} !important;
  color: #F5C542 !important;
}
${t} [data-slot=sidebar-header] :is(button, span, [data-slot=icon-svg]),
${t} [data-slot=collapsed-sidebar-toggle] :is(button, span, [data-slot=icon-svg]),
${t} #review-panel [data-slot=session-review-panel-toggle] :is(button, span, [data-slot=icon-svg]) {
  color: #F5C542 !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab-action] {
  --tab-base: transparent !important;
  background: transparent !important;
  color: #B8C2D8 !important;
  margin-inline: 6px !important;
  width: calc(100% - 12px) !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab-action]:hover {
  background: #2E2E4A !important;
  color: #F5C542 !important;
}
${t} [data-slot=vertical-tabs-scroll] {
  background: #000000 !important;
  margin: 6px !important;
  box-shadow: ${lt} !important;
  padding: 5px 4px !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab] {
  --tab-base: transparent !important;
  background: transparent !important;
  color: #00DD44 !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab] :is([data-slot=tab-title], [data-slot=icon-svg]) {
  color: #00DD44 !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab]:hover {
  background: #0B2614 !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab]:is([data-active=true], [aria-current=page], [data-selected]),
${t} [data-titlebar-tab-slot][data-active=true] [data-titlebar-tab],
${t} [data-slot=navigation-row]:is([data-selected], [data-active=true]) [data-titlebar-tab] {
  --tab-base: #132854 !important;
  background: #132854 !important;
  box-shadow: inset 3px 0 0 #22FF55, inset 0 0 0 1px #2E5296 !important;
  color: #FFFFFF !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab]:is([data-active=true], [aria-current=page], [data-selected]) ${p},
${t} [data-titlebar-tab-slot][data-active=true] [data-titlebar-tab] ${p},
${t} [data-slot=navigation-row]:is([data-selected], [data-active=true]) [data-titlebar-tab] ${p} {
  color: #FFFFFF !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab]:not([data-active=true]) [data-slot=tab-close] {
  background: transparent !important;
}

/* Bottom-left sidebar skin button */
${t} [data-slot=titlebar-update] {
  background: linear-gradient(180deg, #3A3A5A 0%, #26263E 100%) !important;
  box-shadow: ${O} !important;
  margin-inline: 6px !important;
}
${t} [data-slot=titlebar-update] button,
${t} [data-slot=titlebar-update] [data-slot=icon-svg] {
  color: #F5C542 !important;
}

/* Main window frames: flush inside seamless Winamp steel frame */
${t} [data-slot=session-chat-panel] > div:first-child:not([data-slot=session-header-drag]),
${t} #review-panel,
${t} #bottom-panel {
  background: #0A0C10 !important;
  border-left: none !important;
  border-right: none !important;
  overflow: hidden !important;
}
${t} #bottom-panel {
  border-top: 1px solid #48486B !important;
}

/* Panel tab strip: dark brushed steel Winamp tab bar sitting BELOW the 4-bar gold titlebar */
${t} :is(#review-panel, #bottom-panel) .session-review-v2-tabs-bar {
  background: ${Ht} !important;
  border-bottom: 1px solid #48486B !important;
}
${t} :is(#review-panel, #bottom-panel) .session-review-v2-tabs-bar > :not([data-slot=tabs-list]) :is(button, [data-slot=icon-svg]),
${t} :is(#review-panel, #bottom-panel) .session-review-v2-tabs-bar [data-slot=tabs-list] > .sticky :is(button, [data-slot=icon-svg]) {
  color: #F5C542 !important;
}
${t} :is(#review-panel, #bottom-panel) [data-slot=tabs-list] {
  background: transparent !important;
  border-bottom: none !important;
}
${t} #review-panel .session-review-v2-tabs-bar [data-slot=tabs-list] > .sticky button {
  width: 24px !important;
  height: 24px !important;
  background: linear-gradient(180deg, #3A3A5A 0%, #26263E 100%) !important;
  box-shadow: ${O} !important;
  color: #F5C542 !important;
}
${t} :is(#review-panel, #bottom-panel) [data-component=tabs] [data-slot=tabs-trigger-wrapper] {
  background: #23233A !important;
  box-shadow: ${O} !important;
  border: none !important;
  color: #B8C4DF !important;
}
${t} :is(#review-panel, #bottom-panel) [data-component=tabs] [data-slot=tabs-trigger-wrapper]:has(> [data-selected]) {
  background: #0A0C10 !important;
  box-shadow: inset 1px 0 0 #48486B, inset -1px 0 0 #48486B, inset 0 2px 0 #22FF55 !important;
  color: #22FF55 !important;
}
${t} :is(#review-panel, #bottom-panel) [data-component=tabs] [data-slot=tabs-trigger-wrapper]:has(> [data-selected]) ${p},
${t} :is(#review-panel, #bottom-panel) [data-slot=tabs-trigger-wrapper]:has(> [data-selected]) [data-slot=tabs-trigger] {
  color: #22FF55 !important;
}
${t} [data-component=browser-address] {
  background: #000000 !important;
  box-shadow: ${lt} !important;
  border: 1px solid #48486B !important;
  color: #22FF55 !important;
}
${t} #review-panel [data-scrollable] button[type=button].bg-v2-background-bg-layer-01 {
  background: linear-gradient(180deg, #2C2C48 0%, #1F1F35 100%) !important;
  box-shadow: ${O} !important;
  border: none !important;
}
${t} [data-component=tabs] [data-slot=tabs-trigger],
${t} [data-component=tabs-v2] [data-slot=tabs-v2-trigger] {
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
}

/* Session header: authentic 4-bar Winamp gold title ridges with steel cutout plates */
${t} [data-session-title] {
  padding-bottom: 0 !important;
}
${t} [data-session-title] > div {
  background:
    linear-gradient(180deg, #272742 0 calc(50% - 5px), transparent calc(50% - 5px) calc(50% + 5px), #1C1C32 calc(50% + 5px) 100%),
    ${_t} !important;
  border-bottom: 1px solid #080810 !important;
  box-shadow: inset 0 1px 0 #56567C !important;
}
${t} [data-session-title] .session-header-location,
${t} [data-session-title] .session-header-actions {
  background: #23233A !important;
  padding-inline: 8px !important;
  height: 24px !important;
}
${t} [data-session-title] .session-title-rename,
${t} [data-session-title] [data-slot=session-title-child],
${t} [data-session-title] .session-header-title > button {
  background: #23233A !important;
  padding-inline: 5px !important;
  color: #F5C542 !important;
}
${t} [data-session-title] > div :is(span, button, [data-slot=icon-svg], h1, bdi) {
  color: #F5C542 !important;
}

/* Composer: recessed black LCD prompt well + brushed steel toolbar */
${t} [data-component=composer] {
  background: #000000 !important;
  box-shadow: ${lt} !important;
  border: 1px solid #48486B !important;
}
${t} [data-component=composer]:focus-within {
  border-color: #22FF55 !important;
}
${t} [data-component=composer] [data-component=composer-editor]::before {
  color: #9BA8C8 !important;
}
${t} [data-component=composer] > div:has(> [data-slot=composer-controls]) {
  background: #1C1C32 !important;
  border-top: 1px solid #48486B !important;
}
${t} [data-component=composer] > div:has(> [data-slot=composer-controls]) button:not([data-variant=submit]):not([data-variant=contrast]) {
  background: linear-gradient(180deg, #3A3A5A 0%, #26263E 100%) !important;
  box-shadow: ${O} !important;
  color: #E8EFFC !important;
  padding-inline: 6px !important;
}
${t} [data-component=composer] > div:has(> [data-slot=composer-controls]) button:not([data-variant=submit]):not([data-variant=contrast]) ${p} {
  color: #E8EFFC !important;
}
${t} [data-component=composer] > div:has(> [data-slot=composer-controls]) button:not([data-variant=submit]):not([data-variant=contrast]):hover,
${t} [data-component=composer] > div:has(> [data-slot=composer-controls]) button:not([data-variant=submit]):not([data-variant=contrast]):hover ${p} {
  color: #F5C542 !important;
}

/* Inspector / Tree panel: Winamp metallic controls & high-contrast playlist selection */
${t} .sd-seg {
  background: #0E0E1A !important;
  box-shadow: ${lt} !important;
  padding: 2px !important;
}
${t} .sd-seg-btn {
  color: #B8C4DF !important;
}
${t} .sd-seg-active {
  background: linear-gradient(180deg, #3A3A5A 0%, #26263E 100%) !important;
  box-shadow: ${O} !important;
  color: #F5C542 !important;
  font-weight: 700 !important;
}
${t} .sd-filter-pill {
  background: linear-gradient(180deg, #3A3A5A 0%, #26263E 100%) !important;
  box-shadow: ${O} !important;
  border: none !important;
  color: #DCE6FA !important;
}
${t} .sd-filter-on {
  background: #0A2412 !important;
  box-shadow: ${lt}, inset 0 0 0 1px #22FF55 !important;
  color: #22FF55 !important;
}
${t} .sd-rowline.sd-current {
  background: #132854 !important;
  box-shadow: inset 3px 0 0 #22FF55 !important;
  color: #FFFFFF !important;
}
${t} .sd-rowline.sd-current :is(.sd-title, .sd-num, .sd-chevron, .sd-branch-badge, svg) {
  color: #FFFFFF !important;
}
${t} .sd-footer-live,
${t} .sd-branch-running {
  color: #22FF55 !important;
}
${t} .sd-branch-badge,
${t} .sd-num {
  color: #A8B6D6 !important;
}
${t} .sd-ctx-menu {
  background: #23233A !important;
  box-shadow: ${O}, 0 8px 20px rgba(0, 0, 0, 0.72) !important;
  border: none !important;
}

/* User message: dark steel card with phosphor green left bar */
${t} [data-component=user-message] [data-slot=user-message-text] {
  background: #141826 !important;
  border: 1px solid #48486B !important;
  border-left: 3px solid #22FF55 !important;
  color: #E4ECFA !important;
}

/* Code blocks: pitch-black LCD display */
${t} [data-component=markdown-code],
${t} [data-component=bash-output] {
  background: #000000 !important;
  box-shadow: ${lt} !important;
  border: 1px solid #3A3A5B !important;
}

/* Metallic Steel Beveled Buttons */
${t} :is([data-component=button-v2], [data-component=icon-button-v2])[data-variant=neutral] {
  background: linear-gradient(180deg, #3A3A5A 0%, #26263E 100%) !important;
  box-shadow: ${O} !important;
  color: #DCE3F2 !important;
}
${t} :is([data-component=button-v2], [data-component=icon-button-v2])[data-variant=neutral]:hover:not(:disabled) {
  background: linear-gradient(180deg, #48486F 0%, #30304F 100%) !important;
  color: #F5C542 !important;
}
${t} :is([data-component=button-v2], [data-component=icon-button-v2]):is([data-variant=contrast], [data-variant=submit]) {
  background: linear-gradient(180deg, #22E855 0%, #00A830 100%) !important;
  box-shadow: inset 1px 1px 0 #99FFBB, inset -1px -1px 0 #004411 !important;
  color: #031508 !important;
  font-weight: 700 !important;
  text-shadow: none !important;
}
${t} :is([data-component=button-v2], [data-component=icon-button-v2]):is([data-variant=contrast], [data-variant=submit]) [data-slot=icon-svg] {
  color: #031508 !important;
}

/* Inputs */
${t} :is([data-component=text-input-v2], [data-component=textarea-v2], [data-component=select-v2]):not(.question-custom-field) {
  background: #000000 !important;
  box-shadow: ${lt} !important;
  color: #22FF55 !important;
}

/* Dialogs & Menus */
${t} [data-component=dialog-v2] [data-slot=dialog-container],
${t} [data-component=menu-v2-content],
${t} [data-component=popover-content],
${t} [data-component=hover-card-content],
${t} [data-component=theme-picker-popover] {
  background: #23233A !important;
  box-shadow: ${O}, 0 10px 24px rgba(0, 0, 0, 0.72) !important;
}
${t} [data-component=session-activity-chips] button {
  background: linear-gradient(180deg, #3A3A5A 0%, #26263E 100%) !important;
  box-shadow: ${O} !important;
  border: none !important;
  color: #F5C542 !important;
}
${t} [data-component=dialog-v2] [data-slot=dialog-header] {
  background: ${Ht} !important;
  border-bottom: 2px solid #F5C542 !important;
}
${t} [data-component=dialog-v2] [data-slot=dialog-header] :is([data-slot=dialog-title], [data-slot=dialog-header-title]) {
  color: #F5C542 !important;
  text-transform: uppercase;
  letter-spacing: 0.06em !important;
}
${t} [data-component=menu-v2-item]:is(:hover, [data-highlighted]),
${t} [data-slot=search-list-row]:is([data-active=true], [data-selected], [aria-selected=true]) {
  background: #0000AA !important;
  color: #FFFFFF !important;
}
${t} [data-component=menu-v2-item]:is(:hover, [data-highlighted]) ${p},
${t} [data-slot=search-list-row]:is([data-active=true], [data-selected], [aria-selected=true]) ${p} {
  color: #FFFFFF !important;
}

/* Settings & Search Dialog Headers */
${t} .settings-screen {
  background: #1B1B2E !important;
  border: none !important;
  box-shadow: none !important;
}
${t} .settings-tab-header {
  background: #1B1B2E !important;
}
${t} .settings-tab-header::before {
  display: none !important;
}
${t} .settings-nav-groups [data-slot=tabs-v2-trigger-wrapper]:has(> [data-selected]) {
  background: #0000AA !important;
  color: #FFFFFF !important;
}
${t} .settings-nav-groups [data-slot=tabs-v2-trigger-wrapper]:has(> [data-selected]) ${p} {
  color: #FFFFFF !important;
}
${t} [data-component=settings-list] {
  background: #171728 !important;
  box-shadow: ${lt} !important;
  border: 1px solid #3A3A5B !important;
}
${t} [data-component=search-list] {
  --search-list-surface: #23233A !important;
}
${t} [data-component=search-list] [data-slot=search-list-header] {
  background: #23233A !important;
  color: #F5C542 !important;
  font-weight: 700 !important;
}
${t} [data-component=search-list] [data-slot=search-list-header]::after,
${t} [data-component=search-list] [data-slot=search-list-fade] {
  display: none !important;
}

/* Winamp Scrollbars — high-visibility metallic steel thumb with gold grip accent */
${t} ${Q}::-webkit-scrollbar {
  width: 14px !important;
  height: 14px !important;
}
${t} ${Q}::-webkit-scrollbar-track {
  background: #06060C !important;
  border-left: 1px solid #48486B !important;
}
${t} ${Q}::-webkit-scrollbar-thumb {
  background:
    linear-gradient(180deg, transparent calc(50% - 3px), #F5C542 calc(50% - 3px), transparent calc(50% - 2px), #F5C542 50%, transparent calc(50% + 1px), #F5C542 calc(50% + 2px), transparent calc(50% + 3px)),
    linear-gradient(90deg, #626296 0%, #444470 55%, #2E2E4E 100%) !important;
  box-shadow: inset 1px 1px 0 #8E8EC4, inset -1px -1px 0 #121222 !important;
  border-radius: 0 !important;
  border: none !important;
}
${t} .scroll-view__thumb {
  opacity: 0.96 !important;
}
${t} .scroll-view__thumb[data-orientation=vertical] {
  width: 14px !important;
  background: #06060C !important;
  border-left: 1px solid #48486B !important;
}
${t} .scroll-view__thumb[data-orientation=vertical]::after {
  width: 12px !important;
  background:
    linear-gradient(180deg, transparent calc(50% - 3px), #F5C542 calc(50% - 3px), transparent calc(50% - 2px), #F5C542 50%, transparent calc(50% + 1px), #F5C542 calc(50% + 2px), transparent calc(50% + 3px)),
    linear-gradient(90deg, #626296 0%, #444470 55%, #2E2E4E 100%) !important;
  box-shadow: inset 1px 1px 0 #8E8EC4, inset -1px -1px 0 #121222 !important;
  border-radius: 0 !important;
  backdrop-filter: none !important;
}
`},Dt="linear-gradient(180deg, #0997FF 0%, #0053EE 8%, #0050EE 40%, #0066FF 88%, #0066FF 93%, #005BFF 95%, #003DD7 96%, #003DD7 100%)",Ft="linear-gradient(180deg, #FFFFFF 0%, #F4F3EE 45%, #ECE9D8 86%, #D6D0C0 100%)",It="inset -1px 1px 0 #FFF0CF, inset 1px 2px 0 #FDD889, inset -2px 2px 0 #FBC761, inset 2px -2px 0 #E59700",fA="inset -1px 1px 0 #CEE7FF, inset 1px 2px 0 #98B8EA, inset -2px 2px 0 #BCD4F6, inset 2px -2px 0 #6982EE",wa="linear-gradient(180deg, #D5D1C5 0%, #E5E2D7 16%, #ECE9D8 88%, #F6F4EC 100%)",fa={id:"xp-luna",name:"Windows XP — Luna Blue",shortName:"Win XP",era:"2001",group:"Classic Desktop",description:"Authentic Luna blue glossy titlebars, warm #ECE9D8 chrome, orange-glow buttons & orange-topped tabs.",aliases:["xp","winxp","windows-xp","luna"],palette:{scheme:"light",grey:{50:"#FFFFFF",100:"#F7F5EE",200:"#ECE9D8",300:"#DFDBC9",400:"#ACA899",500:"#8B8778",600:"#6B685E",700:"#4A4842",800:"#33322E",900:"#22211E",1e3:"#141412",1100:"#000000",1200:"#000000"},bgDeep:"#ECE9D8",bgBase:"#FFFFFF",bgLayer1:"#F5F4EA",bgLayer2:"#ECE9D8",bgLayer3:"#DFDBC9",bgLayer4:"#CEC9B4",bgButtonNeutral:"#F3F2EC",bgContrast:"#0054E3",bgIconContrast:"#0054E3",bgInverse:"#003C74",bgAccent:"#316AC5",bgCodePath:"#E5EEFB",textBase:"#000000",textMuted:"#4B4A45",textFaint:"#757268",textInverse:"#FFFFFF",textContrast:"#FFFFFF",textAccent:"#003C74",textAccentHover:"#0054E3",textCodeAccent:"#003C74",textCodePath:"#003C74",iconBase:"#003C74",iconMuted:"#55544E",iconFaint:"#807D72",iconInverse:"#FFFFFF",iconContrast:"#FFFFFF",iconAccent:"#0054E3",iconAccentHover:"#2268F0",borderMuted:"#D0CBB8",borderBase:"#919B9C",borderStrong:"#003C74",borderInverse:"#003C74",borderFocus:"#316AC5",overlayHover:"rgba(49, 106, 197, 0.13)",overlayPressed:"rgba(49, 106, 197, 0.24)",overlayContrastHover:"rgba(255, 255, 255, 0.18)",overlayContrastPressed:"rgba(0, 20, 80, 0.22)",overlayScrim:"rgba(0, 20, 64, 0.35)",stateSuccessBg:"#E6F4E2",stateSuccessFg:"#1F6E1F",stateSuccessBorder:"#6DB86D",stateWarningBg:"#FFF8DC",stateWarningFg:"#8A5300",stateWarningBorder:"#E68B2C",stateDangerBg:"#FCE5E5",stateDangerFg:"#A80000",stateDangerBorder:"#D96666",stateInfoBg:"#E6F0FD",stateInfoFg:"#003C74",stateInfoBorder:"#7F9DB9",selectionBg:"#316AC5",selectionFg:"#FFFFFF",elevationRaised:"0 0 0 1px #7F9DB9, inset 0 1px 0 #FFFFFF",elevationFloating:"2px 2px 3px rgba(0, 0, 0, 0.26), 0 0 0 1px #ACA899",elevationOverlay:"0 6px 18px rgba(0, 19, 140, 0.32), 0 0 0 1px #00138C",elevationInput:"inset 0 0 0 1px #7F9DB9",elevationButtonNeutral:"inset 0 0 0 1px #003C74, inset 0 -1px 2px rgba(0, 0, 0, 0.10)",elevationButtonContrast:`inset 0 0 0 1px #003C74, ${fA}`,elevationElements:"0 1px 0 rgba(0, 0, 0, 0.18)",diff:{addBase:"#E3F6DF",addWeak:"#EFFAED",addStrong:"#C3E8BC",delBase:"#FDE5E5",delWeak:"#FFF1F1",delStrong:"#F7C3C3",addText:"#166116",delText:"#9E1212"},syntax:{comment:"#008000",keyword:"#0000FF",string:"#A31515",primitive:"#0000CC",variable:"#000000",property:"#003C74",type:"#2B91AF",constant:"#795E26",operator:"#333333",punctuation:"#444444",object:"#001080",critical:"#C00000",info:"#0054E3"},markdown:{heading:"#003399",link:"#0054E3",linkText:"#003C74",code:"#8B0000",codeBg:"#F4F2E8",blockQuote:"#555248",emph:"#003C74",strong:"#000000",hr:"#ACA899",listItem:"#0054E3",listEnum:"#003C74",image:"#7B3A96"},fonts:{sans:'"Tahoma", "Microsoft Sans Serif", "Verdana", sans-serif',title:'"Trebuchet MS", "Tahoma", sans-serif',mono:'"Monaco", "Courier New", monospace'}},preview:{chromeBg:"#ECE9D8",titlebarBg:Dt,titlebarFg:"#FFFFFF",canvasBg:"#FFFFFF",sidebarBg:"#D6DFF7",accentBg:"linear-gradient(180deg, #5BB65B 0%, #3A963A 55%, #246E24 100%)",accentFg:"#FFFFFF",borderColor:"#003C74",radius:"4px"},buildChromeCss:t=>`
/* ===== WINDOWS XP LUNA BLUE (2001) ===== */
${t} #root {
  background: #ECE9D8 !important;
}

/* Keep invisible drag overlay strictly transparent */
${t} [data-slot=session-header-drag] {
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
}

/* Top titlebar: exact XP Luna Blue glossy caption */
${t} [data-slot=titlebar-v2] {
  background: ${Dt} !important;
  border-bottom: 1px solid #00138C !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.35) !important;
  color: #FFFFFF !important;
}
${t} [data-slot=titlebar-v2] :is(button, a, span, [data-slot=icon-svg]) {
  color: #FFFFFF;
}
${t} [data-slot=titlebar-v2] [data-slot=titlebar-tab-item] [data-titlebar-tab] {
  background: linear-gradient(180deg, #3C81F3 0%, #245EDC 100%) !important;
  border: 1px solid #0B3AA0 !important;
  border-radius: 3px !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.3) !important;
  color: #FFFFFF !important;
}
${t} [data-slot=titlebar-v2] [data-slot=titlebar-tab-item] [data-titlebar-tab]:is([data-active=true], [aria-current=page], [data-selected]) {
  background: linear-gradient(180deg, #FFFFFF 0%, #F3F2EC 100%) !important;
  border: 1px solid #00138C !important;
  box-shadow: inset 0 2px 0 #E68B2C, inset 0 3px 0 #FFC73C !important;
  color: #000000 !important;
}
${t} [data-slot=titlebar-v2] [data-slot=titlebar-tab-item] [data-titlebar-tab]:is([data-active=true], [aria-current=page], [data-selected]) ${p} {
  color: #000000 !important;
}
${t} [data-slot=titlebar-tabs-fade-left],
${t} [data-slot=titlebar-tabs-fade-right] {
  display: none !important;
}

/* Sidebar: authentic Windows XP Explorer Luna Blue Task Pane */
${t} #vertical-tabs-sidebar,
${t} [data-slot=vertical-tabs-panel],
${t} [data-slot=vertical-tabs-mount],
${t} [data-slot=vertical-tabs-peek-surface] {
  background: linear-gradient(180deg, #D9E4FA 0%, #C6D6F7 55%, #BCCEF5 100%) !important;
}
${t} [data-slot=vertical-tabs-mount] {
  padding-top: 0 !important;
  padding-inline: 0 !important;
}
${t} [data-slot=vertical-tabs-mount]::after,
${t} #review-panel::before {
  background: #7F9DB9 !important;
}
${t} [data-slot=home-panel]::before,
${t} [data-component=new-session]::before,
${t} .settings-screen::before,
${t} #review-panel::after,
${t} [data-slot=automations-header] {
  background: ${Dt} !important;
  border-bottom: 1px solid #00138C !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.35) !important;
  color: #FFFFFF !important;
}
${t} [data-slot=automations-header] ${p} {
  color: #FFFFFF !important;
}
${t} [data-slot=sidebar-header] {
  background: ${Dt} !important;
  border-bottom: 1px solid #00138C !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.35) !important;
  padding-inline: 8px !important;
  color: #FFFFFF !important;
}
${t} [data-slot=sidebar-header] :is(button, span, [data-slot=icon-svg]),
${t} [data-slot=collapsed-sidebar-toggle] :is(button, span, [data-slot=icon-svg]),
${t} #review-panel [data-slot=session-review-panel-toggle] :is(button, span, [data-slot=icon-svg]) {
  color: #FFFFFF !important;
}
${t} #review-panel [data-slot=session-review-panel-toggle] button:hover {
  background: rgba(255, 255, 255, 0.22) !important;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.45) !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab-action] {
  --tab-base: transparent !important;
  background: transparent !important;
  color: #0C2A6E !important;
  border-radius: 3px !important;
  margin-inline: 6px !important;
  width: calc(100% - 12px) !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab-action] ${p} {
  color: #0C2A6E !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab-action]:hover {
  background: rgba(255, 255, 255, 0.65) !important;
  box-shadow: inset 0 0 0 1px #8FB0E8 !important;
}
${t} [data-slot=vertical-tabs-scroll] {
  background: #F4F7FE !important;
  border: 1px solid #8DA8DC !important;
  border-radius: 4px !important;
  margin: 6px !important;
  padding: 4px 3px !important;
  box-shadow: inset 0 1px 0 #FFFFFF !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab] {
  --tab-base: transparent !important;
  background: transparent !important;
  border-radius: 3px !important;
  border: 1px solid transparent !important;
  color: #102552 !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab]:hover {
  background: #E2ECFD !important;
  border-color: #93B4E7 !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab]:is([data-active=true], [aria-current=page], [data-selected]),
${t} [data-titlebar-tab-slot][data-active=true] [data-titlebar-tab],
${t} [data-slot=navigation-row]:is([data-selected], [data-active=true]) [data-titlebar-tab] {
  --tab-base: #316AC5 !important;
  background: linear-gradient(180deg, #3D7BE0 0%, #316AC5 100%) !important;
  border: 1px solid #003C74 !important;
  color: #FFFFFF !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab]:is([data-active=true], [aria-current=page], [data-selected]) ${p},
${t} [data-titlebar-tab-slot][data-active=true] [data-titlebar-tab] ${p},
${t} [data-slot=navigation-row]:is([data-selected], [data-active=true]) [data-titlebar-tab] ${p} {
  color: #FFFFFF !important;
}
${t} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab]:not([data-active=true]) [data-slot=tab-close] {
  background: transparent !important;
}

/* Bottom-left sidebar skin button */
${t} [data-slot=titlebar-update] {
  background: ${Ft} !important;
  border: 1px solid #003C74 !important;
  border-radius: 4px !important;
  box-shadow: inset 0 -1px 2px rgba(0, 0, 0, 0.1) !important;
  margin-inline: 6px !important;
}
${t} [data-slot=titlebar-update] button,
${t} [data-slot=titlebar-update] [data-slot=icon-svg] {
  color: #003C74 !important;
}

/* Main window panels: flush inside seamless XP window frame */
${t} [data-slot=session-chat-panel] > div:first-child:not([data-slot=session-header-drag]),
${t} #review-panel,
${t} #bottom-panel {
  border-left: none !important;
  border-right: none !important;
  background: #FFFFFF !important;
  overflow: hidden !important;
}
${t} #bottom-panel {
  border-top: 1px solid #7F9DB9 !important;
}

/* Right & bottom panel tab bars: authentic XP beige #ECE9D8 tab strip sitting BELOW the blue titlebar */
${t} :is(#review-panel, #bottom-panel) .session-review-v2-tabs-bar {
  background: linear-gradient(180deg, #F8F7F2 0%, #ECE9D8 100%) !important;
  border-bottom: 1px solid #919B9C !important;
  color: #000000 !important;
}
${t} :is(#review-panel, #bottom-panel) [data-slot=tabs-list] {
  background: transparent !important;
  border-bottom: none !important;
}
${t} #review-panel .session-review-v2-tabs-bar [data-slot=tabs-list] > .sticky button {
  width: 24px !important;
  height: 24px !important;
  border-radius: 3px !important;
  border: 1px solid #919B9C !important;
  background: ${Ft} !important;
  color: #003C74 !important;
}
${t} #review-panel .session-review-v2-tabs-bar [data-slot=tabs-list] > .sticky button:hover {
  box-shadow: ${It} !important;
}
${t} :is(#review-panel, #bottom-panel) [data-slot=tabs-trigger-wrapper]:has(> [data-selected]) [data-slot=tabs-trigger] {
  color: #000000 !important;
}
${t} [data-component=browser-address] {
  border-radius: 2px !important;
  border: 1px solid #7F9DB9 !important;
  background: #FFFFFF !important;
  box-shadow: inset 1px 1px 1px rgba(0, 40, 100, 0.08) !important;
  color: #000000 !important;
}
${t} [data-component=browser-address]:focus-within {
  border-color: #0054E3 !important;
  box-shadow: 0 0 0 1px #7EB4EA !important;
}
${t} #review-panel [data-scrollable] button[type=button].bg-v2-background-bg-layer-01 {
  border-radius: 3px !important;
  border: 1px solid #7F9DB9 !important;
  background: ${Ft} !important;
  box-shadow: inset 0 -1px 2px rgba(0, 0, 0, 0.06) !important;
}
${t} #review-panel [data-scrollable] button[type=button].bg-v2-background-bg-layer-01:hover {
  box-shadow: ${It} !important;
}

/* Session header: iconic Luna Blue active window caption bar */
${t} [data-session-title] {
  padding-bottom: 0 !important;
}
${t} [data-session-title] > div {
  background: ${Dt} !important;
  border-bottom: 1px solid #00138C !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.35) !important;
  color: #FFFFFF !important;
  font-family: var(--retro-font-title) !important;
  text-shadow: 1px 1px 0 #0F1089 !important;
}
${t} [data-session-title] > div :is(button, span, [data-slot=icon-svg], a, h1, bdi) {
  color: #FFFFFF !important;
}
${t} [data-session-title] > div [data-component=icon-button-v2]:hover,
${t} [data-session-title] > div [data-component=button-v2]:hover {
  background: rgba(255, 255, 255, 0.22) !important;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.45) !important;
}

/* Composer: crisp XP white textbox with Luna steel-blue border & warm XP bottom toolbar */
${t} [data-component=composer] {
  border-radius: 3px !important;
  border: 1px solid #7F9DB9 !important;
  background: #FFFFFF !important;
  box-shadow: inset 1px 1px 2px rgba(0, 40, 100, 0.08) !important;
}
${t} [data-component=composer]:focus-within {
  border-color: #0054E3 !important;
  box-shadow: 0 0 0 1px #7EB4EA, inset 1px 1px 2px rgba(0, 40, 100, 0.08) !important;
}
${t} [data-component=composer] > div:has(> [data-slot=composer-controls]) {
  background: linear-gradient(180deg, #F8F7F2 0%, #ECE9D8 100%) !important;
  border-top: 1px solid #D0CEBF !important;
}
${t} [data-component=composer] > div:has(> [data-slot=composer-controls]) button:not([data-variant=submit]):not([data-variant=contrast]) {
  border-radius: 3px !important;
  border: 1px solid #B5B2A0 !important;
  background: ${Ft} !important;
  color: #000000 !important;
  padding-inline: 6px !important;
}
${t} [data-component=composer] > div:has(> [data-slot=composer-controls]) button:not([data-variant=submit]):not([data-variant=contrast]):hover {
  border-color: #003C74 !important;
  box-shadow: ${It} !important;
}

/* Inspector / Tree panel: XP Explorer controls & Luna blue selection */
${t} .sd-seg {
  border-radius: 3px !important;
  background: #E2DFCE !important;
  border: 1px solid #919B9C !important;
  padding: 2px !important;
}
${t} .sd-seg-btn {
  border-radius: 2px !important;
  color: #2B2A26 !important;
}
${t} .sd-seg-active {
  background: ${Ft} !important;
  border: 1px solid #003C74 !important;
  color: #000000 !important;
  font-weight: 600 !important;
  box-shadow: none !important;
}
${t} .sd-filter-pill {
  border-radius: 3px !important;
  border: 1px solid #7F9DB9 !important;
  background: ${Ft} !important;
  color: #000000 !important;
}
${t} .sd-filter-on {
  border-color: #003C74 !important;
  background: #DCE8FA !important;
  color: #003C74 !important;
}
${t} .sd-rowline {
  border-radius: 2px !important;
}
${t} .sd-rowline.sd-current {
  background: linear-gradient(180deg, #3D7BE0 0%, #316AC5 100%) !important;
  color: #FFFFFF !important;
}
${t} .sd-rowline.sd-current :is(.sd-title, .sd-num, .sd-chevron, .sd-branch-badge, svg) {
  color: #FFFFFF !important;
}
${t} .sd-ctx-menu {
  border-radius: 2px !important;
  background: #FFFFFF !important;
  border: 1px solid #ACA899 !important;
  box-shadow: 2px 2px 4px rgba(0, 0, 0, 0.24) !important;
}

/* User message bubble: crisp XP Luna Blue message panel (reserves #FFFFE1 strictly for tooltips) */
${t} [data-component=user-message] [data-slot=user-message-text] {
  background: linear-gradient(180deg, #F0F6FF 0%, #DFEBFE 100%) !important;
  border: 1px solid #8FB2E6 !important;
  border-radius: 5px !important;
  color: #000000 !important;
  box-shadow: 0 1px 2px rgba(0, 35, 100, 0.10), inset 0 1px 0 #FFFFFF !important;
}
${t} [data-component=session-activity-chips] button {
  border-radius: 3px !important;
  border: 1px solid #7F9DB9 !important;
  background: ${Ft} !important;
  color: #003C74 !important;
  box-shadow: inset 0 -1px 1px rgba(0, 0, 0, 0.06) !important;
}

/* Code blocks & tool outputs */
${t} [data-component=markdown-code],
${t} [data-component=bash-output] {
  border: 1px solid #7F9DB9 !important;
  border-radius: 2px !important;
  background: #FAF9F4 !important;
}

/* XP Push Buttons — authentic blue border & orange hover glow */
${t} :is([data-component=button-v2], [data-component=icon-button-v2])[data-variant=neutral] {
  border-radius: 3px !important;
  border: 1px solid #003C74 !important;
  background: ${Ft} !important;
  box-shadow: inset 0 -1px 2px rgba(0, 0, 0, 0.08) !important;
  color: #000000 !important;
}
${t} :is([data-component=button-v2], [data-component=icon-button-v2])[data-variant=neutral]:hover:not(:disabled) {
  background: linear-gradient(180deg, #FFFFFF 0%, #F7F6F0 86%, #E4DEC8 100%) !important;
  box-shadow: ${It} !important;
}
${t} :is([data-component=button-v2], [data-component=icon-button-v2])[data-variant=neutral]:active:not(:disabled) {
  background: ${wa} !important;
  box-shadow: inset 1px 1px 2px rgba(0, 0, 0, 0.18) !important;
}

/* XP Default / Primary / Submit buttons — glossy Luna blue halo */
${t} :is([data-component=button-v2], [data-component=icon-button-v2]):is([data-variant=contrast], [data-variant=submit]) {
  border-radius: 3px !important;
  border: 1px solid #003C74 !important;
  background: linear-gradient(180deg, #4B94F7 0%, #2468E0 52%, #1851C4 100%) !important;
  box-shadow: ${fA} !important;
  color: #FFFFFF !important;
  text-shadow: 0 -1px 0 rgba(0, 20, 80, 0.5) !important;
}
${t} :is([data-component=button-v2], [data-component=icon-button-v2]):is([data-variant=contrast], [data-variant=submit]):hover:not(:disabled) {
  background: linear-gradient(180deg, #62A6FF 0%, #2E74EC 52%, #1E5CD4 100%) !important;
  box-shadow: ${It} !important;
}
${t} :is([data-component=button-v2], [data-component=icon-button-v2]):is([data-variant=contrast], [data-variant=submit]) [data-slot=icon-svg] {
  color: #FFFFFF !important;
}

/* XP Inputs & Selects */
${t} :is([data-component=text-input-v2], [data-component=textarea-v2], [data-component=select-v2]):not(.question-custom-field) {
  border-radius: 2px !important;
  border: 1px solid #7F9DB9 !important;
  background: #FFFFFF !important;
  box-shadow: none !important;
}
${t} :is([data-component=text-input-v2], [data-component=textarea-v2], [data-component=select-v2]):not(.question-custom-field):focus-within {
  border-color: #0054E3 !important;
  outline: none !important;
  box-shadow: 0 0 0 1px #7EB4EA !important;
}

/* XP Tabs — style the outer wrapper (holds label + close ×), keep inner trigger clean */
${t} :is(#review-panel, #bottom-panel) [data-component=tabs] [data-slot=tabs-trigger-wrapper],
${t} [data-component=tabs-v2]:not(.settings) [data-slot=tabs-v2-trigger-wrapper] {
  border-radius: 3px 3px 0 0 !important;
  border: 1px solid #919B9C !important;
  background: linear-gradient(180deg, #FBFBF8 0%, #EAE7DC 100%) !important;
  box-shadow: inset 0 1px 0 #FFFFFF !important;
  color: #2B2A26 !important;
}
${t} :is(#review-panel, #bottom-panel) [data-component=tabs] [data-slot=tabs-trigger-wrapper]:hover:not(:has(> [data-selected])),
${t} [data-component=tabs-v2]:not(.settings) [data-slot=tabs-v2-trigger-wrapper]:hover:not(:has(> [data-selected])) {
  background: linear-gradient(180deg, #FFFFFF 0%, #F4F2EA 100%) !important;
  box-shadow: inset 0 2px 0 #E68B2C, inset 0 3px 0 #FFC73C !important;
}
${t} :is(#review-panel, #bottom-panel) [data-component=tabs] [data-slot=tabs-trigger-wrapper]:has(> [data-selected]),
${t} [data-component=tabs-v2]:not(.settings) [data-slot=tabs-v2-trigger-wrapper]:has(> [data-selected]) {
  background: #FFFFFF !important;
  border: 1px solid #919B9C !important;
  box-shadow: inset 0 2px 0 #E68B2C, inset 0 3px 0 #FFC73C !important;
  color: #000000 !important;
}
${t} :is(#review-panel, #bottom-panel) [data-component=tabs] [data-slot=tabs-trigger-wrapper]:has(> [data-selected]) ${p} {
  color: #000000 !important;
}
${t} [data-component=tabs] [data-slot=tabs-trigger],
${t} [data-component=tabs-v2] [data-slot=tabs-v2-trigger] {
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
}
${t} .settings-nav-groups [data-slot=tabs-v2-trigger-wrapper]:has(> [data-selected]) {
  background: #316AC5 !important;
  border: 1px solid #003C74 !important;
  border-radius: 3px !important;
  box-shadow: none !important;
  color: #FFFFFF !important;
}
${t} .settings-nav-groups [data-slot=tabs-v2-trigger-wrapper]:has(> [data-selected]) ${p} {
  color: #FFFFFF !important;
}

/* XP Dialogs — classic Luna blue titlebar & #ECE9D8 dialog body */
${t} [data-component=dialog-v2] [data-slot=dialog-container] {
  border-radius: 7px 7px 2px 2px !important;
  border: 2px solid #0054E3 !important;
  background: #ECE9D8 !important;
  box-shadow: 0 8px 24px rgba(0, 19, 140, 0.35), 0 0 0 1px #00138C !important;
}
${t} [data-component=dialog-v2] [data-slot=dialog-header] {
  background: ${Dt} !important;
  border-bottom: 1px solid #00138C !important;
  padding: 8px 12px !important;
}
${t} [data-component=dialog-v2] [data-slot=dialog-header] :is([data-slot=dialog-title], [data-slot=dialog-header-title]) {
  color: #FFFFFF !important;
  font-family: var(--retro-font-title) !important;
  font-weight: 700 !important;
  text-shadow: 1px 1px 0 #0F1089 !important;
}
${t} [data-component=dialog-v2] [data-slot=dialog-close-button] {
  background: linear-gradient(180deg, #E99177 0%, #DF4B29 45%, #C92F14 100%) !important;
  border: 1px solid #FFFFFF !important;
  border-radius: 3px !important;
  color: #FFFFFF !important;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.35) !important;
}

/* XP Menus, Popovers, Tooltips, Toasts */
${t} [data-component=menu-v2-content],
${t} [data-component=popover-content],
${t} [data-component=theme-picker-popover] {
  border-radius: 2px !important;
  border: 1px solid #ACA899 !important;
  background: #FFFFFF !important;
  box-shadow: 2px 2px 3px rgba(0, 0, 0, 0.28) !important;
}
${t} [data-component=menu-v2-item]:is(:hover, [data-highlighted]),
${t} [data-slot=search-list-row]:is([data-active=true], [data-selected], [aria-selected=true]) {
  background: #316AC5 !important;
  color: #FFFFFF !important;
  border-radius: 0 !important;
}
${t} [data-component=menu-v2-item]:is(:hover, [data-highlighted]) ${p},
${t} [data-slot=search-list-row]:is([data-active=true], [data-selected], [aria-selected=true]) ${p} {
  color: #FFFFFF !important;
}
${t} [data-component=tooltip-v2],
${t} [data-component=hover-card-content] {
  background: #FFFFE1 !important;
  color: #000000 !important;
  border: 1px solid #000000 !important;
  border-radius: 2px !important;
  box-shadow: 2px 2px 3px rgba(0, 0, 0, 0.24) !important;
}
${t} .toast-v2 {
  background: #FFFFE1 !important;
  color: #000000 !important;
  border: 1px solid #003C74 !important;
  border-radius: 6px !important;
  box-shadow: 2px 3px 6px rgba(0, 0, 0, 0.26) !important;
}

/* XP Settings & Search Dialog Headers */
${t} .settings-screen {
  background: #ECE9D8 !important;
  border: none !important;
  border-radius: 0 !important;
}
${t} .settings-tab-header {
  background: #ECE9D8 !important;
}
${t} .settings-tab-header::before {
  display: none !important;
}
${t} [data-component=settings-list] {
  border-radius: 4px !important;
  border: 1px solid #D0D0BF !important;
  background: #FAF9F4 !important;
  box-shadow: inset 1px 1px 0 #FFFFFF !important;
}
${t} [data-component=search-list] {
  --search-list-surface: #ECE9D8 !important;
}
${t} [data-component=search-list] [data-slot=search-list-header] {
  background: #ECE9D8 !important;
  color: #003C74 !important;
  font-weight: 700 !important;
}
${t} [data-component=search-list] [data-slot=search-list-header]::after,
${t} [data-component=search-list] [data-slot=search-list-fade] {
  display: none !important;
}

/* XP Switch */
${t} [data-component=switch] [data-slot=switch-control] {
  box-sizing: border-box !important;
  width: 32px !important;
  height: 18px !important;
  padding: 1px !important;
  border-radius: 3px !important;
  border: 1px solid #1C5180 !important;
  background: linear-gradient(180deg, #DCE0E8 0%, #F6F5F0 55%, #FFFFFF 100%) !important;
  box-shadow: inset 1px 1px 2px rgba(0, 0, 0, 0.18) !important;
}
${t} [data-component=switch][data-checked] [data-slot=switch-control],
${t} [data-component=switch] [data-slot=switch-control][data-checked] {
  background: linear-gradient(180deg, #5BB65B 0%, #3A963A 100%) !important;
  border-color: #1F6E1F !important;
  box-shadow: inset 0 1px 2px rgba(10, 58, 10, 0.28) !important;
}
${t} [data-component=switch] [data-slot=switch-thumb],
${t} [data-component=switch]:hover:not([data-disabled],[data-readonly]) [data-slot=switch-thumb] {
  box-sizing: border-box !important;
  width: 14px !important;
  height: 14px !important;
  border-radius: 2px !important;
  border: 1px solid #7F9DB9 !important;
  background: linear-gradient(180deg, #FFFFFF 0%, #F5F4EE 55%, #E3DFD3 100%) !important;
  box-shadow: inset 0 1px 0 #FFFFFF, inset 0 -1px 0 #D6D0C4, 0 1px 1px rgba(0, 0, 0, 0.16) !important;
  transform: translateX(0) !important;
}
${t} [data-component=switch][data-checked] [data-slot=switch-thumb],
${t} [data-component=switch] [data-slot=switch-thumb][data-checked],
${t} [data-component=switch][data-checked]:hover:not([data-disabled],[data-readonly]) [data-slot=switch-thumb] {
  width: 14px !important;
  height: 14px !important;
  border-radius: 2px !important;
  border: 1px solid #2A752A !important;
  transform: translateX(14px) !important;
}
${t} [data-component=switch]:dir(rtl)[data-checked] [data-slot=switch-thumb],
${t} [data-component=switch]:dir(rtl)[data-checked]:hover:not([data-disabled],[data-readonly]) [data-slot=switch-thumb] {
  transform: translateX(-14px) !important;
}

/* XP Scrollbars — chunky periwinkle-blue Luna thumb with iconic 3-bar embossed grip */
${t} ${Q}::-webkit-scrollbar {
  width: 16px !important;
  height: 16px !important;
}
${t} ${Q}::-webkit-scrollbar-track {
  background: linear-gradient(90deg, #EDEADF 0%, #F7F5EE 50%, #F2EFE5 100%) !important;
  border-left: 1px solid #E2DED0 !important;
}
${t} ${Q}::-webkit-scrollbar-thumb {
  background:
    linear-gradient(180deg, transparent calc(50% - 4px), #7B9ED9 calc(50% - 4px), #FFFFFF calc(50% - 3px), transparent calc(50% - 2px), #7B9ED9 calc(50% - 1px), #FFFFFF 50%, transparent calc(50% + 1px), #7B9ED9 calc(50% + 2px), #FFFFFF calc(50% + 3px), transparent calc(50% + 4px)),
    linear-gradient(90deg, #C9DCFD 0%, #B4CCF7 48%, #A2BEF4 52%, #BFD4F9 100%) !important;
  border: 1px solid #8BA6DC !important;
  border-radius: 2px !important;
  box-shadow: inset 1px 1px 0 #FFFFFF !important;
}
${t} .scroll-view__thumb {
  opacity: 0.96 !important;
}
${t} .scroll-view__thumb[data-orientation=vertical] {
  width: 16px !important;
  background: linear-gradient(90deg, #EDEADF 0%, #F7F5EE 50%, #F2EFE5 100%) !important;
  border-left: 1px solid #DFDBC9 !important;
}
${t} .scroll-view__thumb[data-orientation=vertical]::after {
  width: 12px !important;
  background:
    linear-gradient(180deg, transparent calc(50% - 4px), #7B9ED9 calc(50% - 4px), #FFFFFF calc(50% - 3px), transparent calc(50% - 2px), #7B9ED9 calc(50% - 1px), #FFFFFF 50%, transparent calc(50% + 1px), #7B9ED9 calc(50% + 2px), #FFFFFF calc(50% + 3px), transparent calc(50% + 4px)),
    linear-gradient(90deg, #C9DCFD 0%, #B4CCF7 48%, #A2BEF4 52%, #BFD4F9 100%) !important;
  border: 1px solid #7E9DD8 !important;
  box-shadow: inset 1px 1px 0 #FFFFFF !important;
  border-radius: 2px !important;
  backdrop-filter: none !important;
}
`},it=[fa,ca,ga,da,Fa,xa,va,ha,la],ka=new Map(it.map(t=>[t.id,t]));function St(t){if(t!=="none")return ka.get(t)}function Ea(t){const A=t.trim().toLowerCase();if(A){if(A==="off"||A==="none"||A==="default"||A==="reset")return"none";for(const e of it)if(e.id===A||e.shortName.toLowerCase()===A||e.name.toLowerCase()===A||e.aliases.includes(A))return e.id;for(const e of it)if(e.id.includes(A)||e.name.toLowerCase().includes(A)||e.aliases.some(n=>n.includes(A)))return e.id}}function Ca(t,A=1){const e=it.findIndex(r=>r.id===t);if(e===-1)return it[0].id;const n=(e+A+it.length)%it.length;return it[n].id}function Ba(t,A){const e=St(t);if(!e)return;const n=`:root:root[data-retro-skin="${e.id}"]`;return ia(`${sa(n,e.palette,A)}

${e.buildChromeCss(n,A)}`)}var ya=a.template("<span class=rs-mini-dot style=background:#EE4B43>"),Da=a.template("<span class=rs-mini-dot style=background:#F2B524>"),Sa=a.template("<span class=rs-mini-dot style=background:#39C04A>"),Ia=a.template("<button type=button class=rs-card><div class=rs-mini><div class=rs-mini-win><div class=rs-mini-title><span></span><span class=rs-mini-dots></span></div><div class=rs-mini-body><div class=rs-mini-side><span class=rs-mini-side-line></span><span class=rs-mini-side-line style=width:62%></span></div><div class=rs-mini-canvas><div class=rs-mini-lines><span class=rs-mini-line style=width:85%></span><span class=rs-mini-line style=width:60%></span></div><span class=rs-mini-cta></span></div></div></div></div><div class=rs-card-meta><div class=rs-card-head><span class=rs-card-name></span><span class=rs-card-era></span></div><span class=rs-card-desc>"),Ma=a.template("<span class=rs-mini-dot style=opacity:0.75>"),Qa=a.template("<span class=rs-mini-dot style=opacity:0.45>"),Ra=a.template("<div class=rs-gallery>"),Ga=a.template("<div style=display:flex;align-items:center;gap:6px;flex-wrap:wrap>");function kA(t){const A=()=>!t.skin,e=()=>t.skin?.preview;return(()=>{var n=Ia(),r=n.firstChild,o=r.firstChild,d=o.firstChild,i=d.firstChild,f=i.nextSibling,j=d.nextSibling,u=j.firstChild,k=u.firstChild,h=k.nextSibling,y=u.nextSibling,M=y.firstChild,I=M.firstChild,X=I.nextSibling,G=M.nextSibling,g=r.nextSibling,D=g.firstChild,T=D.firstChild,Z=T.nextSibling,U=D.nextSibling;return a.addEventListener(n,"click",t.onSelect,!0),a.insert(i,(()=>{var m=a.memo(()=>!!t.skin);return()=>m()?t.skin.shortName:"Default"})()),a.insert(f,a.createComponent(s.Show,{get when(){return t.skin?.id==="macos-aqua"||t.skin?.id==="macos-brushed-metal"},get fallback(){return[(()=>{var m=Ma();return a.effect(C=>{var N=A()?"var(--v2-text-text-faint)":e().titlebarFg,b=e()?.radius==="0px"?"0":"9999px";return N!==C.e&&a.setStyleProperty(m,"background",C.e=N),b!==C.t&&a.setStyleProperty(m,"border-radius",C.t=b),C},{e:void 0,t:void 0}),m})(),(()=>{var m=Qa();return a.effect(C=>{var N=A()?"var(--v2-text-text-faint)":e().titlebarFg,b=e()?.radius==="0px"?"0":"9999px";return N!==C.e&&a.setStyleProperty(m,"background",C.e=N),b!==C.t&&a.setStyleProperty(m,"border-radius",C.t=b),C},{e:void 0,t:void 0}),m})()]},get children(){return[ya(),Da(),Sa()]}})),a.insert(G,()=>t.active?"Active":"Apply"),a.insert(T,(()=>{var m=a.memo(()=>!!t.skin);return()=>m()?t.skin.name:"Off (Native OpenCode)"})()),a.insert(Z,(()=>{var m=a.memo(()=>!!t.skin);return()=>m()?t.skin.era:"Stock"})()),a.insert(U,(()=>{var m=a.memo(()=>!!t.skin);return()=>m()?t.skin.description:"Restores OpenCode Desktop's default look and theme."})()),a.effect(m=>{var C=t.active?"true":"false",N=A()?"var(--v2-background-bg-deep)":e().chromeBg,b=A()?"6px":e().radius,tt=A()?"1px solid var(--v2-border-border-base)":`1px solid ${e().borderColor}`,Y=A()?"var(--v2-background-bg-layer-02)":e().titlebarBg,At=A()?"var(--v2-text-text-base)":e().titlebarFg,ot=e()?.platinumStripes?"#DDDDDD":"transparent",at=e()?.platinumStripes?"0 4px":"0",nt=A()?"var(--v2-background-bg-layer-01)":e().sidebarBg,_=A()?"1px solid var(--v2-border-border-muted)":`1px solid ${e().borderColor}`,l=A()?"var(--v2-text-text-base)":t.skin.palette.textBase,c=A()?"var(--v2-text-text-muted)":t.skin.palette.textMuted,x=A()?"var(--v2-background-bg-base)":e().canvasBg,w=A()?"var(--v2-text-text-base)":t.skin.palette.textBase,E=A()?"var(--v2-text-text-muted)":t.skin.palette.textMuted,B=A()?"var(--v2-background-bg-accent)":e().accentBg,S=A()?"var(--v2-text-text-contrast)":e().accentFg,F=t.skin?.id==="macos-aqua"?"9999px":e()?.radius??"4px";return C!==m.e&&a.setAttribute(n,"data-active",m.e=C),N!==m.t&&a.setStyleProperty(r,"background",m.t=N),b!==m.a&&a.setStyleProperty(o,"border-radius",m.a=b),tt!==m.o&&a.setStyleProperty(o,"border",m.o=tt),Y!==m.i&&a.setStyleProperty(d,"background",m.i=Y),At!==m.n&&a.setStyleProperty(d,"color",m.n=At),ot!==m.s&&a.setStyleProperty(i,"background",m.s=ot),at!==m.h&&a.setStyleProperty(i,"padding",m.h=at),nt!==m.r&&a.setStyleProperty(u,"background",m.r=nt),_!==m.d&&a.setStyleProperty(u,"border-right",m.d=_),l!==m.l&&a.setStyleProperty(k,"background",m.l=l),c!==m.u&&a.setStyleProperty(h,"background",m.u=c),x!==m.c&&a.setStyleProperty(y,"background",m.c=x),w!==m.w&&a.setStyleProperty(I,"background",m.w=w),E!==m.m&&a.setStyleProperty(X,"background",m.m=E),B!==m.f&&a.setStyleProperty(G,"background",m.f=B),S!==m.y&&a.setStyleProperty(G,"color",m.y=S),F!==m.g&&a.setStyleProperty(G,"border-radius",m.g=F),m},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0,r:void 0,d:void 0,l:void 0,u:void 0,c:void 0,w:void 0,m:void 0,f:void 0,y:void 0,g:void 0}),n})()}function Ta(t){const A=K.usePlugin(),e=A.ui,n=()=>A.stores.prefs.value,r=o=>{A.stores.prefs.update(d=>{d.skin=o})};return a.createComponent(e.SettingsLayout,{get title(){return A.t("plugin.title")},get description(){return A.t("plugin.description")},get children(){return[a.createComponent(e.SettingsSection,{get title(){return A.t("settings.section.skins")},get children(){var o=Ra();return a.insert(o,a.createComponent(s.For,{each:it,children:d=>a.createComponent(kA,{skin:d,get active(){return n().skin===d.id},onSelect:()=>r(d.id)})}),null),a.insert(o,a.createComponent(kA,{get active(){return n().skin==="none"},onSelect:()=>r("none")}),null),o}}),a.createComponent(e.SettingsSection,{get title(){return A.t("settings.section.chrome")},get children(){return[a.createComponent(e.SettingsRow,{id:"windowControls",get title(){return A.t("settings.windowControls.title")},get description(){return A.t("settings.windowControls.description")},get children(){return a.createComponent(e.Switch,{get label(){return A.t("settings.windowControls.title")},hideLabel:!0,get checked(){return n().customWindowControls},onChange:o=>A.stores.prefs.update(d=>{d.customWindowControls=o})})}}),a.createComponent(e.SettingsRow,{id:"taskbar",get title(){return A.t("settings.taskbar.title")},get description(){return A.t("settings.taskbar.description")},get children(){return a.createComponent(e.Switch,{get label(){return A.t("settings.taskbar.title")},hideLabel:!0,get checked(){return n().showTaskbar},onChange:o=>A.stores.prefs.update(d=>{d.showTaskbar=o})})}}),a.createComponent(e.SettingsRow,{id:"titlebar",get title(){return A.t("settings.titlebar.title")},get description(){return A.t("settings.titlebar.description")},get children(){return a.createComponent(e.Switch,{get label(){return A.t("settings.titlebar.title")},hideLabel:!0,get checked(){return n().showTitlebarButton},onChange:o=>A.stores.prefs.update(d=>{d.showTitlebarButton=o})})}}),a.createComponent(e.SettingsRow,{id:"fonts",get title(){return A.t("settings.fonts.title")},get description(){return A.t("settings.fonts.description")},get children(){return a.createComponent(e.Switch,{get label(){return A.t("settings.fonts.title")},hideLabel:!0,get checked(){return n().useRetroFonts},onChange:o=>A.stores.prefs.update(d=>{d.useRetroFonts=o})})}}),a.createComponent(e.SettingsRow,{id:"scanlines",get title(){return A.t("settings.scanlines.title")},get description(){return A.t("settings.scanlines.description")},get children(){return a.createComponent(e.Switch,{get label(){return A.t("settings.scanlines.title")},hideLabel:!0,get checked(){return n().crtScanlines},onChange:o=>A.stores.prefs.update(d=>{d.crtScanlines=o})})}}),a.createComponent(e.SettingsRow,{id:"sounds",get title(){return A.t("settings.sounds.title")},get description(){return A.t("settings.sounds.description")},get children(){var o=Ga();return a.insert(o,a.createComponent(e.Button,{variant:"neutral",size:"small",get disabled(){return n().skin==="none"},onClick:()=>t.onTestSound("agent"),get children(){return A.t("settings.sounds.testAgent")}}),null),a.insert(o,a.createComponent(e.Button,{variant:"neutral",size:"small",get disabled(){return n().skin==="none"},onClick:()=>t.onTestSound("permission"),get children(){return A.t("settings.sounds.testPerm")}}),null),a.insert(o,a.createComponent(e.Button,{variant:"neutral",size:"small",get disabled(){return n().skin==="none"},onClick:()=>t.onTestSound("error"),get children(){return A.t("settings.sounds.testError")}}),null),a.insert(o,a.createComponent(e.Switch,{get label(){return A.t("settings.sounds.title")},hideLabel:!0,get checked(){return n().playSounds},onChange:d=>A.stores.prefs.update(i=>{i.playSounds=d})}),null),o}})]}})]}})}a.delegateEvents(["click"]);const tA='.rs-gallery{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:12px;padding:14px}.rs-card{display:flex;flex-direction:column;text-align:left;padding:0;overflow:hidden;border-radius:6px;border:1.5px solid var(--v2-border-border-base);background:var(--v2-background-bg-base);color:var(--v2-text-text-base);cursor:pointer;transition:border-color .12s ease,transform .12s ease}.rs-card:hover{border-color:var(--v2-border-border-strong);transform:translateY(-1px)}.rs-card[data-active=true]{border-color:var(--v2-background-bg-accent);box-shadow:0 0 0 2px var(--v2-background-bg-accent)}.rs-mini{height:78px;padding:7px;display:flex;flex-direction:column;justify-content:space-between;position:relative;overflow:hidden;border-bottom:1px solid var(--v2-border-border-muted)}.rs-mini-win{flex:1;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 2px 6px #00000038}.rs-mini-title{height:16px;padding:0 6px;display:flex;align-items:center;justify-content:space-between;font-size:9px;font-weight:700;letter-spacing:.02em;flex-shrink:0}.rs-mini-dots{display:flex;gap:3px;align-items:center}.rs-mini-dot{width:6px;height:6px;border-radius:9999px}.rs-mini-body{flex:1;display:flex;min-height:0}.rs-mini-side{width:28%;padding:4px;display:flex;flex-direction:column;gap:3px}.rs-mini-side-line{height:4px;width:82%;opacity:.55}.rs-mini-canvas{flex:1;padding:5px 6px;display:flex;flex-direction:column;justify-content:space-between}.rs-mini-lines{display:flex;flex-direction:column;gap:3px}.rs-mini-line{height:4px;opacity:.3}.rs-mini-cta{align-self:flex-end;padding:1px 7px;font-size:8px;font-weight:700;line-height:13px}.rs-card-meta{padding:9px 10px 10px;display:flex;flex-direction:column;gap:3px}.rs-card-head{display:flex;align-items:center;justify-content:space-between;gap:6px}.rs-card-name{font-size:12.5px;font-weight:600;color:var(--v2-text-text-base)}.rs-card-era{font-size:10px;font-weight:600;padding:1px 5px;border-radius:3px;background:var(--v2-background-bg-layer-02);color:var(--v2-text-text-muted);flex-shrink:0}.rs-card-desc{font-size:11px;line-height:1.38;color:var(--v2-text-text-muted)}.rs-bar{width:100%;height:29px;display:flex;align-items:center;gap:6px;padding:0 6px;-webkit-user-select:none;user-select:none;flex-shrink:0;font-size:11px;line-height:1;box-sizing:border-box;overflow:hidden}.rs-bar-spacer{flex:1;min-width:8px}.rs-bar-btn{display:inline-flex;align-items:center;gap:5px;cursor:pointer;border:none;background:transparent;font:inherit;color:inherit;white-space:nowrap}.rs-bar-title{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.rs-bar--xp-luna{padding:0;gap:0;height:40px;background:linear-gradient(180deg,#3168d5,#4993e6 8%,#2663d8 15%,#225ad4 52%,#1e52c4 90%,#1941a5);border-top:1px solid #4a94ec;color:#fff;font-family:Tahoma,Verdana,sans-serif}.rs-xp-start{height:100%;padding:0 20px 0 12px;margin-right:8px;gap:6px;flex:none;background:linear-gradient(180deg,#78cf66,#3fa63f 10%,#3a993a,#2d852d 90%,#226b22);border-radius:0 15px 15px 0!important;box-shadow:inset 0 1px #ffffff94,inset -2px 0 3px #00300059,2px 0 4px #0014506b;color:#fff;font-family:Trebuchet MS,Tahoma,sans-serif;font-size:16px;font-style:italic;font-weight:700;text-shadow:1px 1px 2px rgba(0,48,0,.72)}.rs-xp-start:hover{filter:brightness(1.09)}.rs-xp-start:active,.rs-xp-start[data-open=true]{background:linear-gradient(180deg,#1f641f,#2b7f2b 18%,#318a31 65%,#3b973b);box-shadow:inset 1px 2px 3px #002000a6,inset -1px 0 2px #8cdc824d;filter:none}.rs-tasklist{flex:1 1 auto;min-width:0;height:100%;display:flex;align-items:center;gap:4px;padding:0 6px 0 2px;overflow:hidden}.rs-task-ico{flex:none;display:block}.rs-task-dot{flex:none;width:6px;height:6px;border-radius:9999px!important;margin-left:auto}.rs-task-dot--running{background:#6eff7a;box-shadow:0 0 4px #6eff7ad9}.rs-task-dot--running-w95{background:green;border-radius:0!important}.rs-xp-task{flex:1 1 160px;min-width:108px;max-width:196px;height:29px;padding:0 9px;gap:6px;justify-content:flex-start;border-radius:3px!important;background:linear-gradient(180deg,#5294f8,#3c81f3 14%,#3576ec 86%,#2963d8);box-shadow:inset 1px 1px #ffffff57,inset -1px -1px #0c308c73,0 0 0 1px #1749b8;color:#fff;font-size:12px;font-weight:400;text-align:left}.rs-xp-group{flex:0 0 auto;min-width:96px;max-width:126px;font-weight:600}.rs-grp-caret{margin-left:auto;font-size:10px;opacity:.9}.rs-xp-task:hover{background:linear-gradient(180deg,#68a6ff,#4e91fa 16%,#4084f2 86%,#316ee0)}.rs-xp-task[data-active=true]{background:linear-gradient(180deg,#1640a0,#1c4fbe 18%,#1e54c8 86%,#1844a8);box-shadow:inset 1px 1px 2px #000c38b8,inset -1px -1px #6eaaff4d,0 0 0 1px #0e348c;font-weight:700}.rs-xp-task[data-attention=true]{background:linear-gradient(180deg,#ffbe55,#f28e20 48%,#d96c06);box-shadow:inset 1px 1px #fff8dca6,0 0 0 1px #9e4b00;font-weight:700}.rs-xp-tray{flex:none;height:100%;padding:0 12px 0 9px;display:inline-flex;align-items:center;gap:8px;background:linear-gradient(180deg,#16adef,#0f8ee4 14%,#0e87df 86%,#0b6fc2);border-left:1px solid #0b4d9c;box-shadow:inset 1px 1px #96e1ff73;font-size:12px;font-variant-numeric:tabular-nums}.rs-tray-btn{display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;padding:0;border:1px solid transparent;border-radius:3px!important;background:transparent;cursor:pointer}.rs-tray-btn:hover{background:#ffffff38;border-color:#fff6}.rs-tray-clock{white-space:nowrap}.rs-bar--macos-aqua{height:24px;padding:0 4px 0 10px;justify-content:space-between;background:linear-gradient(180deg,#f3f3f3,#e4e4e4 52%,#d9d9d9);border-top:1px solid #9e9e9e;box-shadow:inset 0 1px #fff;color:#3a3a3a;text-shadow:0 1px 0 rgba(255,255,255,.85);font-family:Lucida Grande,Helvetica Neue,sans-serif;font-size:11px}.rs-aqua-status-left{width:68px;flex:none}.rs-aqua-status-text{flex:1 1 auto;min-width:0;text-align:center;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:500}.rs-aqua-status-right{width:78px;height:100%;flex:none;display:inline-flex;align-items:center;justify-content:flex-end;gap:5px}.rs-aqua-status-btn{height:17px;padding:0 8px;border-radius:9999px!important;border:1px solid #949494;background:linear-gradient(180deg,#fff,#efefef 48%,#dedede 52%,#f3f3f3);box-shadow:inset 0 1px #fff,0 1px #ffffffb3;color:#242424;font-size:10.5px;font-weight:500}.rs-aqua-status-btn:hover{border-color:#1c5199;background:linear-gradient(180deg,#7ec2ff,#2b84f2 50%,#156ee0 52%,#6ac8ff);color:#fff;text-shadow:0 -1px 0 rgba(0,35,92,.55)}.rs-mac-resize-grip{flex:none;display:block;align-self:flex-end;margin-bottom:3px;margin-right:3px}.rs-bar--macos-brushed-metal{height:34px;padding:0 2px 0 9px;justify-content:space-between;gap:10px;background:transparent;border-top:none;box-shadow:inset 0 -1px #0003;color:#1c1c1c;font-family:Lucida Grande,Helvetica Neue,sans-serif;font-size:11px}.rs-bar--macos-brushed-metal .rs-mac-resize-grip{margin-bottom:1px;margin-right:0}.rs-metal-left{display:inline-flex;align-items:center;gap:5px;flex:none}.rs-metal-mini-btn{width:28px;height:21px;padding:0;justify-content:center;border-radius:4px!important;border:1px solid #6e6e6e;background:linear-gradient(180deg,#fff,#f4f4f4 22%,#e3e3e3 64%,#d3d3d3 92%,#dfdfdf);box-shadow:inset 0 1px #ffffffeb,inset 0 -1px 1px #0000001a,0 1px #ffffff9e;color:#323232;line-height:1}.rs-metal-mini-btn:hover{background:linear-gradient(180deg,#fff,#fafafa 24%,#ececec 66%,#dcdcdc 92%,#e8e8e8)}.rs-metal-mini-btn:active{background:linear-gradient(180deg,#b2b2b2,#c4c4c4 55%,#cfcfcf);box-shadow:inset 0 1px 2px #0000003d,0 1px #ffffff94}.rs-metal-status{flex:1 1 auto;min-width:0;text-align:center;color:#1f1f1f;text-shadow:0 1px 0 rgba(255,255,255,.58);font-size:11px;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.rs-metal-right{height:100%;display:inline-flex;align-items:center;gap:10px;flex:none}.rs-metal-skin-btn{height:21px;padding:0 11px;border-radius:4px!important;border:1px solid #6e6e6e;background:linear-gradient(180deg,#fff,#f4f4f4 22%,#e3e3e3 64%,#d3d3d3 92%,#dfdfdf);box-shadow:inset 0 1px #ffffffeb,inset 0 -1px 1px #0000001a,0 1px #ffffff9e;color:#181818;text-shadow:0 1px 0 rgba(255,255,255,.72);font-size:11px;font-weight:500}.rs-metal-skin-btn:hover{background:linear-gradient(180deg,#fff,#fafafa 24%,#ececec 66%,#dcdcdc 92%,#e8e8e8)}.rs-metal-skin-btn:active{background:linear-gradient(180deg,#b2b2b2,#c4c4c4 55%,#cfcfcf);box-shadow:inset 0 1px 2px #0000003d,0 1px #ffffff94}.rs-bar--aim-classic{height:32px;padding:3px 6px;gap:6px;background:#d4d0c8;border-top:1px solid #ffffff;box-shadow:inset 0 1px #dfdfdf;color:#000;font-family:Tahoma,"Microsoft Sans Serif",sans-serif;font-size:11.5px}.rs-aim-pane{height:24px;padding:0 9px;display:inline-flex;align-items:center;gap:6px;background:#eceae4;box-shadow:inset 1px 1px gray,inset -1px -1px #fff}.rs-aim-btn{height:24px;padding:0 10px;gap:5px;background:#d4d0c8;box-shadow:inset -1px -1px #404040,inset 1px 1px #fff,inset -2px -2px gray,inset 2px 2px #dfdfdf;color:#000;font-weight:600}.rs-aim-btn:active{box-shadow:inset -1px -1px #fff,inset 1px 1px #404040,inset -2px -2px #dfdfdf,inset 2px 2px gray}.rs-aim-online-dot{width:8px;height:8px;border-radius:9999px!important;background:#00b800;border:1px solid #005a00}.rs-bar--win95-classic{height:38px;padding:4px 5px;gap:5px;background:silver;border-top:1px solid #dfdfdf;box-shadow:inset 0 1px #fff;color:#000;font-family:"Microsoft Sans Serif",Tahoma,sans-serif;font-size:12px}.rs-w95-start{height:28px;padding:0 11px 0 8px;gap:5px;background:silver;box-shadow:inset -1px -1px #0a0a0a,inset 1px 1px #fff,inset -2px -2px gray,inset 2px 2px #dfdfdf;font-size:13px;font-weight:700;color:#000}.rs-w95-start:active,.rs-w95-start[data-open=true]{box-shadow:inset -1px -1px #fff,inset 1px 1px #0a0a0a,inset -2px -2px #dfdfdf,inset 2px 2px gray}.rs-w95-sep{flex:none;width:2px;height:24px;border-left:1px solid #808080;border-right:1px solid #ffffff;margin:0 2px}.rs-w95-task{flex:1 1 160px;min-width:108px;max-width:196px;height:28px;padding:0 8px;gap:5px;justify-content:flex-start;background:silver;box-shadow:inset -1px -1px #0a0a0a,inset 1px 1px #fff,inset -2px -2px gray,inset 2px 2px #dfdfdf;font-weight:400;color:#000;text-align:left}.rs-w95-group{flex:0 0 auto;min-width:96px;max-width:126px;font-weight:700}.rs-w95-task[data-active=true]{background:conic-gradient(silver 90deg,#fff 90deg 180deg,silver 180deg 270deg,#fff 270deg) 0 0 / 2px 2px;box-shadow:inset -1px -1px #fff,inset 1px 1px #0a0a0a,inset -2px -2px #dfdfdf,inset 2px 2px gray;font-weight:700}.rs-w95-task[data-attention=true]{background:navy;color:#fff;font-weight:700}.rs-w95-tray{flex:none;height:28px;padding:0 8px 0 5px;display:inline-flex;align-items:center;gap:5px;box-shadow:inset -1px -1px #fff,inset 1px 1px gray;font-variant-numeric:tabular-nums}.rs-w95-tray .rs-tray-btn:hover{background:#dfdfdf;border-color:gray}.rs-bar--macos9-platinum{height:22px;padding:0 0 0 8px;justify-content:space-between;background:#ddd;border-top:1px solid #000000;box-shadow:inset 0 1px #fff;color:#000;font-family:Geneva,Charcoal,Helvetica,sans-serif;font-size:11px}.rs-os9-status-left{width:68px;flex:none}.rs-os9-status-text{flex:1 1 auto;min-width:0;text-align:center;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.rs-os9-status-right{flex:none;height:100%;display:inline-flex;align-items:center;gap:6px}.rs-os9-skin-btn{height:16px;padding:0 7px;background:#ddd;border:1px solid #000000;border-radius:2px!important;box-shadow:inset 1px 1px #fff,inset -1px -1px #888;color:#000;font-size:10px;font-weight:600}.rs-os9-skin-btn:active{background:#669;color:#fff;box-shadow:inset 1px 1px #335}.rs-os9-growbox{height:100%;width:18px;display:inline-flex;align-items:center;justify-content:center;border-left:1px solid #777777;background:#ddd}@keyframes rs-eq-bounce{0%,to{transform:scaleY(.28)}50%{transform:scaleY(.95)}}.rs-bar--winamp-classic{height:38px;padding:0 10px;gap:9px;background:linear-gradient(180deg,#323250,#23233a 55%,#19192c);border-top:1px solid #56567c;box-shadow:inset 0 1px #48486b;color:#2f5;font-family:Monaco,Andale Mono,monospace}.rs-wa-lcd{height:26px;padding:0 10px;display:inline-flex;align-items:center;gap:9px;background:#000;box-shadow:inset 1px 1px #080810,inset -1px -1px #48486b;color:#2f5;font-size:11px;letter-spacing:.04em}.rs-wa-eq{display:inline-flex;align-items:flex-end;gap:2px;height:18px;padding:0 3px}.rs-wa-eq-bar{width:3px;height:18px;transform-origin:bottom;background:linear-gradient(180deg,#ff2a2a,#ffd600 40%,#0e4);transform:scaleY(.32)}.rs-wa-eq[data-busy=true] .rs-wa-eq-bar{animation:rs-eq-bounce .65s ease-in-out infinite}.rs-wa-transport{display:inline-flex;align-items:center;gap:2px}.rs-wa-btn{height:24px;padding:0 8px;background:linear-gradient(180deg,#424268,#282844);box-shadow:inset 1px 1px #6a6a98,inset -1px -1px #0d0d18;color:#f5c542;font-size:10.5px;font-weight:700}.rs-wa-btn:hover{color:#fff}.rs-wa-led-btn{height:22px;padding:0 7px;background:linear-gradient(180deg,#2d3e34,#17241e);box-shadow:inset 1px 1px #4d7860,inset -1px -1px #080e0a;color:#2f5;font-size:10px;font-weight:700;letter-spacing:.05em}.rs-wa-led-btn:hover{color:#fff}.rs-wa-clock{padding:2px 6px;background:#000;box-shadow:inset 1px 1px #080810,inset -1px -1px #48486b;color:#2f5;font-size:11px;font-weight:700;font-variant-numeric:tabular-nums}.rs-wa-badge{padding:2px 5px;background:#000;border:1px solid #3a3a5b;color:#2f5;font-size:10px}.rs-bar--nextstep{height:20px;padding:0;gap:0;background:#aaa;border-top:1px solid #000000;box-shadow:inset 0 1px #fff;color:#000;font-family:Helvetica,Helvetica Neue,sans-serif;font-size:11px}.rs-next-corner{width:26px;height:100%;flex:none;background:#aaa;box-shadow:inset 0 1px #fff}.rs-next-corner--left{border-right:1px solid #000000;box-shadow:inset 0 1px #fff,inset -1px 0 #555}.rs-next-corner--right{border-left:1px solid #000000;box-shadow:inset 0 1px #fff,inset 1px 0 #fff}.rs-next-center{flex:1 1 auto;min-width:0;height:100%;padding:0 8px;display:flex;align-items:center;justify-content:space-between;box-shadow:inset 1px 1px #fff}.rs-next-status{color:#111;font-size:10.5px;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.rs-next-skin-btn{height:15px;padding:0 7px;background:#aaa;border:1px solid #000000;box-shadow:inset 1px 1px #fff,inset -1px -1px #555;color:#000;font-size:10px;font-weight:700}.rs-next-skin-btn:active{background:#fff;box-shadow:inset 1px 1px #555,inset -1px -1px #fff}@keyframes rs-crt-blink{0%,49%{opacity:1}50%,to{opacity:0}}.rs-bar--amber-crt{height:24px;padding:0 10px;gap:8px;background:#120b00;border-top:1px solid #8a5d00;color:#ffb000;font-family:Monaco,Andale Mono,monospace;font-size:11px;text-shadow:0 0 4px rgba(255,176,0,.3)}.rs-crt-cursor{display:inline-block;flex:none;width:7px;height:12px;background:#ffb000;animation:rs-crt-blink 1.05s steps(1,end) infinite}.rs-crt-status{color:#ffb000;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.rs-crt-meta{color:#c28412;font-size:10.5px;white-space:nowrap}.rs-crt-clock{font-variant-numeric:tabular-nums;white-space:nowrap}.rs-crt-btn{padding:1px 6px;border:1px solid #8a5d00;color:#ffd566;font-size:10.5px}.rs-crt-btn:hover{background:#ffb000;color:#080500;text-shadow:none}@media(prefers-reduced-motion:reduce){.rs-wa-eq[data-busy=true] .rs-wa-eq-bar,.rs-crt-cursor{animation:none}}.rs-wc{position:fixed;top:11px;left:12px;height:18px;display:inline-flex;align-items:center;gap:5px;z-index:99990;-webkit-app-region:no-drag;pointer-events:auto;-webkit-user-select:none;user-select:none}.rs-wc-btn{display:inline-flex;align-items:center;justify-content:center;padding:0;margin:0;border:none;cursor:pointer;line-height:1;box-sizing:border-box;-webkit-app-region:no-drag}.rs-wc--xp-luna{top:9.5px;left:11px;height:21px;gap:4px}:root .rs-wc-xp{width:21px;height:21px;border-radius:3px!important;border:1px solid #ffffff!important;color:#fff!important}:root .rs-wc-xp svg{display:block;width:19px;height:19px}:root .rs-wc-xp--close{background:linear-gradient(135deg,#f1aa97,#ea8269 22%,#e55c38,#e2420d 82%,#c42d04)!important;box-shadow:inset 1px 1px #eb8b73,inset -1px -1px #a82402!important}:root .rs-wc-xp--close:hover{background:linear-gradient(135deg,#ffb7ae,#ff897b 28%,#ff785e 65%,#e65239)!important;box-shadow:inset 1px 1px #ffaea5,inset -1px -1px #cc4230!important}:root .rs-wc-xp--close:active{background:linear-gradient(135deg,#6a2310,#a63317 28%,#c4411e 68%,#ce4c23)!important;box-shadow:inset 1px 1px 1px #591c0d,inset -1px -1px #b83b1b!important;color:#e29e8a!important}:root .rs-wc-xp--blue{background:linear-gradient(135deg,#98b5fa,#6b94f8 22%,#3674f5,#146cf7 82%,#044cd9)!important;box-shadow:inset 1px 1px #789ef8,inset -1px -1px #093ebd!important}:root .rs-wc-xp--blue:hover{background:linear-gradient(135deg,#a5c3ff,#71a0ff 28%,#3ba2ff 65%,#1465e8)!important;box-shadow:inset 1px 1px #9ebeff,inset -1px -1px #145bcd!important}:root .rs-wc-xp--blue:active{background:linear-gradient(135deg,#002d67,#0044a0 28%,#0055ba 68%,#0061c6)!important;box-shadow:inset 1px 1px 1px #002453,inset -1px -1px #004eb3!important;color:#78a2d8!important}.rs-wc--macos-aqua,.rs-wc--macos-brushed-metal{top:13px;left:11px;height:14px;gap:7px}:root .rs-wc-aqua{width:14px;height:14px;border-radius:9999px!important;background:transparent!important;border:none!important;box-shadow:none!important;position:relative;overflow:visible}:root .rs-wc--macos-aqua .rs-wc-aqua svg{display:block;filter:drop-shadow(0 1.4px 1.2px rgba(0,0,0,.36))}:root .rs-wc--macos-brushed-metal .rs-wc-aqua svg{display:block;filter:drop-shadow(0 .75px 0 rgba(255,255,255,.52))}:root .rs-wc-aqua:active svg{filter:brightness(.86)}.rs-wc-aqua-glyph{opacity:0;transition:opacity 90ms ease}.rs-wc--macos-aqua:hover .rs-wc-aqua-glyph,.rs-wc--macos-brushed-metal:hover .rs-wc-aqua-glyph{opacity:1}.rs-wc--aim-classic{gap:2px}:root .rs-wc-aim{width:18px;height:16px;background:#d4d0c8!important;box-shadow:inset -1px -1px #404040,inset 1px 1px #fff,inset -2px -2px gray,inset 2px 2px #dfdfdf!important}:root .rs-wc-aim:active{box-shadow:inset -1px -1px #fff,inset 1px 1px #404040,inset -2px -2px #dfdfdf,inset 2px 2px gray!important;transform:translate(1px,1px)}.rs-wc--win95-classic{gap:2px}:root .rs-wc-w95{width:18px;height:16px;background:silver!important;box-shadow:inset -1px -1px #0a0a0a,inset 1px 1px #fff,inset -2px -2px gray,inset 2px 2px #dfdfdf!important}:root .rs-wc-w95:active{box-shadow:inset -1px -1px #fff,inset 1px 1px #0a0a0a,inset -2px -2px #dfdfdf,inset 2px 2px gray!important;transform:translate(1px,1px)}.rs-wc--macos9-platinum{gap:4px}:root .rs-wc-os9{width:14px;height:14px;background:#ddd!important;border:1px solid #000000!important;box-shadow:inset 1px 1px #fff,inset -1px -1px #888,0 0 0 1px #ddd!important}:root .rs-wc-os9:active{background:#669!important}.rs-wc-os9-close{width:6px;height:6px;border:1px solid #777777;background:#ccc;box-shadow:inset 1px 1px #fff}.rs-wc--winamp-classic{gap:3px}:root .rs-wc-wa{width:15px;height:14px;background:linear-gradient(180deg,#424266,#26263e)!important;box-shadow:inset 1px 1px #6a6a98,inset -1px -1px #0b0b14!important;color:#f5c542!important;font-family:Monaco,monospace;font-size:9px;font-weight:700}:root .rs-wc-wa:hover{color:#2f5!important}.rs-wc--nextstep{gap:4px}:root .rs-wc-next{width:16px;height:16px;background:#aaa!important;border:1px solid #ffffff!important;box-shadow:inset 1px 1px #fff,inset -1px -1px #555!important}:root .rs-wc-next:hover{background:#ccc!important}:root .rs-wc-next:active{background:#fff!important}.rs-wc--amber-crt{gap:4px}:root .rs-wc-crt{padding:1px 3px;background:#0e0900!important;border:1px solid #8a5d00!important;color:#ffb000!important;font-family:Monaco,monospace;font-size:10px;line-height:13px;text-shadow:0 0 4px rgba(255,176,0,.35)}:root .rs-wc-crt:hover{background:#ffb000!important;color:#080500!important;text-shadow:none!important}:root[data-retro-skin] :is(#review-panel,#bottom-panel) .session-review-v2-tabs-bar>div,:root[data-retro-skin] :is(#review-panel,#bottom-panel) .session-review-v2-tabs-bar .sticky,:root[data-retro-skin] :is(#review-panel,#bottom-panel) [data-slot=tabs-list]>.sticky{background:transparent!important}:root[data-retro-skin] :is(#review-panel,#bottom-panel) .session-review-v2-tabs-bar,:root[data-retro-skin] :is(#review-panel,#bottom-panel) .session-review-v2-tabs-bar [data-slot=tabs-list]{-webkit-mask-image:none!important;mask-image:none!important}:root[data-retro-skin]{--rs-titlebar-h: 40px}:root[data-retro-skin] #root,:root[data-retro-skin] #root>div,:root[data-retro-skin] #root>div>div,:root[data-retro-skin] #root>div>div>div,:root[data-retro-skin] #root>div>div>div>div{--shell-top-inset: 0px !important;--shell-inline-inset: 0px !important;--shell-bottom-inset: 0px !important}:root[data-retro-skin] [data-pane-row]{gap:0px!important}:root[data-retro-skin] [data-slot=sidebar-header],:root[data-retro-skin] [data-session-title]>div,:root[data-retro-skin] [data-slot=automations-header]{height:var(--rs-titlebar-h)!important;min-height:var(--rs-titlebar-h)!important;max-height:var(--rs-titlebar-h)!important;box-sizing:border-box!important;padding-top:0!important;padding-bottom:0!important;align-items:center!important}:root[data-retro-skin] [data-slot=collapsed-sidebar-toggle]{top:6px!important}:root[data-retro-skin] [data-session-title]>div>.min-w-0{height:100%!important;display:flex!important;align-items:center!important}:root[data-retro-skin] #root:not([aria-hidden]) [data-slot=sidebar-header],:root[data-retro-skin] #root:not([aria-hidden]) [data-session-title]>div>.min-w-0,:root[data-retro-skin] #root:not([aria-hidden]) [data-slot=home-panel],:root[data-retro-skin] #root:not([aria-hidden]) [data-component=new-session],:root[data-retro-skin] #root:not([aria-hidden]) [data-slot=automations-header],:root[data-retro-skin] #root:not([aria-hidden]) .settings-screen,:root[data-retro-skin] #root:not([aria-hidden]) .rs-bar{-webkit-app-region:drag;app-region:drag}:root[data-retro-skin] #root:not([aria-hidden]) [data-slot=home-panel]>div,:root[data-retro-skin] #root:not([aria-hidden]) [data-component=new-session]>div,:root[data-retro-skin] #root:not([aria-hidden]) .settings-screen>div,:root[data-retro-skin] #root:not([aria-hidden]) [data-session-title] .session-header-actions,:root[data-retro-skin] #root:not([aria-hidden]) [data-slot=session-review-toggle],:root[data-retro-skin] #root:not([aria-hidden]) [data-slot=session-review-panel-toggle],:root[data-retro-skin] #root:not([aria-hidden]) [data-slot=collapsed-sidebar-toggle],:root[data-retro-skin] #root:not([aria-hidden]) [data-component=resize-handle],:root[data-retro-skin] #root:not([aria-hidden]) .rs-wc,:root[data-retro-skin] #root:not([aria-hidden]) .rs-sm,:root[data-retro-skin] #root:not([aria-hidden]) .rs-grp,:root[data-retro-skin] #root:not([aria-hidden]) :is([data-slot=sidebar-header],[data-session-title]>div>.min-w-0,[data-slot=automations-header],.rs-bar) button,:root[data-retro-skin] #root:not([aria-hidden]) :is([data-slot=sidebar-header],[data-session-title]>div>.min-w-0,[data-slot=automations-header],.rs-bar) a,:root[data-retro-skin] #root:not([aria-hidden]) :is([data-slot=sidebar-header],[data-session-title]>div>.min-w-0,[data-slot=automations-header],.rs-bar) input,:root[data-retro-skin] #root:not([aria-hidden]) :is([data-slot=sidebar-header],[data-session-title]>div>.min-w-0,[data-slot=automations-header],.rs-bar) textarea,:root[data-retro-skin] #root:not([aria-hidden]) :is([data-slot=sidebar-header],[data-session-title]>div>.min-w-0,[data-slot=automations-header],.rs-bar) select,:root[data-retro-skin] #root:not([aria-hidden]) :is([data-slot=sidebar-header],[data-session-title]>div>.min-w-0,[data-slot=automations-header],.rs-bar) [role=button],:root[data-retro-skin] #root:not([aria-hidden]) :is([data-slot=sidebar-header],[data-session-title]>div>.min-w-0,[data-slot=automations-header],.rs-bar) [role=menuitem],:root[data-retro-skin] #root:not([aria-hidden]) :is([data-slot=sidebar-header],[data-session-title]>div>.min-w-0,[data-slot=automations-header],.rs-bar) [role=tab],:root[data-retro-skin] #root:not([aria-hidden]) :is([data-slot=sidebar-header],[data-session-title]>div>.min-w-0,[data-slot=automations-header],.rs-bar) [contenteditable],:root[data-retro-skin] #root:not([aria-hidden]) :is([data-slot=sidebar-header],[data-session-title]>div>.min-w-0,[data-slot=automations-header],.rs-bar) [data-slot=session-location-trigger],:root[data-retro-skin] #root:not([aria-hidden]) :is([data-slot=sidebar-header],[data-session-title]>div>.min-w-0,[data-slot=automations-header],.rs-bar) [data-component=button-v2],:root[data-retro-skin] #root:not([aria-hidden]) :is([data-slot=sidebar-header],[data-session-title]>div>.min-w-0,[data-slot=automations-header],.rs-bar) [data-component=icon-button-v2],:root[data-retro-skin] #root:not([aria-hidden]) .rs-bar-btn,:root[data-retro-skin] #root:not([aria-hidden]) .rs-tray-btn{-webkit-app-region:no-drag;app-region:no-drag}:root[data-retro-skin] #review-panel{--tabs-bar-height: 34px !important;position:relative!important;padding-top:var(--rs-titlebar-h)!important;box-sizing:border-box!important;border-left:none!important}:root[data-retro-skin] #review-panel>[data-slot=session-review-content]{min-width:100%!important;position:relative!important;z-index:2!important}:root[data-retro-skin] [data-session-title] .session-header-actions{position:fixed!important;top:6px!important;inset-inline-end:44px!important;height:28px!important;z-index:45!important;display:inline-flex!important;align-items:center!important}:root[data-retro-skin] [data-session-title] .session-header-actions>div.size-7[aria-hidden]{display:none!important}:root[data-retro-skin] [data-session-title] .session-header-actions>[data-slot=session-review-toggle]{position:fixed!important;top:6px!important;inset-inline-end:12px!important;height:28px!important;display:inline-flex!important;align-items:center!important;visibility:visible!important;z-index:46!important}:root[data-retro-skin] #review-panel [data-slot=session-review-panel-toggle]{display:none!important}:root[data-retro-skin] [data-pane-row]:not(:has(>[data-slot=session-side-panel-presence]>[data-slot=session-side-panel-content]>[data-slot=session-side-region]>[data-slot=session-side-region-presence]>#review-panel:not([aria-hidden=true]))) [data-session-title]>div{padding-inline-end:225px!important}:root[data-retro-skin] .session-header-fade{display:none!important}:root[data-retro-skin] [data-slot=session-chat-panel] [data-scrollable]{scroll-padding-top:calc(var(--rs-titlebar-h) + 14px)!important;scrollbar-gutter:stable!important}:root[data-retro-skin] [data-slot=vertical-tabs-sidebar] [data-slot=vertical-tabs-scroll]{flex:1 1 auto!important;-webkit-mask-image:none!important;mask-image:none!important}:root[data-retro-skin] [data-slot=vertical-tabs-sidebar] [data-titlebar-tab-list][data-dragging=true] [data-titlebar-tab-slot]{will-change:transform}:root[data-retro-skin] [data-slot=vertical-tabs-sidebar] [data-titlebar-tab] [data-slot=tab-title]{-webkit-mask-image:none!important;mask-image:none!important;overflow:hidden!important;text-overflow:ellipsis!important}:root[data-retro-skin] #review-panel .session-review-v2-tabs-bar{height:34px!important;min-height:34px!important;max-height:34px!important;box-sizing:border-box!important;padding-top:0!important;padding-bottom:0!important;overflow:visible!important;align-items:center!important}:root[data-retro-skin] #review-panel .session-review-v2-tabs-bar [data-slot=tabs-list]{height:100%!important;align-items:center!important}:root[data-retro-skin] #review-panel [data-component=tabs] [data-slot=tabs-trigger-wrapper]{flex:0 1 auto!important;min-width:64px!important;max-width:175px!important}:root[data-retro-skin] #review-panel [data-component=tabs] [data-slot=tabs-trigger-wrapper]:has(>[data-selected]){flex:0 0 auto!important;min-width:fit-content!important;max-width:220px!important}:root[data-retro-skin] #review-panel [data-component=tabs] [data-slot=tabs-trigger-wrapper] [data-slot=tabs-trigger]{justify-content:flex-start!important;padding:0 22px 0 8px!important;gap:5px!important;text-align:left!important}:root[data-retro-skin] #review-panel [data-component=tabs] [data-slot=tabs-trigger-wrapper] [data-slot=tabs-trigger-close-button]{right:4px!important}:root[data-retro-skin] [data-component=session-activity-chips]{margin-bottom:5px!important}:root[data-retro-skin] .sd-agent{background:transparent!important;border:1px solid var(--v2-border-border-muted)!important;font-size:10px!important;padding:0 4px!important}:root[data-retro-skin]:not([data-retro-skin=macos-aqua]):not([data-retro-skin=macos-brushed-metal]) #review-panel .session-review-v2-tabs-bar [data-slot=tabs-list]{height:calc(100% + 1px)!important;margin-bottom:-1px!important;align-items:flex-end!important;padding-top:4px!important;padding-bottom:0!important;gap:3px!important}:root[data-retro-skin]:not([data-retro-skin=macos-aqua]):not([data-retro-skin=macos-brushed-metal]) #review-panel .session-review-v2-tabs-bar [data-slot=tabs-trigger-wrapper]{height:26px!important;margin-bottom:1px!important}:root[data-retro-skin]:not([data-retro-skin=macos-aqua]):not([data-retro-skin=macos-brushed-metal]) #review-panel .session-review-v2-tabs-bar [data-slot=tabs-trigger-wrapper]:has(>[data-selected]){height:29px!important;margin-bottom:0!important;border-bottom:none!important;position:relative!important;z-index:3!important}:root[data-retro-skin] #review-panel .session-review-v2-tabs-bar [data-slot=tabs-list]>.sticky{align-self:center!important;height:24px!important;margin-left:4px!important;margin-bottom:1px!important}:root[data-retro-skin] #review-panel .session-review-v2-tabs-bar [data-slot=session-side-panel-actions]{padding-inline-end:6px!important}:root[data-retro-skin] .sd-branch-badge{background:transparent!important;border:none!important;padding:0 3px!important;border-radius:0!important}:root[data-retro-skin] .sd-root{padding-top:6px!important}:root[data-retro-skin] [data-slot=session-chat-panel]>div:first-child:not([data-slot=session-header-drag]),:root[data-retro-skin] #review-panel,:root[data-retro-skin] #bottom-panel,:root[data-retro-skin] [data-slot=home-panel],:root[data-retro-skin] [data-component=new-session],:root[data-retro-skin] [data-slot=automations-panel],:root[data-retro-skin] .settings-screen{border-radius:0!important;border-top:none!important;border-bottom:none!important;box-shadow:none!important}:root[data-retro-skin] [data-slot=home-panel],:root[data-retro-skin] [data-component=new-session],:root[data-retro-skin] .settings-screen{position:relative!important;padding-top:var(--rs-titlebar-h)!important;margin:0!important;width:100%!important}:root[data-retro-skin] [data-slot=automations-panel]{margin:0!important;width:100%!important}:root[data-retro-skin] [data-slot=home-panel]:before,:root[data-retro-skin] [data-component=new-session]:before,:root[data-retro-skin] .settings-screen:before{content:"";position:absolute;top:0;left:0;right:0;height:var(--rs-titlebar-h);z-index:30;pointer-events:none;box-sizing:border-box}:root[data-retro-skin] #review-panel:after{content:"";position:absolute;top:0;left:0;right:0;height:var(--rs-titlebar-h);z-index:1;pointer-events:none;box-sizing:border-box}:root[data-retro-skin] [data-slot=vertical-tabs-mount]{border-right:none!important;box-shadow:none!important}:root[data-retro-skin] [data-slot=vertical-tabs-mount]:after{content:"";position:absolute;top:var(--rs-titlebar-h);bottom:0;right:0;width:1px;pointer-events:none;z-index:20}:root[data-retro-skin] #review-panel:before{content:"";position:absolute;top:var(--rs-titlebar-h);bottom:0;left:0;width:1px;pointer-events:none;z-index:25}:root[data-retro-skin] .settings-screen .settings-tab-header{padding-top:24px!important}:root[data-retro-skin] .settings-screen>.settings[data-component=tabs-v2][data-variant=settings][data-orientation=vertical]>.settings-sidebar{padding-top:24px!important}.rs-sm{position:fixed;z-index:99995;-webkit-user-select:none;user-select:none;box-sizing:border-box;text-align:left}.rs-sm div,.rs-sm section,.rs-sm button,.rs-sm span{box-sizing:border-box}.rs-sm-icon{flex:none;display:block}.rs-sm-label{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.rs-sm-dot{flex:none;width:7px;height:7px;border-radius:9999px!important}.rs-sm-dot--running{background:#2ab83e;box-shadow:0 0 0 1px #00500059}.rs-sm-dot--attention{background:#e87a00;box-shadow:0 0 0 1px #78300073}.rs-sm--xp{left:0;bottom:40px;width:404px;max-width:calc(100vw - 12px);border-radius:7px 7px 0 0!important;border:1px solid #0c327d;border-bottom:none;background:#1b63d9;padding:0 2px;box-shadow:inset 0 1px #7eb6ff,inset 1px 0 #4893f4,inset -1px 0 #1959c8,5px 5px 16px #000e3c7a;overflow:hidden;font-family:Tahoma,Verdana,sans-serif;color:#000}.rs-sm-xp-header{margin:0 -2px;height:62px;padding:7px 11px;display:flex;align-items:center;gap:11px;background:linear-gradient(180deg,#1e6be2,#4898fc 8%,#2e7fee 18%,#1d68de 54%,#1557c9 92%,#1049b2);box-shadow:inset 0 1px #ffffff73;color:#fff}.rs-sm-xp-avatar{width:46px;height:46px;flex:none;border-radius:5px!important;border:2px solid #ffffff;background:#69b7ff;box-shadow:1px 2px 4px #000e418c,inset 0 0 0 1px #00000038;overflow:hidden;display:flex;align-items:center;justify-content:center}.rs-sm-xp-avatar svg{width:100%;height:100%;display:block}.rs-sm-xp-user{min-width:0;display:flex;flex-direction:column;gap:2px}.rs-sm-xp-username{font-family:Trebuchet MS,Tahoma,sans-serif;font-size:17px;font-weight:700;line-height:1.1;color:#fff;text-shadow:1px 1px 2px #092466}.rs-sm-xp-sub{font-size:11px;color:#d8ebff;text-shadow:0 1px 1px #0b2d7a;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.rs-sm-xp-orange-rule{margin:0 -2px;height:2px;background:linear-gradient(90deg,#1457cb,#e08e32 14%,#f7b552,#e08e32 86%,#1457cb)}.rs-sm-xp-body{display:flex;align-items:stretch;min-height:310px;max-height:min(460px,calc(100vh - 155px));background:#fff}.rs-sm-xp-left{flex:1 1 218px;min-width:0;background:#fff;border-right:1px solid #95bdee;display:flex;flex-direction:column}.rs-sm-xp-left-scroll{flex:1 1 auto;min-height:0;padding:7px 6px 4px;display:flex;flex-direction:column;gap:2px;overflow-y:auto}.rs-sm-xp-allwrap{flex:none;padding:0 6px 6px}.rs-sm-xp-allbtn{width:100%;display:flex;align-items:center;justify-content:center;gap:8px;padding:5px 8px;border:none;border-radius:2px!important;background:transparent;color:#1c1c1c;font:inherit;font-size:12px;font-weight:700;cursor:pointer}.rs-sm-xp-allbtn:hover{background:#2f71cd;color:#fff}.rs-sm-xp-greenarrow{width:18px;height:18px;border-radius:3px!important;border:1px solid #1d6e1d;background:linear-gradient(180deg,#77d164,#3fa63f 45%,#268426);box-shadow:inset 0 1px #ffffff8c;color:#fff;font-size:9px;display:inline-flex;align-items:center;justify-content:center;padding-left:1px}.rs-sm-xp-right{flex:0 0 180px;padding:7px 6px;background:#d3e5fa;box-shadow:inset 1px 0 #ebf4fe;display:flex;flex-direction:column;gap:2px;overflow-y:auto}.rs-sm-xp-item{width:100%;display:flex;align-items:center;gap:8px;padding:5px 7px;border:none;border-radius:2px!important;background:transparent;color:#1c1c1c;font:inherit;font-size:12px;line-height:1.25;text-align:left;cursor:pointer}.rs-sm-xp-item--pinned{padding:5px 6px;gap:9px}.rs-sm-xp-item[data-active=true]{background:#ebf3fe;font-weight:700;color:#003c74}.rs-sm-xp-item:hover{background:#2f71cd;color:#fff}.rs-sm-xp-item:hover small{color:#dcebff}.rs-sm-xp-text{min-width:0;display:flex;flex-direction:column;gap:1px}.rs-sm-xp-text strong{font-size:12px;font-weight:700}.rs-sm-xp-text small{font-size:10.5px;color:#707070}.rs-sm-xp-divider{height:1px;margin:4px;background:linear-gradient(90deg,transparent 0%,#d2d2d2 15%,#d2d2d2 85%,transparent 100%)}.rs-sm-xp-place{width:100%;display:flex;align-items:center;gap:8px;padding:4px 7px;border:none;border-radius:2px!important;background:transparent;color:#0a246a;font:inherit;font-size:11.5px;line-height:1.25;text-align:left;cursor:pointer}.rs-sm-xp-place--bold{font-weight:700}.rs-sm-xp-place:hover{background:#2f71cd;color:#fff}.rs-sm-xp-right-divider{height:1px;margin:4px;background:linear-gradient(90deg,transparent 0%,#9ebee6 15%,#9ebee6 85%,transparent 100%)}.rs-sm-xp-footer{margin:0 -2px;height:42px;padding:0 11px;display:flex;align-items:center;justify-content:flex-end;gap:12px;background:linear-gradient(180deg,#4b97f5,#317ae6 14%,#2166d6 58%,#1651bc 92%,#1143a4);border-top:1px solid #6baef9}.rs-sm-xp-footbtn{display:inline-flex;align-items:center;gap:6px;padding:3px 7px;border:1px solid transparent;border-radius:3px!important;background:transparent;color:#fff;font:inherit;font-size:11.5px;text-shadow:0 1px 1px rgba(0,18,70,.72);cursor:pointer}.rs-sm-xp-footbtn:hover{background:#ffffff29;border-color:#ffffff73}.rs-sm-xp-badge{width:23px;height:23px;border-radius:3px!important;border:1px solid #ffffff;display:inline-flex;align-items:center;justify-content:center;color:#fff;box-shadow:inset 1px 1px #fff6,1px 1px 2px #000f3c73}.rs-sm-xp-badge--amber{background:linear-gradient(135deg,#ffd76a,#eca01c 52%,#c86f04)}.rs-sm-xp-badge--red{background:linear-gradient(135deg,#f1aa97,#e55c38 48%,#c42d04)}.rs-grp-menu{position:fixed;z-index:99995;width:248px;max-width:calc(100vw - 16px);-webkit-user-select:none;user-select:none;box-sizing:border-box;overflow:hidden}.rs-grp-menu div,.rs-grp-menu button,.rs-grp-menu span{box-sizing:border-box}.rs-grp-menu--xp-luna{bottom:40px;border-radius:3px 3px 0 0!important;border:1px solid #003c74;background:#fff;box-shadow:2px 3px 8px #000f4157;font-family:Tahoma,Verdana,sans-serif;color:#000}.rs-grp-menu--win95-classic{bottom:38px;padding:3px;background:silver;box-shadow:inset -1px -1px #0a0a0a,inset 1px 1px #fff,inset -2px -2px gray,inset 2px 2px #dfdfdf,2px 2px #00000052;font-family:"Microsoft Sans Serif",Tahoma,sans-serif;color:#000}.rs-grp-list{max-height:min(300px,calc(100vh - 120px));overflow-y:auto;padding:3px;display:flex;flex-direction:column;gap:1px}.rs-grp-row{display:flex;align-items:center;border-radius:2px!important}.rs-grp-item{flex:1 1 auto;min-width:0;display:flex;align-items:center;gap:7px;padding:5px 7px;border:none;background:transparent;color:inherit;font:inherit;font-size:12px;text-align:left;cursor:pointer}.rs-grp-close{flex:none;width:20px;height:20px;margin-right:3px;border:none;border-radius:2px!important;background:transparent;color:inherit;font-size:13px;line-height:1;opacity:0;cursor:pointer}.rs-grp-row:hover .rs-grp-close,.rs-grp-close:focus-visible{opacity:.78}.rs-grp-close:hover{opacity:1!important;background:#ffffff38}.rs-grp-menu--xp-luna .rs-grp-row:hover{background:#2f71cd;color:#fff}.rs-grp-menu--xp-luna .rs-grp-row[data-attention=true]{background:#fff2dc;font-weight:700;color:#8c4200}.rs-grp-menu--xp-luna .rs-grp-row[data-attention=true]:hover{background:#e57e12;color:#fff}.rs-grp-menu--win95-classic .rs-grp-row:hover{background:navy;color:#fff}.rs-grp-menu--win95-classic .rs-grp-row:hover .rs-sm-dot--running{background:#6eff7a}.rs-sm--w95{left:2px;bottom:38px;width:254px;max-width:calc(100vw - 12px);display:flex;padding:3px;background:silver;box-shadow:inset -1px -1px #0a0a0a,inset 1px 1px #fff,inset -2px -2px gray,inset 2px 2px #dfdfdf,3px 3px #00000057;font-family:"Microsoft Sans Serif",Tahoma,sans-serif;color:#000}.rs-sm-w95-banner{flex:none;width:24px;padding:8px 0;background:gray;display:flex;align-items:flex-end;justify-content:center;gap:4px;writing-mode:vertical-rl;transform:rotate(180deg);letter-spacing:.03em}.rs-sm-w95-brand{color:silver;font-size:14px;font-weight:700}.rs-sm-w95-ver{color:#fff;font-size:14px;font-weight:400}.rs-sm-w95-items{flex:1 1 auto;min-width:0;padding:2px 0;display:flex;flex-direction:column;max-height:min(440px,calc(100vh - 100px));overflow-y:auto}.rs-sm-w95-heading{padding:2px 10px 3px;font-size:10.5px;font-weight:700;color:#404040;text-transform:uppercase}.rs-sm-w95-item{width:100%;display:flex;align-items:center;gap:8px;padding:5px 10px;border:none;background:transparent;color:#000;font:inherit;font-size:12px;line-height:1.25;text-align:left;cursor:pointer}.rs-sm-w95-item[data-active=true]{font-weight:700}.rs-sm-w95-item:hover{background:navy;color:#fff}.rs-sm-w95-item:hover .rs-sm-dot--running{background:#6eff7a}.rs-sm-w95-sep{height:2px;margin:3px 4px;border-top:1px solid #808080;border-bottom:1px solid #ffffff}',EA="data:audio/mp4;base64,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",Na={"aim-classic--agent":"data:audio/mp4;base64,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","aim-classic--error":"data:audio/mp4;base64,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","aim-classic--permission":"data:audio/mp4;base64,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","amber-crt--agent":"data:audio/mp4;base64,AAAAHGZ0eXBNNEEgAAACAE00QSBpc29taXNvMgAAAAhmcmVlAAARL21kYXTeAgBMYXZjNjIuMjguMTAyAAH0r1VtVE0kBUOlsLn/jXv8V6tPJWImcd11Pe5d15pCr45069a5n/2H/R2WO9UiDCEAOk4euPpuZtD7x/Hpozn+Nrmlkqlnhoyp085m/1dFxhpnELZ4eQW53e/AaT+Xl3qkbTxj2/s17DT7fz50Z9fylxDP7ecNt19kjBwfo+sa5/88S25dYeo7YhcSzRHbidAiQoucteMwjPeh+kMc/6/H8gB7k8b67twHehMSibj/e8njs8fQnpGIesdgaQzoDnSe6MzQosVsRz63l71zwP4/6D8JHbbb9Nn04xCTyjvhMBC8r0Npf69/2Y3jcuQ2jKLJVPB3tQzLHbvC1NlDGtwF03wnGMRtFYOYSpNeA7cnM3JAZnKMM7lptiYWO7/v+9radxiI5e3+jWtai4aqTcgATtyLPPaBLEHpcmIu+63BK4I12ex3/tyqarbHG8GWVuM4VijpkPcEgKjvnCpwASqe2XzZdh2Zau+p19vXrPru/7ff2ez4+Gfv7+v13/Xf195eWf+3/xUAHx6/6/9jLyw/X3oUq/Ktq/jG2/quBCJChtV9zTtNyaIstgenreqHNsxW0f1682HhWtY0y9EczW2/MAhygKpSG55xKAh9UNiMP7Fx6f3HCNnPX51JuuQUlYBBeHVqoOH3f13Uj0/M8b6EzQHXA6wFsPhoGXsIV6FNBX1FQY8iuA6cGcmoLgcAHx/RauiDfdkbFJKsCWDyxKfpcHxZBBSMXSkcnzH+Pkb2iMeUolO1fFiZH7FwBPR28L3VWTHmWUn8xT8InAH6PL0nXz8n8+Cn79rgVpQrojfeMmP4xyAUkFaHJ4Ju4+w7iuUQTIO3gR/7rM7jho3cT2yCzJThPFfQPBXPt2gd3+IlXThv5QV8ZAXci+gBqYFbR2Q2jeJFYE5DYXiBv2lWGkGAaAd5AzAgzIEcj1LYsaE4IcUnN9Semsh10D5j2S65Nw9/QvVhFZGAcrkdVAL/KkCPTc22M9hecDrB1XMXrC+AAPb3qERWPQ2LRbKpdE4TNYXz/xvVQpcnjq/Hlzx66R661fPt3z9/D8+L/X+mqZ//GHr1Km9qnsK60pMP76+ymYpgegpWkkjvcLPIqnUcYKUwZBACRhdVNj1Y6hXzTWu7vgCCZF+h1rq8M8Rh0UUR7Kdnk1PVJdeVhX2lWfxlkhQVh9NOtlXcLDcv8CtAc2181DFgAAGnUu0ApxrFnOtlnBTU7gba2vGGGBEi8JL4D6wMAAGcwAAAJnt5/+exAAAAAvGLx5f1QAAABnM9Hpfk3jA6KAA0wAAye0AAB18AAAl9TAABpkVdLSlFKAYYYYYAAAAAAUVKwtMRbERqE9iFI0R8AT43gCIoXcpLopCZFCYbC+uKrXfGTjK783jWbqe2696/Dn/T9N/XLGNeteL6/+wcJQiQPo8yUcZ8/JsMWGtsDMpSVR95ntNU4nZaQ9kyuGmH5GUBdkXdMgzhWiLtYgVYbAlh2ux2tTtGAALHZwq5cx986XsrYf/XaKqWaUUyPLaKIODRum1F8cRw1yP702mvtXccyjsKQsRmxBwXRJORNoAzkjUUoAAAMTJixSqUwjpHMHvZBLLXUbrKDx+YIMgUMwQyxiutjhKdOWESAAAKy0vtvWflXjpyAAAABeOGh+m+q91qQAABeOPTd3/mu7cDW2YAAGTH8yAAGb/yPuwAANzEAAAAqvuyAAAy/xP7N0GPcP+fOaQowAMEENHGSFDlgOOOCBoSyXhWVmEYMfJgyeBncAE+N4AsyxMe1GJTCTQiGwv1y2643Xsm7JTj7eVPnz7Xv/2//bX+n9f/P/tn3/So5H//4ADi0kW27epndvcZcKJrkWo9e8dXkNgVotgQHR+cMpvL2yaR15d+eCSdUu/dRwmgnAK3Axkh1RLxlJnppAOAAACOWJDNTUrMzkhJpKjxMxNRogH082jK+lyAjcW+4oU5YAAAAAArKbosnOgAGlqDYjGmVlzUzbUDcnFdEGz+4RgGLD5aIAOs/7+fIAAAACVe/38MgAABSwvHwre5AAAAAI+f6u+aiwAFOlMYAAMoAAKRAAAp7Aly3lBLWYcmuGThRSEM5Idgi6mTWrJ0aXY1ZmqN/6Ygc5BrCEKeRjhJwTVoiiWkEyLoVggrth0MuuzE2PJyVEIUwlIz5PbYAhW3fAEqN4As2hMawuKBWKRmrQiHRuObzSq6qpzqw+PzvjWd15lf/u//pa/z/TzW+DsurgA5t0htZdX8s2Szvbc14TRC0Uc6aJNws38yxnRkx/q80VbrWWV5biweZMeumpwAHBAwMpG8u9nntAVrbHAwZGumkhT3Mqrfk1rbmsSacV0vrzRXKOSEi8AAAADldjp6cjV7rweFswic9fvvD/SRxgeo71jxgHZ/7QAAaD5PmgMkAHX8oI0ElETb5NCOTnAA0KABRfYLCpBwAOI3qdcnJYaDqX2/ru4qc+yT59pDOvtrzj7c/zM/9f/Td9cRGtXWJYyv6O+9bgUvLGN4YjF8duV5ibR0zI1DO4ZMbBomfV4LK1NLvc5ZToXaXiLscStSjijeQVY/trVJS02FeeWOISQqyVhTUoilAWIYxQZJPgfBrBzBOD4hZZRoIGql5lByHV9hV/mF+xhilKdi/xuxtm/TlpySB0FT21vt11qtYGMPoQAAAAADUTg4L9ewqQl5QAAwIUE3aOh0Bckd26JLEM1us4YUGEIIIAALvV+3/6osAAAAFHm+V5klPCiiimmlmGAOpyYhOdKNlfZ1S1WQkMUKoQLoiuABPjeAIhpVyENhkdB1b/2xfPFJqr9/Nsk8+86zP0+ONZ/5//F+XLNStUTgILCbPaMW2P6/xqoWaP5djbjeGk5oOxN6HLNV6DDeLIhZULSKUzlxbZUPTtt/VVIC06nc7mpZfEfhMUOf0eR40aLpPoDUauy58/VrACn/RqnBTfFsl4u2kOVxWeJqbC9mbX3hfrEZ5+pmH72byNZ7iyP8bVRjFBolAnFsokeJrr8wEYwAAAACmiWF41tY4PMPbI3POqOZ6wV9m/RjY8UAYTitixWsAK6Tg9P+W/6n0rsMaw6DumhIMEa/Y59XMkvjc+GYEHgRBhl8AQI3qqgbUgXDQtFAdCwdM1+eKz5641nEeONb0VzrR/H17Xz53pAEjrKq+BEk45+pVG+MP+vf4/oJCERtANwssBVI8mkz2i5lXduV+3fNYBh4F4/W+met1XjM9CY4AhAM3aX2bWaA3mN4pWeVXla+/eqzQpSCQtU21ojzDMdIXFkWbkqyYWAI3NvDSmWrynmbowcDTyVsXjekwAxM6onoiu1/keIvhMKAAAAAAK3txZqTrJRRo5YDjmmH5vsDV+oOmakSIoNRhgBU+Hr+Afz64Ap4v2WPL/06fN6HqFqslcfMjnMbBz7kA5AJvY03AybmQwjTGZXdWgJciCKPhm2t3Tiw9c4KeJKlBNUISosWpluzwn9E9d/UvO5KZb9wNESvKfABPjeAIhplhowhtcC0LB0LB0zB0L/zM58zNXV+OIy1+OOt7qupnnDjki43U8hy/bbq3656DUmNzi2h6As1aHx94+va2V3ochqOdtW1y7+nglQhptRVOKr72MyTXNlWXqIW/auTpCTZR0iPwAEMe/AtedfnDtSiHmZ0AACilWq+4MtSE7YMfsn36VBTiR5cjRcuEpNzEnDqcc2pwAAAAAAAcxgaGhIMxSLJELTGAAAKaNS2e4KrjGlsippVVUv4w0G1r+ydO97eCuOLItIaE+YWpznUtdw0dCjZ4qq6t7hVZcPBIrabZvyhEbfbsHVGPVIlEvOrlNfYWzuKx/n10Ucb8JA8OzDV4LM+rv1h25Y59VkwWEXA61RuAT43gDbqPZ3FRdGwdO/8vPzxvSXrnW9Side9/Xh4day5I45cq5RwAC2Ilaq6HHoGNqyC68S6Yd85quHtMlvEDzlTTlHqx+KruOuaAtx32kKHUUyw8xHgMdGYZ7vOEmLqxa4JZdw6pJkONdRzsIhEswte/OPtCyC+DqcYEZ9kkENAGTcb3GU3x3GrGwum2dkZb1QnOSK7GicLNQMn4DhUiwAAABHU/jYafr9Pk9P1lLVM9V8FkZ3X03lyB6IrEzAUYiCJ4ZjfdGSjEeeQ9bSCUBEfMvxE1LIPL1lt5Z1MSS08qGMXJ+0dTh78RSVBx6LpYorqJdbLwFLSXp5NLry93gb88prb3t9AT9S8AT43gDZqpYZDR9W/8rVNc9/VVq6qZcnPWu9dzV1dS3FWqltzVgApeOtoRtykzjtf3yp6VbuMRiQuENuIzx61DfejJMprz3csrwufvPpWu1hJJimNesyt802nHfS06XxpCpRl1Msza9LMbY19blPvePibXz3YscbP7B7B/W99ezcVSqMFRbhY1GExBB87x3q1pFY1eSnNIUh/8v3HzGeNBgdFEeyzm7VpY0g3Pv1tNDVDTqACJOszvlO2SLJaHEii6UEJ7Jb4B8tQvJ1hfISEAE/2W/LiiiRiOcOKSHSQNelFRy6EXsZFCPnV1zl8lmksjAvPBR1mgLEbrzbgAT43gCIazYqPplDpH/vRaVaRxzdSXVXTd3cy0cUuZoqcBidi7j7n/ZO4jL/0RHNei8Z7NkyH3SaybN9V7V0lmHd7JJaFV8L56/65vtu8qNx9dqFtnQKOO59jAwV6P0eNbWFPAPDw8d9f2EcnyOzX86ZiZ3Bvb+26bjUdUa9FNyO21zCj6JyFNn384hErWEt0c/8FD5/MpHacGENgeKX8sE5FOZ2a01UGXf2RnzOswXP4Jl0bSZCt6Bc+OSNlTvVxX1fQD3+0FnoOuexdozkzSG7oDPk+UrQMBeYeICiy5tfTtWWy56AnxTz0UQj69O9Djct21dZdva4XeobJaAHizGxWezIAMfOV4xj9D4//e/gBPjeAIhr54EoYGYX/3JXF7nXjipMkpWlTepoCLzXfByEBo908HoPHurbP31Wpt0/Va2tSyFr2OA9S3bkS+6fFzehjcg20KtVl8LkTBU1ag2cQ4KxLnNVLpG4UdRaew3Gp2B/AOdLo3j2ZTX6usmFrUoHp6w5b1x25wVqGdEYGpR0c5QiRiidUU9zGw/SWooxBzDDs3UrepW5SyesuITPT1leiT5tNRAbSeojvSqRLgHpdIzsK+vyk2alGdxuPCvQhTs6VnUtF2RXRgkAo1c1nZUvJdCbXq0ixOYUtNsN0MiztL1IwE9ik8EDEvjo1GA4nRTr0GegEK1JiiQicG9pJgLugpijUpeljRHKIIJyF9W1BpUMqZyF2KcmbOTnUnCIFHhaK1DqXRSJwRvdMzMdieTO0v8qdnZHnktzlEJ1M1y5NT4JRlKOEyQmilmEJpoo4Qn0/sVYhCWyS66jUSBo0aknu/t3UAAAGMYwCE4wmmmihCcoFjwsULRQQhCpbIQrJqPDqfMr6kkdGKIS6mqrRiVy6pMLIF1M0LIXLCFkwjhCEIUWaNS8kU4nXECO5ynGBDtvUv6bSJ9FwgN5wAT43gCIaayzFAmGomCI3CJHCIn/7+N1dc9b+MTv27RqqnHPf1KtWa9L146pKgMrN8FajJyDLFL7LGnRGWpKDZyxIbG8S+pmxTudWmpuAsgATg1OKO7iB9fhDvhhh5PJhgJslZzVyCFeAoDUfx9mLDDu8X870IObUkhCoeTuSCgpFMvJFHo4q44zE4swA549fmmr8na4H9/+z4SH1+BSUsAABWbnu/l/KMSYMVlNB1ZmLAQB16/8u8kvXEAAGKICzxZTjiF41leNT4v8PoayuMohhACWIAxgAABlAYrxSAMRq/i/m6GVgAAHhFjwgAOAAoDCD4RCADgAAAzttb292AAAAbG12aGQAAAAAAAAAAAAAAAAAAAPoAAACogABAAABAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAACZXRyYWsAAABcdGtoZAAAAAMAAAAAAAAAAAAAAAEAAAAAAAACogAAAAAAAAAAAAAAAQEAAAAAAQAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAACRlZHRzAAAAHGVsc3QAAAAAAAAAAQAAAqEAAAQAAAEAAAAAAd1tZGlhAAAAIG1kaGQAAAAAAAAAAAAAAAAAAFYiAAA+AFXEAAAAAAAtaGRscgAAAAAAAAAAc291bgAAAAAAAAAAAAAAAFNvdW5kSGFuZGxlcgAAAAGIbWluZgAAABBzbWhkAAAAAAAAAAAAAAAkZGluZgAAABxkcmVmAAAAAAAAAAEAAAAMdXJsIAAAAAEAAAFMc3RibAAAAGpzdHNkAAAAAAAAAAEAAABabXA0YQAAAAAAAAABAAAAAAAAAAAAAQAQAAAAAFYiAAAAAAA2ZXNkcwAAAAADgICAJQABAASAgIAXQBUAAAAAAL6hAAC+oQWAgIAFE4hW5QAGgICAAQIAAAAgc3R0cwAAAAAAAAACAAAADwAABAAAAAABAAACAAAAABxzdHNjAAAAAAAAAAEAAAABAAAAEAAAAAEAAABUc3RzegAAAAAAAAAAAAAAEAAAAW8AAAGSAAABAgAAATMAAAEyAAAAyAAAAP4AAAD0AAABIgAAARgAAAELAAAA/AAAARAAAAG9AAAA7wAAAAgAAAAUc3RjbwAAAAAAAAABAAAALAAAABpzZ3BkAQAAAHJvbGwAAAACAAAAAf//AAAAHHNiZ3AAAAAAcm9sbAAAAAEAAAAQAAAAAQAAAGJ1ZHRhAAAAWm1ldGEAAAAAAAAAIWhkbHIAAAAAAAAAAG1kaXJhcHBsAAAAAAAAAAAAAAAALWlsc3QAAAAlqXRvbwAAAB1kYXRhAAAAAQAAAABMYXZmNjIuMTIuMTAy","amber-crt--error":"data:audio/mp4;base64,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","amber-crt--permission":"data:audio/mp4;base64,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","macos-aqua--agent":"data:audio/mp4;base64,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","macos-aqua--error":EA,"macos-aqua--permission":"data:audio/mp4;base64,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","macos9-platinum--agent":"data:audio/mp4;base64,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","macos9-platinum--error":"data:audio/mp4;base64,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","macos9-platinum--permission":"data:audio/mp4;base64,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","nextstep--agent":"data:audio/mp4;base64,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","nextstep--error":EA,"nextstep--permission":"data:audio/mp4;base64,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","win95-classic--agent":"data:audio/mp4;base64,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","win95-classic--error":"data:audio/mp4;base64,AAAAHGZ0eXBNNEEgAAACAE00QSBpc29taXNvMgAAAAhmcmVlAAAb+21kYXTeAgBMYXZjNjIuMjguMTAyAAJkr1/FA9OYdFYStd8bepXE6b9W+I3w451Jnfs1j8+PHtzSffv/1HF8hwPF2J0R2/owhh0/C8xuPdef8v9OWYC4fyfA6YynN169rv+J1Wvgj3CGwJh7by38XcCXX/6f+vqr/R1gf8Q/aR665jWlmHxgziCpGC63Ad6a3aD1MZTzNyQadcWKQtWSKOk4c/FtgUXHAH4ne9JrXTd3gw7OGJtTQ0PDJUTlgxpnRI/G+O0jnTLCQVSVHevAB1BUMSJBBIG4vgP/z7Q/YvOFg0tAcNAcwRTp/nfcGgK7sVWsZoVCwAHKBQxJkNWWqgQddXV1YqjDjioXqurv1EvAi+F8inVxvkqYzN+ZTkPIcgCofz/8x6gIS5GD2Cd6BjwJMzediYm52EREEnCdY4ftfnhAqbEP9LzFnQPKP7+0DEGxCEZWV45OZB+nEDQCEWDYhswWQbwBXJ7Z+9t18MvPbLu8BeTHv/p6+77+/Hs4dPbH25f5SvfX+n7NX8fpOuenbrX1+n6uf2/p/7e/XfXt0X+gRB/LmxherZUXAQ0lbgKe8z0EmAOe5pn6Y4PBBogESNo9iNVQMB+bY/ds2Tftn9719vr/ZdPg9PhNz1vVtj+3Y37mJMgCxYN3L2729/6/d3bv7XrN7qBBJO5O8i5UWArBZKEAgwe6SqTiMDGVxsyNKkRyWFIWw1CcnKSSISQsBPfZF72jBL14TMzJ8HhBytT6+QxgOo5B0DYrxeLxf8bfr8F/9d6z2nMcw8M6f0nOOg6PuB5/IefzjyvuPuH3H2w+19oAAAAEgAAAAAAAAG8N5vNwDc3HtD2j2/WHrntHrPWB/c/uAP7H9p/aH9gf2kLkUj2Hb1FIlqEFwk5sb3a2XgMYdP6HrfxvX+4HPz83Sfwf4L+Afu38H90/dPZh7MAgcAFE967OiwwFwqTQqHQiHS2E6v1Of19b9fr4+88VXnip3xnHjzmsvvzMOnVc5Xnz4//UWSdKMTOaOuZvUvFbJaTskRCJObPX3GK2yOowWC07NsaOJNNXU1LSZMlbQAndMFguxeEDWQ5icS/G8cBxKevWmtRaUp0VevX3DBUrl6TZooxxgPDAb/mcjZX2vh2cnbOgFal35ewoa3BxjHcN+AAB7ZMoF+pTglAwQhoFCE/k0fJ/m0ssgKBeMfPOc93ZZv4SC8az3ZgAn7ckQA1UAO9M6Vj7uU9uaVqgL+nrAEoBARydq+RwSiID/iebdc4W8dqbbc30ruOC8Z0CDm2/aKi3ShIkQiRZEVLAD/Yt1wXqvu3ungEmN6/hkkB1Nhd9c/b+fs1m/8e/XH9dZ8Vd6vc7+M13x31bT2584z247/6j7ulLHUWIyOuDQ/McBL5jpE1S6a62i11AdUxX5/HYXlYjEXD2QAA1PQ4AeJoAL+VuznkCpFugEgBB1YALMMpQ/pf2JeiS/O72SVEHivNqoOMIUWDxuRaKAAAC9n2y8BliZiqwDV82nO/RQADHM2kfv/DVkABiUy2SRYVQNe0pQACIplz959sIsYChgQKh4Y2+YUz59/Q+siQLAOqyxjW9W0Tlek6OK7Xh3bSj1qSwd3+Y4pTIMXRzeaZxljGuw+aIIrHu0BF+OyeFqmNbiiWPZsaozid4xpr3r0AU2pjiFRJvHIItIw/89lPXzVfHAS43r+CS6qwns/bzt9/Hz/v3v29eM151V8MmsmXmkeOs85411rn/uPMl4wDJ0mWszaa00Wo/E38GJy+lRrX6zFca45L8LLJOwWlpEKAspwx6D17dySKzO4KPyJeAPXm6U12NRQAD1BnDyzmiGDL+pIsgqAPRzfxo4wg4Mpu17NAAssAYcwsK5S1Z+ccy4uHzU4lOAUAyVWHvnWxQADnbhg6krnTQNEADS3KIg2tK41RXZL4Xl3Yvi/bdX+t/6PF2AVlIGc3ner0Wiwy7pgLMOmhxl5a+nEY5Z+3aSNJgjLRZAifFvv59SOp9kWE5c88h1UbDYI+WM8xQieNT8s4R5atR3l1wUxwBLjeu9EkzCsOqsKvq/nz49p3n8/o/f7fbV9ecnndePrJk37LeHXfU5viZ/oOVnk0BQKkr3155iGRfRdhHnFTv93MvnDii8fNte9faHgNPLGBOFtHyjfb5hAdQ9YloriOmwutgOY9zyaUArNNuOK8szKKKt0ztbbGCfkdVRaepUVAA4POLOWgQceBEQIlPR924zdICJJfeQxRjxcq/iejzs7H6jDV0McbuC9WMc+y/7vX8erxxxrsNDDD0j69fzf8t3WVgSAButdQyP9uAn5t2ojAoTGfyS9gkeZH2SBM0zjz2m3t5V159bBErZCQRSTLE2aA7adfNX205UMiTmMXYkXSWjPau4pzHxfsHT6qbzGxcAS43oCAbzI7CwZJqrC9r3GN38evqfo1d8SuMd6u+bi6ePnvzO74lf/I945Qozm11pvQCg5njUo2O9bKXBZomaHc5v5vJ2kOZJiMEKMjR9gVlGP15lHW8vAgvsoe47dLuxBsyPjxRY71GiRy+Y4i7lMebW58N7x5EeIYpLYoyvcyRGaiA0VPSzmThtS520YpKR7PNUl1H7H+hZUx3d328rDfzalNAaKIOLCvUsuLxikh1tkDXl49n8/8juPCyuovRyhYVWOcTt6vrFcXpbtNYxxN+9jGE5QZ8ePnmOrj0vMSuX4hFYyM7JTrVJgJyGXDfq6jH2bvckNtdny3aYuHzMDZP0qlejfuU6rnQ8rLJRCZCLWy7PJ6L4P2lwAEUN640qB2GRMPVWFVN9fnznL9/fWvfXfmvvV5vW9NcytS397d8a7vV5/sPWhhBxBykUKvaIiGuVxontsbsEzIJNhaqhkb/FxDTejAoBmoUDHJoZSYol92+/dukYDI6FGW4s8FqDq1zUd40q9sDXgcYafOUmQoMyEECGnzcyEcdEWLp6++uBMl/eSRGFbki+cTlQyVMfc4lnCQ6gIRV9IYzicBoMQ72qVuS9TV6/LOp0jj9P9Dw9K/KvrmotDNONBAHt8CksKnuEo6wZme++7sT8ib1z6dtUhy8b5Np+7Z1UfqtzEwJxHld3uqOHjWOpY21/bGzHuS8yot6OWObzWaXt8EH7u+IRReRtxcBGjevrBsbCgOqsK5fOc+XifHr2V6ezqqvNc9b451VuHzxvq+b0z+R0YcRCGAfPUfQwJqMZIkbFovVvzVDmNmkc8aJV2UDAz46lYo0tpRooVyNiBSBuZUDM4225zN5zMKR35bTwKMOMswtx03LYZDbowzmameym2pAdOnDorpkaagWvNcq5TvmQy0Dp9wbBSrTZ84dLKEKPIBVLnh+nABE9IWvm3C6QggAx8+PuP03nJIzSKCmgNemZrlicjOpqz7ySdMKFEBCUKKUBiYb/57Jje3REap6iNkbbVhMcmA34snAWQzd20S34qnYXGJRg7SoQuFZOTrfMTOcqKvMWFQjYEZU/njJLnbGR3M54d03bW7dGIbgab44ASI3pJfJEwbDqrCl9c3uuuer9/qs9+fbq6rozrfXz1Vzh6+a03nUz/A992SXHL57kZMYNiz4A5bdBAQDYo5X48QlQqp+hZb8SlFs3c+y03gWEiItLZMj0GFaNMF+uKJcjxqzLBkwn0G1dEN5IU734EcOoVSa1E6xgJJFVnk4pgDFo+xc5rTm5qJiG4T7/dDqY34MIYhUkaR6jbq9ZGKKUnpYU1VmqDrxhhgAGYzlWftGSxDgr2CFKpKwDUfGo7k/kvXuNoYVF3OUQLx39rlpaU97yIue6uq00OnRljRWynRHMssKrCKf8qPp3e3HeK3mFv9tkwCIjDj0Mhemx1VdI9T/Q7k+rsLDmu+I/bHJLjvXnqwt/8b9DtsbcKDFOAEgN69oGBUKwsPVWFn3rvr7fDevPzw3/HX63dcN1LrVTni49eOeL3NSv9h0CuNABBnujaQVTpunzkdms7dQa9bDHAIDEjmjH4LJKqBpoLkxbJxMJQPXlH/ss0zPHYTrV1lKYjNEcjC1s6Rfr5LS5scM3ZuxysKY6VUFQHcY2BBByjTRGqrhhJtnYOMNa7kdIdg+wIsZPREZwAqrFNDaA5YThBJkDKnHXfq9bdJXA4JM1UeXeNO/VudC0mOAhgAAAKACAFbo80swP/MD3DQLKoyzd/Vt6VvLVgHzo+5eqbvnvs59328cty+TunySVg6dvC3QbA50r24dJRdl6j+Ep7P+OpIyll6Th+XftOYu4OgOj8S5m4ABGjev4mFQdVYWe21+unc9vX3zP7/XXsmcc9Zqp31vU0+OK4buR/sOoXgUsQDAUZ5NKFpyNjUM4cb33EIoMTJXb3T7CVNqQ4uMNYiwGq2qgBl4FU5E6IaEbiaF/SCIsxCYxQ2JbWoE0BaDz1S48cbxmIYcRslmgx2UdFEFLYjolOU0WJJPP/+ySCRzoCZ4NBMYOwOA9F5XCjA0QpzrIqivYigGNA0oVQTskubfMgRDMhAENahRYVhDjhU3ZpfB0oQAEGHKLFBjAfGzB8f14KK+CkxWA0WdLP/zrQp3pemXPrNiepqteoBqdrZyZT/nMofxJmf9d80+r2iH6R/JIeYNybyusXOuscI0HTeqY95stMPgnOujcieR/Hz4TgEaN6TXth6qws4tOV9z7/PxN/x1rrW9Re+OeM69dNPfrLmRdf7D9d2YFJ1Pq8wi5ijQpbPipewXDNs8uJ4N4JDgdxwcUCmFxDoPKu1yinqogWMCKIgK162V+LNkBDBkFlH5Kqo4mXic7DLdFEc46m8H5wIjuNbVVYcwZ5BM/motBJNokOOBJHTwlWhlw5qecGGZlahDAMFaWAdqYFxwcc0wxGaCsxPrxJjXKJa29nUEiwcdlIFFgYZvzxrdYHLHADRRQLHUL3VqMZW4xqpa+YhNotCfzvNkPdh8+nTlX/7wnkw513NP+/4f7lYwNEVtAfX895u6y5q/JIsuwaLBR826Vis2cj9IfQTHUo3fGXNEqBTVRwEWN67wOhsGxsKg6qwpxVT59k9eefqs59/1urzjnWaq+es1VvfrdzEj/YcUrkRRphojlx0WObfcgoWTalcj9kpYe1NRe3v8lphcjcLI4YYuOCPUQzkyXQb7N9tOjFxsr6qwuM3wiQiGMoPBYHM5FZsokzW45J9LhxIV4o1r2uhtwqUNSCtjSGMz/mUjlRbsufZpYQJ54wiO49GhAIogxeA52V3A5GWYiYzDTPd8UOiGJh2QyFtjC4yPX8x0/s9QFPDCgYOYYIbICxGvw81CdwUUF19UTEYPJTpfsBhy1MerjmqsRSqLYCN06hChg0d3DjnkuJYfnLfn6Zjrz6p65mG2PcLw8Y5k9u42wMGbJvpiEc39EcSyR77gARA3rpS4EwtXYX4+zmZvrufX6e3T1+n+ZJz1HfVXl1LfnF0lLp/1GcV2f6RAoVmpuA0DcVmoCt2mHrgrvktQjTT1Hc79KQGAUBs4GHTSRHwirHdvq5PAAr2TBZrfXBQKMGdzSHjfflK5CmndmPm/IT9bdlHmAxjdmnJYqIYAxlrAqwTHn3vgRVEKc+BIgnHIRMsL7zyTg8UkOFOKLCchnBhgnGkWMRrpP8fHwwE4twrEh9TF+P6v2ddXwpHMMQhHOYQEH3eFNzI8wF33qaO5JlLu78aazF+qolP8fNfzekOMbXDQAORO4O0tIWaHtb7y2aWzVY4Ie5etekslfk8o8O3JXvp3AQI3rEAb9A9VYV+PXn31Mz8fb8Tf9d/r9Zuaq+/MlKu7gGskmXK/0HhqzuUcpmjeDoGZkWgMT7AHz1AnFIk4HjmtAx4U4nsURknd9UGCwCwDAQ+2+XDgVGORt7l4TktqbRbKSVRrUeBNJ9Ka7VajuJX6qjyNEOvHb0b7YuLZjGDrlKq1YGq4+KQRqb+QlCDMwXKEAV250SWdGRs2E+gHFKMKRnTBRWk+gV69+vfQfhporIzQUij6uvFhjaudxajTJBDDhQoDmgasK3Dy50Aj0YBKeGSAw3HIhrpQbnvtRfaXU1MWLd+tY5Oe1we/3086pzfp8CNk5E/K7L17vLxz673VTPNV64bLYaAD8Bv7POWceCw/JgrRDqeIfoosus+yOAECN640yRQJh6qwuvl4857/G+f1+3tM5q+LJhxdd9VckA1UvEqf7jb6V89BjliCKMaPAh7ezwA1KYav1eudLOYz5VdgvEpwoh1w6FzvAp9zU6UqQbIAXPIwVKhd3eXslOGg6PJbKfd+ucgjSjckan+m1UEAYVsACDUTnERyJ5xWDkkQb/nG8gOnHZy3Dk9AIdlkpfGj9DAASoQGGpz9t72cQL1c+f9j+v9TlBaygI7o7FhXwaAqt7VGEwBGJcYR6yKvkHz32jZ4cVSgIBZpXCryB0ajGcw6/DDnjntCKLdfbdMx8gk9ZY/Ff32frw7kk4HWpAwO5Gvd1pwqBBkENuCoIdKzqXEPVpG/hb07hnwvRfMfO3ABAjevcDobD1VhX4rc8eZU8/n6rn17LzzV1N8JKXVv66TIj/caaTa4EAooZSqkUU3T2Yp+SKzHE9aXux0+5bCS/lFgR1HDg4hUiqgGoauLQzjxAnondHq7syNzQ1nJ40EcoANTLeubEBSMWV5y6Uw/Yiu2V6mIkNNekbIChBRSlHSuODxrlwYVOlNCJq0QgGOd+QgGz+XEMsK8qSsA4jhrEZ3E7unbjaTHweSv54kFByKMWEoYBwfi8p0MIIKIIIJxEBFU5Os+vTMDd+jEsLZkJBZbESGkGKrsZ+az2jlNjnlPJ907F494r9Qs4ODh6HuX8nnQm3Vrzv/3W8DMk/iuDKwY9iuPD4Q7/0fX1D+4w4v9g4ABCDevcDoThYeqsL292+vXTxX17/juvy/WaquMzRe+ueJT71SZB/uNTntFakAUQtSV0RRT81MjeK7B2Uv0ssHY1ZQJ3WmBygljwY6BjkLFNo25hilL6CpgP5mLJVvB6BQRJEvGQnnt0umeHxzq3VaS5AMP/+M2sTBNTrWKJNjuUUpRYphSFSpApms9Y+Dsk0OiQnhmGiLA0bXeTmEqGLfmQgcFRSnLiQBAcOhat1qkKHPUOGOny52Qu7jOket/i4nRjCsc9EvOQQrT+9WFQH15XeKUkleyafzFu+GqW/nupi2fKDE0bG2crGPnrYTZ3Hw/eXK3tXjOS+d+qLsDyiSWHZstAp+4eu85WDw7MP36Acq9Mcfy2Jv8AQQ3r3AkDQpCwtCwdTYXn1Va+31X28/X58zn+Pj4msnG5V3uTOD+vUpSK/yOVmPz/JIhRRcduxAOZJSA8ViumD/5+yZImh9wtznTdxamUIBRjU8FgJhIAy4N+5dacZv7UsJJc7EdHNLhLpWdO1jH7NfcMHjyOOMn0ro26tJh2UCuZaQgBYxaBtT2dEdHLmakx2w3m8WWFbiYKqp8Ho+apa3WOqek32jEgAACrGrfvPbb2QiCCA5SyTpzkX2wznD/QPWNHVwuClxKBWw+HdAbfLEm/uaYKhBR0cLh3RZqO4c5cHzx78u8raEtcHwGyvFvzuVh1KLteZD7FozQk7A8zivlcyOJhHVPjHZcJ/6TMCrPM+RX9PdkecdqcAD4N670phauwu+b3Xv+/fM+/6e2u/z1x7TJdTfVSr3wgurq8mQ/9h+GY45eSyxmanHpRYHugECLeVLndkq5xajt2nuokALlcYBzVE6KKj6+AgmivrTgHFNv/WE0kUw4UYuBZaE3R201RI3Uk4uKowQmrABiCngqsRCgoxHxEjQNaGGh/l+uOx41oEEUEGAKG6hqvrKRweEECUoROiIOJQARFcxIgB2DojsUEUV0lg2a0V3Jpis2Z6yFEAgWEiACcCYtD2enzY3cj54P6cQViZSWslJScdc6DysHRJBCpOJMrCJQEJoCZUxvPkGWIpKdH9slGNaCsHJgcUjAWSUqsodpjISINZw6BLXI/gvmfDCDR85cAPo3r7BGHqrC4/jjvrxxXz7fH2+Nc79e2uvF6qVYvJqoDJl1S8/2HQS74DQxYgxhxrRnjdPVRSx0CLDpCc0dP5O5fbT4KbiXllrmBVMNkvGFCNVploRk0HGUrI+yrNsOk0swZgYRYTzIiRhC5qccm6KaWmYo4472olNKUDSjghkKjFWFe8qjkFVU5gkBZHHFNGW0L0psVkZtOCGrkFMDSQwuWEZZzAIQUx/nqqRRm3nsNByrlnsf14facBAhRJJwnTAsGAL9D2YisWr2eqfXRUV8/LDG7tgZxmeR7bbrr6ZbIlmt/F80XD9L8ZvOzU4GT4m6hSyDSuhfDvysnooAE28Z/E5weW32t+d/LfWpaDsSiQ8Xby4BBjevrBsNCYmpsLz3UrvV+/nrck8d/VWu6ZrNb63JNvq8Skz/kFjeBHRhAZQPYR8AaZqCkcHZyG0ME5dRyle+L4EYVIo+OO1JV5kLhLwluH6dQBrIXFuPs8qCNB5eYKyLd8RhN87tUmbtkZo06b7JZoBkqIQ1nTb8GMZnzQSrckIEKhaAL5TFuZyuFbYBkbNeU9rKbWqmhFGNLmWpa9FzrQKBhaJI7//u0WSRnfCiET7xA0Y4mQxal/66ZiGOQdhnhHH6oNBrpqkyWq1MMInkjBxrjg9TA2WBUtTpurktvIsYoUqBNYK4RIhcUvJjBY56xESGDFrz8t6r9M8mfOo6LB1vIPqNSu01tfQ9rB78wYtZCoYcXqAnjaqx6v7L4ADoN6msOxQeTMzR2Fz9mueM5zrj17Vv1PPS8FcYzrJEikQZP8j+rbuTy2I5BA2siOCyT8EEmLDttIqcmZ0Xym4nT9qsgEZoPwKA7uW7Q45OHqdh8tbtvmKc4SN1zi/BJSpbbbTttq/daEYYVhZ4OKYMFxn3W9XU/1X5VMcaYxmWrjxcM9bsvn0zjW3CcsspRFoLw6Lu/23mbDAY2ZSV9pP3a+WmHciZHaHVkARrdxcgZDBmOFIWMXkBoWBG0n7vJbKCG4nNIbIslLmNN7V9ohlMqyqT30JXIsAURCCqrItcTwZnfYC2YmkFAEJHUARQhgN1yXIAASTIgFFFrpF09zuUDYkw2xPGRT32VEQGBrLnnZ42LIhLKwlnLm+dJXZRAheyiBHYcqgrYsRIfk3cnF2StW/+ssSF1v27/Z+Nn0upeC+BS0DRuHcUz4DXVrj5MzY89DRjtvAA7DeIoBZUEZqEMZGgK53ntzGcL3cqOkpkvJQm5iMtT9Q5obT7kbAfX5rvJ2iVeCzEJODu7udMzg2Xbfl7Voofk62U/RqSXOIGA0zADu9eB4oxCWDvXIbMAA2MzMDnihCBV4SCzIeMzIDMzMzIDMju74SP3fx/K4szNjMTgBYeTySGgE+DiACKhdqwKCv5r40uH5r+qogoKe01WtZtZdxtFkaC/qpLESxN6AMuHL0UOldKjP71wwrL4zAZMw+PjxDj4A94Q4HQAA7j7+8L+YA+bP7n+G8/v7++h/4+DA8Hv7+8KT/Hx8fAAAAADvvoAGT4BnfcswqZpLJKOT8u5mo0akFVVVVVVNHCaVOhJMsIl8AAAAOJbW9vdgAAAGxtdmhkAAAAAAAAAAAAAAAAAAAD6AAABFsAAQAAAQAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAoF0cmFrAAAAXHRraGQAAAADAAAAAAAAAAAAAAABAAAAAAAABFsAAAAAAAAAAAAAAAEBAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAkZWR0cwAAABxlbHN0AAAAAAAAAAEAAARaAAAEAAABAAAAAAH5bWRpYQAAACBtZGhkAAAAAAAAAAAAAAAAAABWIgAAZABVxAAAAAAALWhkbHIAAAAAAAAAAHNvdW4AAAAAAAAAAAAAAABTb3VuZEhhbmRsZXIAAAABpG1pbmYAAAAQc21oZAAAAAAAAAAAAAAAJGRpbmYAAAAcZHJlZgAAAAAAAAABAAAADHVybCAAAAABAAABaHN0YmwAAABqc3RzZAAAAAAAAAABAAAAWm1wNGEAAAAAAAAAAQAAAAAAAAAAAAEAEAAAAABWIgAAAAAANmVzZHMAAAAAA4CAgCUAAQAEgICAF0AVAAAAAADAlgAAwJYFgICABROIVuUABoCAgAECAAAAGHN0dHMAAAAAAAAAAQAAABkAAAQAAAAAHHN0c2MAAAAAAAAAAQAAAAEAAAAZAAAAAQAAAHhzdHN6AAAAAAAAAAAAAAAZAAABYgAAAV4AAAEUAAABGQAAAQcAAAESAAABGwAAAQwAAAEYAAABHgAAARUAAAEcAAABFAAAARkAAAEFAAABIQAAARUAAAEUAAABGAAAARsAAAETAAABFgAAAR8AAAFXAAABEQAAABRzdGNvAAAAAAAAAAEAAAAsAAAAGnNncGQBAAAAcm9sbAAAAAIAAAAB//8AAAAcc2JncAAAAAByb2xsAAAAAQAAABkAAAABAAAAlHVkdGEAAACMbWV0YQAAAAAAAAAhaGRscgAAAAAAAAAAbWRpcmFwcGwAAAAAAAAAAAAAAABfaWxzdAAAACWpdG9vAAAAHWRhdGEAAAABAAAAAExhdmY2Mi4xMi4xMDIAAAAyY3BydAAAACpkYXRhAAAAAQAAAAAxOTk4IE1pY3Jvc29mdCBDb3Jwb3JhdGlvbg==","win95-classic--permission":"data:audio/mp4;base64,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","winamp-classic--agent":"data:audio/mp4;base64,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","winamp-classic--error":"data:audio/mp4;base64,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","winamp-classic--permission":"data:audio/mp4;base64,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","xp-luna--agent":"data:audio/mp4;base64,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","xp-luna--error":"data:audio/mp4;base64,AAAAHGZ0eXBNNEEgAAACAE00QSBpc29taXNvMgAAAAhmcmVlAAAXXm1kYXTeAgBMYXZjNjIuMjguMTAyAAHIr1LszEpCCYVCYiCIrBV7yq5cK1zxFxkuqzSRL3aybva6r9RY5+fnxzbeTn8Xi87bz8+3xcerdMLJ3B6x+c/WbE2JmDFO6M0RRc56fzHsfsvi/Y+j+L8Xpt1+XqjLLLy+XLKENc82hBw7ezz+Lxdjn1YTCyZxxzsG0bRtGIsDRQ7k874/1f0f0frfV9ryufbloCMGkhORjRo0aNDBgwYEMAADxh7eIAAADGYQALZnn2dPHMQC7Lv8vl8vlyhDMNJycnJxooOHZydnxeLxc/Pt1Z4Bho0kIxo0MZqWWWXf5cssonRVVc+zpn2eOeeayiURAQiqtmefjnnnnmIAF0Rlll5csu/y9WWWU8REROBZB4eHh4efjbDw93sANYaA0gAAAAAAGwCAC7wuDDJ+fz+e8RhYuOAPn8/n8/nGBdeGGAw+xbRtw+32K8MOV4AFUnz+fz+Y7ExyAYfb7fYhJ8/L/7y+Xy+XLv6ojKcrskK6DJFlFc5QVeABTJ7Yu9t5DSZERd90WSETfTRE8+fZl9dmxfEd6vXXPP6hpX8ent8ePiwMz+rr7+O/8P069nfkXbS8pP1Utd4ISNnGzQ4l9xoU/hGr2x75m6vaA7DayAQyK8hp9ttf+R40DNbRfcyBaf0Hv/C2+ra4vXoYiAMerIDn57axxSA3QZgM8f5dXRqehux3f/eypWGcyd4OAjtrujY//w+3BdS+VtCU+tobk80Uaz/FXD9nSYRkEdL9iWwKSYwhRv8JDI2KNB43sDkraN59zTMH6m9duSP/naZC7fvryTNf1XmXPtok2i1SNmjaPc/+HJPJF5SHLYdBmcO5dtkbo2fzbwgnVdaq44LbOKa1FnunE4srhSwLo7hSUnmCjuwFuw1uWg2y1tXYGntd8oMTY4QE653ggR7Z6FzlWO576EBQmd1a3bto0WGCKYAIRGaopr37maU2YjjYwEA4QTA+RslQBO4mT1FgjI4B945L/ySNsb/p5P8bn74xqaaiC9fH/4UUSR9p6DblMaz3tgC6rY7PK62tF0d1SZ29A0ibBzgBTveqkHRGmIzxOua443u+tVnG7jnzUbuSpXWW66txXtJK0F36vuKbnqjy8i332G2L1NVeowSveQWzqygt+v4b47ERw8gAoorF995rnuckCRoKwDKycbnM4muyVLfSY1askrQWoCZpKLbQmgTiXSVkMx4TaTMqL4trxLCpxtVVFQmWbjdv5+GHwYNdRFWgk1RVIdFHr4L8aXE9krPHRW68/g5rVxJXwbRtyLEmo6aeYxshzJarCDOjt0NGjHp7s5c/g29/vHYxP6zLJIghSehfOxntACWj37Wup5PbCqEh+YV+/u7KJdHb2pAnaXCwVjQArgFMN6z0uEsRC6MjmFurcd/F+883M1vitc9UlRdIkp0yeV1LaDDrTyuYtZwHEB+x96TBbEvkmLkTzwX6qfunR0997vSyudFTBeDzGq2YH7fmejbB3Sk6a99quEJi6PAnDhqJZCCmtt8vgzGaN7h9rGg0rVOAQI9Cdx35WeXzG/+91rhLcomo6ZlImFfMKk9FMtEzE1snKa0zgaDtBBQEVCPZRMHactBBUdn93O+ab6D4OrTxqcsZ1FIFXWPY1JcXPbnY0zgqly2gjDmwm59cQszV+WPhu5QjzDOrvHIwiu8olW/ezoTZoQKWN4Kr1F+s1bGsG33+AJRHWbMHVRGG+EgtsWcUpYK3axk81MEvMzbdHXfbOLFIjSnAAVQ3rPUoEiNEISJoRIri/X39frurrWvf43xU54ukupKvcjkl6tr4y9+QXT/BViTAOG1RbNb/43psosrIDzestOyfBxs9H0er/Bk655KqGbbgb6dB3HAIPsxlBFBgY3uNZgnK2RCONRxRYNR4CXKJWhluWYA7J/VBhICHOzRuLuegKBeMyaJawNTs4Ec4T+KHc4tAtmzMaSBEhhFidJh2ieqK7LyfUoJbfcuQzyf0elKYD4CvSuUspB742xomMZhP+s35YdECr8MyebTZ1sJn0w+qGavz/2UOMX70bjtH3ZUZOsy77YK1mBIO1OGb4f95K9++3dgv/IG0Eg+E/Ct07Vzv6Spel+ABRDetlNYqkQIh0QhIWiIj1WqV+6pqT17ZdRdXSQirvboTzfmmdQNPsms8cc8uflRyO+hASL6rxYVMbBlOUyZv0GI4hIHGvmHeecf1uFtEhmNbwEWy+qu00hcIZi/NvSn+qXEQEweS/TAjSJPRu8pTbqNatwFjUzeFUuI8AJOG4f9X6K0D0S/aeYg3dnhczGyC4ZUANQMBoJN2yOKkgwEzu6FTWPFuO6eJvaKV2DqpEXauXpqmcqZdfCuaAtK7rg8CgNrJiRKUhQKrvaxbRbMwXtS9fRTo/GNM9O1Pp2UlzRo+c5tFUK5THI4AsSAEnAFjccD9Aa/E0eHVkdy4slR1/jqJ7i7CH7RwAUg3rrBmRoxFoRDpCCyVz9fb/HN6437e/mq1fOoq60kVDouU1cq3wHnvPoW1AWgS5vcXKg2jxGdwZtXRpoRp3Lc2Mb0dtrd3K3FtLU62RH52DyU5y9Z2gB5Sr3C5YhbaafAqTPQZJ0BgW3zrOaNLbPbSistA78dyMJ+xxSUyIiE/HqAsHcxs+uBN23tJ1+RfN65Drw0w5SPt8dU8TXzo1OL+bGWHjbJfCklcvU+zXp8mflO+bVsvfuOW+XIlWGhnkYY0e7u1CV9lwXxZJxIHcYOVlIYhUe1kpChB1zATXJUIEFPt2C56jnN59VQC0q4BQjevcEYujIOmQLnnieyc+16uePbu+J3xdVOMNbLjnS9VY6DZrAVhy4LV4njsga66515zF8a7eaI5Va/9IcOSO3OZoZkNGfPhty45o/PfbOR4g8QyUxKH3PWezHU4n2seGwxuYyRG7HdkNmkJskWPr5hWOa4FThbdfTi0PuLTcMo6QFtTkVSOnG8rLUjPm5aupGFTMGem8ZGSqc25F90zE3E41vGgZWRAA8p8ouI4A6vGUjQSLDThZrnYJIbwIvnxar9IWwFlUb9qWyLEPgS+bOB9Hn9LBDgrpyelBkSWdoIQBrcBFgqxFoBeTGhml5J+TZsPeeD1P4pvjUBSU9WE/NGMpKYSYLs8AT43rrRmTpiDohCQXzxrjjnjzVZrjd5xeZxFQA4p1658pxG+g81OZj7YyYDxKiRRKUB7r3tn/l1+cQ97MG5/ibYpzXc5gH4j8NHNcCf6j5tnHCNRxtBqKPqvupTjGMJjZzdlYH5F9+5ch0zI/IIDmNgSxrGOroeRGLsL9mEbxJjmNcyXHWeU3lQ+AxmSz5lRcfaeHeZzy6z6CZwrUCvyVytAZb3T6isp6mlBZ1OOJR+m23VQr1AEWWgVNLZYaj8nuxKQqCG8iNjKS6aJIRhHS4ohxIQ01sGUdlrIbM4JYNckHRVMV11IMQvZFr9H4Ne/pc659k3CuR/ByAAQ7KGub8ZrtIsQh81pcAE8N660VmaYg6FAvfrzXW+rzUzz6+Npfr2lAlS6tKdnUunUgp2XCNdCg+x/XMeq+FmKhi6izozJ4qS1D2BN2ZbGL3RyVCMs0UK10c/q3pIRDFvRtdLC6JyYNFqSbYlN2YdVzb5x51GHYWqKumklP1Q3oijFjvrW3+OKSQmNM7SxvAeXi+fMzijLd6jwdNzDseGBSPUG0fkxHdNx+G1rd0l+VdS3zRbiLE+GPkQniit5zO2kgRoeWaqSejA3qsZiIIsYy1LSzjaHkwEDoOpwVudSyWKK2zM8pmjSwd7Vsho5WvXQNhWobEjXBXFdXPCJyQrVgzI0gQI6aDhKnfhwcXmpJPO+Vip9oGU7Guagx3UKa41abXRucAE6N69shB6JA6VAscXffxKnC98ZPPvnR1fpKL6y8t0XcWaE46T3XQJLQFOwsx21O4ayLrrJwJnfqbCO3bl9Fn0lIT3mbpDcnkuws/4VybuHb/hytha1275X46emB1a9xC1wTHnYTYkLQ+4E3n3bnFmlJKbw7dhdg+lFjIFoxlGiy75zMTvUHpZUVCSGSSD/Adt9vaj7WoMk8bZhVJPwyST6GPFxReShMVVJ12jkEjPYF5mqyyAIRbVDENltkzD2o4GiAxsBoYgIyAKtr12VW2TAttBdKrhOgc72OwZYdKn3ziM3KjzXxRvd2sRYFw/GgNjz9hk+KbJaDV6Rze+I5eslusEWfEep2PSQi6BRw48iNEUnPDtcobu0OAEuN67wNl6VA6JBPGdZe/3731riuehxy+PcJdHS8da6v2TNDZtaK3XLIv/tGUMfP//XDndOo6mM2uNtIRPsWZwvqjbBpL074bpDLn9Xkxp6UmJ+qDY1hQYpFdbXSERz1ZU2WKOOoDiCJZROpFy11nSFKLE97oyyfSuhaVVW+dj2zfPSrQo1GNSaaUCz5cF6f2T1Y+EsM/BKJzS0SIsCBbZjc1J54K4HtK5WhIRLQTjcgH1oBGJCRgpgeKIlIAgUQLTIQxFY44m5EMGUoQ9RTmxMXfWVxrrZ0MHe8BEgNr2mBRkIZH/ZfGQ/SfvcWpxbX/kfLvdr2CgaDKYVbfq1SsTIXTq4mM6yAEJm/MAtEkmqHBuU9nABMjevTK0KB0ZB0JC0KBZVdb8+3NdZd58fNxKPPXyVxK0t0zVy0qcB4qMe4d650NyNLYj9dgzTB6hJaBfEeZusad/nxvmUZW8BR49bmcPtF2kkae6/cPE2tWf0yFbXeOvXDrSYopGdFEGm7pWPHHI8GQSUkfCS4PP5RB+KaC1s4veW2rHW8gWmYyBeBiVfmfzrQWXxvtvxug3i03000eE8/PE3iZnUitlWHIGCqW1DSJhcHnmNiJWpo1LVuPoKmbHDiBPJBK5HW2EkPUTnASFa8YhFSC8E4yLFApfKBPU4kAhA3PbqnBL9FyReL7lYxzEz8xrV8eOGz86HNxuto9Ov9+cER9beav4+WOvE2KP4ebm6n0kko3DmIcA2e0w3+YCRWtrOASw3rrBWUgtMIUEre/bXz/ic6qSuO7a5uiVpqNU0pz2upLsY5yALxvnQmU+WpeArTuBx+e4KjlE5ljbnrnf1ZEtrb/lc9/EkVgplDKIXi2ZVA+3crPX9OhSP3e0JyTckkuC5akG0SS6b+IqqSj1/ihqS4zE5NDLhIprW2frq5Qit8DZ33AUGG5IbIZuejtZIpISr0FcIPTBpKaPQNkViJlxsvR8FVgiimekUeG1dopcBYVSGkQZSvfSimSnnvnxdWmagXh1wCuh0BxC+tQvVE7ShxnJYKKzzhgr6hrRArbd2ivcJqYuURaVE2SRFwJxosuFXyB+/iUoV5r9BRcbaBVaJ0k+8njuF5LdLW3uAAS43rqz9EgdEgtEgnX6eePMnNxrN/r8vj3JMtOlJfEc0mkKAsfb/V8BL+QFlZEdyaGxBcBUOY/4v5DknSmlv+EK7ltIEBq+zizB3HYw281RvYUZ6eq9o9UUhLINd1KDb7wsa65jaIwv8byN0o1yEspjHhBpanKJKOe4hrxkt/fXtnooaEkXmdj09/g9yU0GOiMYC29jsteHKyliAqZK6KlhKKoeFil2NL6yeDqOiBA3c2YGFkBYEGsvydKBVEOl+SoNpvU6brp63yvqQwwjMmspsdUZidO2RjOkAayEabQ1awbIJEtxFhwiWFqOieqiwi6lIMt2VRdSytLc+6+mYjkQ4Cczt/BFMjsLTjhVPQcHImwWjXq8BKjeurRQWlQRvjXA8eY4zJ7eq4yqarU4I4uojjVTIL1/Cb//OEwG4bRR8oeTyo5+Z2Fdx63FsxZkPM3nSpTHzLh1z+RpXZucL/N/JOiuS1YSfCSmeyVt7bR9FZMjaykXr/cncrjXmKxaMVViEI/1cUZzzDG6qK+3uwmAjEKjDjRhgnTOhoENbYgAAZBGM8CRuhoxhz5EUqIcgitdcItNOgxK/WwqIALohO4wE4WgRCFjAwKRiMjqOTrBOCMCxXiJtVXaa3O5VUElF9z8DFDW5c0PQKDIFxs1To9UY6ndhwFKByrSewE/pTxxakoztVQGLNPEPBJALMEcMuhk4mvbWtu3KR+lZNZCBtSoNetcbpkBeHAEmN66tHRMHQoHRIJzXnPbJe741zeXrO/OVdVer1u9Vcq3MvTc2Do9r6V4p/gQOXgajbEqi+k/aeVmw7pB1i2eiZBo6k3jsSXgu7Z5IxWpzpI4fas3J2OTQLZYGuA446sgsYckNU9XErLm8tzl4FGjL1LliwdQ/xppiGLLEqQkAhNJOHs641/Y0EQDcEIaJhUTEBgIUnQQLb3dAQKCfByvIaIM6blIl9FYKZiAG5m10lea2Id8dmx0Ijc3rdkLhBCLHA1tGLKC60rFLCAmdAbAsHkCwFBkGm86ACpa3ccBNrEdTUmaVKwQrgGMUUQJJmJuMBQszqv+x8kC+i7I5vkHeUOZWGOJ/n6OOkwuuu9gd705NrPoL2M8gxpJ2CvjgqHxcoXAn4AEcN66wVjofTIFuus459m89nHPGXu9ulF3KuVaB1KUwYTWIZTF1h+f+u+Jca09QIc2cH4qhtPLFMzbxW3lubt1Z6+5NWvdCpWcwdibum89e8/A6CWYgVMKnnFh1Rq1S2E5WaYZXdrtdIwQT1bZ4THMgPFNNxMuKEkzhvLU6xQpcfwZMVMRQD2pcoJBOOCijCdskhm2MvmdgNgvOkFxBwPGhLwZ8RxeS8AAjCkpXcMXcsLP4WJUKp87pnSRw4SOz3mIC3ubqHx8q4iSA631ADEBaGiSzCgsQTjII0oeYp1mxAgEQJw2v7Sn/5Fme056jlFP07A3ECq6y6Gkt6H40qyZ7gAEUN630aCs3ToFlXv6a8cLRw5jOBe+JIy1lO8UbDR1127rX3DHdIWFR1s7y7KyEDL9lR43heh1o/1SPAO3ZphuhUjy5YVHwrdrUGWnnHYp4qy19aerTZqYwEEgqToCoJmfs3sVsKgdUaig1lFBOisKxHOEuClbdae0oTLgxi1TB5JKGhRGy+mIMRCbJTWYaQNL4sSxjsxNSHjNI0UmUJfEgoZIVoCBRmAwYVFGF2Bq2FtTOKGaKVIJa8VLyGqSpgZp7VKa0UTji9BDqsomFWrpbSV17AxM9kUTHKLIjyDVLNdOqAIFaFDIbSFyXLhkRQ/qU9z3qtW+lhwEEN6y0pqIdgoRx3HHfXHi+M1laxVS+MvfG1pUFBSqaUb2//KMggDrB856xkwH7qRcw0zw7bcl5rrrnDCv2G4KrYbjWK/zfotqhsLSOVWGbK2N40ake7tFcpLPNswshKocXKlkQQR1jCQAdbWWJ9MDXJWN+MwDXZM5A9YnGA1mlVZGLiDzVQhg1LMxk6tALDuHcbMQuTSGRhEjnRSyPJSwOwkbIaNIQu1M1YmlWg4vIHS9uW/VcgzbCz/5iXwr9NxOFqUGh+NHQqslRa5ZZ0z+lQ1dCjAdjfhvHE/Ug39Gi3KZrTnRkffU4SX9kZyT87VQ+VnzT42LBNa+rdSh7oUuCT76SDarwpYK1FJOzoBgRvPLdqRgKmYLdpq1a1I9spooK4941XinRgLzicOucPhT8yBvvvBJavIwniLWOut9AvCrGuK9iCFta7TroNUcCvKDOmcUFMir+9ZVaHADiNiHkoAkKB2KgoMAkERAERDXfGm44HMVFkk6vj8ff+3y7rJUFJOLVYb22sXmpcXhU9bdFswFImqk5sqNRYnSYtJubKLZcazc0EzrmjnmgfaZCabc5DBl3Cbc403zQGaGyk/RQjUSKqGK0WyApGLSfqUJyJMqNUsfvu7ercrA5jsUHk3AvquzP23gJGaMkqTRUIjAnEIJiVejbti7bJKjbJtiEbcokezU9EjUo6arNXSKZnS5KTuNef50UaxBCtBKBVtV/wt9Rad+y/1T6yiGhZKZ3dw65o58ufNzbnwHrx36c9i8Usd9ZS41rTNQC00hafu9ePJhcAAADR21vb3YAAABsbXZoZAAAAAAAAAAAAAAAAAAAA+gAAAOhAAEAAAEAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAJxdHJhawAAAFx0a2hkAAAAAwAAAAAAAAAAAAAAAQAAAAAAAAOhAAAAAAAAAAAAAAABAQAAAAABAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAJGVkdHMAAAAcZWxzdAAAAAAAAAABAAADoQAABAAAAQAAAAAB6W1kaWEAAAAgbWRoZAAAAAAAAAAAAAAAAAAAViIAAFQAVcQAAAAAAC1oZGxyAAAAAAAAAABzb3VuAAAAAAAAAAAAAAAAU291bmRIYW5kbGVyAAAAAZRtaW5mAAAAEHNtaGQAAAAAAAAAAAAAACRkaW5mAAAAHGRyZWYAAAAAAAAAAQAAAAx1cmwgAAAAAQAAAVhzdGJsAAAAanN0c2QAAAAAAAAAAQAAAFptcDRhAAAAAAAAAAEAAAAAAAAAAAABABAAAAAAViIAAAAAADZlc2RzAAAAAAOAgIAlAAEABICAgBdAFQAAAAAAv20AAL9tBYCAgAUTiFblAAaAgIABAgAAABhzdHRzAAAAAAAAAAEAAAAVAAAEAAAAABxzdHNjAAAAAAAAAAEAAAABAAAAFQAAAAEAAABoc3RzegAAAAAAAAAAAAAAFQAAAYkAAAGbAAAA8gAAARkAAAEHAAABCQAAAO8AAAEJAAABCQAAARcAAAEaAAABFQAAASQAAAEOAAABFgAAARMAAAEmAAABAgAAAPkAAAFcAAAA+AAAABRzdGNvAAAAAAAAAAEAAAAsAAAAGnNncGQBAAAAcm9sbAAAAAIAAAAB//8AAAAcc2JncAAAAAByb2xsAAAAAQAAABUAAAABAAAAYnVkdGEAAABabWV0YQAAAAAAAAAhaGRscgAAAAAAAAAAbWRpcmFwcGwAAAAAAAAAAAAAAAAtaWxzdAAAACWpdG9vAAAAHWRhdGEAAAABAAAAAExhdmY2Mi4xMi4xMDI=","xp-luna--permission":"data:audio/mp4;base64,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","macos-brushed-metal--agent":"data:audio/mp4;base64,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","macos-brushed-metal--permission":"data:audio/mp4;base64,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","macos-brushed-metal--error":"data:audio/mp4;base64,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"},za=new Set(["mZg9v2/b7hH2fr9/0v4v9X/9z7/b7/Y+","mZg9v2/b9eeL8+a/Bl//3D7v1D29f9nX","mTQ9D2/b9egff7fjrz+n2B7evxPuNLY8","JlSqFJgJCUbb53D8R6p1iwKHZrODOd00","lsSuEzVKmSLyUg/VTsMh6IogspTxGU8I","cuApbK3rXKZeslKgkfv6995jOA1z1P0f","W5wqrutwjiqkVUVd1V4XofefUImy4h27"]),Va=new Set(["mZg9v2/b9V9vuvLqrz/sfXy+/fGaqfZ9","mYw9vQil+364rb9fzr3vd9/jet+/4B+n","NMURN2gyuPLiHNjECNLASbEBNrxFA6Ar","eRRKlVMkwyQP7DuNBs+7x4MNvcYmIxL3"]),ja=new Set(["mZg9vQRIS/b4qKXGvVfv33//ED6gPtof","pvW7xFWEbaMxriilH03jNA0mpTxTHSHZ","q0xGZZAV1xkkobZA5IIAqjETxPtzHL9j","CYt6DCyVzqmULK/Y5PF1u2YhjHuqjt8B","a61790zmTxvVCb4unP7o+YcGiCCikAoI","qqLSklRiSqTniufahQ4AabZaAAAIABM5","XaplpsiZaqmaC5/q5dCoDHuGJkuPwKyr","jq/Ezxeqf3NbmcOZS8zXrhlPgdU/cNBW"]),Wa=/(?:^|\/)(staplebops|bip-bop|yup|alert|nope)-\d+[^/]*\.aac(?:$|\?)/i,AA="data:audio/aac;base64,";function Ha(t){if(!t)return;const A=t.match(Wa);if(A){const e=A[1].toLowerCase();return e==="nope"?"error":e==="alert"||/staplebops-0[25]/i.test(t)?"permission":"agent"}if(t.startsWith(AA)){const e=t.slice(AA.length+64,AA.length+96);if(za.has(e))return"error";if(Va.has(e))return"permission";if(ja.has(e))return"agent"}}function Ya(){const t=new WeakSet;let A;const e=(r,o)=>{if(r==="none"||typeof Audio>"u")return Promise.resolve();const d=Na[`${r}--${o}`];if(!d)return Promise.resolve();const i=new Audio(d);t.add(i);const f=A??HTMLMediaElement.prototype.play;return Promise.resolve(f.call(i))};return{play:e,installInterceptor:r=>{if(typeof HTMLMediaElement>"u")return()=>{};const o=HTMLMediaElement.prototype.play;A=o;const d=function(){if(!t.has(this)){const f=r();if(f.enabled&&f.skin!=="none"){const j=this.currentSrc||this.src||"",u=Ha(j);if(u)return e(f.skin,u)}}return o.call(this)};return HTMLMediaElement.prototype.play=d,()=>{HTMLMediaElement.prototype.play===d&&(HTMLMediaElement.prototype.play=o),A=void 0}}}}var Za=a.template('<svg><path d="M4 2.5h10l4.5 4.5v14.5H4z"fill=#FFFFFF stroke=#2A5EA8 stroke-width=1.4 stroke-linejoin=round></svg>',!1,!0,!1),Ja=a.template('<svg><path d="M14 2.5V7h4.5"fill=#D5E7FF stroke=#2A5EA8 stroke-width=1.2 stroke-linejoin=round></svg>',!1,!0,!1),qa=a.template('<svg><path d="M7 10.5h8M7 14h6"stroke=#7A9DD4 stroke-width=1.5 stroke-linecap=round></svg>',!1,!0,!1),Xa=a.template("<svg><circle cx=17.5 cy=17.5 r=5 fill=#3FA83F stroke=#186818 stroke-width=1.2></svg>",!1,!0,!1),Ua=a.template('<svg><path d="M17.5 14.8v5.4M14.8 17.5h5.4"stroke=#FFFFFF stroke-width=1.8 stroke-linecap=round></svg>',!1,!0,!1),Pa=a.template('<svg><path d="M12 3L2.5 11.2H5.5V20.5H10V14.5H14V20.5H18.5V11.2H21.5Z"fill=#F9D576 stroke=#8A5208 stroke-width=1.3 stroke-linejoin=round></svg>',!1,!0,!1),Oa=a.template('<svg><path d="M2 11.4L12 2.8L22 11.4"fill=none stroke=#CC3314 stroke-width=2.2 stroke-linecap=round stroke-linejoin=round></svg>',!1,!0,!1),La=a.template("<svg><rect x=10.2 y=14.5 width=3.6 height=6 fill=#7D4A18></svg>",!1,!0,!1),Ka=a.template("<svg><rect x=6.8 y=12 width=2.4 height=2.4 fill=#7CC0FF stroke=#265EA8 stroke-width=0.7></svg>",!1,!0,!1),$a=a.template("<svg><rect x=14.8 y=12 width=2.4 height=2.4 fill=#7CC0FF stroke=#265EA8 stroke-width=0.7></svg>",!1,!0,!1),_a=a.template("<svg><circle cx=10 cy=10 r=6.2 fill=#D8EEFF stroke=#1E5AC4 stroke-width=1.8></svg>",!1,!0,!1),te=a.template('<svg><path d="M7.2 7.2a4 4 0 0 1 5.2-0.5"fill=none stroke=#FFFFFF stroke-width=1.4 stroke-linecap=round></svg>',!1,!0,!1),Ae=a.template('<svg><path d="M14.8 14.8L20.5 20.5"stroke=#9C6418 stroke-width=3 stroke-linecap=round></svg>',!1,!0,!1),ae=a.template('<svg><path d="M14.8 14.8L20.2 20.2"stroke=#D99B38 stroke-width=1.2 stroke-linecap=round></svg>',!1,!0,!1),ee=a.template("<svg><circle cx=12 cy=12 r=8.8 fill=#FFFDF5 stroke=#245EDC stroke-width=1.8></svg>",!1,!0,!1),oe=a.template("<svg><circle cx=12 cy=12 r=7 fill=none stroke=#B8D4FA stroke-width=1></svg>",!1,!0,!1),ne=a.template('<svg><path d="M12 6.8v5.5l4 2.4"fill=none stroke=#D12D10 stroke-width=1.8 stroke-linecap=round stroke-linejoin=round></svg>',!1,!0,!1),re=a.template("<svg><circle cx=12 cy=12 r=1.4 fill=#1C4BA8></svg>",!1,!0,!1),ie=a.template("<svg><rect x=2.5 y=3.5 width=19 height=17 rx=2 fill=#FFFFFF stroke=#1E52B5 stroke-width=1.4></svg>",!1,!0,!1),se=a.template("<svg><rect x=3.2 y=4.2 width=17.6 height=4.2 rx=1 fill=#2A6CE8></svg>",!1,!0,!1),de=a.template("<svg><rect x=17.2 y=5.1 width=2.2 height=2.2 rx=0.4 fill=#E34E26></svg>",!1,!0,!1),le=a.template('<svg><path d="M6 12h12M6 15.5h8.5"stroke=#6B8AC0 stroke-width=1.5 stroke-linecap=round></svg>',!1,!0,!1),pe=a.template('<svg><path d="M2.5 5.5h7l1.8 2h10.2v12.5H2.5z"fill=#F9D56E stroke=#9A6408 stroke-width=1.3 stroke-linejoin=round></svg>',!1,!0,!1),ce=a.template("<svg><rect x=3.5 y=9 width=6 height=10 fill=#82B6F8 stroke=#265CA8 stroke-width=0.9></svg>",!1,!0,!1),be=a.template("<svg><rect x=2.5 y=4 width=19 height=16 rx=1.8 fill=#FFFFFF stroke=#1E52B5 stroke-width=1.4></svg>",!1,!0,!1),me=a.template("<svg><rect x=3.2 y=4.7 width=17.6 height=3.5 fill=#2A6CE8></svg>",!1,!0,!1),ge=a.template("<svg><rect x=13.5 y=8.2 width=7.2 height=11 fill=#CBE2FD stroke=#2A5CA8 stroke-width=0.9></svg>",!1,!0,!1),ue=a.template("<svg><rect x=2.5 y=4 width=19 height=16 rx=1.8 fill=#141923 stroke=#365A99 stroke-width=1.4></svg>",!1,!0,!1),xe=a.template("<svg><rect x=3.2 y=4.7 width=17.6 height=3.2 fill=#245EDC></svg>",!1,!0,!1),he=a.template('<svg><path d="M6.2 11.4L10 14L6.2 16.6"fill=none stroke=#52F074 stroke-width=1.8 stroke-linecap=round stroke-linejoin=round></svg>',!1,!0,!1),Fe=a.template("<svg><line x1=11.5 y1=16.6 x2=16.8 y2=16.6 stroke=#FFFFFF stroke-width=1.6 stroke-linecap=round></svg>",!1,!0,!1),ve=a.template("<svg><rect x=3 y=4 width=18 height=16 rx=2 fill=#E8EEF8 stroke=#2456A8 stroke-width=1.3></svg>",!1,!0,!1),we=a.template("<svg><rect x=3.7 y=4.7 width=16.6 height=3.4 fill=#2E74E6></svg>",!1,!0,!1),fe=a.template("<svg><circle cx=12 cy=14 r=3.6 fill=#FFD55C stroke=#9A6408 stroke-width=1.3></svg>",!1,!0,!1),ke=a.template("<svg><circle cx=12 cy=14 r=1.3 fill=#FFFFFF></svg>",!1,!0,!1),Ee=a.template("<svg><rect x=3 y=3.5 width=18 height=13.5 rx=1.8 fill=#63B4FF stroke=#1E4B94 stroke-width=1.4></svg>",!1,!0,!1),Ce=a.template('<svg><path d="M3.8 14.2c3-2.2 6.5-2.6 16.4-0.5v2.6H3.8z"fill=#46A832></svg>',!1,!0,!1),Be=a.template('<svg><path d="M9 17.5h6l1.5 3H7.5z"fill=#CBD4E2 stroke=#4D5F7A stroke-width=1.1 stroke-linejoin=round></svg>',!1,!0,!1),ye=a.template("<svg><rect x=2.5 y=6.5 width=19 height=11.5 rx=1.8 fill=#F2F4F8 stroke=#4A5D7A stroke-width=1.3></svg>",!1,!0,!1),De=a.template('<svg><path d="M5.5 10h2.2M9.5 10h2.2M13.5 10h2.2M17 10h1.6M5.5 13h3M10 13h4M15.5 13h3M7 15.6h10"stroke=#284B8A stroke-width=1.5 stroke-linecap=round></svg>',!1,!0,!1),Se=a.template('<svg><path d="M12 3.2c-5 0-9 3.6-9 8.2 0 4 3.2 7.2 7.2 7.2 1.2 0 2-0.7 2-1.7 0-0.5-0.2-0.9-0.2-1.3 0-0.8 0.7-1.4 1.6-1.4h1.9c3 0 5.5-2.1 5.5-4.9 0-3.5-4-6.1-9-6.1z"fill=#FFE488 stroke=#9A6408 stroke-width=1.3></svg>',!1,!0,!1),Ie=a.template("<svg><circle cx=7.8 cy=10.2 r=1.5 fill=#E04220></svg>",!1,!0,!1),Me=a.template("<svg><circle cx=11.2 cy=7.5 r=1.5 fill=#2468E0></svg>",!1,!0,!1),Qe=a.template("<svg><circle cx=15.2 cy=8.4 r=1.5 fill=#2FA030></svg>",!1,!0,!1),Re=a.template("<svg><circle cx=16.5 cy=11.8 r=1.4 fill=#9040C8></svg>",!1,!0,!1),Ge=a.template("<svg><circle cx=12 cy=12 r=8.5 fill=#3FA83F stroke=#186818 stroke-width=1.4></svg>",!1,!0,!1),Te=a.template('<svg><path d="M9.6 7.8L16.2 12L9.6 16.2Z"fill=#FFFFFF></svg>',!1,!0,!1),Ne=a.template('<svg viewBox="0 0 24 24"class=rs-sm-icon aria-hidden=true>'),WA=a.template('<span class="rs-sm-dot rs-sm-dot--attention"title="Needs attention">'),HA=a.template('<span class="rs-sm-dot rs-sm-dot--running"title=Running>'),ze=a.template("<div class=rs-grp-row><button type=button class=rs-grp-item role=menuitem><span class=rs-sm-label></span></button><button type=button class=rs-grp-close>×"),Ve=a.template("<button type=button role=menuitem><span class=rs-sm-label>"),je=a.template('<div role=menu aria-label="More open sessions"><div class=rs-grp-list>'),We=a.template("<div class=rs-sm-xp-divider>"),He=a.template('<div class="rs-sm rs-sm--xp"role=menu aria-label="Windows XP Start Menu"><div class=rs-sm-xp-header><div class=rs-sm-xp-avatar aria-hidden=true><svg width=36 height=36 viewBox="0 0 36 36"><defs><linearGradient id=rsXpAvSky x1=0 y1=0 x2=0 y2=1><stop offset=0% stop-color=#69B7FF></stop><stop offset=62% stop-color=#B9E1FF></stop><stop offset=100% stop-color=#DDF2FF></stop></linearGradient><linearGradient id=rsXpAvHill x1=0 y1=0 x2=0 y2=1><stop offset=0% stop-color=#7FD048></stop><stop offset=100% stop-color=#2D8B22></stop></linearGradient></defs><rect width=36 height=36 fill=url(#rsXpAvSky)></rect><path d="M0 24 Q11 17 20 22 T36 20 L36 36 L0 36 Z"fill=url(#rsXpAvHill)></path><rect x=8 y=8 width=20 height=15 rx=2 fill=#18263C stroke=#FFFFFF stroke-width=1.5></rect><path d="M12.5 13L16 15.6L12.5 18.2"fill=none stroke=#5BF07E stroke-width=2 stroke-linecap=round stroke-linejoin=round></path><line x1=17.5 y1=18.2 x2=22.5 y2=18.2 stroke=#FFFFFF stroke-width=1.8 stroke-linecap=round></line></svg></div><div class=rs-sm-xp-user><span class=rs-sm-xp-username>OpenCode</span><span class=rs-sm-xp-sub></span></div></div><div class=rs-sm-xp-orange-rule aria-hidden=true></div><div class=rs-sm-xp-body><div class=rs-sm-xp-left><div class=rs-sm-xp-left-scroll><button type=button class="rs-sm-xp-item rs-sm-xp-item--pinned"role=menuitem><span class=rs-sm-xp-text><strong>New Session</strong><small>Start a new chat</small></span></button><button type=button class="rs-sm-xp-item rs-sm-xp-item--pinned"role=menuitem><span class=rs-sm-xp-text><strong>Home</strong><small>Projects &amp; workspaces</small></span></button><div class=rs-sm-xp-divider></div><button type=button class=rs-sm-xp-item role=menuitem><span class=rs-sm-label>Search Sessions</span></button><button type=button class=rs-sm-xp-item role=menuitem><span class=rs-sm-label>Automations</span></button></div><div class=rs-sm-xp-allwrap><div class=rs-sm-xp-divider></div><button type=button class=rs-sm-xp-allbtn role=menuitem><span>All Sessions</span><span class=rs-sm-xp-greenarrow aria-hidden=true>▶</span></button></div></div><div class=rs-sm-xp-right><button type=button class="rs-sm-xp-place rs-sm-xp-place--bold"role=menuitem><span>Toggle Sidebar</span></button><button type=button class="rs-sm-xp-place rs-sm-xp-place--bold"role=menuitem><span>Side Panel</span></button><button type=button class="rs-sm-xp-place rs-sm-xp-place--bold"role=menuitem><span>Terminal</span></button><div class=rs-sm-xp-right-divider></div><button type=button class=rs-sm-xp-place role=menuitem><span>Control Panel</span></button><button type=button class=rs-sm-xp-place role=menuitem><span>Appearance</span></button><button type=button class=rs-sm-xp-place role=menuitem><span>Shortcuts</span></button><button type=button class=rs-sm-xp-place role=menuitem><span>Retro Skins</span></button><div class=rs-sm-xp-right-divider></div><button type=button class=rs-sm-xp-place role=menuitem><span>Switch Skin...</span></button><button type=button class=rs-sm-xp-place role=menuitem><span>Next Skin</span></button></div></div><div class=rs-sm-xp-footer><button type=button class=rs-sm-xp-footbtn><span class="rs-sm-xp-badge rs-sm-xp-badge--amber"aria-hidden=true><svg width=13 height=13 viewBox="0 0 16 16"><circle cx=6 cy=7 r=3.5 fill=none stroke=#FFFFFF stroke-width=2></circle><path d="M8.8 9.2L14 14.2M11.5 11.8L13.5 9.8"stroke=#FFFFFF stroke-width=2 stroke-linecap=round></path></svg></span><span>Switch Skin</span></button><button type=button class=rs-sm-xp-footbtn><span class="rs-sm-xp-badge rs-sm-xp-badge--red"aria-hidden=true><svg width=13 height=13 viewBox="0 0 16 16"><path d="M8 2.5v5"stroke=#FFFFFF stroke-width=2 stroke-linecap=round></path><path d="M4.6 4.8a5 5 0 1 0 6.8 0"fill=none stroke=#FFFFFF stroke-width=2 stroke-linecap=round></path></svg></span><span>Settings'),Ye=a.template("<div class=rs-sm-w95-sep>"),Ze=a.template("<div class=rs-sm-w95-heading>Open Sessions"),Je=a.template('<div class="rs-sm rs-sm--w95"role=menu aria-label="Windows 95 Start Menu"><div class=rs-sm-w95-banner aria-hidden=true><span class=rs-sm-w95-brand>OpenCode</span><span class=rs-sm-w95-ver>95</span></div><div class=rs-sm-w95-items><button type=button class=rs-sm-w95-item role=menuitem><span>New Session</span></button><button type=button class=rs-sm-w95-item role=menuitem><span>Home</span></button><button type=button class=rs-sm-w95-item role=menuitem><span>Search Sessions</span></button><button type=button class=rs-sm-w95-item role=menuitem><span>Automations</span></button><div class=rs-sm-w95-sep></div><button type=button class=rs-sm-w95-item role=menuitem><span>Toggle Sidebar</span></button><button type=button class=rs-sm-w95-item role=menuitem><span>Toggle Side Panel</span></button><button type=button class=rs-sm-w95-item role=menuitem><span>Toggle Terminal</span></button><div class=rs-sm-w95-sep></div><button type=button class=rs-sm-w95-item role=menuitem><span>Settings...</span></button><button type=button class=rs-sm-w95-item role=menuitem><span>Retro Skins...');function oA(t,A){return t===A?!0:!t||!A?!1:t.key===A.key&&t.title===A.title&&t.subtitle===A.subtitle&&t.active===A.active&&t.running===A.running&&t.attention===A.attention&&t.isDraft===A.isDraft}function qe(t){const A=t.session;if(!A)return"New Session";try{const e=A.server.data.session.get(A.id)?.title?.trim();if(e)return e}catch{}return A.location?.directory.split("/").filter(Boolean).pop()||"Session"}function Xe(t,A){if(t.visible.length!==A.visible.length||t.overflow.length!==A.overflow.length)return!1;for(let e=0;e<t.visible.length;e++)if(t.visible[e]!==A.visible[e])return!1;for(let e=0;e<t.overflow.length;e++)if(t.overflow[e]!==A.overflow[e])return!1;return!0}function YA(t){const A=t?.session;if(!A)return!1;try{return A.server.data.session.status(A.id)==="running"}catch{return!1}}function ZA(t){const A=t?.session;if(!A)return!1;try{return(A.server.data.session.permission.list(A.id)?.length??0)>0?!0:(A.server.data.session.form.list(A.id)?.length??0)>0}catch{return!1}}function Ue(t,A){const e=Math.max(2,A);if(t.length<=e)return{visible:t.map(i=>i.key),overflow:[]};const n=Math.max(1,e-1),r=new Set;for(let i=0;i<t.length&&r.size<n;i++)t[i].active&&r.add(i);for(let i=0;i<t.length&&r.size<n;i++)ZA(t[i])&&r.add(i);for(let i=0;i<t.length&&r.size<n;i++)YA(t[i])&&r.add(i);for(let i=0;i<t.length&&r.size<n;i++)r.add(i);const o=[],d=[];for(let i=0;i<t.length;i++)r.has(i)?o.push(t[i].key):d.push(t[i].key);return{visible:o,overflow:d}}function CA(t){if(typeof document>"u"||!document.body)return!1;const A=document.createElement("a");A.href=t,A.style.position="fixed",A.style.opacity="0",A.style.pointerEvents="none",A.setAttribute("aria-hidden","true"),A.tabIndex=-1,document.body.appendChild(A);let e=!1;const n=new MouseEvent("click",{bubbles:!0,cancelable:!0,composed:!0,button:0}),r=o=>{o===n&&(e=o.defaultPrevented,e||o.preventDefault())};window.addEventListener("click",r);try{return A.dispatchEvent(n),e}finally{window.removeEventListener("click",r),A.remove()}}function nA(t){const A=t.session;if(!A)return{key:t.key,title:"New Session",active:t.active,running:!1,attention:!1,isDraft:!0};let e="",n=!1,r=!1;try{e=A.server.data.session.get(A.id)?.title?.trim()??"",n=A.server.data.session.status(A.id)==="running";const i=A.server.data.session.permission.list(A.id),f=A.server.data.session.form.list(A.id);r=(i?.length??0)>0||(f?.length??0)>0}catch{}const o=A.location?.directory.split("/").filter(Boolean).pop();return e||(e=o||"Session"),{key:t.key,title:e,subtitle:o&&o!==e?o:void 0,active:t.active,running:n,attention:r,isDraft:!1}}function H(t){const A=()=>t.size??20;return(()=>{var e=Ne();return a.insert(e,a.createComponent(s.Show,{get when(){return t.kind==="new"},get children(){return[Za(),Ja(),qa(),Xa(),Ua()]}}),null),a.insert(e,a.createComponent(s.Show,{get when(){return t.kind==="home"},get children(){return[Pa(),Oa(),La(),Ka(),$a()]}}),null),a.insert(e,a.createComponent(s.Show,{get when(){return t.kind==="search"},get children(){return[_a(),te(),Ae(),ae()]}}),null),a.insert(e,a.createComponent(s.Show,{get when(){return t.kind==="automations"},get children(){return[ee(),oe(),ne(),re()]}}),null),a.insert(e,a.createComponent(s.Show,{get when(){return t.kind==="session"},get children(){return[ie(),se(),de(),le()]}}),null),a.insert(e,a.createComponent(s.Show,{get when(){return t.kind==="sidebar"},get children(){return[pe(),ce()]}}),null),a.insert(e,a.createComponent(s.Show,{get when(){return t.kind==="panel"},get children(){return[be(),me(),ge()]}}),null),a.insert(e,a.createComponent(s.Show,{get when(){return t.kind==="terminal"},get children(){return[ue(),xe(),he(),Fe()]}}),null),a.insert(e,a.createComponent(s.Show,{get when(){return t.kind==="settings"},get children(){return[ve(),we(),fe(),ke()]}}),null),a.insert(e,a.createComponent(s.Show,{get when(){return t.kind==="appearance"},get children(){return[Ee(),Ce(),Be()]}}),null),a.insert(e,a.createComponent(s.Show,{get when(){return t.kind==="shortcuts"},get children(){return[ye(),De()]}}),null),a.insert(e,a.createComponent(s.Show,{get when(){return t.kind==="skins"},get children(){return[Se(),Ie(),Me(),Qe(),Re()]}}),null),a.insert(e,a.createComponent(s.Show,{get when(){return t.kind==="next"},get children(){return[Ge(),Te()]}}),null),a.effect(n=>{var r=A(),o=A();return r!==n.e&&a.setAttribute(e,"width",n.e=r),o!==n.t&&a.setAttribute(e,"height",n.t=o),n},{e:void 0,t:void 0}),e})()}function Pe(t){const A=s.createMemo(()=>{const e=t.getTab(t.tabKey);return e?nA(e):void 0},void 0,{equals:oA});return a.createComponent(s.Show,{get when(){return A()},children:e=>(()=>{var n=ze(),r=n.firstChild,o=r.firstChild,d=r.nextSibling;return r.$$click=()=>{t.onDismiss(),t.onFocus(t.tabKey)},a.insert(r,a.createComponent(H,{kind:"session",size:15}),o),a.insert(o,()=>e().title),a.insert(r,a.createComponent(s.Show,{get when(){return e().attention},get children(){return WA()}}),null),a.insert(r,a.createComponent(s.Show,{get when(){return a.memo(()=>!e().attention)()&&e().running},get children(){return HA()}}),null),d.$$click=i=>{i.stopPropagation(),t.onCloseTab(t.tabKey)},a.effect(i=>{var f=e().active?"true":void 0,j=e().attention?"true":void 0,u=e().subtitle?`${e().title} (${e().subtitle})`:e().title,k=`Close ${e().title}`,h=`Close ${e().title}`;return f!==i.e&&a.setAttribute(n,"data-active",i.e=f),j!==i.t&&a.setAttribute(n,"data-attention",i.t=j),u!==i.a&&a.setAttribute(r,"title",i.a=u),k!==i.o&&a.setAttribute(d,"title",i.o=k),h!==i.i&&a.setAttribute(d,"aria-label",i.i=h),i},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0}),n})()})}function BA(t){const A=s.createMemo(()=>{const e=t.getTab(t.tabKey);return e?nA(e):void 0},void 0,{equals:oA});return a.createComponent(s.Show,{get when(){return A()},children:e=>(()=>{var n=Ve(),r=n.firstChild;return n.$$click=()=>t.onSelect(t.tabKey),a.insert(n,a.createComponent(H,{kind:"session",get size(){return t.variant==="xp-luna"?20:16}}),r),a.insert(r,()=>e().title),a.insert(n,a.createComponent(s.Show,{get when(){return a.memo(()=>t.variant==="xp-luna")()&&e().attention},get children(){return WA()}}),null),a.insert(n,a.createComponent(s.Show,{get when(){return a.memo(()=>t.variant==="xp-luna")()?a.memo(()=>!e().attention)()&&e().running:e().running},get children(){return HA()}}),null),a.effect(o=>{var d=t.variant==="xp-luna"?"rs-sm-xp-item":"rs-sm-w95-item",i=e().active?"true":void 0,f=e().title;return d!==o.e&&a.className(n,o.e=d),i!==o.t&&a.setAttribute(n,"data-active",o.t=i),f!==o.a&&a.setAttribute(n,"title",o.a=f),o},{e:void 0,t:void 0,a:void 0}),n})()})}function yA(t){let A;return s.createEffect(()=>{if(!t.open)return;const e=r=>{const o=r.target;o&&(A?.contains(o)||o.closest("[data-rs-group-trigger='true']")||t.onDismiss())},n=r=>{r.key==="Escape"&&(r.preventDefault(),t.onDismiss())};window.addEventListener("pointerdown",e,!0),window.addEventListener("keydown",n,!0),s.onCleanup(()=>{window.removeEventListener("pointerdown",e,!0),window.removeEventListener("keydown",n,!0)})}),a.createComponent(s.Show,{get when(){return a.memo(()=>!!t.open)()&&t.tabKeys.length>0},get children(){var e=je(),n=e.firstChild,r=A;return typeof r=="function"?a.use(r,e):A=e,a.insert(n,a.createComponent(s.For,{get each(){return t.tabKeys},children:o=>a.createComponent(Pe,{tabKey:o,get getTab(){return t.getTab},get onFocus(){return t.onFocus},get onCloseTab(){return t.onCloseTab},get onDismiss(){return t.onDismiss}})})),a.effect(o=>{var d=`rs-grp-menu rs-grp-menu--${t.variant}`,i=`${Math.max(8,t.anchorRight)}px`;return d!==o.e&&a.className(e,o.e=d),i!==o.t&&a.setStyleProperty(e,"right",o.t=i),o},{e:void 0,t:void 0}),e}})}function DA(t){let A;s.createEffect(()=>{if(!t.open)return;const h=M=>{const I=M.target;I&&(A?.contains(I)||I.closest("[data-rs-start-trigger='true']")||t.onClose())},y=M=>{M.key==="Escape"&&(M.preventDefault(),t.onClose())};window.addEventListener("pointerdown",h,!0),window.addEventListener("keydown",y,!0),s.onCleanup(()=>{window.removeEventListener("pointerdown",h,!0),window.removeEventListener("keydown",y,!0)})});const e=h=>{t.onClose(),h()},n=()=>e(()=>{t.ctx.commands.run("home.toggle")||CA("/")}),r=()=>e(()=>{t.ctx.commands.run("sessions.search")}),o=()=>e(()=>{CA("/automations")}),d=()=>e(()=>{t.ctx.commands.run("tab.new")}),i=()=>e(()=>{t.ctx.commands.run("sidebar.toggle")}),f=()=>e(()=>{const h=t.ctx.sessions.current();h?t.ctx.layout.side.toggle(h):t.ctx.commands.run("review.toggle")}),j=()=>e(()=>{t.ctx.commands.run("terminal.toggle")}),u=()=>t.sessionKeys,k=h=>e(()=>t.ctx.tabs.focus(h));return a.createComponent(s.Show,{get when(){return t.open},get children(){return a.createComponent(s.Show,{get when(){return t.variant==="xp-luna"},get fallback(){return(()=>{var h=Je(),y=h.firstChild,M=y.nextSibling,I=M.firstChild,X=I.firstChild,G=I.nextSibling,g=G.firstChild,D=G.nextSibling,T=D.firstChild,Z=D.nextSibling,U=Z.firstChild,m=Z.nextSibling,C=m.nextSibling,N=C.firstChild,b=C.nextSibling,tt=b.firstChild,Y=b.nextSibling,At=Y.firstChild,ot=Y.nextSibling,at=ot.nextSibling,nt=at.firstChild,_=at.nextSibling,l=_.firstChild,c=A;return typeof c=="function"?a.use(c,h):A=h,I.$$click=d,a.insert(I,a.createComponent(H,{kind:"new",size:16}),X),G.$$click=n,a.insert(G,a.createComponent(H,{kind:"home",size:16}),g),D.$$click=r,a.insert(D,a.createComponent(H,{kind:"search",size:16}),T),Z.$$click=o,a.insert(Z,a.createComponent(H,{kind:"automations",size:16}),U),a.insert(M,a.createComponent(s.Show,{get when(){return u().length>0},get children(){return[Ye(),Ze(),a.createComponent(s.For,{get each(){return u()},children:x=>a.createComponent(BA,{tabKey:x,variant:"win95-classic",get getTab(){return t.getTab},onSelect:k})})]}}),m),C.$$click=i,a.insert(C,a.createComponent(H,{kind:"sidebar",size:16}),N),b.$$click=f,a.insert(b,a.createComponent(H,{kind:"panel",size:16}),tt),Y.$$click=j,a.insert(Y,a.createComponent(H,{kind:"terminal",size:16}),At),at.$$click=()=>e(()=>t.ctx.layout.settings()),a.insert(at,a.createComponent(H,{kind:"settings",size:16}),nt),_.$$click=()=>e(()=>t.onPickSkin()),a.insert(_,a.createComponent(H,{kind:"skins",size:16}),l),h})()},get children(){var h=He(),y=h.firstChild,M=y.firstChild,I=M.nextSibling,X=I.firstChild,G=X.nextSibling,g=y.nextSibling,D=g.nextSibling,T=D.firstChild,Z=T.firstChild,U=Z.firstChild,m=U.firstChild,C=U.nextSibling,N=C.firstChild,b=C.nextSibling,tt=b.nextSibling,Y=tt.firstChild,At=tt.nextSibling,ot=At.firstChild,at=Z.nextSibling,nt=at.firstChild,_=nt.nextSibling,l=T.nextSibling,c=l.firstChild,x=c.firstChild,w=c.nextSibling,E=w.firstChild,B=w.nextSibling,S=B.firstChild,F=B.nextSibling,v=F.nextSibling,z=v.firstChild,J=v.nextSibling,q=J.firstChild,V=J.nextSibling,$=V.firstChild,L=V.nextSibling,st=L.firstChild,gt=L.nextSibling,ft=gt.nextSibling,Xt=ft.firstChild,kt=ft.nextSibling,Rt=kt.firstChild,Gt=D.nextSibling,Tt=Gt.firstChild,qA=Tt.nextSibling,rA=A;return typeof rA=="function"?a.use(rA,h):A=h,a.insert(G,()=>t.workspaceName),U.$$click=d,a.insert(U,a.createComponent(H,{kind:"new",size:28}),m),C.$$click=n,a.insert(C,a.createComponent(H,{kind:"home",size:28}),N),tt.$$click=r,a.insert(tt,a.createComponent(H,{kind:"search",size:22}),Y),At.$$click=o,a.insert(At,a.createComponent(H,{kind:"automations",size:22}),ot),a.insert(Z,a.createComponent(s.Show,{get when(){return u().length>0},get children(){return[We(),a.createComponent(s.For,{get each(){return u()},children:XA=>a.createComponent(BA,{tabKey:XA,variant:"xp-luna",get getTab(){return t.getTab},onSelect:k})})]}}),null),_.$$click=r,c.$$click=i,a.insert(c,a.createComponent(H,{kind:"sidebar",size:22}),x),w.$$click=f,a.insert(w,a.createComponent(H,{kind:"panel",size:22}),E),B.$$click=j,a.insert(B,a.createComponent(H,{kind:"terminal",size:22}),S),v.$$click=()=>e(()=>t.ctx.layout.settings()),a.insert(v,a.createComponent(H,{kind:"settings",size:22}),z),J.$$click=()=>e(()=>t.ctx.layout.settings("appearance")),a.insert(J,a.createComponent(H,{kind:"appearance",size:22}),q),V.$$click=()=>e(()=>t.ctx.layout.settings("shortcuts")),a.insert(V,a.createComponent(H,{kind:"shortcuts",size:22}),$),L.$$click=()=>e(()=>t.onOpenSettings()),a.insert(L,a.createComponent(H,{kind:"skins",size:22}),st),ft.$$click=()=>e(()=>t.onPickSkin()),a.insert(ft,a.createComponent(H,{kind:"skins",size:20}),Xt),kt.$$click=()=>e(()=>t.onCycleSkin(1)),a.insert(kt,a.createComponent(H,{kind:"next",size:20}),Rt),Tt.$$click=()=>e(()=>t.onPickSkin()),qA.$$click=()=>e(()=>t.ctx.layout.settings()),h}})}})}a.delegateEvents(["click"]);var Oe=a.template('<svg width=14 height=14 viewBox="0 0 16 16"class=rs-task-ico aria-hidden=true><rect x=4 y=1.5 width=10.5 height=9 rx=1 fill=#E8F1FF stroke=#1E4B94 stroke-width=1.1></rect><rect x=4.5 y=2 width=9.5 height=2.2 fill=#245EDC></rect><rect x=1.5 y=5 width=10.5 height=9 rx=1 fill=#FFFFFF stroke=#1E4B94 stroke-width=1.1></rect><rect x=2 y=5.5 width=9.5 height=2.4 fill=#245EDC></rect><path d="M3.8 10h6M3.8 12h4"stroke=#5A76A6 stroke-width=1.1>'),Le=a.template('<svg width=13 height=13 viewBox="0 0 16 16"class=rs-task-ico aria-hidden=true><rect x=1.5 y=2.5 width=13 height=11 rx=1 fill=#FFFFFF stroke=#1E4B94 stroke-width=1.2></rect><rect x=2 y=3 width=12 height=2.8></rect><path d="M4 8.2h8M4 10.6h5.5"stroke=#5A76A6 stroke-width=1.2>'),Ke=a.template('<svg width=14 height=14 viewBox="0 0 16 16"aria-hidden=true><rect x=1.5 y=2 width=13 height=12 rx=1.5 fill=#FFE680 stroke=#7A5200 stroke-width=1.1></rect><circle cx=5.2 cy=6.2 r=1.4 fill=#E04020></circle><circle cx=10.4 cy=5.8 r=1.4 fill=#2468E0></circle><circle cx=7.8 cy=10.4 r=1.5 fill=#2FA030>'),$e=a.template('<svg width=18 height=18 viewBox="0 0 16 16"aria-hidden=true><path d="M1.5 2.8c2-.7 3.8-.7 5.5 0v4.5c-1.7-.7-3.5-.7-5.5 0V2.8z"fill=#F25022></path><path d="M8.5 3.4c1.8.7 3.6.7 5.5 0v4.5c-1.9.7-3.7.7-5.5 0V3.4z"fill=#7FBA00></path><path d="M1.5 8.6c2-.7 3.8-.7 5.5 0v4.5c-1.7-.7-3.5-.7-5.5 0V8.6z"fill=#00A4EF></path><path d="M8.5 9.2c1.8.7 3.6.7 5.5 0v4.5c-1.9.7-3.7.7-5.5 0V9.2z"fill=#FFB900>'),_e=a.template('<svg width=16 height=16 viewBox="0 0 16 16"aria-hidden=true><rect x=2 y=2 width=5 height=5 fill=#D92020></rect><rect x=8 y=3 width=5 height=5 fill=#209E20></rect><rect x=2 y=8 width=5 height=5 fill=#2060D9></rect><rect x=8 y=9 width=5 height=5 fill=#E6C200>'),to=a.template('<svg width=16 height=16 viewBox="0 0 16 16"aria-hidden=true><circle cx=9.8 cy=3.1 r=2 fill=#FFCC00 stroke=#0A246A stroke-width=0.9></circle><path d="M5.2 6.5 L9.3 5.7 L12.8 7.5 L11.5 9 L9.3 7.9 L8.4 10.6 L11.4 13.8 L9.5 14.3 L7.1 11.7 L4.6 14.2 L3.1 13 L6.2 9.9 L6.9 7.5 L4.1 8.4 Z"fill=#FFCC00 stroke=#0A246A stroke-width=0.85 stroke-linejoin=round>'),Ao=a.template('<svg width=13 height=13 viewBox="0 0 13 13"class=rs-mac-resize-grip aria-hidden=true><path d="M1.5 12L12 1.5M4.5 12L12 4.5M7.5 12L12 7.5M10.5 12L12 10.5"stroke=#464646 stroke-width=1.15></path><path d="M2.6 12L12 2.6M5.6 12L12 5.6M8.6 12L12 8.6"stroke=rgba(255,255,255,0.88) stroke-width=1.05>'),ao=a.template('<svg width=14 height=14 viewBox="0 0 14 14"shape-rendering=crispEdges aria-hidden=true><rect x=0 y=0 width=14 height=14 fill=#DDDDDD></rect><line x1=0 y1=0 x2=0 y2=14 stroke=#888888 stroke-width=1></line><line x1=1 y1=1 x2=1 y2=13 stroke=#FFFFFF stroke-width=1></line><line x1=1 y1=1 x2=13 y2=1 stroke=#FFFFFF stroke-width=1></line><path d="M3.5 11.5L11.5 3.5M6.5 11.5L11.5 6.5M9.5 11.5L11.5 9.5"stroke=#666666 stroke-width=1></path><path d="M4.5 11.5L11.5 4.5M7.5 11.5L11.5 7.5"stroke=#FFFFFF stroke-width=1>'),eo=a.template("<span>"),oo=a.template("<button type=button role=tab><span class=rs-bar-title>"),no=a.template('<span class="rs-task-dot rs-task-dot--running">'),ro=a.template('<button type=button class="rs-bar-btn rs-xp-task rs-xp-group"data-rs-group-trigger=true aria-haspopup=menu><span class=rs-bar-title> more</span><span class=rs-grp-caret aria-hidden=true>▴'),io=a.template('<div class="rs-bar rs-bar--xp-luna"role=toolbar aria-label="Windows XP Taskbar"><button type=button class="rs-bar-btn rs-xp-start"data-rs-start-trigger=true aria-haspopup=menu title="Start Menu"><span>start</span></button><div class=rs-tasklist role=tablist aria-label="Open sessions"></div><div class=rs-xp-tray><button type=button class=rs-tray-btn title="Retro Skins — Click to switch skin"aria-label="Switch Retro Skin"></button><span class=rs-tray-clock>'),so=a.template('<div class="rs-bar rs-bar--macos-aqua"role=status aria-label="Mac OS X Window Status Bar"><div class=rs-aqua-status-left></div><span class=rs-aqua-status-text> <!> · </span><div class=rs-aqua-status-right><button type=button class="rs-bar-btn rs-aqua-status-btn"title="Switch Retro Skin">Skins'),lo=a.template('<div class="rs-bar rs-bar--macos-brushed-metal"role=toolbar aria-label="Brushed Metal Window Footer"><div class=rs-metal-left><button type=button class="rs-bar-btn rs-metal-mini-btn"title="New Session"aria-label="New Session"><svg width=11 height=11 viewBox="0 0 11 11"aria-hidden=true><path d="M5.5 1.5v8M1.5 5.5h8"stroke=currentColor stroke-width=2 stroke-linecap=square></path></svg></button><button type=button class="rs-bar-btn rs-metal-mini-btn"title="Toggle Sidebar"aria-label="Toggle Sidebar"><svg width=12 height=10 viewBox="0 0 12 10"aria-hidden=true><rect x=0.8 y=0.8 width=10.4 height=8.4 rx=1 fill=none stroke=currentColor stroke-width=1.3></rect><line x1=4.2 y1=0.8 x2=4.2 y2=9.2 stroke=currentColor stroke-width=1.3></line></svg></button></div><span class=rs-metal-status role=status> <!>, </span><div class=rs-metal-right><button type=button class="rs-bar-btn rs-metal-skin-btn"title="Switch Retro Skin">Skins'),po=a.template('<div class="rs-bar rs-bar--aim-classic"role=toolbar aria-label="AIM Status Bar"><button type=button class="rs-bar-btn rs-aim-btn"title="Toggle Buddy List (Sidebar)"><span>Buddy List</span></button><button type=button class="rs-bar-btn rs-aim-btn"title="New IM (New Session)"><span>New IM</span></button><div class=rs-aim-pane><span class=rs-aim-online-dot></span><strong>Online</strong><span>(<!>)</span><span>·</span><span></span></div><div class=rs-bar-spacer></div><button type=button class="rs-bar-btn rs-aim-btn"title="Switch Retro Skin">Skins...</button><div class=rs-aim-pane>'),co=a.template('<span class="rs-task-dot rs-task-dot--running-w95">'),bo=a.template('<button type=button class="rs-bar-btn rs-w95-task rs-w95-group"data-rs-group-trigger=true aria-haspopup=menu><span class=rs-bar-title> more</span><span class=rs-grp-caret aria-hidden=true>▴'),mo=a.template('<div class="rs-bar rs-bar--win95-classic"role=toolbar aria-label="Windows 95 Taskbar"><button type=button class="rs-bar-btn rs-w95-start"data-rs-start-trigger=true aria-haspopup=menu title="Start Menu"><span>Start</span></button><span class=rs-w95-sep></span><div class=rs-tasklist role=tablist aria-label="Open sessions"></div><div class=rs-w95-tray><button type=button class=rs-tray-btn title="Retro Skins — Click to switch skin"aria-label="Switch Retro Skin"></button><span class=rs-tray-clock>'),go=a.template('<div class="rs-bar rs-bar--macos9-platinum"role=status aria-label="Mac OS 9 Window Status Bar"><span class=rs-os9-status-left></span><span class=rs-os9-status-text> <!> · </span><div class=rs-os9-status-right><button type=button class="rs-bar-btn rs-os9-skin-btn"title="Switch Retro Skin">Skins</button><span class=rs-os9-growbox aria-hidden=true>'),uo=a.template('<div class="rs-bar rs-bar--winamp-classic"role=toolbar aria-label="Winamp 2.91 Transport Bar"><div class=rs-wa-lcd><div class=rs-wa-eq aria-hidden=true><span class=rs-wa-eq-bar style=animation-delay:0ms;height:11px></span><span class=rs-wa-eq-bar style=animation-delay:110ms;height:15px></span><span class=rs-wa-eq-bar style=animation-delay:220ms;height:9px></span><span class=rs-wa-eq-bar style=animation-delay:60ms;height:14px></span><span class=rs-wa-eq-bar style=animation-delay:180ms;height:11px></span><span class=rs-wa-eq-bar style=animation-delay:290ms;height:15px></span><span class=rs-wa-eq-bar style=animation-delay:140ms;height:8px></span></div><span class=rs-bar-title style=max-width:220px></span></div><div class=rs-wa-transport role=group aria-label="Session transport"><button type=button class="rs-bar-btn rs-wa-btn"title="Previous Session">|◀</button><button type=button class="rs-bar-btn rs-wa-btn"title="New Session">▶</button><button type=button class="rs-bar-btn rs-wa-btn"title=Home>■</button><button type=button class="rs-bar-btn rs-wa-btn"title="Next Session">▶|</button></div><span class=rs-wa-badge></span><span class=rs-wa-badge> TRK</span><div class=rs-bar-spacer></div><button type=button class="rs-bar-btn rs-wa-led-btn"title="Toggle Playlist (Sidebar)">PL</button><button type=button class="rs-bar-btn rs-wa-led-btn"title="Toggle Side Panel">EQ</button><button type=button class="rs-bar-btn rs-wa-btn"title="Choose Retro Skin">SKINS</button><span class=rs-wa-clock>'),xo=a.template('<div class="rs-bar rs-bar--nextstep"role=status aria-label="NeXTSTEP Window Resize Bar"><span class="rs-next-corner rs-next-corner--left"aria-hidden=true></span><div class=rs-next-center><span class=rs-next-status>OpenCode.app — <!> (<!>)</span><button type=button class="rs-bar-btn rs-next-skin-btn"title="Switch Retro Skin">Skins</button></div><span class="rs-next-corner rs-next-corner--right"aria-hidden=true>'),ho=a.template('<div class="rs-bar rs-bar--amber-crt"role=status aria-label="VT220 Terminal Status Line"><span class=rs-crt-cursor aria-hidden=true></span><span class=rs-crt-status>OPENCODE [<!>] · <!> BUFS · </span><div class=rs-bar-spacer></div><span class=rs-crt-meta>VT220 · 9600-8N1</span><button type=button class="rs-bar-btn rs-crt-btn">[SKINS]</button><span class=rs-crt-clock>');function aA(t){return t.toLocaleTimeString([],{hour:"numeric",minute:"2-digit"})}function Fo(t,A){if(t.length!==A.length)return!1;for(let e=0;e<t.length;e++)if(t[e]!==A[e])return!1;return!0}function SA(){return Oe()}function vo(t){return(()=>{var A=Le(),e=A.firstChild,n=e.nextSibling;return a.effect(()=>a.setAttribute(n,"fill",t.attention?"#E87A00":t.running?"#24A838":"#245EDC")),A})()}function IA(){return Ke()}function wo(){return $e()}function fo(){return _e()}function ko(){return to()}function MA(){return Ao()}function Eo(){return ao()}function QA(t){const A=s.createMemo(()=>{const e=t.getTab(t.tabKey);return e?nA(e):void 0},void 0,{equals:oA});return a.createComponent(s.Show,{get when(){return A()},children:e=>(()=>{var n=oo(),r=n.firstChild;return n.addEventListener("auxclick",o=>{o.button===1&&(o.preventDefault(),t.onClose(t.tabKey))}),n.$$click=()=>t.onFocus(t.tabKey),a.insert(n,a.createComponent(vo,{get running(){return e().running},get attention(){return a.memo(()=>!e().active)()&&e().attention}}),r),a.insert(r,()=>e().title),a.insert(n,a.createComponent(s.Show,{get when(){return e().running},get children(){var o=eo();return a.effect(()=>a.className(o,t.variant==="xp"?"rs-task-dot rs-task-dot--running":"rs-task-dot rs-task-dot--running-w95")),o}}),null),a.effect(o=>{var d=e().active,i=t.variant==="xp"?"rs-bar-btn rs-xp-task":"rs-bar-btn rs-w95-task",f=e().active?"true":void 0,j=e().running?"true":void 0,u=!e().active&&e().attention?"true":void 0,k=e().subtitle?`${e().title} (${e().subtitle}) — Middle-click to close`:`${e().title} — Middle-click to close`;return d!==o.e&&a.setAttribute(n,"aria-selected",o.e=d),i!==o.t&&a.className(n,o.t=i),f!==o.a&&a.setAttribute(n,"data-active",o.a=f),j!==o.o&&a.setAttribute(n,"data-running",o.o=j),u!==o.i&&a.setAttribute(n,"data-attention",o.i=u),k!==o.n&&a.setAttribute(n,"title",o.n=k),o},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0}),n})()})}function Co(t){const A=K.usePlugin(),[e,n]=s.createSignal(aA(new Date)),[r,o]=s.createSignal(!1),[d,i]=s.createSignal(!1),[f,j]=s.createSignal(96),[u,k]=s.createSignal(5);let h;const y=()=>t.skinId==="xp-luna"||t.skinId==="win95-classic",M=()=>t.skinId==="xp-luna"||t.skinId==="win95-classic"||t.skinId==="aim-classic"||t.skinId==="winamp-classic"||t.skinId==="amber-crt";s.createEffect(()=>{if(!M())return;n(aA(new Date));const l=setInterval(()=>n(aA(new Date)),3e4);s.onCleanup(()=>clearInterval(l))}),s.createEffect(()=>{y()||(h?.disconnect(),h=void 0)}),s.onCleanup(()=>{h?.disconnect(),h=void 0});const I=l=>{h?.disconnect(),h=void 0;const c=x=>{const w=Math.max(2,Math.floor(((x||840)+4)/160));w!==u()&&k(w)};c(l.clientWidth),typeof ResizeObserver<"u"&&(h=new ResizeObserver(x=>{const w=x[0]?.contentRect.width??l.clientWidth;c(w)}),h.observe(l))};s.createEffect(()=>{t.skinId,o(!1),i(!1)});const X=s.createMemo(()=>{if(!y())return new Map;const l=new Map;for(const c of A.tabs.list())l.set(c.key,c);return l}),G=l=>X().get(l),g=s.createMemo(()=>y()?Ue(A.tabs.list(),u()):{visible:[],overflow:[]},void 0,{equals:Xe}),D=s.createMemo(()=>g().overflow.some(l=>ZA(G(l)))),T=s.createMemo(()=>g().overflow.some(l=>YA(G(l)))),Z=s.createMemo(()=>r()?A.tabs.list().slice(0,6).map(l=>l.key):[],[],{equals:Fo});s.createEffect(()=>{g().overflow.length===0&&i(!1)});const U=l=>{o(!1),i(!1),A.tabs.focus(l)},m=l=>{A.tabs.close(l)},C=l=>{const c=l.currentTarget;if(c){const x=c.getBoundingClientRect();j(Math.max(8,Math.round(window.innerWidth-x.right)))}o(!1),i(x=>!x)},N=s.createMemo(()=>{const l=A.sessions.current();if(!l)return"OpenCode";const c=l.directory.split("/").filter(Boolean).pop();return l.listedProject?.name||c||"Workspace"}),b=s.createMemo(()=>{const l=A.sessions.current();if(!l)return!1;if((l.background.length??0)>0)return!0;try{return l.server.data.session.status(l.id)==="running"}catch{return!1}}),tt=s.createMemo(()=>{if(t.skinId!=="winamp-classic")return"";const l=A.tabs.list(),c=l.find(x=>x.active)??l[0];return c?qe(c):N()}),Y=s.createMemo(()=>A.tabs.list().length),At=l=>{const c=A.tabs.list();if(c.length<=1)return;const x=c.findIndex(E=>E.active),w=x===-1?0:(x+l+c.length)%c.length;A.tabs.focus(c[w].key)},ot=()=>{A.commands.run("sidebar.toggle")},at=()=>{const l=A.sessions.current();l?A.layout.side.toggle(l):A.commands.run("review.toggle")},nt=()=>{A.commands.run("home.toggle")},_=()=>{A.commands.run("tab.new")};return a.createComponent(s.Switch,{get children(){return[a.createComponent(s.Match,{get when(){return t.skinId==="xp-luna"},get children(){var l=io(),c=l.firstChild,x=c.firstChild,w=c.nextSibling,E=w.nextSibling,B=E.firstChild,S=B.nextSibling;return a.insert(l,a.createComponent(s.Show,{get when(){return r()},get children(){return a.createComponent(DA,{variant:"xp-luna",open:!0,get sessionKeys(){return Z()},getTab:G,get workspaceName(){return N()},ctx:A,onClose:()=>o(!1),get onPickSkin(){return t.onPickSkin},get onCycleSkin(){return t.onCycleSkin},get onOpenSettings(){return t.onOpenSettings}})}}),c),a.insert(l,a.createComponent(s.Show,{get when(){return d()},get children(){return a.createComponent(yA,{variant:"xp-luna",open:!0,get tabKeys(){return g().overflow},getTab:G,get anchorRight(){return f()},onFocus:U,onCloseTab:m,onDismiss:()=>i(!1)})}}),c),c.$$click=()=>{i(!1),o(F=>!F)},a.insert(c,a.createComponent(wo,{}),x),a.use(I,w),a.insert(w,a.createComponent(s.For,{get each(){return g().visible},children:F=>a.createComponent(QA,{tabKey:F,variant:"xp",getTab:G,onFocus:U,onClose:m})}),null),a.insert(w,a.createComponent(s.Show,{get when(){return g().overflow.length>0},get children(){var F=ro(),v=F.firstChild,z=v.firstChild,J=v.nextSibling;return F.$$click=C,a.insert(F,a.createComponent(SA,{}),v),a.insert(v,()=>g().overflow.length,z),a.insert(F,a.createComponent(s.Show,{get when(){return T()},get children(){return no()}}),J),a.effect(q=>{var V=d()?"true":void 0,$=!d()&&D()?"true":void 0,L=d(),st=`${g().overflow.length} more open sessions`;return V!==q.e&&a.setAttribute(F,"data-active",q.e=V),$!==q.t&&a.setAttribute(F,"data-attention",q.t=$),L!==q.a&&a.setAttribute(F,"aria-expanded",q.a=L),st!==q.o&&a.setAttribute(F,"title",q.o=st),q},{e:void 0,t:void 0,a:void 0,o:void 0}),F}}),null),a.addEventListener(B,"click",t.onPickSkin,!0),a.insert(B,a.createComponent(IA,{})),a.insert(S,e),a.effect(F=>{var v=r()?"true":void 0,z=r();return v!==F.e&&a.setAttribute(c,"data-open",F.e=v),z!==F.t&&a.setAttribute(c,"aria-expanded",F.t=z),F},{e:void 0,t:void 0}),l}}),a.createComponent(s.Match,{get when(){return t.skinId==="macos-aqua"},get children(){var l=so(),c=l.firstChild,x=c.nextSibling,w=x.firstChild,E=w.nextSibling;E.nextSibling;var B=x.nextSibling,S=B.firstChild;return a.insert(x,Y,w),a.insert(x,()=>Y()===1?"conversation":"conversations",E),a.insert(x,N,null),a.insert(x,()=>b()?" · Working…":"",null),a.addEventListener(S,"click",t.onPickSkin,!0),a.insert(B,a.createComponent(MA,{}),null),l}}),a.createComponent(s.Match,{get when(){return t.skinId==="macos-brushed-metal"},get children(){var l=lo(),c=l.firstChild,x=c.firstChild,w=x.nextSibling,E=c.nextSibling,B=E.firstChild,S=B.nextSibling;S.nextSibling;var F=E.nextSibling,v=F.firstChild;return x.$$click=_,w.$$click=ot,a.insert(E,Y,B),a.insert(E,()=>Y()===1?"conversation":"conversations",S),a.insert(E,N,null),a.insert(E,()=>b()?" — Working…":"",null),a.addEventListener(v,"click",t.onPickSkin,!0),a.insert(F,a.createComponent(MA,{}),null),l}}),a.createComponent(s.Match,{get when(){return t.skinId==="aim-classic"},get children(){var l=po(),c=l.firstChild,x=c.firstChild,w=c.nextSibling,E=w.nextSibling,B=E.firstChild,S=B.nextSibling,F=S.nextSibling,v=F.firstChild,z=v.nextSibling;z.nextSibling;var J=F.nextSibling,q=J.nextSibling,V=E.nextSibling,$=V.nextSibling,L=$.nextSibling;return c.$$click=ot,a.insert(c,a.createComponent(ko,{}),x),w.$$click=_,a.insert(F,Y,z),a.insert(q,N),a.addEventListener($,"click",t.onPickSkin,!0),a.insert(L,e),l}}),a.createComponent(s.Match,{get when(){return t.skinId==="win95-classic"},get children(){var l=mo(),c=l.firstChild,x=c.firstChild,w=c.nextSibling,E=w.nextSibling,B=E.nextSibling,S=B.firstChild,F=S.nextSibling;return a.insert(l,a.createComponent(s.Show,{get when(){return r()},get children(){return a.createComponent(DA,{variant:"win95-classic",open:!0,get sessionKeys(){return Z()},getTab:G,get workspaceName(){return N()},ctx:A,onClose:()=>o(!1),get onPickSkin(){return t.onPickSkin},get onCycleSkin(){return t.onCycleSkin},get onOpenSettings(){return t.onOpenSettings}})}}),c),a.insert(l,a.createComponent(s.Show,{get when(){return d()},get children(){return a.createComponent(yA,{variant:"win95-classic",open:!0,get tabKeys(){return g().overflow},getTab:G,get anchorRight(){return f()},onFocus:U,onCloseTab:m,onDismiss:()=>i(!1)})}}),c),c.$$click=()=>{i(!1),o(v=>!v)},a.insert(c,a.createComponent(fo,{}),x),a.use(I,E),a.insert(E,a.createComponent(s.For,{get each(){return g().visible},children:v=>a.createComponent(QA,{tabKey:v,variant:"w95",getTab:G,onFocus:U,onClose:m})}),null),a.insert(E,a.createComponent(s.Show,{get when(){return g().overflow.length>0},get children(){var v=bo(),z=v.firstChild,J=z.firstChild,q=z.nextSibling;return v.$$click=C,a.insert(v,a.createComponent(SA,{}),z),a.insert(z,()=>g().overflow.length,J),a.insert(v,a.createComponent(s.Show,{get when(){return T()},get children(){return co()}}),q),a.effect(V=>{var $=d()?"true":void 0,L=!d()&&D()?"true":void 0,st=d(),gt=`${g().overflow.length} more open sessions`;return $!==V.e&&a.setAttribute(v,"data-active",V.e=$),L!==V.t&&a.setAttribute(v,"data-attention",V.t=L),st!==V.a&&a.setAttribute(v,"aria-expanded",V.a=st),gt!==V.o&&a.setAttribute(v,"title",V.o=gt),V},{e:void 0,t:void 0,a:void 0,o:void 0}),v}}),null),a.addEventListener(S,"click",t.onPickSkin,!0),a.insert(S,a.createComponent(IA,{})),a.insert(F,e),a.effect(v=>{var z=r()?"true":void 0,J=r();return z!==v.e&&a.setAttribute(c,"data-open",v.e=z),J!==v.t&&a.setAttribute(c,"aria-expanded",v.t=J),v},{e:void 0,t:void 0}),l}}),a.createComponent(s.Match,{get when(){return t.skinId==="macos9-platinum"},get children(){var l=go(),c=l.firstChild,x=c.nextSibling,w=x.firstChild,E=w.nextSibling;E.nextSibling;var B=x.nextSibling,S=B.firstChild,F=S.nextSibling;return a.insert(x,Y,w),a.insert(x,()=>Y()===1?"item":"items",E),a.insert(x,N,null),a.addEventListener(S,"click",t.onPickSkin,!0),a.insert(F,a.createComponent(Eo,{})),l}}),a.createComponent(s.Match,{get when(){return t.skinId==="winamp-classic"},get children(){var l=uo(),c=l.firstChild,x=c.firstChild,w=x.firstChild,E=w.nextSibling,B=E.nextSibling,S=B.nextSibling,F=S.nextSibling,v=F.nextSibling;v.nextSibling;var z=x.nextSibling,J=c.nextSibling,q=J.firstChild,V=q.nextSibling,$=V.nextSibling,L=$.nextSibling,st=J.nextSibling,gt=st.nextSibling,ft=gt.firstChild,Xt=gt.nextSibling,kt=Xt.nextSibling,Rt=kt.nextSibling,Gt=Rt.nextSibling,Tt=Gt.nextSibling;return a.insert(z,()=>tt().toUpperCase()),q.$$click=()=>At(-1),V.$$click=_,$.$$click=nt,L.$$click=()=>At(1),a.insert(st,()=>b()?"ACTIVE":"READY"),a.insert(gt,Y,ft),kt.$$click=ot,Rt.$$click=at,a.addEventListener(Gt,"click",t.onPickSkin,!0),a.insert(Tt,e),a.effect(()=>a.setAttribute(x,"data-busy",b()?"true":"false")),l}}),a.createComponent(s.Match,{get when(){return t.skinId==="nextstep"},get children(){var l=xo(),c=l.firstChild,x=c.nextSibling,w=x.firstChild,E=w.firstChild,B=E.nextSibling,S=B.nextSibling,F=S.nextSibling;F.nextSibling;var v=w.nextSibling;return a.insert(w,N,B),a.insert(w,Y,F),a.addEventListener(v,"click",t.onPickSkin,!0),l}}),a.createComponent(s.Match,{get when(){return t.skinId==="amber-crt"},get children(){var l=ho(),c=l.firstChild,x=c.nextSibling,w=x.firstChild,E=w.nextSibling,B=E.nextSibling,S=B.nextSibling;S.nextSibling;var F=x.nextSibling,v=F.nextSibling,z=v.nextSibling,J=z.nextSibling;return a.insert(x,N,E),a.insert(x,Y,S),a.insert(x,()=>b()?"BUSY":"READY",null),a.addEventListener(z,"click",t.onPickSkin,!0),a.insert(J,e),l}})]}})}a.delegateEvents(["click"]);var Bo=a.template('<svg width=14 height=14 viewBox="0 0 14 14"aria-hidden=true><defs><linearGradient x1=0 y1=0 x2=0 y2=1><stop offset=0%></stop><stop offset=52%></stop><stop offset=100%></stop></linearGradient><linearGradient x1=0 y1=0 x2=0 y2=1><stop offset=0%></stop><stop offset=30%></stop><stop offset=58%></stop><stop offset=84%></stop><stop offset=100%></stop></linearGradient><radialGradient cx=50% cy=80% r=46% fx=50% fy=80%><stop offset=0% stop-opacity=0.92></stop><stop offset=54% stop-opacity=0.48></stop><stop offset=100% stop-opacity=0></stop></radialGradient><linearGradient x1=0 y1=0 x2=0 y2=1><stop offset=0% stop-color=#FFFFFF stop-opacity=0.96></stop><stop offset=56% stop-color=#FFFFFF stop-opacity=0.54></stop><stop offset=100% stop-color=#FFFFFF stop-opacity=0></stop></linearGradient><radialGradient cx=50% cy=54% r=54%><stop offset=62% stop-color=#000000 stop-opacity=0></stop><stop offset=100% stop-color=#000000 stop-opacity=0.38></stop></radialGradient></defs><circle cx=7 cy=7 r=6.5></circle><circle cx=7 cy=7 r=5.65></circle><circle cx=7 cy=7 r=5.65></circle><circle cx=7 cy=7 r=5.65></circle><ellipse cx=7 cy=3.35 rx=4.0 ry=2.0></ellipse><g class=rs-wc-aqua-glyph stroke-width=1.45 stroke-linecap=round>'),yo=a.template('<svg><path d="M4.8 4.8L9.2 9.2M9.2 4.8L4.8 9.2"></svg>',!1,!0,!1),Do=a.template('<svg><path d="M4.3 7H9.7"></svg>',!1,!0,!1),So=a.template('<svg><path d="M7 4.3V9.7M4.3 7H9.7"></svg>',!1,!0,!1),Io=a.template('<button type=button class="rs-wc-btn rs-wc-xp rs-wc-xp--close"title=Close aria-label="Close window"><svg width=19 height=19 viewBox="1 1 19 19"aria-hidden=true><path d="M6 6L15 15M15 6L6 15"stroke=currentColor stroke-width=2 stroke-linecap=butt>'),Mo=a.template('<button type=button class="rs-wc-btn rs-wc-xp rs-wc-xp--blue"title=Minimize aria-label="Minimize window"><svg width=19 height=19 viewBox="1 1 19 19"aria-hidden=true><rect x=5 y=13 width=7 height=2.5 fill=currentColor>'),Qo=a.template('<button type=button class="rs-wc-btn rs-wc-xp rs-wc-xp--blue"title=Maximize aria-label="Maximize window"><svg width=19 height=19 viewBox="1 1 19 19"aria-hidden=true><rect x=5 y=5 width=11 height=2.5 fill=currentColor></rect><rect x=5 y=7.5 width=1 height=8.5 fill=currentColor></rect><rect x=15 y=7.5 width=1 height=8.5 fill=currentColor></rect><rect x=5 y=15 width=11 height=1 fill=currentColor>'),Ro=a.template('<button type=button class="rs-wc-btn rs-wc-aqua"title=Close aria-label="Close window">'),Go=a.template('<button type=button class="rs-wc-btn rs-wc-aqua"title=Minimize aria-label="Minimize window">'),To=a.template('<button type=button class="rs-wc-btn rs-wc-aqua"title=Zoom aria-label="Zoom window">'),No=a.template('<button type=button class="rs-wc-btn rs-wc-aim"title=Close aria-label="Close window"><svg width=9 height=9 viewBox="0 0 9 9"shape-rendering=crispEdges aria-hidden=true><path d="M1 1H2.4L4.5 3.1L6.6 1H8V2.4L5.9 4.5L8 6.6V8H6.6L4.5 5.9L2.4 8H1V6.6L3.1 4.5L1 2.4Z"fill=#000000>'),zo=a.template('<button type=button class="rs-wc-btn rs-wc-aim"title=Minimize aria-label="Minimize window"><svg width=9 height=9 viewBox="0 0 9 9"shape-rendering=crispEdges aria-hidden=true><rect x=1 y=6 width=6 height=2 fill=#000000>'),Vo=a.template('<button type=button class="rs-wc-btn rs-wc-aim"title=Maximize aria-label="Maximize window"><svg width=9 height=9 viewBox="0 0 9 9"shape-rendering=crispEdges aria-hidden=true><rect x=0 y=0 width=9 height=2 fill=#000000></rect><rect x=0 y=2 width=1 height=7 fill=#000000></rect><rect x=8 y=2 width=1 height=7 fill=#000000></rect><rect x=0 y=8 width=9 height=1 fill=#000000>'),jo=a.template('<button type=button class="rs-wc-btn rs-wc-w95"title=Close aria-label="Close window"><svg width=9 height=9 viewBox="0 0 9 9"shape-rendering=crispEdges aria-hidden=true><path d="M1 1H2.4L4.5 3.1L6.6 1H8V2.4L5.9 4.5L8 6.6V8H6.6L4.5 5.9L2.4 8H1V6.6L3.1 4.5L1 2.4Z"fill=#000000>'),Wo=a.template('<button type=button class="rs-wc-btn rs-wc-w95"title=Minimize aria-label="Minimize window"><svg width=9 height=9 viewBox="0 0 9 9"shape-rendering=crispEdges aria-hidden=true><rect x=1 y=6 width=6 height=2 fill=#000000>'),Ho=a.template('<button type=button class="rs-wc-btn rs-wc-w95"title=Maximize aria-label="Maximize window"><svg width=9 height=9 viewBox="0 0 9 9"shape-rendering=crispEdges aria-hidden=true><rect x=0 y=0 width=9 height=2 fill=#000000></rect><rect x=0 y=2 width=1 height=7 fill=#000000></rect><rect x=8 y=2 width=1 height=7 fill=#000000></rect><rect x=0 y=8 width=9 height=1 fill=#000000>'),Yo=a.template('<button type=button class="rs-wc-btn rs-wc-os9"title=Close aria-label="Close window"><svg width=10 height=10 viewBox="0 0 10 10"shape-rendering=crispEdges aria-hidden=true><rect x=1 y=1 width=8 height=8 fill=#CCCCCC stroke=#777777 stroke-width=1></rect><line x1=2 y1=2 x2=8 y2=2 stroke=#FFFFFF stroke-width=1></line><line x1=2 y1=2 x2=2 y2=8 stroke=#FFFFFF stroke-width=1>'),Zo=a.template('<button type=button class="rs-wc-btn rs-wc-os9"title="Minimize (WindowShade)"aria-label="Minimize window"><svg width=10 height=10 viewBox="0 0 10 10"shape-rendering=crispEdges aria-hidden=true><rect x=0 y=3 width=10 height=4 fill=#DDDDDD></rect><line x1=0 y1=3 x2=10 y2=3 stroke=#000000 stroke-width=1></line><line x1=0 y1=4 x2=10 y2=4 stroke=#FFFFFF stroke-width=1></line><line x1=0 y1=6 x2=10 y2=6 stroke=#000000 stroke-width=1>'),Jo=a.template('<button type=button class="rs-wc-btn rs-wc-os9"title=Zoom aria-label="Zoom window"><svg width=10 height=10 viewBox="0 0 10 10"shape-rendering=crispEdges aria-hidden=true><rect x=0 y=0 width=6 height=6 fill=#CCCCCC stroke=#000000 stroke-width=1></rect><line x1=1 y1=1 x2=5 y2=1 stroke=#FFFFFF stroke-width=1></line><line x1=1 y1=1 x2=1 y2=5 stroke=#FFFFFF stroke-width=1>'),qo=a.template('<button type=button class="rs-wc-btn rs-wc-wa"title=Close aria-label="Close window">×'),Xo=a.template('<button type=button class="rs-wc-btn rs-wc-wa"title=Minimize aria-label="Minimize window">_'),Uo=a.template('<button type=button class="rs-wc-btn rs-wc-wa"title=Maximize aria-label="Maximize window">■'),Po=a.template('<button type=button class="rs-wc-btn rs-wc-next"title=Close aria-label="Close window"><svg width=10 height=10 viewBox="0 0 10 10"aria-hidden=true><path d="M1.5 1.5L3.8 3.8M8.5 1.5L6.2 3.8M1.5 8.5L3.8 6.2M8.5 8.5L6.2 6.2"stroke=#000000 stroke-width=1.35 stroke-linecap=square></path><rect x=4 y=4 width=2 height=2 fill=none stroke=#555555 stroke-width=0.8>'),Oo=a.template('<button type=button class="rs-wc-btn rs-wc-next"title=Miniaturize aria-label="Minimize window"><svg width=10 height=10 viewBox="0 0 10 10"shape-rendering=crispEdges aria-hidden=true><rect x=1 y=1 width=8 height=8 fill=#FFFFFF stroke=#000000 stroke-width=1></rect><rect x=1 y=1 width=8 height=2 fill=#000000></rect><rect x=3 y=4 width=4 height=3 fill=#AAAAAA stroke=#000000 stroke-width=1>'),Lo=a.template('<button type=button class="rs-wc-btn rs-wc-next"title=Maximize aria-label="Maximize window"><svg width=10 height=10 viewBox="0 0 10 10"shape-rendering=crispEdges aria-hidden=true><rect x=1 y=1 width=8 height=8 fill=#FFFFFF stroke=#000000 stroke-width=1></rect><rect x=1 y=1 width=8 height=2 fill=#000000>'),Ko=a.template('<button type=button class="rs-wc-btn rs-wc-crt"title=Close aria-label="Close window">[×]'),$o=a.template('<button type=button class="rs-wc-btn rs-wc-crt"title=Minimize aria-label="Minimize window">[-]'),_o=a.template('<button type=button class="rs-wc-btn rs-wc-crt"title=Maximize aria-label="Maximize window">[+]'),tn=a.template('<div role=group aria-label="Window controls">');function eA(t){const A=t.kind==="close"?{id:"rsOsxRed",rimTop:"#240806",rimMid:"#7A1B16",rimBot:"#91453F",body0:"#B82018",body1:"#DC342B",body2:"#E8564D",body3:"#F5867E",body4:"#FBB4AB",glow0:"#FFD0C7",glow1:"#F8887E",glyphColor:"#4D0D0A"}:t.kind==="min"?{id:"rsOsxYel",rimTop:"#2E1502",rimMid:"#94540A",rimBot:"#A88A2E",body0:"#BE6208",body1:"#EC9412",body2:"#F8B828",body3:"#FDE25C",body4:"#FFF78A",glow0:"#FFFFAE",glow1:"#FCD854",glyphColor:"#5C3A04"}:{id:"rsOsxGrn",rimTop:"#0F2407",rimMid:"#2A6B14",rimBot:"#538530",body0:"#247610",body1:"#49AD1E",body2:"#78D23B",body3:"#AEF06C",body4:"#CFFFA0",glow0:"#E4FFB8",glow1:"#A4EC5E",glyphColor:"#144614"};return(()=>{var e=Bo(),n=e.firstChild,r=n.firstChild,o=r.firstChild,d=o.nextSibling,i=d.nextSibling,f=r.nextSibling,j=f.firstChild,u=j.nextSibling,k=u.nextSibling,h=k.nextSibling,y=h.nextSibling,M=f.nextSibling,I=M.firstChild,X=I.nextSibling,G=X.nextSibling,g=M.nextSibling,D=g.nextSibling,T=n.nextSibling,Z=T.nextSibling,U=Z.nextSibling,m=U.nextSibling,C=m.nextSibling,N=C.nextSibling;return a.insert(N,(()=>{var b=a.memo(()=>t.kind==="close");return()=>b()?yo():a.memo(()=>t.kind==="min")()?Do():So()})()),a.effect(b=>{var tt=`${A.id}Rim`,Y=A.rimTop,At=A.rimMid,ot=A.rimBot,at=`${A.id}Body`,nt=A.body0,_=A.body1,l=A.body2,c=A.body3,x=A.body4,w=`${A.id}Glow`,E=A.glow0,B=A.glow1,S=A.glow1,F=`${A.id}Top`,v=`${A.id}Shade`,z=`url(#${A.id}Rim)`,J=`url(#${A.id}Body)`,q=`url(#${A.id}Glow)`,V=`url(#${A.id}Shade)`,$=`url(#${A.id}Top)`,L=A.glyphColor;return tt!==b.e&&a.setAttribute(r,"id",b.e=tt),Y!==b.t&&a.setAttribute(o,"stop-color",b.t=Y),At!==b.a&&a.setAttribute(d,"stop-color",b.a=At),ot!==b.o&&a.setAttribute(i,"stop-color",b.o=ot),at!==b.i&&a.setAttribute(f,"id",b.i=at),nt!==b.n&&a.setAttribute(j,"stop-color",b.n=nt),_!==b.s&&a.setAttribute(u,"stop-color",b.s=_),l!==b.h&&a.setAttribute(k,"stop-color",b.h=l),c!==b.r&&a.setAttribute(h,"stop-color",b.r=c),x!==b.d&&a.setAttribute(y,"stop-color",b.d=x),w!==b.l&&a.setAttribute(M,"id",b.l=w),E!==b.u&&a.setAttribute(I,"stop-color",b.u=E),B!==b.c&&a.setAttribute(X,"stop-color",b.c=B),S!==b.w&&a.setAttribute(G,"stop-color",b.w=S),F!==b.m&&a.setAttribute(g,"id",b.m=F),v!==b.f&&a.setAttribute(D,"id",b.f=v),z!==b.y&&a.setAttribute(T,"fill",b.y=z),J!==b.g&&a.setAttribute(Z,"fill",b.g=J),q!==b.p&&a.setAttribute(U,"fill",b.p=q),V!==b.b&&a.setAttribute(m,"fill",b.b=V),$!==b.T&&a.setAttribute(C,"fill",b.T=$),L!==b.A&&a.setAttribute(N,"stroke",b.A=L),b},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0,r:void 0,d:void 0,l:void 0,u:void 0,c:void 0,w:void 0,m:void 0,f:void 0,y:void 0,g:void 0,p:void 0,b:void 0,T:void 0,A:void 0}),e})()}function An(t){return(()=>{var A=tn();return a.insert(A,a.createComponent(s.Switch,{get children(){return[a.createComponent(s.Match,{get when(){return t.skinId==="xp-luna"},get children(){return[(()=>{var e=Io();return e.$$click=()=>t.onAction("close"),e})(),(()=>{var e=Mo();return e.$$click=()=>t.onAction("minimize"),e})(),(()=>{var e=Qo();return e.$$click=()=>t.onAction("maximize"),e})()]}}),a.createComponent(s.Match,{get when(){return t.skinId==="macos-aqua"||t.skinId==="macos-brushed-metal"},get children(){return[(()=>{var e=Ro();return e.$$click=()=>t.onAction("close"),a.insert(e,a.createComponent(eA,{kind:"close"})),e})(),(()=>{var e=Go();return e.$$click=()=>t.onAction("minimize"),a.insert(e,a.createComponent(eA,{kind:"min"})),e})(),(()=>{var e=To();return e.$$click=()=>t.onAction("maximize"),a.insert(e,a.createComponent(eA,{kind:"max"})),e})()]}}),a.createComponent(s.Match,{get when(){return t.skinId==="aim-classic"},get children(){return[(()=>{var e=No();return e.$$click=()=>t.onAction("close"),e})(),(()=>{var e=zo();return e.$$click=()=>t.onAction("minimize"),e})(),(()=>{var e=Vo();return e.$$click=()=>t.onAction("maximize"),e})()]}}),a.createComponent(s.Match,{get when(){return t.skinId==="win95-classic"},get children(){return[(()=>{var e=jo();return e.$$click=()=>t.onAction("close"),e})(),(()=>{var e=Wo();return e.$$click=()=>t.onAction("minimize"),e})(),(()=>{var e=Ho();return e.$$click=()=>t.onAction("maximize"),e})()]}}),a.createComponent(s.Match,{get when(){return t.skinId==="macos9-platinum"},get children(){return[(()=>{var e=Yo();return e.$$click=()=>t.onAction("close"),e})(),(()=>{var e=Zo();return e.$$click=()=>t.onAction("minimize"),e})(),(()=>{var e=Jo();return e.$$click=()=>t.onAction("maximize"),e})()]}}),a.createComponent(s.Match,{get when(){return t.skinId==="winamp-classic"},get children(){return[(()=>{var e=qo();return e.$$click=()=>t.onAction("close"),e})(),(()=>{var e=Xo();return e.$$click=()=>t.onAction("minimize"),e})(),(()=>{var e=Uo();return e.$$click=()=>t.onAction("maximize"),e})()]}}),a.createComponent(s.Match,{get when(){return t.skinId==="nextstep"},get children(){return[(()=>{var e=Po();return e.$$click=()=>t.onAction("close"),e})(),(()=>{var e=Oo();return e.$$click=()=>t.onAction("minimize"),e})(),(()=>{var e=Lo();return e.$$click=()=>t.onAction("maximize"),e})()]}}),a.createComponent(s.Match,{get when(){return t.skinId==="amber-crt"},get children(){return[(()=>{var e=Ko();return e.$$click=()=>t.onAction("close"),e})(),(()=>{var e=$o();return e.$$click=()=>t.onAction("minimize"),e})(),(()=>{var e=_o();return e.$$click=()=>t.onAction("maximize"),e})()]}})]}})),a.effect(()=>a.className(A,`rs-wc rs-wc--${t.skinId}`)),A})()}a.delegateEvents(["click"]);const JA=Symbol.for("opencode.retro-skins.native-hidden");function an(){return!!globalThis[JA]}function Yt(t){globalThis[JA]=t}const en=K.Plugin.define({...LA,main:oa,setup(t){const A=()=>t.stores.prefs.value,e=t.app.platform==="desktop"?t.main(RA):void 0,n=t.app.platform==="desktop"?t.main(GA):void 0,r=t.app.platform==="desktop"&&t.desktop?.os==="macos",o=r&&A().customWindowControls&&A().skin!=="none",[d,i]=s.createSignal(o&&an()),f=Ya(),j=ta({getHostMode:()=>t.appearance.mode()});s.onCleanup(f.installInterceptor(()=>({enabled:A().playSounds,skin:A().skin}))),s.createEffect(()=>{const g=r&&A().customWindowControls&&A().skin!=="none";if(!e||!r){i(!1),Yt(!1);return}let D=!1,T;const Z=U=>{e.setNativeHidden(g,{signal:t.signal}).then(m=>{const C=g&&m;D||(i(C),Yt(C))}).catch(()=>{if(!(D||t.signal.aborted)){if(U<1){T=setTimeout(()=>{T=void 0,!D&&!t.signal.aborted&&Z(U+1)},250);return}i(!1),Yt(!1)}})};Z(0),s.onCleanup(()=>{D=!0,T!==void 0&&(clearTimeout(T),T=void 0)})}),s.createEffect(()=>{if(!n)return;const g=St(A().skin);n.setBackgroundColor(g?g.palette.bgDeep:null,{signal:t.signal}).catch(()=>{})});const u=(g,D=!0)=>{if(t.stores.prefs.update(Z=>{Z.skin=g}),!D)return;const T=St(g);t.toast.show({title:T?t.t("toast.switched",{name:T.name}):t.t("toast.off"),duration:2400})},k=async()=>{const g=await t.dialogs.select({title:t.t("picker.title"),placeholder:t.t("picker.placeholder"),current:A().skin,options:[...it.map(D=>({title:`${D.name} (${D.era})`,description:D.description,group:D.group,value:D.id})),{title:"Off — Native OpenCode",description:"Disable retro skin and return to OpenCode's default UI.",group:"Reset",value:"none"}]});g!==void 0&&u(g)},h=g=>{u(Ca(A().skin,g))},y=g=>{e&&e.windowAction(g).catch(()=>{})};t.add(K.Style,tA);const M=s.createMemo(()=>Ba(A().skin,{useRetroFonts:A().useRetroFonts,crtScanlines:A().crtScanlines}));t.add(K.Style,M);let I=St(A().skin),X=M();const G=()=>{I=St(A().skin),X=M();const g=I&&X?`${tA}
${X}`:void 0;j.apply(I,g)};G(),s.createEffect(G),s.onCleanup(()=>{const g=I&&X?`${tA}
${X}`:void 0;j.beginUnloadHandoff(I,g,()=>{Yt(!1)})}),t.add(K.Slot,{at:"window.bottom",order:100,render:()=>[a.createComponent(s.Show,{get when(){return a.memo(()=>!!(d()&&A().customWindowControls&&A().skin!=="none"))()?A().skin:void 0},children:g=>a.createComponent(An,{get skinId(){return g()},onAction:y})}),a.createComponent(s.Show,{get when(){return a.memo(()=>!!(A().showTaskbar&&A().skin!=="none"))()?A().skin:void 0},children:g=>a.createComponent(Co,{get skinId(){return g()},onPickSkin:()=>{k()},onCycleSkin:h,onOpenSettings:()=>t.layout.settings("retro-skins")})})]}),t.add(K.TitlebarItem,()=>{if(!A().showTitlebarButton||A().showTaskbar&&A().skin!=="none")return;const g=St(A().skin);return{id:"skin",icon:t.icons.retro,label:g?g.shortName:"Skins",title:g?`Retro Skin: ${g.name} (click to switch)`:"Switch Retro Skin",run:()=>{k()}}}),t.add(K.SettingsPage,{id:"retro-skins",icon:t.icons.retro,get title(){return t.t("plugin.title")},get entries(){return[{id:"retro-skins",title:t.t("plugin.title"),description:t.t("plugin.description"),keywords:"skin theme xp aqua metal brushed itunes aim win95 macos9 platinum winamp nextstep crt retro"},{id:"windowControls",title:t.t("settings.windowControls.title"),description:t.t("settings.windowControls.description"),keywords:"stoplights traffic lights close minimize maximize window buttons macos"},{id:"taskbar",title:t.t("settings.taskbar.title"),description:t.t("settings.taskbar.description"),keywords:"taskbar start bar status bar retro"},{id:"titlebar",title:t.t("settings.titlebar.title"),description:t.t("settings.titlebar.description"),keywords:"titlebar switcher pill retro"},{id:"fonts",title:t.t("settings.fonts.title"),description:t.t("settings.fonts.description"),keywords:"tahoma lucida grande geneva helvetica monaco retro font"},{id:"sounds",title:t.t("settings.sounds.title"),description:t.t("settings.sounds.description"),keywords:"sound chime audio aim xp aqua win95 sosumi glass ding retro"},{id:"scanlines",title:t.t("settings.scanlines.title"),description:t.t("settings.scanlines.description"),keywords:"crt scanlines amber vt220"}]},render:()=>a.createComponent(Ta,{onTestSound:g=>{f.play(A().skin,g).catch(()=>{})}})}),t.add(K.Command,()=>({id:"pick",title:t.t("command.pick"),description:t.t("command.slash.desc"),keywords:"skin theme retro xp aqua metal brushed itunes aim win95 macos9 winamp nextstep crt",group:t.t("group.title"),featured:!0,slash:{name:"skin",arguments:!0},run:g=>{const D=g?.trim()??"";if(!D){k();return}const T=Ea(D);if(!T){t.toast.show({variant:"error",title:t.t("toast.unknown",{query:D})});return}u(T)}})),t.add(K.Command,()=>({id:"next",title:t.t("command.next"),keywords:"cycle switch skin retro next",group:t.t("group.title"),run:()=>h(1)})),t.add(K.Command,()=>({id:"off",title:t.t("command.off"),keywords:"disable reset default skin retro off",group:t.t("group.title"),enabled:A().skin!=="none",run:()=>u("none")})),t.add(K.Command,()=>({id:"settings",title:t.t("command.settings"),keywords:"retro skins gallery preferences settings",group:t.t("group.title"),run:()=>t.layout.settings("retro-skins")}));for(const g of it)t.add(K.Command,()=>({id:`use-${g.id}`,title:`Skin: ${g.name}`,description:g.description,keywords:`retro skin ${g.era} ${g.aliases.join(" ")}`,group:t.t("group.title"),run:()=>u(g.id)}))}});exports.default=en;
