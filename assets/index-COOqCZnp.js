var F_=Object.defineProperty;var O_=($n,fn,di)=>fn in $n?F_($n,fn,{enumerable:!0,configurable:!0,writable:!0,value:di}):$n[fn]=di;var xh=($n,fn,di)=>O_($n,typeof fn!="symbol"?fn+"":fn,di);(function(){"use strict";var $n=document.createElement("style");$n.textContent=`:root{--ink: #1a1613;--ink-muted: #4b433b;--ink-soft: #6f6459;--surface: rgba(252, 249, 244, .76);--surface-strong: rgba(255, 253, 249, .86);--border: rgba(26, 22, 19, .13);--border-glass: rgba(255, 255, 255, .58);--shadow: 0 14px 36px rgba(18, 14, 10, .14);--wood: #c58940;--terracotta: #c85232;--terracotta-soft: rgba(200, 82, 50, .14);--steel: #2e67a3;--steel-soft: rgba(46, 103, 163, .14);--botanical: #2b7a53;--botanical-soft: rgba(43, 122, 83, .14);--bg-top: #f6f1e7;--bg-bottom: #ece2d0;--glow-a: rgba(217, 176, 119, .22);--glow-b: rgba(180, 145, 102, .14);--font-display: "Fraunces", Georgia, "Times New Roman", serif;--font-sans: "Plus Jakarta Sans", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;--font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace}*,*:before,*:after{box-sizing:border-box}html{color-scheme:light;overflow-x:clip;overflow-anchor:none}body{margin:0;min-height:100vh;color:var(--ink);font-family:var(--font-sans);line-height:1.5;background:transparent;overflow-x:clip;overflow-anchor:none;-webkit-font-smoothing:antialiased}body[data-active-section=hero]{--bg-top: #f6f1e7;--bg-bottom: #ece2d0;--glow-a: rgba(217, 176, 119, .24);--glow-b: rgba(185, 192, 200, .16)}body[data-active-section=nail]{--bg-top: #eef4f7;--bg-bottom: #e5dfd3;--glow-a: rgba(200, 82, 50, .14);--glow-b: rgba(122, 168, 120, .16)}body[data-active-section=vent]{--bg-top: #e8f0ed;--bg-bottom: #d6e4de;--glow-a: rgba(43, 122, 83, .16);--glow-b: rgba(120, 150, 170, .16)}body[data-active-section=phone]{--bg-top: #eff3f8;--bg-bottom: #e0e8f2;--glow-a: rgba(46, 103, 163, .15);--glow-b: rgba(217, 176, 119, .16)}body[data-active-section=summary]{--bg-top: #f5f0e6;--bg-bottom: #e8decc;--glow-a: rgba(217, 176, 119, .2);--glow-b: rgba(43, 122, 83, .14)}body[data-active-section=play]{--bg-top: #f3ece0;--bg-bottom: #e5d8c2;--glow-a: rgba(197, 137, 64, .2);--glow-b: rgba(185, 192, 200, .16)}.ambient-layer{position:fixed;top:0;right:0;bottom:0;left:0;z-index:0;pointer-events:none;overflow:hidden;background:linear-gradient(165deg,var(--bg-top) 0%,var(--bg-bottom) 100%);transition:background .65s ease}.ambient-grid{position:absolute;top:0;right:0;bottom:0;left:0;background-image:radial-gradient(rgba(26,22,19,.065) 1px,transparent 1px);background-size:28px 28px;-webkit-mask-image:radial-gradient(circle at 50% 45%,rgba(0,0,0,.7),transparent 90%);mask-image:radial-gradient(circle at 50% 45%,rgba(0,0,0,.7),transparent 90%)}.ambient-glow{position:absolute;border-radius:999px;filter:blur(60px);transition:background .65s ease,transform .9s ease}.ambient-glow--top{width:52vw;height:52vw;max-width:680px;max-height:680px;top:-16%;right:-10%;background:radial-gradient(circle,var(--glow-a) 0%,transparent 70%)}.ambient-glow--bottom{width:48vw;height:48vw;max-width:620px;max-height:620px;bottom:-18%;left:-8%;background:radial-gradient(circle,var(--glow-b) 0%,transparent 70%)}.ambient-motes{position:absolute;top:0;right:0;bottom:0;left:0}.mote{position:absolute;border-radius:50%;background:#8a5c2a38;animation:float-mote linear infinite}@keyframes float-mote{0%{transform:translateZ(0) scale(.9);opacity:0}20%{opacity:.6}80%{opacity:.45}to{transform:translate3d(var(--dx, 14px),-70px,0) scale(1.1);opacity:0}}#stage{position:fixed;top:0;right:0;bottom:0;left:0;width:100%;height:100%;height:100lvh;z-index:1;pointer-events:none;display:block}.topbar{position:fixed;top:env(safe-area-inset-top);left:env(safe-area-inset-left);right:env(safe-area-inset-right);z-index:10;display:flex;align-items:center;justify-content:space-between;padding:.75rem clamp(1rem,2.8vw,2rem);pointer-events:none}.brand-badge,.topbar-actions{display:inline-flex;align-items:center;gap:.6rem;padding:.38rem .8rem;border-radius:999px;background:var(--surface-strong);border:1px solid var(--border-glass);box-shadow:0 6px 20px #18120c1a;-webkit-backdrop-filter:blur(12px) saturate(1.15);backdrop-filter:blur(12px) saturate(1.15);pointer-events:auto}.brand-badge{font-family:var(--font-mono);font-size:.7rem;font-weight:500;letter-spacing:.08em;color:var(--ink-muted)}.brand-dot{width:8px;height:8px;border-radius:50%;background:var(--wood);box-shadow:0 0 0 3px #c589403d}.slide-counter{font-family:var(--font-mono);font-size:.76rem;font-weight:600;color:var(--ink);padding-right:.45rem;border-right:1px solid var(--border)}.icon-btn,.nav-btn,.primary-btn{font-family:var(--font-sans);font-weight:600;cursor:pointer;border-radius:999px;border:1px solid var(--border);background:transparent;color:var(--ink);transition:background-color .2s ease,transform .15s ease,border-color .2s ease}.icon-btn{padding:.24rem .62rem;font-size:.74rem}.icon-btn:hover,.nav-btn:hover:not(:disabled){background:#1a161312}.icon-btn:focus-visible,.nav-btn:focus-visible,.primary-btn:focus-visible,.rail-btn:focus-visible,.step-item:focus-visible{outline:2.5px solid var(--wood);outline-offset:2px}.slide-rail{position:fixed;right:clamp(.6rem,1.8vw,1.35rem);top:50%;transform:translateY(-50%);z-index:10;display:flex;flex-direction:column;align-items:flex-end;gap:.4rem;pointer-events:none}.rail-btn{pointer-events:auto;display:inline-flex;align-items:center;gap:.45rem;padding:.25rem .52rem .25rem .65rem;border-radius:999px;border:1px solid var(--border-glass);background:#fcf9f4bd;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);color:var(--ink-muted);font-family:var(--font-mono);font-size:.66rem;letter-spacing:.04em;cursor:pointer;transition:all .22s ease}.rail-btn:hover{background:var(--surface-strong);border-color:var(--border);color:var(--ink)}.rail-btn.is-active{background:var(--ink);color:#fcf9f2;border-color:var(--ink);box-shadow:0 6px 18px #1a161333}.rail-dot{width:6px;height:6px;border-radius:50%;background:currentColor;opacity:.6}.rail-btn.is-active .rail-dot{opacity:1;background:#e9c792}.presenter-bar{position:fixed;bottom:.85rem;left:50%;transform:translate(-50%);z-index:10;display:inline-flex;align-items:center;gap:.5rem;padding:.32rem .42rem;border-radius:999px;background:var(--surface-strong);border:1px solid var(--border-glass);box-shadow:0 10px 28px #140f0a24;-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}.nav-btn{padding:.35rem .8rem;font-size:.78rem}.nav-btn--primary{background:var(--ink);color:#fcf9f2;border-color:var(--ink)}.nav-btn--primary:hover:not(:disabled){background:#312a24}.nav-btn:disabled{opacity:.38;cursor:not-allowed}.key-hint{font-family:var(--font-mono);font-size:.66rem;color:var(--ink-soft);padding:0 .35rem;white-space:nowrap}#btn-fullscreen[hidden]{display:none}@media(hover:none),(pointer:coarse){.key-hint{display:none}}#story{position:relative;z-index:2;background:transparent;pointer-events:none}.section{position:relative;width:100%;min-height:100vh;background:transparent;pointer-events:none}.section--hero{min-height:calc(100vh + 160px)}.section--long{min-height:400vh}.section--play{min-height:100vh}.section-sticky{position:sticky;top:0;height:100vh;width:100%;display:flex;background:transparent;pointer-events:none}.hero-poster-shell{position:relative;z-index:2;isolation:isolate;pointer-events:auto;width:100%;min-height:calc(100vh + 160px);display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:clamp(.5rem,1vh,.85rem);padding:clamp(1.75rem,2.8vh,2.2rem) clamp(1.1rem,4vw,3.25rem) clamp(5.2rem,8.5vh,6.6rem);background:radial-gradient(ellipse at 50% 16%,#f8f3ea,#f1e9dc 58%,#e8decb);border-bottom:1px solid rgba(138,108,76,.28);box-shadow:0 22px 48px #22180f33}@media(min-width:861px){.hero-poster-board .peg-moodboard{width:min(100%,940px)}.hero-poster-board .mb-heading{margin-bottom:clamp(10px,1.6vh,18px)}.hero-poster-board .mb-heading h1{font-size:clamp(2.15rem,4.2vw,3.9rem)}.hero-poster-board .mb-subtitle{margin-top:.45rem;font-size:clamp(.9rem,1.35vw,1.08rem)}.hero-poster-board .mb-collage{padding-bottom:4px}}.hero-poster-shell:before{content:"";position:absolute;top:0;right:0;bottom:0;left:0;z-index:0;pointer-events:none;opacity:.2;mix-blend-mode:multiply;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180' viewBox='0 0 180 180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)' opacity='0.45'/%3E%3C/svg%3E")}.hero-poster-board{position:relative;z-index:1;width:100%}.hero-poster-cta{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:.5rem;text-align:center;padding-top:.35rem}.eyebrow{display:inline-block;font-family:var(--font-mono);font-size:.68rem;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#9e6320;margin-bottom:.22rem}.primary-btn{padding:.52rem 1.15rem;font-size:.84rem;white-space:nowrap;background:var(--ink);color:#fcf9f2;border-color:var(--ink);box-shadow:0 8px 20px #1a16132e}.primary-btn:hover{transform:translateY(-1px);background:#302822}.hero-poster-btn{padding:.68rem 1.45rem;font-size:.92rem;background:#30251e;border-color:#30251e;color:#fbf7ef;box-shadow:0 10px 24px #30251e33}.hero-poster-btn:hover{background:#884029;border-color:#884029;transform:translateY(-1px)}.hero-poster-hint{margin:0;font-family:var(--font-mono);font-size:.72rem;letter-spacing:.04em;color:#645447}@media(min-width:861px)and (max-width:1380px){.hero-poster-shell{padding-left:clamp(1.25rem,3vw,2.5rem);padding-right:clamp(8.5rem,13vw,10.75rem)}}.section--split .section-sticky{align-items:center;padding:4.1rem clamp(1rem,3.2vw,2.75rem) 4.4rem}.section--card-left .section-sticky{justify-content:flex-start}.section--card-right .section-sticky{justify-content:flex-end;padding-right:clamp(1rem,10.5vw,11.5rem)}.story-card{--card-accent: var(--wood);--card-accent-soft: rgba(197, 137, 64, .16);pointer-events:auto;width:min(370px,34vw);max-height:calc(100vh - 8.8rem);overflow-y:auto;padding:clamp(.95rem,1.5vw,1.3rem);border-radius:18px;background:var(--surface);border:1px solid var(--border-glass);box-shadow:var(--shadow);-webkit-backdrop-filter:blur(14px) saturate(1.18);backdrop-filter:blur(14px) saturate(1.18);transform:translateY(8px);opacity:.94;transition:transform .4s ease,opacity .4s ease,border-color .3s ease}.story-card--terracotta{--card-accent: var(--terracotta);--card-accent-soft: var(--terracotta-soft)}.story-card--botanical{--card-accent: var(--botanical);--card-accent-soft: var(--botanical-soft)}.story-card--steel{--card-accent: var(--steel);--card-accent-soft: var(--steel-soft)}.section.is-visible .story-card{transform:translateY(0);opacity:1}.card-meta{display:flex;flex-wrap:wrap;align-items:center;gap:.4rem;margin-bottom:.55rem}.card-index{font-family:var(--font-mono);font-size:.72rem;font-weight:600;color:var(--ink-soft)}.scene-badge{font-family:var(--font-mono);font-size:.66rem;font-weight:600;letter-spacing:.03em;padding:.18rem .5rem;border-radius:999px;background:#1a161312;color:var(--ink)}.property-pill{margin-left:auto;font-family:var(--font-mono);font-size:.66rem;font-weight:600;padding:.2rem .56rem;border-radius:999px}.property-pill--terracotta{background:var(--terracotta-soft);color:#a63d20}.property-pill--steel{background:var(--steel-soft);color:#205288}.property-pill--botanical{background:var(--botanical-soft);color:#1f6140}.card-title{margin:0;font-family:var(--font-display);font-size:clamp(1.25rem,1.9vw,1.62rem);font-weight:700;line-height:1.14;color:var(--ink)}.card-tagline{margin:.3rem 0 .6rem;font-size:.86rem;font-weight:600;line-height:1.38;color:var(--ink-muted)}.step-progress{margin-bottom:.62rem}.step-progress__header{display:flex;align-items:center;justify-content:space-between;gap:.5rem;margin-bottom:.28rem;font-family:var(--font-mono);font-size:.66rem}.step-progress__label{font-weight:600;color:var(--card-accent)}.scroll-cue{color:var(--ink-soft)}.step-progress__track{height:5px;border-radius:999px;background:#1a16131a;overflow:hidden}.step-progress__fill{height:100%;width:12%;border-radius:999px;background:var(--card-accent);transition:width .22s ease}.card-why{margin:0 0 .65rem;padding:.52rem .72rem;border-radius:10px;background:#1a16130d;font-size:.8rem;line-height:1.4;color:var(--ink)}.step-list{margin:0;padding:0;list-style:none;display:grid;gap:.32rem}.step-list-row{margin:0;padding:0}.step-item{width:100%;border:0;background:transparent;font:inherit;text-align:left;cursor:pointer;display:grid;grid-template-columns:1.38rem 1fr;gap:.48rem;align-items:start;padding:.4rem .52rem;border-radius:10px;font-size:.8rem;line-height:1.36;color:var(--ink-muted);transition:opacity .24s ease,background-color .24s ease,transform .24s ease,box-shadow .24s ease}.step-item:hover{background:#ffffff73}.step-num{display:inline-grid;place-items:center;width:1.32rem;height:1.32rem;border-radius:50%;font-family:var(--font-mono);font-size:.68rem;font-weight:600;background:#1a161324;color:var(--ink);margin-top:.04rem;transition:background-color .24s ease,color .24s ease,border-color .24s ease}.step-item.is-done{opacity:.72}.step-item.is-done .step-num{background:var(--card-accent-soft);color:var(--card-accent);border:1px solid var(--card-accent)}.step-item.is-active{opacity:1;background:#ffffffd6;color:var(--ink);font-weight:600;box-shadow:inset 3px 0 0 var(--card-accent),0 4px 12px #1a161314}.step-item.is-active .step-num{background:var(--card-accent);color:#fff}.step-item.is-upcoming{opacity:.42}.card-tip{margin:.68rem 0 0;padding-top:.56rem;border-top:1px dashed var(--border);font-size:.76rem;line-height:1.38;color:var(--ink-muted)}.card-tip strong{color:var(--ink)}.section--summary{min-height:100dvh}.section--summary .section-sticky{height:auto;min-height:100vh;min-height:100dvh;margin-inline:auto;width:calc(100% - env(safe-area-inset-left) - env(safe-area-inset-right));flex-direction:column;justify-content:space-between;align-items:center;padding:calc(4.1rem + env(safe-area-inset-top)) clamp(1.25rem,4vw,3.5rem) calc(4.35rem + env(safe-area-inset-bottom))}.summary-header{pointer-events:auto;text-align:center;max-width:600px;padding:.72rem 1.25rem;border-radius:16px;background:var(--surface);border:1px solid var(--border-glass);box-shadow:0 10px 26px #18120c1a;-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}.summary-title{margin:0;font-family:var(--font-display);font-size:clamp(1.35rem,2.5vw,2.05rem);line-height:1.12}.summary-subtitle{margin:.32rem 0 0;font-size:.88rem;color:var(--ink-muted)}.summary-footer{pointer-events:auto;width:min(920px,100%);display:flex;flex-direction:column;align-items:center;gap:.7rem}.summary-grid{width:100%;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.75rem}.summary-card{padding:.8rem .95rem;border-radius:14px;background:var(--surface);border:1px solid var(--border-glass);box-shadow:0 10px 26px #18120c1a;-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}.summary-num{font-family:var(--font-mono);font-size:.68rem;font-weight:600;color:var(--ink-soft)}.summary-prop{margin:.18rem 0 0;font-weight:700;font-size:.94rem;color:var(--ink)}.closing-cue{font-family:var(--font-display);font-size:1rem;font-weight:700;padding:.3rem .95rem;border-radius:999px;background:var(--surface-strong);border:1px solid var(--border-glass)}.section--play .section-sticky{flex-direction:column;justify-content:space-between;align-items:center;text-align:center;padding:4.1rem 1.25rem}.play-header{pointer-events:auto;padding:.66rem 1.25rem;border-radius:16px;background:var(--surface);border:1px solid var(--border-glass);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}.play-title{margin:0;font-family:var(--font-display);font-size:clamp(1.3rem,2.3vw,1.85rem);line-height:1.15}.play-controls{pointer-events:auto;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:.65rem 1rem;max-width:min(840px,94vw);padding:.5rem 1rem;border-radius:999px;background:var(--surface);border:1px solid var(--border-glass);box-shadow:var(--shadow);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}.play-instruction{margin:0;font-size:.82rem;color:var(--ink-muted)}@media(pointer:coarse){.topbar-actions,.presenter-bar,.story-card,.play-controls{-webkit-backdrop-filter:none;backdrop-filter:none;background-color:#fcf9f4}}@media(max-width:860px){.slide-rail,.key-hint{display:none}.topbar{padding:.5rem .65rem;gap:.4rem}.brand-badge{font-size:.58rem;padding:.28rem .54rem;gap:.34rem;white-space:nowrap;flex-shrink:1;min-width:0;overflow:hidden;text-overflow:ellipsis}.topbar-actions{gap:.3rem;padding:.28rem .48rem;flex-shrink:0}.slide-counter{font-size:.68rem;padding-right:.32rem;white-space:nowrap}.icon-btn{font-size:.68rem;padding:.2rem .48rem;white-space:nowrap}.presenter-bar{left:auto;right:.75rem;transform:none;bottom:.85rem;gap:.35rem;padding:.28rem .36rem}.nav-btn{padding:.32rem .68rem;font-size:.74rem}.play-controls{border-radius:16px}.hero-poster-shell{padding:3.55rem .9rem 5.9rem;gap:1.2rem}.hero-poster-hint{font-size:.68rem;max-width:34ch}.section--split .section-sticky{align-items:flex-end;justify-content:center;padding:4rem .85rem 4.35rem}.section--card-right .section-sticky{padding-right:.85rem}.story-card{width:min(520px,100%);max-height:54svh;padding:.9rem 1rem}.summary-grid{grid-template-columns:1fr;gap:.5rem}.section--summary .section-sticky{padding:calc(4rem + env(safe-area-inset-top)) .9rem calc(4.35rem + env(safe-area-inset-bottom))}}@media(prefers-reduced-motion:reduce){body,.ambient-layer,.ambient-glow,.story-card,.rail-btn,.primary-btn,.hero-poster-btn,.step-item,.step-num,.step-progress__fill{transition:none}.mote{animation:none;display:none}}.autoplay-caption{position:absolute;bottom:calc(100% + 6px);left:0;width:max-content;max-width:min(26rem,calc(100vw - 32px - env(safe-area-inset-left) - env(safe-area-inset-right)));border-radius:10px;background:#25221e;color:#fff;pointer-events:auto;font-size:.8125rem;line-height:1.4}.autoplay-caption summary{cursor:pointer;padding:8px 11px}.autoplay-caption p{margin:0;padding:0 11px 10px;max-height:min(8rem,24vh);max-height:min(8rem,24svh);overflow:auto;overscroll-behavior:contain}@media(max-width:860px),(pointer:coarse){.autoplay-caption{position:fixed;inset:auto max(12px,env(safe-area-inset-right)) calc(3.6rem + env(safe-area-inset-bottom)) max(12px,env(safe-area-inset-left));width:auto;max-width:36rem;margin:0 auto;overflow:hidden;font-size:.85rem;line-height:1.4;background:#25221eeb;box-shadow:0 6px 20px #00000038}.autoplay-caption summary{display:none}.autoplay-caption p{padding:8px 12px;max-height:min(7.5rem,24vh);max-height:min(7.5rem,24svh)}}.presenter-bar{bottom:calc(.85rem + env(safe-area-inset-bottom))}@media(max-width:860px){.presenter-bar{right:max(.75rem,env(safe-area-inset-right))}}.peg-moodboard{--mb-ink: #30251e;--mb-muted: #645447;--mb-paper: #fbf7ef;--mb-accent: #884029;--mb-rule: #aa8d6e55;--mb-serif: Fraunces, Georgia, "Times New Roman", serif;--mb-mono: "JetBrains Mono", Consolas, monospace;width:min(100%,1020px);margin-inline:auto;color:var(--mb-ink);text-align:start}.mb-heading{margin:0 auto clamp(14px,2.2vw,26px);text-align:center}.mb-kicker{display:flex;align-items:center;justify-content:center;gap:1em;margin:0 0 .55rem;color:var(--mb-muted);font-family:var(--mb-mono);font-size:.69rem;letter-spacing:.11em;text-transform:uppercase}.mb-kicker:before,.mb-kicker:after{content:"";width:clamp(22px,5vw,54px);height:1px;background:var(--mb-rule)}.mb-heading h1{margin:0;font-family:var(--mb-serif);font-size:clamp(2.2rem,5vw,4.4rem);font-weight:500;line-height:1;letter-spacing:-.05em}.mb-heading h1 em{color:var(--mb-accent);font-weight:500}.mb-collage{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));grid-template-rows:repeat(2,minmax(0,1fr));grid-template-areas:"peg peg nail vent" "peg peg phone phone";gap:clamp(8px,1.3vw,14px);aspect-ratio:2 / 1}.mb-collage figure,.mb-details figure{margin:0;min-width:0;min-height:0}.mb-tile,.mb-detail{position:relative;overflow:hidden;border:5px solid var(--mb-paper);background:#dbbd98;box-shadow:0 6px 18px #47291626;transition:transform .35s cubic-bezier(.2,.8,.2,1),box-shadow .35s ease}.mb-tile img,.mb-detail img{display:block;width:100%;height:100%;max-width:none;object-fit:cover;transition:transform .7s ease}.mb-tile--peg{grid-area:peg;transform:rotate(-.8deg)}.mb-tile--nail{grid-area:nail;transform:rotate(1.2deg)}.mb-tile--vent{grid-area:vent;transform:rotate(-1deg)}.mb-tile--phone{grid-area:phone;transform:rotate(.6deg)}.mb-tile--nail img{object-position:62% 55%}.mb-tile--vent img{object-position:45% 50%}.mb-tile--phone img{object-position:60% 62%}.mb-tile--peg:before,.mb-tile--nail:before,.mb-tile--phone:before{position:absolute;z-index:2;top:-2px;left:50%;width:4.2rem;height:.95rem;background:#e5c895c4;content:"";transform:translate(-50%) rotate(-5deg)}.mb-tile--nail:before{background:#a4ae8ab8;transform:translate(-50%) rotate(6deg)}.mb-tile--phone:before{background:#beaaa3c4}.mb-label{position:absolute;z-index:2;left:.55rem;bottom:.55rem;display:inline-flex;align-items:baseline;gap:.45em;padding:.3rem .6rem .32rem;border-radius:999px;background:#fbf7efe8;color:var(--mb-ink);font-family:var(--mb-mono);font-size:.68rem;font-weight:600;letter-spacing:.07em;line-height:1.2;text-transform:uppercase;white-space:nowrap;box-shadow:0 2px 8px #30251e26;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}.mb-label span{color:var(--mb-accent)}.mb-label--lg{left:.8rem;bottom:.8rem;padding:.45rem .85rem;font-family:var(--mb-serif);font-size:clamp(.95rem,1.6vw,1.3rem);font-weight:600;letter-spacing:-.01em;text-transform:none}.mb-label--sm{left:.4rem;bottom:.4rem;padding:.2rem .5rem;font-size:.6rem}.mb-pin{position:absolute;z-index:2;top:34%;right:22%;padding:.28rem .6rem .3rem;border-radius:999px;background:var(--mb-ink);color:#fbf7ef;font-family:var(--mb-mono);font-size:.62rem;letter-spacing:.08em;text-transform:uppercase;box-shadow:0 4px 10px #30251e33}.mb-pin:before{position:absolute;top:50%;right:100%;width:2.4rem;height:1px;background:var(--mb-paper);box-shadow:0 0 0 .5px var(--mb-ink);content:""}.mb-details{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(8px,1.3vw,14px);margin-top:clamp(10px,1.6vw,16px)}.mb-detail{aspect-ratio:16 / 9;border-width:4px;border-radius:2px}.mb-detail--spring img{object-position:45% 40%}.mb-detail--oil img{object-position:50% 68%}@media(hover:hover)and (prefers-reduced-motion:no-preference){.mb-tile:hover,.mb-detail:hover{z-index:3;transform:rotate(0) translateY(-4px);box-shadow:0 16px 30px #47291633}.mb-tile:hover img,.mb-detail:hover img{transform:scale(1.06)}}.mb-strip{display:flex;justify-content:center;margin:clamp(10px,1.6vw,16px) auto 0;padding:.55rem 1rem;border-top:1px solid var(--mb-rule);border-bottom:1px solid var(--mb-rule)}.mb-swatches{display:flex;flex-wrap:wrap;justify-content:center;gap:.4rem 1rem;margin:0;padding:0;list-style:none}.mb-swatches li{display:flex;align-items:center;gap:.4rem;color:var(--mb-muted);font-family:var(--mb-mono);font-size:.66rem;letter-spacing:.06em;text-transform:uppercase}.mb-swatch{width:1rem;height:1rem;border-radius:50%;background:var(--sw);border:1px solid #30251e30;box-shadow:inset 0 -2px 3px #00000018}@media(max-width:760px){.mb-collage{grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:auto;grid-template-areas:"peg peg" "nail vent" "phone phone";aspect-ratio:auto;gap:10px}.mb-tile--peg,.mb-tile--nail,.mb-tile--vent{aspect-ratio:1 / 1}.mb-tile--phone{aspect-ratio:16 / 10}.mb-tile{transform:none!important;border-width:4px}.mb-details{grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}.mb-detail{aspect-ratio:1 / 1;border-width:3px}.mb-label--sm{left:50%;transform:translate(-50%);font-size:.54rem;padding:.16rem .4rem}.mb-pin{top:.7rem;right:.7rem}.mb-pin:before{display:none}.mb-swatches{gap:.35rem .75rem}}.hero-poster-shell:has(.peg-moodboard){background:radial-gradient(38% 46% at 6% 10%,#d9775acc,#d9775a00 70%),radial-gradient(34% 40% at 96% 8%,#e6b43fcc,#e6b43f00 70%),radial-gradient(40% 46% at 0% 92%,#9fb07fd9,#9fb07f00 72%),radial-gradient(42% 48% at 100% 90%,#8fb1d1d9,#8fb1d100 72%),radial-gradient(30% 30% at 55% 55%,#f3d9a6aa,#f3d9a600 70%),#f6ecdc}.peg-moodboard{position:relative;isolation:isolate}.mb-collage{position:relative}.mb-collage:before,.mb-collage:after,.mb-details:before{position:absolute;z-index:-1;pointer-events:none;content:""}.mb-collage:before{top:-6%;left:-5%;width:56%;height:112%;background:#e2ae3c;border-radius:58% 42% 47% 53%/44% 56%;transform:rotate(-6deg);opacity:.92}.mb-collage:after{top:-4%;right:-5%;width:54%;height:108%;background:#8db0d3;border-radius:46% 54% 60% 40%/55% 45%;transform:rotate(5deg);opacity:.9}.mb-details{position:relative}.mb-details:before{top:-14%;right:-4%;bottom:-18%;left:-4%;background:radial-gradient(60% 120% at 20% 50%,#c8603f 0 55%,transparent 56%),radial-gradient(60% 120% at 80% 50%,#93a873 0 55%,transparent 56%);border-radius:999px;opacity:.88}.peg-moodboard:before,.peg-moodboard:after{position:absolute;z-index:-1;pointer-events:none;border-radius:50%;content:""}.peg-moodboard:before{top:4%;left:8%;width:46px;height:46px;background:#8db0d3}.peg-moodboard:after{top:1%;right:10%;width:30px;height:30px;background:#c8603f}.mb-heading h1{text-shadow:0 2px 0 #fbf7ef99}.mb-kicker{color:var(--mb-ink)}.mb-strip{border-color:#30251e33;background:#fbf7efb3;border-radius:999px}.mb-swatches li{color:var(--mb-ink)}.mb-tile,.mb-detail{box-shadow:0 10px 24px #30251e40}@media(max-width:760px){.hero-poster-shell:has(.peg-moodboard){background:radial-gradient(70% 22% at 0% 6%,#d9775acc,#d9775a00 70%),radial-gradient(60% 22% at 100% 12%,#e6b43fcc,#e6b43f00 70%),radial-gradient(70% 24% at 0% 78%,#9fb07fd9,#9fb07f00 72%),radial-gradient(70% 26% at 100% 96%,#8fb1d1d9,#8fb1d100 72%),#f6ecdc}.mb-collage:before{top:-2%;left:-6%;width:112%;height:52%;transform:rotate(-3deg)}.mb-collage:after{top:auto;bottom:-3%;right:-6%;width:112%;height:56%;transform:rotate(3deg)}.mb-details:before{top:-20%;right:-3%;bottom:-20%;left:-3%}.peg-moodboard:before{width:26px;height:26px;top:-1.4rem;left:6%}.peg-moodboard:after{width:18px;height:18px;top:-1rem;right:8%}}.section--play .section-sticky.peg-quiz-scene{position:relative;display:grid;justify-content:start;align-content:center;align-items:center;height:auto;min-height:100svh;padding:5.4rem 1rem 6rem 52%;text-align:start}.peg-quiz-panel{--pq-ink: #2b211a;--pq-muted: #665346;--pq-accent: #9e4327;width:min(20rem,25vw);padding:1rem;color:var(--pq-ink);background:#faf2e1;border:1px solid #7e5b3b70;border-radius:20px 20px 20px 5px;box-shadow:0 13px 48px #23160d4f,inset 0 0 0 4px #fff9eb;pointer-events:auto}.pq-header h2{margin:0;font:700 clamp(1.55rem,2.5vw,2.15rem)/1 var(--font-display, Georgia, serif);letter-spacing:-.055em}.pq-header p,.pq-results p{margin:.55rem 0 0;color:var(--pq-muted);line-height:1.45}.pq-progress{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:.8rem 0 .65rem}.pq-progress span{height:4px;border-radius:5px;background:#decdb8}.pq-progress [data-state=current]{background:var(--pq-accent)}.pq-progress [data-state=correct]{background:#527346}.pq-progress [data-state=incorrect]{background:#a66b50}.pq-round{margin:0 0 .38rem;font:600 .68rem/1.25 var(--font-mono, monospace);text-transform:uppercase;letter-spacing:.095em;color:var(--pq-accent)}.pq-question{margin:0 0 .8rem;font:700 clamp(1.05rem,1.55vw,1.35rem)/1.16 var(--font-display, Georgia, serif)}.pq-choices{display:grid;gap:.38rem}.pq-choice{display:grid;grid-template-columns:1.55rem 1fr auto;gap:.58rem;align-items:center;min-height:44px;padding:.35rem .58rem;border:1px solid #c6ac90;border-radius:7px;background:#fff9ed;color:var(--pq-ink);cursor:pointer;font:600 clamp(.75rem,1.05vw,.92rem)/1.32 var(--font-body, system-ui, sans-serif);text-align:left}.pq-letter{display:grid;place-items:center;aspect-ratio:1;border-radius:4px;background:#eaddc8;color:#573925;font:600 .73rem/1 var(--font-mono, monospace)}.pq-choice:not([aria-disabled]):hover{border-color:var(--pq-accent);background:#f3e1c7}.pq-choice[aria-disabled]{cursor:default}.pq-choice.correct{color:#315128;border-color:#69855d;background:#e9f0dc;animation:pq-pop .42s ease}.pq-choice.incorrect{color:#823d28;border-color:#bd7157;background:#fae5dc;animation:pq-shake .42s ease}.pq-choice.correct span[aria-hidden=true]:last-child,.pq-choice.incorrect span[aria-hidden=true]:last-child{display:inline-block;animation:pq-mark-in .3s ease .05s both}.pq-choice:focus-visible,.pq-action:focus-visible{outline:3px solid var(--pq-accent);outline-offset:3px}@keyframes pq-pop{0%{transform:scale(1)}35%{transform:scale(1.035);box-shadow:0 0 0 4px #69855d33}to{transform:scale(1);box-shadow:none}}@keyframes pq-shake{0%,to{transform:translate(0)}20%{transform:translate(-6px)}40%{transform:translate(5px)}60%{transform:translate(-3px)}80%{transform:translate(2px)}}@keyframes pq-mark-in{0%{transform:scale(0) rotate(-20deg);opacity:0}to{transform:scale(1) rotate(0);opacity:1}}@media(prefers-reduced-motion:reduce){.pq-choice.correct,.pq-choice.incorrect,.pq-choice.correct span[aria-hidden=true]:last-child,.pq-choice.incorrect span[aria-hidden=true]:last-child{animation:none}}.pq-footer{display:flex;gap:.55rem;flex-direction:column;align-items:flex-start;padding-top:.65rem}.pq-feedback{margin:0;color:var(--pq-muted);font-size:.83rem;line-height:1.38}.pq-feedback strong{color:var(--pq-ink)}.pq-action{padding:.57rem .82rem;border:1px solid transparent;border-radius:5px;background:var(--pq-accent);color:#fff9ed;cursor:pointer;font:700 .83rem/1.25 var(--font-body, system-ui, sans-serif)}.pq-action:hover{background:#78321e}.pq-action span{margin-left:.35rem}.pq-results{padding:1rem 0 1.25rem}.pq-results .pq-score{margin:0;color:var(--pq-accent);font:700 clamp(3rem,7vw,5.8rem)/.9 var(--font-display, Georgia, serif)}.pq-score span{color:var(--pq-muted);font-size:.43em}.pq-assist{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}.peg-quiz-restart{justify-self:end;padding:.32rem .5rem;margin-top:.65rem;border:1px solid #fff4db;border-radius:4px;background:#34271de8;color:#fff9ed;cursor:pointer;font:600 .74rem/1.3 var(--font-body, system-ui, sans-serif);pointer-events:auto}@media(max-width:1000px){.section--play .section-sticky.peg-quiz-scene{justify-content:center;align-content:start;padding:58svh .8rem 5.45rem}.peg-quiz-panel{width:min(22rem,calc(100vw - 1.6rem))}}
/*$vite$:1*/`,document.head.appendChild($n);const fn=60/116,di=[{bass:[48,55],melody:[72,76,79,76,74]},{bass:[45,52],melody:[72,76,81,79,76]},{bass:[41,48],melody:[77,81,84,81,79]},{bass:[43,50],melody:[74,79,83,79,76]},{bass:[48,55],melody:[79,76,72,76,79]},{bass:[45,52],melody:[81,84,81,79,76]},{bass:[41,48],melody:[77,76,72,74,77]},{bass:[43,50],melody:[79,83,81,79,74]}],yh=[0,.75,1.5,2.5,3.25];function bh(){const e=new OfflineAudioContext(1,Math.round(22050*di.length*4*fn),22050);function t(n,s,r,o,a){const c=s*fn,l=c+r*fn,h=e.createOscillator(),u=e.createGain();h.type=a,h.frequency.value=440*2**((n-69)/12),u.gain.setValueAtTime(0,c),u.gain.linearRampToValueAtTime(o,c+.008),u.gain.exponentialRampToValueAtTime(1e-4,l),h.connect(u).connect(e.destination),h.start(c),h.stop(l)}return di.forEach(({bass:n,melody:s},r)=>{const o=r*4;s.forEach((a,c)=>t(a,o+yh[c],.65,.19,"triangle")),n.forEach((a,c)=>{t(a,o+c*2,.85,.16,"sine"),t(a+12,o+c*2+1.25,.35,.07,"sine")})}),e.startRendering()}const Mh=.36,sc=["pointerdown","keydown","touchstart","wheel"];function Sh(){var u;const i=document.createElement("button");i.type="button",i.className="icon-btn",i.textContent="♫",i.setAttribute("aria-label","Background music"),i.title="Background music",(u=document.getElementById("btn-fullscreen"))==null||u.before(i);let e,t,n,s=!0,r=!1;function o(){i.setAttribute("aria-pressed",String(r)),i.style.opacity=r?"1":"0.65"}function a(){return n??(n=(async()=>{const d=e??(e=new AudioContext),f=d.createBufferSource();f.buffer=await bh(),f.loop=!0,t=d.createGain(),t.gain.value=0,f.connect(t).connect(d.destination),f.start()})())}async function c(){try{await a();const d=e;s&&d.state!=="running"&&await d.resume(),r=s&&d.state==="running",t.gain.setTargetAtTime(r?Mh:0,d.currentTime,.05),r&&h()}catch{r=!1,i.title="Music could not play"}o()}const l=d=>{d.target!==i&&s&&!r&&c()},h=()=>sc.forEach(d=>window.removeEventListener(d,l,!0));return sc.forEach(d=>window.addEventListener(d,l,{capture:!0,passive:!0})),i.addEventListener("click",d=>{d.stopPropagation(),s=!r,s||h(),c()}),o(),c(),()=>{}}const wh=""+new URL("peg-oF6KlCK-.jpg",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,Eh=""+new URL("nail-BibiuMBs.jpg",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,Th=""+new URL("vent-DqzsbaFL.jpg",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,Ah=""+new URL("phone-Dv1jMLPh.jpg",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,Ch=""+new URL("spring-uAX2u0lO.jpg",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,Rh=""+new URL("grip-DefNXToj.jpg",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,Ph=""+new URL("oil-HM4kuIss.jpg",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,Ih=""+new URL("stand-rKynvJxP.jpg",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,Lh={en:{kicker:"Field notes",title:["One peg.","Three uses."],hero:{src:wh,label:"The spring peg",tag:"Steel spring",alt:"A wooden clothes peg showing its two wooden arms and central steel spring."},uses:[{key:"nail",src:Eh,label:"Hold a nail",alt:"A wooden peg holds a nail below a claw hammer on an outdoor workbench."},{key:"vent",src:Th,label:"Scent the car",alt:"A wooden peg clips to a car vent beside a small bottle of scented oil."},{key:"phone",src:Ah,label:"Prop a phone",alt:"A phone rests on a wooden peg stand beside a charging cable."}],detailsLabel:"Close-up",details:[{key:"spring",src:Ch,label:"Spring",alt:"Close-up of the coiled steel spring on a birch peg."},{key:"grip",src:Rh,label:"Grip",alt:"Close-up of the peg jaws gripping a nail."},{key:"oil",src:Ph,label:"Scent",alt:"Close-up of an amber dropper bottle of scented oil."},{key:"stand",src:Ih,label:"Stand",alt:"Close-up of the peg hinge holding up a phone."}],paletteLabel:"Materials",palette:[["#d9b98c","Birch"],["#8c8f93","Steel"],["#884029","Terracotta"],["#a4ae8a","Sage"],["#f4ecdf","Linen"]]}},Jr=(i,e=!1)=>`<img src="${i.src}" alt="${i.alt}" decoding="async"${e?"":' loading="lazy"'}>`;function Dh(i){const e=Lh[i],t=e.uses.map((s,r)=>`
    <figure class="mb-tile mb-tile--${s.key}">
      ${Jr(s,!0)}
      <figcaption class="mb-label"><span aria-hidden="true">0${r+1}</span>${s.label}</figcaption>
    </figure>`).join(""),n=e.details.map(s=>`
    <figure class="mb-detail mb-detail--${s.key}">
      ${Jr(s)}
      <figcaption class="mb-label mb-label--sm">${s.label}</figcaption>
    </figure>`).join("");return`
    <article class="peg-moodboard" aria-labelledby="moodboard-title">
      <header class="mb-heading">
        <p class="mb-kicker">${e.kicker}</p>
        <h1 id="moodboard-title">${e.title[0]} <em>${e.title[1]}</em></h1>
      </header>
      <div class="mb-collage">
        <figure class="mb-tile mb-tile--peg">
          ${Jr(e.hero,!0)}
          <span class="mb-pin" aria-hidden="true">${e.hero.tag}</span>
          <figcaption class="mb-label mb-label--lg">${e.hero.label}</figcaption>
        </figure>
        ${t}
      </div>
      <section class="mb-details" aria-label="${e.detailsLabel}">${n}</section>
      <footer class="mb-strip" aria-label="${e.paletteLabel}">
        <ul class="mb-swatches">
          ${e.palette.map(([s,r])=>`<li><span class="mb-swatch" style="--sw:${s}"></span>${r}</li>`).join("")}
        </ul>
      </footer>
    </article>`}const Qr=[1,2,0,1],Uh={en:{title:"The Peg Challenge",subtitle:"Four questions from the demos. Pick one answer each.",questionLabel:"Question",correct:"Correct!",incorrect:"Good try!",next:"Next question",results:"See my score",replay:"Play again",perfect:"Perfect grip! You got every question right.",recap:"Challenge complete. Try again to beat your score.",questions:[{question:"What makes the jaws close when you let go?",choices:["The shape of the wood","The steel spring","The weight of the peg"],explanation:"The spring pushes the jaws together as soon as you release the handles."},{question:"Where should the peg grip a nail while you start hammering?",choices:["Only at the nail head","Under the wooden board","Around the nail shaft"],explanation:"The jaws hold the shaft steady while your fingers stay on the far end of the peg."},{question:"What carries the scent around the car?",choices:["Air from the vent","Heat from the spring","Pressure from the jaws"],explanation:"The wood absorbs the oil. Air moving across it carries the scent into the cabin."},{question:"What does the extra peg on the desk do?",choices:["Holds up the phone screen","Keeps the charging cable in reach","Charges the phone"],explanation:"Two pegs support the phone. The third clips to the desk and holds the cable in place."}]}};function Nh(){const i=[];let e=0;return{mount(t,n){const s=Uh[n],r=s.questions.length;function o(a){var f;const c=s.questions[e],l=i[e],h=Qr[e],u=i.filter((g,v)=>g===Qr[v]).length,d=s.questions.map((g,v)=>`<span data-state="${v<i.length?i[v]===Qr[v]?"correct":"incorrect":v===e?"current":"pending"}"></span>`).join("");t.innerHTML=`
          <header class="pq-header">
            <h2 id="peg-quiz-title">${s.title}</h2>
            <p>${s.subtitle}</p>
          </header>
          <div class="pq-progress" aria-hidden="true">${d}</div>
          ${c?`
            <p class="pq-round">${s.questionLabel} ${e+1} / ${r}</p>
            <h3 class="pq-question" tabindex="-1">${c.question}</h3>
            <div class="pq-choices">
              ${c.choices.map((g,v)=>{const m=l!==void 0&&v===h,p=l===v&&!m,M=m?s.correct:p?s.incorrect:"";return`<button type="button" class="pq-choice${m?" correct":p?" incorrect":""}" data-answer="${v}" ${l!==void 0?'aria-disabled="true" tabindex="-1"':""}>
                  <span class="pq-letter" aria-hidden="true">${String.fromCharCode(65+v)}</span>
                  <span>${g}${M?` <span class="pq-assist">${M}</span>`:""}</span>
                  ${M?`<span aria-hidden="true">${m?"✓":"×"}</span>`:""}
                </button>`}).join("")}
            </div>
            <div class="pq-footer">
              ${l===void 0?"":`
                <p class="pq-feedback" tabindex="-1"><strong>${l===h?s.correct:s.incorrect}</strong> ${c.explanation}</p>
                <button type="button" class="pq-action" data-quiz-action="next">${e+1===r?s.results:s.next} <span aria-hidden="true">→</span></button>
              `}
            </div>
          `:`
            <div class="pq-results" tabindex="-1">
              <p class="pq-score">${u}<span> / ${r}</span></p>
              <p>${u===r?s.perfect:s.recap}</p>
            </div>
            <button type="button" class="pq-action" data-quiz-action="replay">${s.replay} <span aria-hidden="true">↻</span></button>
          `}`,a&&((f=t.querySelector(a))==null||f.focus({preventScroll:!0}))}t.addEventListener("click",a=>{if(!(a.target instanceof Element))return;const c=a.target.closest("button");!c||!t.contains(c)||(c.dataset.answer!==void 0&&i.length===e?(i.push(Number(c.dataset.answer)),o(".pq-feedback")):c.dataset.quizAction==="next"&&i.length>e?(e++,o(e===r?".pq-results":".pq-question")):c.dataset.quizAction==="replay"&&(i.length=0,e=0,o(".pq-question")))}),o()}}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const eo="170",Ni={ROTATE:0,DOLLY:1,PAN:2},Fi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Fh=0,rc=1,Oh=2,oc=1,ac=2,Dn=3,jn=0,jt=1,mn=2,Zn=0,Oi=1,to=2,cc=3,lc=4,zh=5,pi=100,kh=101,Bh=102,Hh=103,Vh=104,Gh=200,Wh=201,Xh=202,qh=203,no=204,io=205,Yh=206,$h=207,jh=208,Zh=209,Kh=210,Jh=211,Qh=212,eu=213,tu=214,so=0,ro=1,oo=2,zi=3,ao=4,co=5,lo=6,ho=7,hc=0,nu=1,iu=2,Kn=0,su=1,ru=2,ou=3,uc=4,au=5,cu=6,lu=7,dc=300,ki=301,Bi=302,uo=303,po=304,er=306,Mn=1e3,fi=1001,fo=1002,nn=1003,hu=1004,tr=1005,Sn=1006,mo=1007,mi=1008,Un=1009,pc=1010,fc=1011,ys=1012,go=1013,gi=1014,wn=1015,bs=1016,_o=1017,vo=1018,Hi=1020,mc=35902,gc=1021,_c=1022,gn=1023,vc=1024,xc=1025,Vi=1026,Gi=1027,xo=1028,yo=1029,yc=1030,bo=1031,Mo=1033,nr=33776,ir=33777,sr=33778,rr=33779,So=35840,wo=35841,Eo=35842,To=35843,Ao=36196,Co=37492,Ro=37496,Po=37808,Io=37809,Lo=37810,Do=37811,Uo=37812,No=37813,Fo=37814,Oo=37815,zo=37816,ko=37817,Bo=37818,Ho=37819,Vo=37820,Go=37821,or=36492,Wo=36494,Xo=36495,bc=36283,qo=36284,Yo=36285,$o=36286,uu=3200,du=3201,Mc=0,pu=1,Nn="",kt="srgb",Wi="srgb-linear",ar="linear",pt="srgb",Xi=7680,Sc=519,fu=512,mu=513,gu=514,wc=515,_u=516,vu=517,xu=518,yu=519,jo=35044,Ec="300 es",Fn=2e3,cr=2001;class _i{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const Gt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Tc=1234567;const Ms=Math.PI/180,qi=180/Math.PI;function En(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gt[i&255]+Gt[i>>8&255]+Gt[i>>16&255]+Gt[i>>24&255]+"-"+Gt[e&255]+Gt[e>>8&255]+"-"+Gt[e>>16&15|64]+Gt[e>>24&255]+"-"+Gt[t&63|128]+Gt[t>>8&255]+"-"+Gt[t>>16&255]+Gt[t>>24&255]+Gt[n&255]+Gt[n>>8&255]+Gt[n>>16&255]+Gt[n>>24&255]).toLowerCase()}function It(i,e,t){return Math.max(e,Math.min(t,i))}function Zo(i,e){return(i%e+e)%e}function bu(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Mu(i,e,t){return i!==e?(t-i)/(e-i):0}function Ss(i,e,t){return(1-t)*i+t*e}function Su(i,e,t,n){return Ss(i,e,1-Math.exp(-t*n))}function wu(i,e=1){return e-Math.abs(Zo(i,e*2)-e)}function Eu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Tu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Au(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Cu(i,e){return i+Math.random()*(e-i)}function Ru(i){return i*(.5-Math.random())}function Pu(i){i!==void 0&&(Tc=i);let e=Tc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Iu(i){return i*Ms}function Lu(i){return i*qi}function Du(i){return(i&i-1)===0&&i!==0}function Uu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Nu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Fu(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*u,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*f,a*l);break;case"YXY":i.set(c*f,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function _n(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ut(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const hn={DEG2RAD:Ms,RAD2DEG:qi,generateUUID:En,clamp:It,euclideanModulo:Zo,mapLinear:bu,inverseLerp:Mu,lerp:Ss,damp:Su,pingpong:wu,smoothstep:Eu,smootherstep:Tu,randInt:Au,randFloat:Cu,randFloatSpread:Ru,seededRandom:Pu,degToRad:Iu,radToDeg:Lu,isPowerOfTwo:Du,ceilPowerOfTwo:Uu,floorPowerOfTwo:Nu,setQuaternionFromProperEuler:Fu,normalize:ut,denormalize:_n};class ge{constructor(e=0,t=0){ge.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(It(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ze{constructor(e,t,n,s,r,o,a,c,l){Ze.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){const h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],v=s[0],m=s[3],p=s[6],M=s[1],b=s[4],_=s[7],D=s[2],T=s[5],C=s[8];return r[0]=o*v+a*M+c*D,r[3]=o*m+a*b+c*T,r[6]=o*p+a*_+c*C,r[1]=l*v+h*M+u*D,r[4]=l*m+h*b+u*T,r[7]=l*p+h*_+u*C,r[2]=d*v+f*M+g*D,r[5]=d*m+f*b+g*T,r[8]=d*p+f*_+g*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,g=t*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=u*v,e[1]=(s*l-h*n)*v,e[2]=(a*n-s*o)*v,e[3]=d*v,e[4]=(h*t-s*c)*v,e[5]=(s*r-a*t)*v,e[6]=f*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ko.makeScale(e,t)),this}rotate(e){return this.premultiply(Ko.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ko.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ko=new Ze;function Ac(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function lr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ou(){const i=lr("canvas");return i.style.display="block",i}const Cc={};function ws(i){i in Cc||(Cc[i]=!0,console.warn(i))}function zu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function ku(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Bu(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const st={enabled:!0,workingColorSpace:Wi,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===pt&&(i.r=On(i.r),i.g=On(i.g),i.b=On(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===pt&&(i.r=Yi(i.r),i.g=Yi(i.g),i.b=Yi(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Nn?ar:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function On(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Yi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Rc=[.64,.33,.3,.6,.15,.06],Pc=[.2126,.7152,.0722],Ic=[.3127,.329],Lc=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dc=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);st.define({[Wi]:{primaries:Rc,whitePoint:Ic,transfer:ar,toXYZ:Lc,fromXYZ:Dc,luminanceCoefficients:Pc,workingColorSpaceConfig:{unpackColorSpace:kt},outputColorSpaceConfig:{drawingBufferColorSpace:kt}},[kt]:{primaries:Rc,whitePoint:Ic,transfer:pt,toXYZ:Lc,fromXYZ:Dc,luminanceCoefficients:Pc,outputColorSpaceConfig:{drawingBufferColorSpace:kt}}});let $i;class Hu{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{$i===void 0&&($i=lr("canvas")),$i.width=e.width,$i.height=e.height;const n=$i.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=$i}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=lr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=On(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(On(t[n]/255)*255):t[n]=On(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Vu=0;class Uc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Vu++}),this.uuid=En(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Jo(s[o].image)):r.push(Jo(s[o]))}else r=Jo(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Jo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Hu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Gu=0;class Wt extends _i{constructor(e=Wt.DEFAULT_IMAGE,t=Wt.DEFAULT_MAPPING,n=fi,s=fi,r=Sn,o=mi,a=gn,c=Un,l=Wt.DEFAULT_ANISOTROPY,h=Nn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gu++}),this.uuid=En(),this.name="",this.source=new Uc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==dc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Mn:e.x=e.x-Math.floor(e.x);break;case fi:e.x=e.x<0?0:1;break;case fo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Mn:e.y=e.y-Math.floor(e.y);break;case fi:e.y=e.y<0?0:1;break;case fo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Wt.DEFAULT_IMAGE=null,Wt.DEFAULT_MAPPING=dc,Wt.DEFAULT_ANISOTROPY=1;class ft{constructor(e=0,t=0,n=0,s=1){ft.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(l+1)/2,_=(f+1)/2,D=(p+1)/2,T=(h+d)/4,C=(u+v)/4,I=(g+m)/4;return b>_&&b>D?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=T/n,r=C/n):_>D?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=T/s,r=I/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=C/r,s=I/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-v)/M,this.z=(d-h)/M,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Wu extends _i{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Wt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Uc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class vi extends Wu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Nc extends Wt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Xu extends Wt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Xt{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const d=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=v;return}if(u!==v||c!==d||l!==f||h!==g){let m=1-a;const p=c*d+l*f+h*g+u*v,M=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){const D=Math.sqrt(b),T=Math.atan2(D,p*M);m=Math.sin(m*T)/D,a=Math.sin(a*T)/D}const _=a*M;if(c=c*m+d*_,l=l*m+f*_,h=h*m+g*_,u=u*m+v*_,m===1-a){const D=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=D,l*=D,h*=D,u*=D}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*f-l*d,e[t+1]=c*g+h*d+l*u-a*f,e[t+2]=l*g+h*f+a*d-c*u,e[t+3]=h*g-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(It(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(e=0,t=0,n=0){R.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Qo.copy(this).projectOnVector(e),this.sub(Qo)}reflect(e){return this.sub(Qo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(It(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Qo=new R,Fc=new Xt;class xi{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,vn):vn.fromBufferAttribute(r,o),vn.applyMatrix4(e.matrixWorld),this.expandByPoint(vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),hr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),hr.copy(n.boundingBox)),hr.applyMatrix4(e.matrixWorld),this.union(hr)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vn),vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Es),ur.subVectors(this.max,Es),ji.subVectors(e.a,Es),Zi.subVectors(e.b,Es),Ki.subVectors(e.c,Es),Jn.subVectors(Zi,ji),Qn.subVectors(Ki,Zi),yi.subVectors(ji,Ki);let t=[0,-Jn.z,Jn.y,0,-Qn.z,Qn.y,0,-yi.z,yi.y,Jn.z,0,-Jn.x,Qn.z,0,-Qn.x,yi.z,0,-yi.x,-Jn.y,Jn.x,0,-Qn.y,Qn.x,0,-yi.y,yi.x,0];return!ea(t,ji,Zi,Ki,ur)||(t=[1,0,0,0,1,0,0,0,1],!ea(t,ji,Zi,Ki,ur))?!1:(dr.crossVectors(Jn,Qn),t=[dr.x,dr.y,dr.z],ea(t,ji,Zi,Ki,ur))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const zn=[new R,new R,new R,new R,new R,new R,new R,new R],vn=new R,hr=new xi,ji=new R,Zi=new R,Ki=new R,Jn=new R,Qn=new R,yi=new R,Es=new R,ur=new R,dr=new R,bi=new R;function ea(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){bi.fromArray(i,r);const a=s.x*Math.abs(bi.x)+s.y*Math.abs(bi.y)+s.z*Math.abs(bi.z),c=e.dot(bi),l=t.dot(bi),h=n.dot(bi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const qu=new xi,Ts=new R,ta=new R;class Ji{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):qu.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ts.subVectors(e,this.center);const t=Ts.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ts,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ta.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ts.copy(e.center).add(ta)),this.expandByPoint(Ts.copy(e.center).sub(ta))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const kn=new R,na=new R,pr=new R,ei=new R,ia=new R,fr=new R,sa=new R;class mr{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,kn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=kn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(kn.copy(this.origin).addScaledVector(this.direction,t),kn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){na.copy(e).add(t).multiplyScalar(.5),pr.copy(t).sub(e).normalize(),ei.copy(this.origin).sub(na);const r=e.distanceTo(t)*.5,o=-this.direction.dot(pr),a=ei.dot(this.direction),c=-ei.dot(pr),l=ei.lengthSq(),h=Math.abs(1-o*o);let u,d,f,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){const v=1/h;u*=v,d*=v,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(na).addScaledVector(pr,d),f}intersectSphere(e,t){kn.subVectors(e.center,this.origin);const n=kn.dot(this.direction),s=kn.dot(kn)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,kn)!==null}intersectTriangle(e,t,n,s,r){ia.subVectors(t,e),fr.subVectors(n,e),sa.crossVectors(ia,fr);let o=this.direction.dot(sa),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ei.subVectors(this.origin,e);const c=a*this.direction.dot(fr.crossVectors(ei,fr));if(c<0)return null;const l=a*this.direction.dot(ia.cross(ei));if(l<0||c+l>o)return null;const h=-a*ei.dot(sa);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class tt{constructor(e,t,n,s,r,o,a,c,l,h,u,d,f,g,v,m){tt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,d,f,g,v,m)}set(e,t,n,s,r,o,a,c,l,h,u,d,f,g,v,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new tt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/Qi.setFromMatrixColumn(e,0).length(),r=1/Qi.setFromMatrixColumn(e,1).length(),o=1/Qi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=o*h,f=o*u,g=a*h,v=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+g*l,t[5]=d-v*l,t[9]=-a*c,t[2]=v-d*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){const d=c*h,f=c*u,g=l*h,v=l*u;t[0]=d+v*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=v+d*a,t[10]=o*c}else if(e.order==="ZXY"){const d=c*h,f=c*u,g=l*h,v=l*u;t[0]=d-v*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=v-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const d=o*h,f=o*u,g=a*h,v=a*u;t[0]=c*h,t[4]=g*l-f,t[8]=d*l+v,t[1]=c*u,t[5]=v*l+d,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const d=o*c,f=o*l,g=a*c,v=a*l;t[0]=c*h,t[4]=v-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+g,t[10]=d-v*u}else if(e.order==="XZY"){const d=o*c,f=o*l,g=a*c,v=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+v,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Yu,e,$u)}lookAt(e,t,n){const s=this.elements;return sn.subVectors(e,t),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),ti.crossVectors(n,sn),ti.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),ti.crossVectors(n,sn)),ti.normalize(),gr.crossVectors(sn,ti),s[0]=ti.x,s[4]=gr.x,s[8]=sn.x,s[1]=ti.y,s[5]=gr.y,s[9]=sn.y,s[2]=ti.z,s[6]=gr.z,s[10]=sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],M=n[3],b=n[7],_=n[11],D=n[15],T=s[0],C=s[4],I=s[8],S=s[12],y=s[1],P=s[5],G=s[9],V=s[13],U=s[2],X=s[6],O=s[10],j=s[14],B=s[3],z=s[7],F=s[11],ee=s[15];return r[0]=o*T+a*y+c*U+l*B,r[4]=o*C+a*P+c*X+l*z,r[8]=o*I+a*G+c*O+l*F,r[12]=o*S+a*V+c*j+l*ee,r[1]=h*T+u*y+d*U+f*B,r[5]=h*C+u*P+d*X+f*z,r[9]=h*I+u*G+d*O+f*F,r[13]=h*S+u*V+d*j+f*ee,r[2]=g*T+v*y+m*U+p*B,r[6]=g*C+v*P+m*X+p*z,r[10]=g*I+v*G+m*O+p*F,r[14]=g*S+v*V+m*j+p*ee,r[3]=M*T+b*y+_*U+D*B,r[7]=M*C+b*P+_*X+D*z,r[11]=M*I+b*G+_*O+D*F,r[15]=M*S+b*V+_*j+D*ee,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*f-n*c*f)+v*(+t*c*f-t*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+m*(+t*l*u-t*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+p*(-s*a*h-t*c*u+t*a*d+s*o*u-n*o*d+n*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],v=e[13],m=e[14],p=e[15],M=u*m*l-v*d*l+v*c*f-a*m*f-u*c*p+a*d*p,b=g*d*l-h*m*l-g*c*f+o*m*f+h*c*p-o*d*p,_=h*v*l-g*u*l+g*a*f-o*v*f-h*a*p+o*u*p,D=g*u*c-h*v*c-g*a*d+o*v*d+h*a*m-o*u*m,T=t*M+n*b+s*_+r*D;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/T;return e[0]=M*C,e[1]=(v*d*r-u*m*r-v*s*f+n*m*f+u*s*p-n*d*p)*C,e[2]=(a*m*r-v*c*r+v*s*l-n*m*l-a*s*p+n*c*p)*C,e[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*f-n*c*f)*C,e[4]=b*C,e[5]=(h*m*r-g*d*r+g*s*f-t*m*f-h*s*p+t*d*p)*C,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*C,e[7]=(o*d*r-h*c*r+h*s*l-t*d*l-o*s*f+t*c*f)*C,e[8]=_*C,e[9]=(g*u*r-h*v*r-g*n*f+t*v*f+h*n*p-t*u*p)*C,e[10]=(o*v*r-g*a*r+g*n*l-t*v*l-o*n*p+t*a*p)*C,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*f-t*a*f)*C,e[12]=D*C,e[13]=(h*v*s-g*u*s+g*n*d-t*v*d-h*n*m+t*u*m)*C,e[14]=(g*a*s-o*v*s-g*n*c+t*v*c+o*n*m-t*a*m)*C,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*d+t*a*d)*C,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,g=r*u,v=o*h,m=o*u,p=a*u,M=c*l,b=c*h,_=c*u,D=n.x,T=n.y,C=n.z;return s[0]=(1-(v+p))*D,s[1]=(f+_)*D,s[2]=(g-b)*D,s[3]=0,s[4]=(f-_)*T,s[5]=(1-(d+p))*T,s[6]=(m+M)*T,s[7]=0,s[8]=(g+b)*C,s[9]=(m-M)*C,s[10]=(1-(d+v))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=Qi.set(s[0],s[1],s[2]).length();const o=Qi.set(s[4],s[5],s[6]).length(),a=Qi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],xn.copy(this);const l=1/r,h=1/o,u=1/a;return xn.elements[0]*=l,xn.elements[1]*=l,xn.elements[2]*=l,xn.elements[4]*=h,xn.elements[5]*=h,xn.elements[6]*=h,xn.elements[8]*=u,xn.elements[9]*=u,xn.elements[10]*=u,t.setFromRotationMatrix(xn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Fn){const c=this.elements,l=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s);let f,g;if(a===Fn)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===cr)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Fn){const c=this.elements,l=1/(t-e),h=1/(n-s),u=1/(o-r),d=(t+e)*l,f=(n+s)*h;let g,v;if(a===Fn)g=(o+r)*u,v=-2*u;else if(a===cr)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Qi=new R,xn=new tt,Yu=new R(0,0,0),$u=new R(1,1,1),ti=new R,gr=new R,sn=new R,Oc=new tt,zc=new Xt;class Tn{constructor(e=0,t=0,n=0,s=Tn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(It(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-It(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(It(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-It(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(It(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-It(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Oc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Oc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zc.setFromEuler(this),this.setFromQuaternion(zc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Tn.DEFAULT_ORDER="XYZ";class ra{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ju=0;const kc=new R,es=new Xt,Bn=new tt,_r=new R,As=new R,Zu=new R,Ku=new Xt,Bc=new R(1,0,0),Hc=new R(0,1,0),Vc=new R(0,0,1),Gc={type:"added"},Ju={type:"removed"},ts={type:"childadded",child:null},oa={type:"childremoved",child:null};class gt extends _i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ju++}),this.uuid=En(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=gt.DEFAULT_UP.clone();const e=new R,t=new Tn,n=new Xt,s=new R(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new tt},normalMatrix:{value:new Ze}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=gt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ra,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return es.setFromAxisAngle(e,t),this.quaternion.multiply(es),this}rotateOnWorldAxis(e,t){return es.setFromAxisAngle(e,t),this.quaternion.premultiply(es),this}rotateX(e){return this.rotateOnAxis(Bc,e)}rotateY(e){return this.rotateOnAxis(Hc,e)}rotateZ(e){return this.rotateOnAxis(Vc,e)}translateOnAxis(e,t){return kc.copy(e).applyQuaternion(this.quaternion),this.position.add(kc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bc,e)}translateY(e){return this.translateOnAxis(Hc,e)}translateZ(e){return this.translateOnAxis(Vc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?_r.copy(e):_r.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),As.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bn.lookAt(As,_r,this.up):Bn.lookAt(_r,As,this.up),this.quaternion.setFromRotationMatrix(Bn),s&&(Bn.extractRotation(s.matrixWorld),es.setFromRotationMatrix(Bn),this.quaternion.premultiply(es.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Gc),ts.child=e,this.dispatchEvent(ts),ts.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ju),oa.child=e,this.dispatchEvent(oa),oa.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Gc),ts.child=e,this.dispatchEvent(ts),ts.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(As,e,Zu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(As,Ku,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}gt.DEFAULT_UP=new R(0,1,0),gt.DEFAULT_MATRIX_AUTO_UPDATE=!0,gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const yn=new R,Hn=new R,aa=new R,Vn=new R,ns=new R,is=new R,Wc=new R,ca=new R,la=new R,ha=new R,ua=new ft,da=new ft,pa=new ft;class un{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),yn.subVectors(e,t),s.cross(yn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){yn.subVectors(s,t),Hn.subVectors(n,t),aa.subVectors(e,t);const o=yn.dot(yn),a=yn.dot(Hn),c=yn.dot(aa),l=Hn.dot(Hn),h=Hn.dot(aa),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Vn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Vn.x),c.addScaledVector(o,Vn.y),c.addScaledVector(a,Vn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return ua.setScalar(0),da.setScalar(0),pa.setScalar(0),ua.fromBufferAttribute(e,t),da.fromBufferAttribute(e,n),pa.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ua,r.x),o.addScaledVector(da,r.y),o.addScaledVector(pa,r.z),o}static isFrontFacing(e,t,n,s){return yn.subVectors(n,t),Hn.subVectors(e,t),yn.cross(Hn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),yn.cross(Hn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return un.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return un.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return un.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return un.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return un.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;ns.subVectors(s,n),is.subVectors(r,n),ca.subVectors(e,n);const c=ns.dot(ca),l=is.dot(ca);if(c<=0&&l<=0)return t.copy(n);la.subVectors(e,s);const h=ns.dot(la),u=is.dot(la);if(h>=0&&u<=h)return t.copy(s);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(ns,o);ha.subVectors(e,r);const f=ns.dot(ha),g=is.dot(ha);if(g>=0&&f<=g)return t.copy(r);const v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(is,a);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Wc.subVectors(r,s),a=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(Wc,a);const p=1/(m+v+d);return o=v*p,a=d*p,t.copy(n).addScaledVector(ns,o).addScaledVector(is,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Xc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ni={h:0,s:0,l:0},vr={h:0,s:0,l:0};function fa(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class qe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=st.workingColorSpace){if(e=Zo(e,1),t=It(t,0,1),n=It(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=fa(o,r,e+1/3),this.g=fa(o,r,e),this.b=fa(o,r,e-1/3)}return st.toWorkingColorSpace(this,s),this}setStyle(e,t=kt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kt){const n=Xc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=On(e.r),this.g=On(e.g),this.b=On(e.b),this}copyLinearToSRGB(e){return this.r=Yi(e.r),this.g=Yi(e.g),this.b=Yi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kt){return st.fromWorkingColorSpace(qt.copy(this),e),Math.round(It(qt.r*255,0,255))*65536+Math.round(It(qt.g*255,0,255))*256+Math.round(It(qt.b*255,0,255))}getHexString(e=kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.fromWorkingColorSpace(qt.copy(this),t);const n=qt.r,s=qt.g,r=qt.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.fromWorkingColorSpace(qt.copy(this),t),e.r=qt.r,e.g=qt.g,e.b=qt.b,e}getStyle(e=kt){st.fromWorkingColorSpace(qt.copy(this),e);const t=qt.r,n=qt.g,s=qt.b;return e!==kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ni),this.setHSL(ni.h+e,ni.s+t,ni.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ni),e.getHSL(vr);const n=Ss(ni.h,vr.h,t),s=Ss(ni.s,vr.s,t),r=Ss(ni.l,vr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const qt=new qe;qe.NAMES=Xc;let Qu=0;class Mi extends _i{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qu++}),this.uuid=En(),this.name="",this.blending=Oi,this.side=jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=no,this.blendDst=io,this.blendEquation=pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=zi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xi,this.stencilZFail=Xi,this.stencilZPass=Xi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Oi&&(n.blending=this.blending),this.side!==jn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==no&&(n.blendSrc=this.blendSrc),this.blendDst!==io&&(n.blendDst=this.blendDst),this.blendEquation!==pi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==zi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Sc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Xi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Xi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Cs extends Mi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=hc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Lt=new R,xr=new ge;class rn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=jo,this.updateRanges=[],this.gpuType=wn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xr.fromBufferAttribute(this,t),xr.applyMatrix3(e),this.setXY(t,xr.x,xr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=_n(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ut(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=_n(t,this.array)),t}setX(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=_n(t,this.array)),t}setY(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=_n(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=_n(t,this.array)),t}setW(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),s=ut(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),s=ut(s,this.array),r=ut(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==jo&&(e.usage=this.usage),e}}class qc extends rn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Yc extends rn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class rt extends rn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let ed=0;const dn=new tt,ma=new gt,ss=new R,on=new xi,Rs=new xi,Bt=new R;class Ut extends _i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=En(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ac(e)?Yc:qc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return dn.makeRotationFromQuaternion(e),this.applyMatrix4(dn),this}rotateX(e){return dn.makeRotationX(e),this.applyMatrix4(dn),this}rotateY(e){return dn.makeRotationY(e),this.applyMatrix4(dn),this}rotateZ(e){return dn.makeRotationZ(e),this.applyMatrix4(dn),this}translate(e,t,n){return dn.makeTranslation(e,t,n),this.applyMatrix4(dn),this}scale(e,t,n){return dn.makeScale(e,t,n),this.applyMatrix4(dn),this}lookAt(e){return ma.lookAt(e),ma.updateMatrix(),this.applyMatrix4(ma.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ss).negate(),this.translate(ss.x,ss.y,ss.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new rt(n,3))}else{for(let n=0,s=t.count;n<s;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];on.setFromBufferAttribute(r),this.morphTargetsRelative?(Bt.addVectors(this.boundingBox.min,on.min),this.boundingBox.expandByPoint(Bt),Bt.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(Bt)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ji);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){const n=this.boundingSphere.center;if(on.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Rs.setFromBufferAttribute(a),this.morphTargetsRelative?(Bt.addVectors(on.min,Rs.min),on.expandByPoint(Bt),Bt.addVectors(on.max,Rs.max),on.expandByPoint(Bt)):(on.expandByPoint(Rs.min),on.expandByPoint(Rs.max))}on.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Bt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Bt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Bt.fromBufferAttribute(a,l),c&&(ss.fromBufferAttribute(e,l),Bt.add(ss)),s=Math.max(s,n.distanceToSquared(Bt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new rn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<n.count;I++)a[I]=new R,c[I]=new R;const l=new R,h=new R,u=new R,d=new ge,f=new ge,g=new ge,v=new R,m=new R;function p(I,S,y){l.fromBufferAttribute(n,I),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,y),d.fromBufferAttribute(r,I),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,y),h.sub(l),u.sub(l),f.sub(d),g.sub(d);const P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(P),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(P),a[I].add(v),a[S].add(v),a[y].add(v),c[I].add(m),c[S].add(m),c[y].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let I=0,S=M.length;I<S;++I){const y=M[I],P=y.start,G=y.count;for(let V=P,U=P+G;V<U;V+=3)p(e.getX(V+0),e.getX(V+1),e.getX(V+2))}const b=new R,_=new R,D=new R,T=new R;function C(I){D.fromBufferAttribute(s,I),T.copy(D);const S=a[I];b.copy(S),b.sub(D.multiplyScalar(D.dot(S))).normalize(),_.crossVectors(T,S);const P=_.dot(c[I])<0?-1:1;o.setXYZW(I,b.x,b.y,b.z,P)}for(let I=0,S=M.length;I<S;++I){const y=M[I],P=y.start,G=y.count;for(let V=P,U=P+G;V<U;V+=3)C(e.getX(V+0)),C(e.getX(V+1)),C(e.getX(V+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new rn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new R,r=new R,o=new R,a=new R,c=new R,l=new R,h=new R,u=new R;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Bt.fromBufferAttribute(e,t),Bt.normalize(),e.setXYZ(t,Bt.x,Bt.y,Bt.z)}toNonIndexed(){function e(a,c){const l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h);let f=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new rn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ut,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(t))}const r=e.morphAttributes;for(const l in r){const h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const $c=new tt,Si=new mr,yr=new Ji,jc=new R,br=new R,Mr=new R,Sr=new R,ga=new R,wr=new R,Zc=new R,Er=new R;class re extends gt{constructor(e=new Ut,t=new Cs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){wr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(ga.fromBufferAttribute(u,e),o?wr.addScaledVector(ga,h):wr.addScaledVector(ga.sub(t),h))}t.add(wr)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),yr.copy(n.boundingSphere),yr.applyMatrix4(r),Si.copy(e.ray).recast(e.near),!(yr.containsPoint(Si.origin)===!1&&(Si.intersectSphere(yr,jc)===null||Si.origin.distanceToSquared(jc)>(e.far-e.near)**2))&&($c.copy(r).invert(),Si.copy(e.ray).applyMatrix4($c),!(n.boundingBox!==null&&Si.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Si)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),b=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=M,D=b;_<D;_+=3){const T=a.getX(_),C=a.getX(_+1),I=a.getX(_+2);s=Tr(this,p,e,n,l,h,u,T,C,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const M=a.getX(m),b=a.getX(m+1),_=a.getX(m+2);s=Tr(this,o,e,n,l,h,u,M,b,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),b=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let _=M,D=b;_<D;_+=3){const T=_,C=_+1,I=_+2;s=Tr(this,p,e,n,l,h,u,T,C,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const M=m,b=m+1,_=m+2;s=Tr(this,o,e,n,l,h,u,M,b,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function td(i,e,t,n,s,r,o,a){let c;if(e.side===jt?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===jn,a),c===null)return null;Er.copy(a),Er.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Er);return l<t.near||l>t.far?null:{distance:l,point:Er.clone(),object:i}}function Tr(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,br),i.getVertexPosition(c,Mr),i.getVertexPosition(l,Sr);const h=td(i,e,t,n,br,Mr,Sr,Zc);if(h){const u=new R;un.getBarycoord(Zc,br,Mr,Sr,u),s&&(h.uv=un.getInterpolatedAttribute(s,a,c,l,u,new ge)),r&&(h.uv1=un.getInterpolatedAttribute(r,a,c,l,u,new ge)),o&&(h.normal=un.getInterpolatedAttribute(o,a,c,l,u,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new R,materialIndex:0};un.getNormal(br,Mr,Sr,d.normal),h.face=d,h.barycoord=u}return h}class _t extends Ut{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(h,3)),this.setAttribute("uv",new rt(u,2));function g(v,m,p,M,b,_,D,T,C,I,S){const y=_/C,P=D/I,G=_/2,V=D/2,U=T/2,X=C+1,O=I+1;let j=0,B=0;const z=new R;for(let F=0;F<O;F++){const ee=F*P-V;for(let de=0;de<X;de++){const le=de*y-G;z[v]=le*M,z[m]=ee*b,z[p]=U,l.push(z.x,z.y,z.z),z[v]=0,z[m]=0,z[p]=T>0?1:-1,h.push(z.x,z.y,z.z),u.push(de/C),u.push(1-F/I),j+=1}}for(let F=0;F<I;F++)for(let ee=0;ee<C;ee++){const de=d+ee+X*F,le=d+ee+X*(F+1),L=d+(ee+1)+X*(F+1),Y=d+(ee+1)+X*F;c.push(de,le,Y),c.push(le,L,Y),B+=6}a.addGroup(f,B,S),f+=B,d+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function rs(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Zt(i){const e={};for(let t=0;t<i.length;t++){const n=rs(i[t]);for(const s in n)e[s]=n[s]}return e}function nd(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Kc(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}const Jc={clone:rs,merge:Zt};var id=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Gn extends Mi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=id,this.fragmentShader=sd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rs(e.uniforms),this.uniformsGroups=nd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Qc extends gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=Fn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ii=new R,el=new ge,tl=new ge;class Qt extends Qc{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=qi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ms*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qi*2*Math.atan(Math.tan(Ms*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ii.x,ii.y).multiplyScalar(-e/ii.z),ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ii.x,ii.y).multiplyScalar(-e/ii.z)}getViewSize(e,t){return this.getViewBounds(e,el,tl),t.subVectors(tl,el)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ms*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const os=-90,as=1;class rd extends gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Qt(os,as,e,t);s.layers=this.layers,this.add(s);const r=new Qt(os,as,e,t);r.layers=this.layers,this.add(r);const o=new Qt(os,as,e,t);o.layers=this.layers,this.add(o);const a=new Qt(os,as,e,t);a.layers=this.layers,this.add(a);const c=new Qt(os,as,e,t);c.layers=this.layers,this.add(c);const l=new Qt(os,as,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===Fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===cr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class nl extends Wt{constructor(e,t,n,s,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:ki,super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class od extends vi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new nl(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Sn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new _t(5,5,5),r=new Gn({name:"CubemapFromEquirect",uniforms:rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jt,blending:Zn});r.uniforms.tEquirect.value=t;const o=new re(s,r),a=t.minFilter;return t.minFilter===mi&&(t.minFilter=Sn),new rd(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}const _a=new R,ad=new R,cd=new Ze;class si{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=_a.subVectors(n,t).cross(ad.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(_a),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||cd.getNormalMatrix(e),s=this.coplanarPoint(_a).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const wi=new Ji,Ar=new R;class va{constructor(e=new si,t=new si,n=new si,s=new si,r=new si,o=new si){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Fn){const n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],v=s[10],m=s[11],p=s[12],M=s[13],b=s[14],_=s[15];if(n[0].setComponents(c-r,d-l,m-f,_-p).normalize(),n[1].setComponents(c+r,d+l,m+f,_+p).normalize(),n[2].setComponents(c+o,d+h,m+g,_+M).normalize(),n[3].setComponents(c-o,d-h,m-g,_-M).normalize(),n[4].setComponents(c-a,d-u,m-v,_-b).normalize(),t===Fn)n[5].setComponents(c+a,d+u,m+v,_+b).normalize();else if(t===cr)n[5].setComponents(a,u,v,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),wi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),wi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(wi)}intersectsSprite(e){return wi.center.set(0,0,0),wi.radius=.7071067811865476,wi.applyMatrix4(e.matrixWorld),this.intersectsSphere(wi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Ar.x=s.normal.x>0?e.max.x:e.min.x,Ar.y=s.normal.y>0?e.max.y:e.min.y,Ar.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ar)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function il(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function ld(i){const e=new WeakMap;function t(a,c){const l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const v=u[f];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}class Ht extends Ut{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,d=t/c,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const M=p*d-o;for(let b=0;b<l;b++){const _=b*u-r;g.push(_,-M,0),v.push(0,0,1),m.push(b/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){const b=M+l*p,_=M+l*(p+1),D=M+1+l*(p+1),T=M+1+l*p;f.push(b,_,T),f.push(_,D,T)}this.setIndex(f),this.setAttribute("position",new rt(g,3)),this.setAttribute("normal",new rt(v,3)),this.setAttribute("uv",new rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ht(e.width,e.height,e.widthSegments,e.heightSegments)}}var hd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ud=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,dd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,md=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gd=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,_d=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vd=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,xd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Md=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Sd=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,wd=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Ed=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Td=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ad=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Pd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Id=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ld=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Dd=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Ud=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Nd=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Fd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Od=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Gd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Wd=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Xd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Yd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$d=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kd=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Jd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ep=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,np=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,ip=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,op=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ap=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,cp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,hp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,up=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_p=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,xp=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ep=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Tp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ap=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Cp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Rp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ip=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Lp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Dp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Up=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Np=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Op=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,kp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,qp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Yp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,$p=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,jp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zp=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Kp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jp=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Qp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ef=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,nf=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,sf=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,rf=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,of=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,af=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,cf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,lf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Qe={alphahash_fragment:hd,alphahash_pars_fragment:ud,alphamap_fragment:dd,alphamap_pars_fragment:pd,alphatest_fragment:fd,alphatest_pars_fragment:md,aomap_fragment:gd,aomap_pars_fragment:_d,batching_pars_vertex:vd,batching_vertex:xd,begin_vertex:yd,beginnormal_vertex:bd,bsdfs:Md,iridescence_fragment:Sd,bumpmap_pars_fragment:wd,clipping_planes_fragment:Ed,clipping_planes_pars_fragment:Td,clipping_planes_pars_vertex:Ad,clipping_planes_vertex:Cd,color_fragment:Rd,color_pars_fragment:Pd,color_pars_vertex:Id,color_vertex:Ld,common:Dd,cube_uv_reflection_fragment:Ud,defaultnormal_vertex:Nd,displacementmap_pars_vertex:Fd,displacementmap_vertex:Od,emissivemap_fragment:zd,emissivemap_pars_fragment:kd,colorspace_fragment:Bd,colorspace_pars_fragment:Hd,envmap_fragment:Vd,envmap_common_pars_fragment:Gd,envmap_pars_fragment:Wd,envmap_pars_vertex:Xd,envmap_physical_pars_fragment:np,envmap_vertex:qd,fog_vertex:Yd,fog_pars_vertex:$d,fog_fragment:jd,fog_pars_fragment:Zd,gradientmap_pars_fragment:Kd,lightmap_pars_fragment:Jd,lights_lambert_fragment:Qd,lights_lambert_pars_fragment:ep,lights_pars_begin:tp,lights_toon_fragment:ip,lights_toon_pars_fragment:sp,lights_phong_fragment:rp,lights_phong_pars_fragment:op,lights_physical_fragment:ap,lights_physical_pars_fragment:cp,lights_fragment_begin:lp,lights_fragment_maps:hp,lights_fragment_end:up,logdepthbuf_fragment:dp,logdepthbuf_pars_fragment:pp,logdepthbuf_pars_vertex:fp,logdepthbuf_vertex:mp,map_fragment:gp,map_pars_fragment:_p,map_particle_fragment:vp,map_particle_pars_fragment:xp,metalnessmap_fragment:yp,metalnessmap_pars_fragment:bp,morphinstance_vertex:Mp,morphcolor_vertex:Sp,morphnormal_vertex:wp,morphtarget_pars_vertex:Ep,morphtarget_vertex:Tp,normal_fragment_begin:Ap,normal_fragment_maps:Cp,normal_pars_fragment:Rp,normal_pars_vertex:Pp,normal_vertex:Ip,normalmap_pars_fragment:Lp,clearcoat_normal_fragment_begin:Dp,clearcoat_normal_fragment_maps:Up,clearcoat_pars_fragment:Np,iridescence_pars_fragment:Fp,opaque_fragment:Op,packing:zp,premultiplied_alpha_fragment:kp,project_vertex:Bp,dithering_fragment:Hp,dithering_pars_fragment:Vp,roughnessmap_fragment:Gp,roughnessmap_pars_fragment:Wp,shadowmap_pars_fragment:Xp,shadowmap_pars_vertex:qp,shadowmap_vertex:Yp,shadowmask_pars_fragment:$p,skinbase_vertex:jp,skinning_pars_vertex:Zp,skinning_vertex:Kp,skinnormal_vertex:Jp,specularmap_fragment:Qp,specularmap_pars_fragment:ef,tonemapping_fragment:tf,tonemapping_pars_fragment:nf,transmission_fragment:sf,transmission_pars_fragment:rf,uv_pars_fragment:of,uv_pars_vertex:af,uv_vertex:cf,worldpos_vertex:lf,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distanceRGBA_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},Fe={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},An={basic:{uniforms:Zt([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:Zt([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new qe(0)}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:Zt([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:Zt([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:Zt([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new qe(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:Zt([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:Zt([Fe.points,Fe.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:Zt([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:Zt([Fe.common,Fe.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:Zt([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:Zt([Fe.sprite,Fe.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distanceRGBA:{uniforms:Zt([Fe.common,Fe.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distanceRGBA_vert,fragmentShader:Qe.distanceRGBA_frag},shadow:{uniforms:Zt([Fe.lights,Fe.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};An.physical={uniforms:Zt([An.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};const Cr={r:0,b:0,g:0},Ei=new Tn,hf=new tt;function uf(i,e,t,n,s,r,o){const a=new qe(0);let c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(M){let b=M.isScene===!0?M.background:null;return b&&b.isTexture&&(b=(M.backgroundBlurriness>0?t:e).get(b)),b}function v(M){let b=!1;const _=g(M);_===null?p(a,c):_&&_.isColor&&(p(_,1),b=!0);const D=i.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,o):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,b){const _=g(b);_&&(_.isCubeTexture||_.mapping===er)?(h===void 0&&(h=new re(new _t(1,1,1),new Gn({name:"BackgroundCubeMaterial",uniforms:rs(An.backgroundCube.uniforms),vertexShader:An.backgroundCube.vertexShader,fragmentShader:An.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ei.copy(b.backgroundRotation),Ei.x*=-1,Ei.y*=-1,Ei.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ei.y*=-1,Ei.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(hf.makeRotationFromEuler(Ei)),h.material.toneMapped=st.getTransfer(_.colorSpace)!==pt,(u!==_||d!==_.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,f=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new re(new Ht(2,2),new Gn({name:"BackgroundMaterial",uniforms:rs(An.background.uniforms),vertexShader:An.background.vertexShader,fragmentShader:An.background.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=st.getTransfer(_.colorSpace)!==pt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=_,d=_.version,f=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,b){M.getRGB(Cr,Kc(i)),n.buffers.color.setClear(Cr.r,Cr.g,Cr.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(M,b=1){a.set(M),c=b,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:v,addToRenderList:m}}function df(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(y,P,G,V,U){let X=!1;const O=u(V,G,P);r!==O&&(r=O,l(r.object)),X=f(y,V,G,U),X&&g(y,V,G,U),U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,_(y,P,G,V),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,P,G){const V=G.wireframe===!0;let U=n[y.id];U===void 0&&(U={},n[y.id]=U);let X=U[P.id];X===void 0&&(X={},U[P.id]=X);let O=X[V];return O===void 0&&(O=d(c()),X[V]=O),O}function d(y){const P=[],G=[],V=[];for(let U=0;U<t;U++)P[U]=0,G[U]=0,V[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:G,attributeDivisors:V,object:y,attributes:{},index:null}}function f(y,P,G,V){const U=r.attributes,X=P.attributes;let O=0;const j=G.getAttributes();for(const B in j)if(j[B].location>=0){const F=U[B];let ee=X[B];if(ee===void 0&&(B==="instanceMatrix"&&y.instanceMatrix&&(ee=y.instanceMatrix),B==="instanceColor"&&y.instanceColor&&(ee=y.instanceColor)),F===void 0||F.attribute!==ee||ee&&F.data!==ee.data)return!0;O++}return r.attributesNum!==O||r.index!==V}function g(y,P,G,V){const U={},X=P.attributes;let O=0;const j=G.getAttributes();for(const B in j)if(j[B].location>=0){let F=X[B];F===void 0&&(B==="instanceMatrix"&&y.instanceMatrix&&(F=y.instanceMatrix),B==="instanceColor"&&y.instanceColor&&(F=y.instanceColor));const ee={};ee.attribute=F,F&&F.data&&(ee.data=F.data),U[B]=ee,O++}r.attributes=U,r.attributesNum=O,r.index=V}function v(){const y=r.newAttributes;for(let P=0,G=y.length;P<G;P++)y[P]=0}function m(y){p(y,0)}function p(y,P){const G=r.newAttributes,V=r.enabledAttributes,U=r.attributeDivisors;G[y]=1,V[y]===0&&(i.enableVertexAttribArray(y),V[y]=1),U[y]!==P&&(i.vertexAttribDivisor(y,P),U[y]=P)}function M(){const y=r.newAttributes,P=r.enabledAttributes;for(let G=0,V=P.length;G<V;G++)P[G]!==y[G]&&(i.disableVertexAttribArray(G),P[G]=0)}function b(y,P,G,V,U,X,O){O===!0?i.vertexAttribIPointer(y,P,G,U,X):i.vertexAttribPointer(y,P,G,V,U,X)}function _(y,P,G,V){v();const U=V.attributes,X=G.getAttributes(),O=P.defaultAttributeValues;for(const j in X){const B=X[j];if(B.location>=0){let z=U[j];if(z===void 0&&(j==="instanceMatrix"&&y.instanceMatrix&&(z=y.instanceMatrix),j==="instanceColor"&&y.instanceColor&&(z=y.instanceColor)),z!==void 0){const F=z.normalized,ee=z.itemSize,de=e.get(z);if(de===void 0)continue;const le=de.buffer,L=de.type,Y=de.bytesPerElement,he=L===i.INT||L===i.UNSIGNED_INT||z.gpuType===go;if(z.isInterleavedBufferAttribute){const ae=z.data,Ie=ae.stride,Te=z.offset;if(ae.isInstancedInterleavedBuffer){for(let Le=0;Le<B.locationSize;Le++)p(B.location+Le,ae.meshPerAttribute);y.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Le=0;Le<B.locationSize;Le++)m(B.location+Le);i.bindBuffer(i.ARRAY_BUFFER,le);for(let Le=0;Le<B.locationSize;Le++)b(B.location+Le,ee/B.locationSize,L,F,Ie*Y,(Te+ee/B.locationSize*Le)*Y,he)}else{if(z.isInstancedBufferAttribute){for(let ae=0;ae<B.locationSize;ae++)p(B.location+ae,z.meshPerAttribute);y.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let ae=0;ae<B.locationSize;ae++)m(B.location+ae);i.bindBuffer(i.ARRAY_BUFFER,le);for(let ae=0;ae<B.locationSize;ae++)b(B.location+ae,ee/B.locationSize,L,F,ee*Y,ee/B.locationSize*ae*Y,he)}}else if(O!==void 0){const F=O[j];if(F!==void 0)switch(F.length){case 2:i.vertexAttrib2fv(B.location,F);break;case 3:i.vertexAttrib3fv(B.location,F);break;case 4:i.vertexAttrib4fv(B.location,F);break;default:i.vertexAttrib1fv(B.location,F)}}}}M()}function D(){I();for(const y in n){const P=n[y];for(const G in P){const V=P[G];for(const U in V)h(V[U].object),delete V[U];delete P[G]}delete n[y]}}function T(y){if(n[y.id]===void 0)return;const P=n[y.id];for(const G in P){const V=P[G];for(const U in V)h(V[U].object),delete V[U];delete P[G]}delete n[y.id]}function C(y){for(const P in n){const G=n[P];if(G[y.id]===void 0)continue;const V=G[y.id];for(const U in V)h(V[U].object),delete V[U];delete G[y.id]}}function I(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:S,dispose:D,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function pf(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function c(l,h,u,d){if(u===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function ff(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==gn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const I=C===bs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Un&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==wn&&!I)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:_,vertexTextures:D,maxSamples:T}}function mf(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new si,a=new Ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{const M=r?0:n,b=M*4;let _=p.clippingState||null;c.value=_,_=h(g,d,b,f);for(let D=0;D!==b;++D)_[D]=t[D];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const p=f+v*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,_=f;b!==v;++b,_+=4)o.copy(u[b]).applyMatrix4(M,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function gf(i){let e=new WeakMap;function t(o,a){return a===uo?o.mapping=ki:a===po&&(o.mapping=Bi),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===uo||a===po)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new od(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class sl extends Qc{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const cs=4,rl=[.125,.215,.35,.446,.526,.582],Ti=20,xa=new sl,ol=new qe;let ya=null,ba=0,Ma=0,Sa=!1;const Ai=(1+Math.sqrt(5))/2,ls=1/Ai,al=[new R(-Ai,ls,0),new R(Ai,ls,0),new R(-ls,0,Ai),new R(ls,0,Ai),new R(0,Ai,-ls),new R(0,Ai,ls),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)];class wa{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){ya=this._renderer.getRenderTarget(),ba=this._renderer.getActiveCubeFace(),Ma=this._renderer.getActiveMipmapLevel(),Sa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ll(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ya,ba,Ma),this._renderer.xr.enabled=Sa,e.scissorTest=!1,Rr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ki||e.mapping===Bi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ya=this._renderer.getRenderTarget(),ba=this._renderer.getActiveCubeFace(),Ma=this._renderer.getActiveMipmapLevel(),Sa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Sn,minFilter:Sn,generateMipmaps:!1,type:bs,format:gn,colorSpace:Wi,depthBuffer:!1},s=cl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cl(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_f(r)),this._blurMaterial=vf(r,e,t)}return s}_compileMaterial(e){const t=new re(this._lodPlanes[0],e);this._renderer.compile(t,xa)}_sceneToCubeUV(e,t,n,s){const a=new Qt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(ol),h.toneMapping=Kn,h.autoClear=!1;const f=new Cs({name:"PMREM.Background",side:jt,depthWrite:!1,depthTest:!1}),g=new re(new _t,f);let v=!1;const m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,v=!0):(f.color.copy(ol),v=!0);for(let p=0;p<6;p++){const M=p%3;M===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):M===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));const b=this._cubeSize;Rr(s,M*b,p>2?b:0,b,b),h.setRenderTarget(s),v&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===ki||e.mapping===Bi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=hl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ll());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new re(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;Rr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,xa)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=al[(s-r-1)%al.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new re(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ti-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Ti;m>Ti&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ti}`);const p=[];let M=0;for(let C=0;C<Ti;++C){const I=C/v,S=Math.exp(-I*I/2);p.push(S),C===0?M+=S:C<m&&(M+=2*S)}for(let C=0;C<p.length;C++)p[C]=p[C]/M;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-n;const _=this._sizeLods[s],D=3*_*(s>b-cs?s-b+cs:0),T=4*(this._cubeSize-_);Rr(t,D,T,3*_,2*_),c.setRenderTarget(t),c.render(u,xa)}}function _f(i){const e=[],t=[],n=[];let s=i;const r=i-cs+1+rl.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let c=1/a;o>i-cs?c=rl[o-i+cs-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,p=1,M=new Float32Array(v*g*f),b=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let T=0;T<f;T++){const C=T%3*2/3-1,I=T>2?0:-1,S=[C,I,0,C+2/3,I,0,C+2/3,I+1,0,C,I,0,C+2/3,I+1,0,C,I+1,0];M.set(S,v*g*T),b.set(d,m*g*T);const y=[T,T,T,T,T,T];_.set(y,p*g*T)}const D=new Ut;D.setAttribute("position",new rn(M,v)),D.setAttribute("uv",new rn(b,m)),D.setAttribute("faceIndex",new rn(_,p)),e.push(D),s>cs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function cl(i,e,t){const n=new vi(i,e,t);return n.texture.mapping=er,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Rr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function vf(i,e,t){const n=new Float32Array(Ti),s=new R(0,1,0);return new Gn({name:"SphericalGaussianBlur",defines:{n:Ti,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ea(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function ll(){return new Gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ea(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function hl(){return new Gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ea(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function Ea(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function xf(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===uo||c===po,h=c===ki||c===Bi;if(l||h){let u=e.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new wa(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new wa(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function yf(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&ws("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function bf(i,e,t,n){const s={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);for(const g in d.morphAttributes){const v=d.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)e.remove(v[m])}d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(u){const d=u.attributes;for(const g in d)e.update(d[g],i.ARRAY_BUFFER);const f=u.morphAttributes;for(const g in f){const v=f[g];for(let m=0,p=v.length;m<p;m++)e.update(v[m],i.ARRAY_BUFFER)}}function l(u){const d=[],f=u.index,g=u.attributes.position;let v=0;if(f!==null){const M=f.array;v=f.version;for(let b=0,_=M.length;b<_;b+=3){const D=M[b+0],T=M[b+1],C=M[b+2];d.push(D,T,T,C,C,D)}}else if(g!==void 0){const M=g.array;v=g.version;for(let b=0,_=M.length/3-1;b<_;b+=3){const D=b+0,T=b+1,C=b+2;d.push(D,T,T,C,C,D)}}else return;const m=new(Ac(d)?Yc:qc)(d,1);m.version=v;const p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Mf(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function l(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function u(d,f,g,v){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,g);let p=0;for(let M=0;M<g;M++)p+=f[M]*v[M];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Sf(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function wf(i,e,t){const n=new WeakMap,s=new ft;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let S=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let b=0;f===!0&&(b=1),g===!0&&(b=2),v===!0&&(b=3);let _=a.attributes.position.count*b,D=1;_>e.maxTextureSize&&(D=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);const T=new Float32Array(_*D*4*u),C=new Nc(T,_,D,u);C.type=wn,C.needsUpdate=!0;const I=b*4;for(let y=0;y<u;y++){const P=m[y],G=p[y],V=M[y],U=_*D*4*y;for(let X=0;X<P.count;X++){const O=X*I;f===!0&&(s.fromBufferAttribute(P,X),T[U+O+0]=s.x,T[U+O+1]=s.y,T[U+O+2]=s.z,T[U+O+3]=0),g===!0&&(s.fromBufferAttribute(G,X),T[U+O+4]=s.x,T[U+O+5]=s.y,T[U+O+6]=s.z,T[U+O+7]=0),v===!0&&(s.fromBufferAttribute(V,X),T[U+O+8]=s.x,T[U+O+9]=s.y,T[U+O+10]=s.z,T[U+O+11]=V.itemSize===4?s.w:1)}}d={count:u,texture:C,size:new ge(_,D)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];const g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Ef(i,e,t,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}class ul extends Wt{constructor(e,t,n,s,r,o,a,c,l,h=Vi){if(h!==Vi&&h!==Gi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Vi&&(n=gi),n===void 0&&h===Gi&&(n=Hi),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:nn,this.minFilter=c!==void 0?c:nn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const dl=new Wt,pl=new ul(1,1),fl=new Nc,ml=new Xu,gl=new nl,_l=[],vl=[],xl=new Float32Array(16),yl=new Float32Array(9),bl=new Float32Array(4);function hs(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=_l[s];if(r===void 0&&(r=new Float32Array(s),_l[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Nt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ft(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Pr(i,e){let t=vl[e];t===void 0&&(t=new Int32Array(e),vl[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Tf(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Af(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2fv(this.addr,e),Ft(t,e)}}function Cf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nt(t,e))return;i.uniform3fv(this.addr,e),Ft(t,e)}}function Rf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4fv(this.addr,e),Ft(t,e)}}function Pf(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,n))return;bl.set(n),i.uniformMatrix2fv(this.addr,!1,bl),Ft(t,n)}}function If(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,n))return;yl.set(n),i.uniformMatrix3fv(this.addr,!1,yl),Ft(t,n)}}function Lf(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,n))return;xl.set(n),i.uniformMatrix4fv(this.addr,!1,xl),Ft(t,n)}}function Df(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Uf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2iv(this.addr,e),Ft(t,e)}}function Nf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;i.uniform3iv(this.addr,e),Ft(t,e)}}function Ff(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4iv(this.addr,e),Ft(t,e)}}function Of(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function zf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2uiv(this.addr,e),Ft(t,e)}}function kf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;i.uniform3uiv(this.addr,e),Ft(t,e)}}function Bf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4uiv(this.addr,e),Ft(t,e)}}function Hf(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(pl.compareFunction=wc,r=pl):r=dl,t.setTexture2D(e||r,s)}function Vf(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ml,s)}function Gf(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||gl,s)}function Wf(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||fl,s)}function Xf(i){switch(i){case 5126:return Tf;case 35664:return Af;case 35665:return Cf;case 35666:return Rf;case 35674:return Pf;case 35675:return If;case 35676:return Lf;case 5124:case 35670:return Df;case 35667:case 35671:return Uf;case 35668:case 35672:return Nf;case 35669:case 35673:return Ff;case 5125:return Of;case 36294:return zf;case 36295:return kf;case 36296:return Bf;case 35678:case 36198:case 36298:case 36306:case 35682:return Hf;case 35679:case 36299:case 36307:return Vf;case 35680:case 36300:case 36308:case 36293:return Gf;case 36289:case 36303:case 36311:case 36292:return Wf}}function qf(i,e){i.uniform1fv(this.addr,e)}function Yf(i,e){const t=hs(e,this.size,2);i.uniform2fv(this.addr,t)}function $f(i,e){const t=hs(e,this.size,3);i.uniform3fv(this.addr,t)}function jf(i,e){const t=hs(e,this.size,4);i.uniform4fv(this.addr,t)}function Zf(i,e){const t=hs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Kf(i,e){const t=hs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Jf(i,e){const t=hs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Qf(i,e){i.uniform1iv(this.addr,e)}function em(i,e){i.uniform2iv(this.addr,e)}function tm(i,e){i.uniform3iv(this.addr,e)}function nm(i,e){i.uniform4iv(this.addr,e)}function im(i,e){i.uniform1uiv(this.addr,e)}function sm(i,e){i.uniform2uiv(this.addr,e)}function rm(i,e){i.uniform3uiv(this.addr,e)}function om(i,e){i.uniform4uiv(this.addr,e)}function am(i,e,t){const n=this.cache,s=e.length,r=Pr(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||dl,r[o])}function cm(i,e,t){const n=this.cache,s=e.length,r=Pr(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||ml,r[o])}function lm(i,e,t){const n=this.cache,s=e.length,r=Pr(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||gl,r[o])}function hm(i,e,t){const n=this.cache,s=e.length,r=Pr(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||fl,r[o])}function um(i){switch(i){case 5126:return qf;case 35664:return Yf;case 35665:return $f;case 35666:return jf;case 35674:return Zf;case 35675:return Kf;case 35676:return Jf;case 5124:case 35670:return Qf;case 35667:case 35671:return em;case 35668:case 35672:return tm;case 35669:case 35673:return nm;case 5125:return im;case 36294:return sm;case 36295:return rm;case 36296:return om;case 35678:case 36198:case 36298:case 36306:case 35682:return am;case 35679:case 36299:case 36307:return cm;case 35680:case 36300:case 36308:case 36293:return lm;case 36289:case 36303:case 36311:case 36292:return hm}}class dm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Xf(t.type)}}class pm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=um(t.type)}}class fm{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const Ta=/(\w+)(\])?(\[|\.)?/g;function Ml(i,e){i.seq.push(e),i.map[e.id]=e}function mm(i,e,t){const n=i.name,s=n.length;for(Ta.lastIndex=0;;){const r=Ta.exec(n),o=Ta.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Ml(t,l===void 0?new dm(a,i,e):new pm(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new fm(a),Ml(t,u)),t=u}}}class Ir{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);mm(r,o,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function Sl(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const gm=37297;let _m=0;function vm(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const wl=new Ze;function xm(i){st._getMatrix(wl,st.workingColorSpace,i);const e=`mat3( ${wl.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(i)){case ar:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function El(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+vm(i.getShaderSource(e),o)}else return s}function ym(i,e){const t=xm(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function bm(i,e){let t;switch(e){case su:t="Linear";break;case ru:t="Reinhard";break;case ou:t="Cineon";break;case uc:t="ACESFilmic";break;case cu:t="AgX";break;case lu:t="Neutral";break;case au:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Lr=new R;function Mm(){st.getLuminanceCoefficients(Lr);const i=Lr.x.toFixed(4),e=Lr.y.toFixed(4),t=Lr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ps).join(`
`)}function wm(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Em(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ps(i){return i!==""}function Tl(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Al(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Tm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Aa(i){return i.replace(Tm,Cm)}const Am=new Map;function Cm(i,e){let t=Qe[e];if(t===void 0){const n=Am.get(e);if(n!==void 0)t=Qe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Aa(t)}const Rm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cl(i){return i.replace(Rm,Pm)}function Pm(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Rl(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Im(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===oc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===ac?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Dn&&(e="SHADOWMAP_TYPE_VSM"),e}function Lm(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ki:case Bi:e="ENVMAP_TYPE_CUBE";break;case er:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Dm(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Bi:e="ENVMAP_MODE_REFRACTION";break}return e}function Um(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case hc:e="ENVMAP_BLENDING_MULTIPLY";break;case nu:e="ENVMAP_BLENDING_MIX";break;case iu:e="ENVMAP_BLENDING_ADD";break}return e}function Nm(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Fm(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=Im(t),l=Lm(t),h=Dm(t),u=Um(t),d=Nm(t),f=Sm(t),g=wm(r),v=s.createProgram();let m,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ps).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ps).join(`
`),p.length>0&&(p+=`
`)):(m=[Rl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ps).join(`
`),p=[Rl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Kn?"#define TONE_MAPPING":"",t.toneMapping!==Kn?Qe.tonemapping_pars_fragment:"",t.toneMapping!==Kn?bm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,ym("linearToOutputTexel",t.outputColorSpace),Mm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ps).join(`
`)),o=Aa(o),o=Tl(o,t),o=Al(o,t),a=Aa(a),a=Tl(a,t),a=Al(a,t),o=Cl(o),a=Cl(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Ec?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ec?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const b=M+m+o,_=M+p+a,D=Sl(s,s.VERTEX_SHADER,b),T=Sl(s,s.FRAGMENT_SHADER,_);s.attachShader(v,D),s.attachShader(v,T),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function C(P){if(i.debug.checkShaderErrors){const G=s.getProgramInfoLog(v).trim(),V=s.getShaderInfoLog(D).trim(),U=s.getShaderInfoLog(T).trim();let X=!0,O=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,D,T);else{const j=El(s,D,"vertex"),B=El(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+G+`
`+j+`
`+B)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(V===""||U==="")&&(O=!1);O&&(P.diagnostics={runnable:X,programLog:G,vertexShader:{log:V,prefix:m},fragmentShader:{log:U,prefix:p}})}s.deleteShader(D),s.deleteShader(T),I=new Ir(s,v),S=Em(s,v)}let I;this.getUniforms=function(){return I===void 0&&C(this),I};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,gm)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_m++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=D,this.fragmentShader=T,this}let Om=0;class zm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new km(e),t.set(e,n)),n}}class km{constructor(e){this.id=Om++,this.code=e,this.usedTimes=0}}function Bm(i,e,t,n,s,r,o){const a=new ra,c=new zm,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,y,P,G,V){const U=G.fog,X=V.geometry,O=S.isMeshStandardMaterial?G.environment:null,j=(S.isMeshStandardMaterial?t:e).get(S.envMap||O),B=j&&j.mapping===er?j.image.height:null,z=g[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const F=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ee=F!==void 0?F.length:0;let de=0;X.morphAttributes.position!==void 0&&(de=1),X.morphAttributes.normal!==void 0&&(de=2),X.morphAttributes.color!==void 0&&(de=3);let le,L,Y,he;if(z){const nt=An[z];le=nt.vertexShader,L=nt.fragmentShader}else le=S.vertexShader,L=S.fragmentShader,c.update(S),Y=c.getVertexShaderID(S),he=c.getFragmentShaderID(S);const ae=i.getRenderTarget(),Ie=i.state.buffers.depth.getReversed(),Te=V.isInstancedMesh===!0,Le=V.isBatchedMesh===!0,Ge=!!S.map,$=!!S.matcap,te=!!j,A=!!S.aoMap,ve=!!S.lightMap,N=!!S.bumpMap,Z=!!S.normalMap,ne=!!S.displacementMap,oe=!!S.emissiveMap,ue=!!S.metalnessMap,w=!!S.roughnessMap,x=S.anisotropy>0,H=S.clearcoat>0,J=S.dispersion>0,ce=S.iridescence>0,ie=S.sheen>0,be=S.transmission>0,me=x&&!!S.anisotropyMap,xe=H&&!!S.clearcoatMap,Ue=H&&!!S.clearcoatNormalMap,pe=H&&!!S.clearcoatRoughnessMap,Me=ce&&!!S.iridescenceMap,De=ce&&!!S.iridescenceThicknessMap,Ae=ie&&!!S.sheenColorMap,we=ie&&!!S.sheenRoughnessMap,We=!!S.specularMap,Oe=!!S.specularColorMap,ze=!!S.specularIntensityMap,k=be&&!!S.transmissionMap,ye=be&&!!S.thicknessMap,se=!!S.gradientMap,fe=!!S.alphaMap,Ce=S.alphaTest>0,Re=!!S.alphaHash,Xe=!!S.extensions;let ot=Kn;S.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(ot=i.toneMapping);const Tt={shaderID:z,shaderType:S.type,shaderName:S.name,vertexShader:le,fragmentShader:L,defines:S.defines,customVertexShaderID:Y,customFragmentShaderID:he,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Le,batchingColor:Le&&V._colorsTexture!==null,instancing:Te,instancingColor:Te&&V.instanceColor!==null,instancingMorph:Te&&V.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ae===null?i.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:Wi,alphaToCoverage:!!S.alphaToCoverage,map:Ge,matcap:$,envMap:te,envMapMode:te&&j.mapping,envMapCubeUVHeight:B,aoMap:A,lightMap:ve,bumpMap:N,normalMap:Z,displacementMap:d&&ne,emissiveMap:oe,normalMapObjectSpace:Z&&S.normalMapType===pu,normalMapTangentSpace:Z&&S.normalMapType===Mc,metalnessMap:ue,roughnessMap:w,anisotropy:x,anisotropyMap:me,clearcoat:H,clearcoatMap:xe,clearcoatNormalMap:Ue,clearcoatRoughnessMap:pe,dispersion:J,iridescence:ce,iridescenceMap:Me,iridescenceThicknessMap:De,sheen:ie,sheenColorMap:Ae,sheenRoughnessMap:we,specularMap:We,specularColorMap:Oe,specularIntensityMap:ze,transmission:be,transmissionMap:k,thicknessMap:ye,gradientMap:se,opaque:S.transparent===!1&&S.blending===Oi&&S.alphaToCoverage===!1,alphaMap:fe,alphaTest:Ce,alphaHash:Re,combine:S.combine,mapUv:Ge&&v(S.map.channel),aoMapUv:A&&v(S.aoMap.channel),lightMapUv:ve&&v(S.lightMap.channel),bumpMapUv:N&&v(S.bumpMap.channel),normalMapUv:Z&&v(S.normalMap.channel),displacementMapUv:ne&&v(S.displacementMap.channel),emissiveMapUv:oe&&v(S.emissiveMap.channel),metalnessMapUv:ue&&v(S.metalnessMap.channel),roughnessMapUv:w&&v(S.roughnessMap.channel),anisotropyMapUv:me&&v(S.anisotropyMap.channel),clearcoatMapUv:xe&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:Ue&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pe&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:De&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:we&&v(S.sheenRoughnessMap.channel),specularMapUv:We&&v(S.specularMap.channel),specularColorMapUv:Oe&&v(S.specularColorMap.channel),specularIntensityMapUv:ze&&v(S.specularIntensityMap.channel),transmissionMapUv:k&&v(S.transmissionMap.channel),thicknessMapUv:ye&&v(S.thicknessMap.channel),alphaMapUv:fe&&v(S.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Z||x),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!X.attributes.uv&&(Ge||fe),fog:!!U,useFog:S.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ie,skinning:V.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:de,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ot,decodeVideoTexture:Ge&&S.map.isVideoTexture===!0&&st.getTransfer(S.map.colorSpace)===pt,decodeVideoTextureEmissive:oe&&S.emissiveMap.isVideoTexture===!0&&st.getTransfer(S.emissiveMap.colorSpace)===pt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===mn,flipSided:S.side===jt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Xe&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&S.extensions.multiDraw===!0||Le)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Tt.vertexUv1s=l.has(1),Tt.vertexUv2s=l.has(2),Tt.vertexUv3s=l.has(3),l.clear(),Tt}function p(S){const y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(const P in S.defines)y.push(P),y.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(M(y,S),b(y,S),y.push(i.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function M(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function b(S,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){const y=g[S.type];let P;if(y){const G=An[y];P=Jc.clone(G.uniforms)}else P=S.uniforms;return P}function D(S,y){let P;for(let G=0,V=h.length;G<V;G++){const U=h[G];if(U.cacheKey===y){P=U,++P.usedTimes;break}}return P===void 0&&(P=new Fm(i,y,S,r),h.push(P)),P}function T(S){if(--S.usedTimes===0){const y=h.indexOf(S);h[y]=h[h.length-1],h.pop(),S.destroy()}}function C(S){c.remove(S)}function I(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:D,releaseProgram:T,releaseShaderCache:C,programs:h,dispose:I}}function Hm(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Vm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Pl(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Il(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,d,f,g,v,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),e++,p}function a(u,d,f,g,v,m){const p=o(u,d,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(u,d,f,g,v,m){const p=o(u,d,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||Vm),n.length>1&&n.sort(d||Pl),s.length>1&&s.sort(d||Pl)}function h(){for(let u=e,d=i.length;u<d;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Gm(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new Il,i.set(n,[o])):s>=r.length?(o=new Il,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Wm(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new R,color:new qe};break;case"SpotLight":t={position:new R,direction:new R,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new R,halfWidth:new R,halfHeight:new R};break}return i[e.id]=t,t}}}function Xm(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let qm=0;function Ym(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function $m(i){const e=new Wm,t=Xm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new R);const s=new R,r=new tt,o=new tt;function a(l){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,M=0,b=0,_=0,D=0,T=0,C=0;l.sort(Ym);for(let S=0,y=l.length;S<y;S++){const P=l[S],G=P.color,V=P.intensity,U=P.distance,X=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=G.r*V,u+=G.g*V,d+=G.b*V;else if(P.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(P.sh.coefficients[O],V);C++}else if(P.isDirectionalLight){const O=e.get(P);if(O.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const j=P.shadow,B=t.get(P);B.shadowIntensity=j.intensity,B.shadowBias=j.bias,B.shadowNormalBias=j.normalBias,B.shadowRadius=j.radius,B.shadowMapSize=j.mapSize,n.directionalShadow[f]=B,n.directionalShadowMap[f]=X,n.directionalShadowMatrix[f]=P.shadow.matrix,M++}n.directional[f]=O,f++}else if(P.isSpotLight){const O=e.get(P);O.position.setFromMatrixPosition(P.matrixWorld),O.color.copy(G).multiplyScalar(V),O.distance=U,O.coneCos=Math.cos(P.angle),O.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),O.decay=P.decay,n.spot[v]=O;const j=P.shadow;if(P.map&&(n.spotLightMap[D]=P.map,D++,j.updateMatrices(P),P.castShadow&&T++),n.spotLightMatrix[v]=j.matrix,P.castShadow){const B=t.get(P);B.shadowIntensity=j.intensity,B.shadowBias=j.bias,B.shadowNormalBias=j.normalBias,B.shadowRadius=j.radius,B.shadowMapSize=j.mapSize,n.spotShadow[v]=B,n.spotShadowMap[v]=X,_++}v++}else if(P.isRectAreaLight){const O=e.get(P);O.color.copy(G).multiplyScalar(V),O.halfWidth.set(P.width*.5,0,0),O.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=O,m++}else if(P.isPointLight){const O=e.get(P);if(O.color.copy(P.color).multiplyScalar(P.intensity),O.distance=P.distance,O.decay=P.decay,P.castShadow){const j=P.shadow,B=t.get(P);B.shadowIntensity=j.intensity,B.shadowBias=j.bias,B.shadowNormalBias=j.normalBias,B.shadowRadius=j.radius,B.shadowMapSize=j.mapSize,B.shadowCameraNear=j.camera.near,B.shadowCameraFar=j.camera.far,n.pointShadow[g]=B,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=P.shadow.matrix,b++}n.point[g]=O,g++}else if(P.isHemisphereLight){const O=e.get(P);O.skyColor.copy(P.color).multiplyScalar(V),O.groundColor.copy(P.groundColor).multiplyScalar(V),n.hemi[p]=O,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Fe.LTC_FLOAT_1,n.rectAreaLTC2=Fe.LTC_FLOAT_2):(n.rectAreaLTC1=Fe.LTC_HALF_1,n.rectAreaLTC2=Fe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const I=n.hash;(I.directionalLength!==f||I.pointLength!==g||I.spotLength!==v||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==M||I.numPointShadows!==b||I.numSpotShadows!==_||I.numSpotMaps!==D||I.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=_+D-T,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,I.directionalLength=f,I.pointLength=g,I.spotLength=v,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=M,I.numPointShadows=b,I.numSpotShadows=_,I.numSpotMaps=D,I.numLightProbes=C,n.version=qm++)}function c(l,h){let u=0,d=0,f=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){const b=l[p];if(b.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(b.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(b.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function Ll(i){const e=new $m(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function jm(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new Ll(i),e.set(s,[a])):r>=o.length?(a=new Ll(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}class Zm extends Mi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=uu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Km extends Mi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Jm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qm=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function e0(i,e,t){let n=new va;const s=new ge,r=new ge,o=new ft,a=new Zm({depthPacking:du}),c=new Km,l={},h=t.maxTextureSize,u={[jn]:jt,[jt]:jn,[mn]:mn},d=new Gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:Jm,fragmentShader:Qm}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Ut;g.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new re(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=oc;let p=this.type;this.render=function(T,C,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const S=i.getRenderTarget(),y=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),G=i.state;G.setBlending(Zn),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const V=p!==Dn&&this.type===Dn,U=p===Dn&&this.type!==Dn;for(let X=0,O=T.length;X<O;X++){const j=T[X],B=j.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);const z=B.getFrameExtents();if(s.multiply(z),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,B.mapSize.y=r.y)),B.map===null||V===!0||U===!0){const ee=this.type!==Dn?{minFilter:nn,magFilter:nn}:{};B.map!==null&&B.map.dispose(),B.map=new vi(s.x,s.y,ee),B.map.texture.name=j.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();const F=B.getViewportCount();for(let ee=0;ee<F;ee++){const de=B.getViewport(ee);o.set(r.x*de.x,r.y*de.y,r.x*de.z,r.y*de.w),G.viewport(o),B.updateMatrices(j,ee),n=B.getFrustum(),_(C,I,B.camera,j,this.type)}B.isPointLightShadow!==!0&&this.type===Dn&&M(B,I),B.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,y,P)};function M(T,C){const I=e.update(v);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new vi(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(C,null,I,d,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(C,null,I,f,v,null)}function b(T,C,I,S){let y=null;const P=I.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)y=P;else if(y=I.isPointLight===!0?c:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const G=y.uuid,V=C.uuid;let U=l[G];U===void 0&&(U={},l[G]=U);let X=U[V];X===void 0&&(X=y.clone(),U[V]=X,C.addEventListener("dispose",D)),y=X}if(y.visible=C.visible,y.wireframe=C.wireframe,S===Dn?y.side=C.shadowSide!==null?C.shadowSide:C.side:y.side=C.shadowSide!==null?C.shadowSide:u[C.side],y.alphaMap=C.alphaMap,y.alphaTest=C.alphaTest,y.map=C.map,y.clipShadows=C.clipShadows,y.clippingPlanes=C.clippingPlanes,y.clipIntersection=C.clipIntersection,y.displacementMap=C.displacementMap,y.displacementScale=C.displacementScale,y.displacementBias=C.displacementBias,y.wireframeLinewidth=C.wireframeLinewidth,y.linewidth=C.linewidth,I.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const G=i.properties.get(y);G.light=I}return y}function _(T,C,I,S,y){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===Dn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,T.matrixWorld);const V=e.update(T),U=T.material;if(Array.isArray(U)){const X=V.groups;for(let O=0,j=X.length;O<j;O++){const B=X[O],z=U[B.materialIndex];if(z&&z.visible){const F=b(T,z,S,y);T.onBeforeShadow(i,T,C,I,V,F,B),i.renderBufferDirect(I,null,V,F,T,B),T.onAfterShadow(i,T,C,I,V,F,B)}}}else if(U.visible){const X=b(T,U,S,y);T.onBeforeShadow(i,T,C,I,V,X,null),i.renderBufferDirect(I,null,V,X,T,null),T.onAfterShadow(i,T,C,I,V,X,null)}}const G=T.children;for(let V=0,U=G.length;V<U;V++)_(G[V],C,I,S,y)}function D(T){T.target.removeEventListener("dispose",D);for(const I in l){const S=l[I],y=T.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}const t0={[so]:ro,[oo]:lo,[ao]:ho,[zi]:co,[ro]:so,[lo]:oo,[ho]:ao,[co]:zi};function n0(i,e){function t(){let k=!1;const ye=new ft;let se=null;const fe=new ft(0,0,0,0);return{setMask:function(Ce){se!==Ce&&!k&&(i.colorMask(Ce,Ce,Ce,Ce),se=Ce)},setLocked:function(Ce){k=Ce},setClear:function(Ce,Re,Xe,ot,Tt){Tt===!0&&(Ce*=ot,Re*=ot,Xe*=ot),ye.set(Ce,Re,Xe,ot),fe.equals(ye)===!1&&(i.clearColor(Ce,Re,Xe,ot),fe.copy(ye))},reset:function(){k=!1,se=null,fe.set(-1,0,0,0)}}}function n(){let k=!1,ye=!1,se=null,fe=null,Ce=null;return{setReversed:function(Re){if(ye!==Re){const Xe=e.get("EXT_clip_control");ye?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT);const ot=Ce;Ce=null,this.setClear(ot)}ye=Re},getReversed:function(){return ye},setTest:function(Re){Re?ae(i.DEPTH_TEST):Ie(i.DEPTH_TEST)},setMask:function(Re){se!==Re&&!k&&(i.depthMask(Re),se=Re)},setFunc:function(Re){if(ye&&(Re=t0[Re]),fe!==Re){switch(Re){case so:i.depthFunc(i.NEVER);break;case ro:i.depthFunc(i.ALWAYS);break;case oo:i.depthFunc(i.LESS);break;case zi:i.depthFunc(i.LEQUAL);break;case ao:i.depthFunc(i.EQUAL);break;case co:i.depthFunc(i.GEQUAL);break;case lo:i.depthFunc(i.GREATER);break;case ho:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}fe=Re}},setLocked:function(Re){k=Re},setClear:function(Re){Ce!==Re&&(ye&&(Re=1-Re),i.clearDepth(Re),Ce=Re)},reset:function(){k=!1,se=null,fe=null,Ce=null,ye=!1}}}function s(){let k=!1,ye=null,se=null,fe=null,Ce=null,Re=null,Xe=null,ot=null,Tt=null;return{setTest:function(nt){k||(nt?ae(i.STENCIL_TEST):Ie(i.STENCIL_TEST))},setMask:function(nt){ye!==nt&&!k&&(i.stencilMask(nt),ye=nt)},setFunc:function(nt,Vt,cn){(se!==nt||fe!==Vt||Ce!==cn)&&(i.stencilFunc(nt,Vt,cn),se=nt,fe=Vt,Ce=cn)},setOp:function(nt,Vt,cn){(Re!==nt||Xe!==Vt||ot!==cn)&&(i.stencilOp(nt,Vt,cn),Re=nt,Xe=Vt,ot=cn)},setLocked:function(nt){k=nt},setClear:function(nt){Tt!==nt&&(i.clearStencil(nt),Tt=nt)},reset:function(){k=!1,ye=null,se=null,fe=null,Ce=null,Re=null,Xe=null,ot=null,Tt=null}}}const r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,M=null,b=null,_=null,D=null,T=null,C=new qe(0,0,0),I=0,S=!1,y=null,P=null,G=null,V=null,U=null;const X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,j=0;const B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(B)[1]),O=j>=1):B.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),O=j>=2);let z=null,F={};const ee=i.getParameter(i.SCISSOR_BOX),de=i.getParameter(i.VIEWPORT),le=new ft().fromArray(ee),L=new ft().fromArray(de);function Y(k,ye,se,fe){const Ce=new Uint8Array(4),Re=i.createTexture();i.bindTexture(k,Re),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xe=0;Xe<se;Xe++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(ye,0,i.RGBA,1,1,fe,0,i.RGBA,i.UNSIGNED_BYTE,Ce):i.texImage2D(ye+Xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ce);return Re}const he={};he[i.TEXTURE_2D]=Y(i.TEXTURE_2D,i.TEXTURE_2D,1),he[i.TEXTURE_CUBE_MAP]=Y(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[i.TEXTURE_2D_ARRAY]=Y(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),he[i.TEXTURE_3D]=Y(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ae(i.DEPTH_TEST),o.setFunc(zi),N(!1),Z(rc),ae(i.CULL_FACE),A(Zn);function ae(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function Ie(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function Te(k,ye){return u[k]!==ye?(i.bindFramebuffer(k,ye),u[k]=ye,k===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ye),k===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ye),!0):!1}function Le(k,ye){let se=f,fe=!1;if(k){se=d.get(ye),se===void 0&&(se=[],d.set(ye,se));const Ce=k.textures;if(se.length!==Ce.length||se[0]!==i.COLOR_ATTACHMENT0){for(let Re=0,Xe=Ce.length;Re<Xe;Re++)se[Re]=i.COLOR_ATTACHMENT0+Re;se.length=Ce.length,fe=!0}}else se[0]!==i.BACK&&(se[0]=i.BACK,fe=!0);fe&&i.drawBuffers(se)}function Ge(k){return g!==k?(i.useProgram(k),g=k,!0):!1}const $={[pi]:i.FUNC_ADD,[kh]:i.FUNC_SUBTRACT,[Bh]:i.FUNC_REVERSE_SUBTRACT};$[Hh]=i.MIN,$[Vh]=i.MAX;const te={[Gh]:i.ZERO,[Wh]:i.ONE,[Xh]:i.SRC_COLOR,[no]:i.SRC_ALPHA,[Kh]:i.SRC_ALPHA_SATURATE,[jh]:i.DST_COLOR,[Yh]:i.DST_ALPHA,[qh]:i.ONE_MINUS_SRC_COLOR,[io]:i.ONE_MINUS_SRC_ALPHA,[Zh]:i.ONE_MINUS_DST_COLOR,[$h]:i.ONE_MINUS_DST_ALPHA,[Jh]:i.CONSTANT_COLOR,[Qh]:i.ONE_MINUS_CONSTANT_COLOR,[eu]:i.CONSTANT_ALPHA,[tu]:i.ONE_MINUS_CONSTANT_ALPHA};function A(k,ye,se,fe,Ce,Re,Xe,ot,Tt,nt){if(k===Zn){v===!0&&(Ie(i.BLEND),v=!1);return}if(v===!1&&(ae(i.BLEND),v=!0),k!==zh){if(k!==m||nt!==S){if((p!==pi||_!==pi)&&(i.blendEquation(i.FUNC_ADD),p=pi,_=pi),nt)switch(k){case Oi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case to:i.blendFunc(i.ONE,i.ONE);break;case cc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Oi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case to:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case cc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}M=null,b=null,D=null,T=null,C.set(0,0,0),I=0,m=k,S=nt}return}Ce=Ce||ye,Re=Re||se,Xe=Xe||fe,(ye!==p||Ce!==_)&&(i.blendEquationSeparate($[ye],$[Ce]),p=ye,_=Ce),(se!==M||fe!==b||Re!==D||Xe!==T)&&(i.blendFuncSeparate(te[se],te[fe],te[Re],te[Xe]),M=se,b=fe,D=Re,T=Xe),(ot.equals(C)===!1||Tt!==I)&&(i.blendColor(ot.r,ot.g,ot.b,Tt),C.copy(ot),I=Tt),m=k,S=!1}function ve(k,ye){k.side===mn?Ie(i.CULL_FACE):ae(i.CULL_FACE);let se=k.side===jt;ye&&(se=!se),N(se),k.blending===Oi&&k.transparent===!1?A(Zn):A(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);const fe=k.stencilWrite;a.setTest(fe),fe&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),oe(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ae(i.SAMPLE_ALPHA_TO_COVERAGE):Ie(i.SAMPLE_ALPHA_TO_COVERAGE)}function N(k){y!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),y=k)}function Z(k){k!==Fh?(ae(i.CULL_FACE),k!==P&&(k===rc?i.cullFace(i.BACK):k===Oh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ie(i.CULL_FACE),P=k}function ne(k){k!==G&&(O&&i.lineWidth(k),G=k)}function oe(k,ye,se){k?(ae(i.POLYGON_OFFSET_FILL),(V!==ye||U!==se)&&(i.polygonOffset(ye,se),V=ye,U=se)):Ie(i.POLYGON_OFFSET_FILL)}function ue(k){k?ae(i.SCISSOR_TEST):Ie(i.SCISSOR_TEST)}function w(k){k===void 0&&(k=i.TEXTURE0+X-1),z!==k&&(i.activeTexture(k),z=k)}function x(k,ye,se){se===void 0&&(z===null?se=i.TEXTURE0+X-1:se=z);let fe=F[se];fe===void 0&&(fe={type:void 0,texture:void 0},F[se]=fe),(fe.type!==k||fe.texture!==ye)&&(z!==se&&(i.activeTexture(se),z=se),i.bindTexture(k,ye||he[k]),fe.type=k,fe.texture=ye)}function H(){const k=F[z];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function J(){try{i.compressedTexImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ce(){try{i.compressedTexImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ie(){try{i.texSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function be(){try{i.texSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function me(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function xe(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ue(){try{i.texStorage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function pe(){try{i.texStorage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Me(){try{i.texImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function De(){try{i.texImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ae(k){le.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),le.copy(k))}function we(k){L.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),L.copy(k))}function We(k,ye){let se=l.get(ye);se===void 0&&(se=new WeakMap,l.set(ye,se));let fe=se.get(k);fe===void 0&&(fe=i.getUniformBlockIndex(ye,k.name),se.set(k,fe))}function Oe(k,ye){const fe=l.get(ye).get(k);c.get(ye)!==fe&&(i.uniformBlockBinding(ye,fe,k.__bindingPointIndex),c.set(ye,fe))}function ze(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},z=null,F={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,M=null,b=null,_=null,D=null,T=null,C=new qe(0,0,0),I=0,S=!1,y=null,P=null,G=null,V=null,U=null,le.set(0,0,i.canvas.width,i.canvas.height),L.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ae,disable:Ie,bindFramebuffer:Te,drawBuffers:Le,useProgram:Ge,setBlending:A,setMaterial:ve,setFlipSided:N,setCullFace:Z,setLineWidth:ne,setPolygonOffset:oe,setScissorTest:ue,activeTexture:w,bindTexture:x,unbindTexture:H,compressedTexImage2D:J,compressedTexImage3D:ce,texImage2D:Me,texImage3D:De,updateUBOMapping:We,uniformBlockBinding:Oe,texStorage2D:Ue,texStorage3D:pe,texSubImage2D:ie,texSubImage3D:be,compressedTexSubImage2D:me,compressedTexSubImage3D:xe,scissor:Ae,viewport:we,reset:ze}}function Dl(i,e,t,n){const s=i0(n);switch(t){case gc:return i*e;case vc:return i*e;case xc:return i*e*2;case xo:return i*e/s.components*s.byteLength;case yo:return i*e/s.components*s.byteLength;case yc:return i*e*2/s.components*s.byteLength;case bo:return i*e*2/s.components*s.byteLength;case _c:return i*e*3/s.components*s.byteLength;case gn:return i*e*4/s.components*s.byteLength;case Mo:return i*e*4/s.components*s.byteLength;case nr:case ir:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case sr:case rr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wo:case To:return Math.max(i,16)*Math.max(e,8)/4;case So:case Eo:return Math.max(i,8)*Math.max(e,8)/2;case Ao:case Co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Po:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Io:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Lo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Do:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Uo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case No:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Fo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Oo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case zo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ko:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Bo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ho:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Vo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Go:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case or:case Wo:case Xo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case bc:case qo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Yo:case $o:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function i0(i){switch(i){case Un:case pc:return{byteLength:1,components:1};case ys:case fc:case bs:return{byteLength:2,components:1};case _o:case vo:return{byteLength:2,components:4};case gi:case go:case wn:return{byteLength:4,components:1};case mc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function s0(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ge,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,x){return f?new OffscreenCanvas(w,x):lr("canvas")}function v(w,x,H){let J=1;const ce=ue(w);if((ce.width>H||ce.height>H)&&(J=H/Math.max(ce.width,ce.height)),J<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const ie=Math.floor(J*ce.width),be=Math.floor(J*ce.height);u===void 0&&(u=g(ie,be));const me=x?g(ie,be):u;return me.width=ie,me.height=be,me.getContext("2d").drawImage(w,0,0,ie,be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+ie+"x"+be+")."),me}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),w;return w}function m(w){return w.generateMipmaps}function p(w){i.generateMipmap(w)}function M(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(w,x,H,J,ce=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ie=x;if(x===i.RED&&(H===i.FLOAT&&(ie=i.R32F),H===i.HALF_FLOAT&&(ie=i.R16F),H===i.UNSIGNED_BYTE&&(ie=i.R8)),x===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(ie=i.R8UI),H===i.UNSIGNED_SHORT&&(ie=i.R16UI),H===i.UNSIGNED_INT&&(ie=i.R32UI),H===i.BYTE&&(ie=i.R8I),H===i.SHORT&&(ie=i.R16I),H===i.INT&&(ie=i.R32I)),x===i.RG&&(H===i.FLOAT&&(ie=i.RG32F),H===i.HALF_FLOAT&&(ie=i.RG16F),H===i.UNSIGNED_BYTE&&(ie=i.RG8)),x===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(ie=i.RG8UI),H===i.UNSIGNED_SHORT&&(ie=i.RG16UI),H===i.UNSIGNED_INT&&(ie=i.RG32UI),H===i.BYTE&&(ie=i.RG8I),H===i.SHORT&&(ie=i.RG16I),H===i.INT&&(ie=i.RG32I)),x===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),H===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),H===i.UNSIGNED_INT&&(ie=i.RGB32UI),H===i.BYTE&&(ie=i.RGB8I),H===i.SHORT&&(ie=i.RGB16I),H===i.INT&&(ie=i.RGB32I)),x===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),H===i.UNSIGNED_INT&&(ie=i.RGBA32UI),H===i.BYTE&&(ie=i.RGBA8I),H===i.SHORT&&(ie=i.RGBA16I),H===i.INT&&(ie=i.RGBA32I)),x===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),x===i.RGBA){const be=ce?ar:st.getTransfer(J);H===i.FLOAT&&(ie=i.RGBA32F),H===i.HALF_FLOAT&&(ie=i.RGBA16F),H===i.UNSIGNED_BYTE&&(ie=be===pt?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function _(w,x){let H;return w?x===null||x===gi||x===Hi?H=i.DEPTH24_STENCIL8:x===wn?H=i.DEPTH32F_STENCIL8:x===ys&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===gi||x===Hi?H=i.DEPTH_COMPONENT24:x===wn?H=i.DEPTH_COMPONENT32F:x===ys&&(H=i.DEPTH_COMPONENT16),H}function D(w,x){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==nn&&w.minFilter!==Sn?Math.log2(Math.max(x.width,x.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?x.mipmaps.length:1}function T(w){const x=w.target;x.removeEventListener("dispose",T),I(x),x.isVideoTexture&&h.delete(x)}function C(w){const x=w.target;x.removeEventListener("dispose",C),y(x)}function I(w){const x=n.get(w);if(x.__webglInit===void 0)return;const H=w.source,J=d.get(H);if(J){const ce=J[x.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&S(w),Object.keys(J).length===0&&d.delete(H)}n.remove(w)}function S(w){const x=n.get(w);i.deleteTexture(x.__webglTexture);const H=w.source,J=d.get(H);delete J[x.__cacheKey],o.memory.textures--}function y(w){const x=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(x.__webglFramebuffer[J]))for(let ce=0;ce<x.__webglFramebuffer[J].length;ce++)i.deleteFramebuffer(x.__webglFramebuffer[J][ce]);else i.deleteFramebuffer(x.__webglFramebuffer[J]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[J])}else{if(Array.isArray(x.__webglFramebuffer))for(let J=0;J<x.__webglFramebuffer.length;J++)i.deleteFramebuffer(x.__webglFramebuffer[J]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let J=0;J<x.__webglColorRenderbuffer.length;J++)x.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[J]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const H=w.textures;for(let J=0,ce=H.length;J<ce;J++){const ie=n.get(H[J]);ie.__webglTexture&&(i.deleteTexture(ie.__webglTexture),o.memory.textures--),n.remove(H[J])}n.remove(w)}let P=0;function G(){P=0}function V(){const w=P;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),P+=1,w}function U(w){const x=[];return x.push(w.wrapS),x.push(w.wrapT),x.push(w.wrapR||0),x.push(w.magFilter),x.push(w.minFilter),x.push(w.anisotropy),x.push(w.internalFormat),x.push(w.format),x.push(w.type),x.push(w.generateMipmaps),x.push(w.premultiplyAlpha),x.push(w.flipY),x.push(w.unpackAlignment),x.push(w.colorSpace),x.join()}function X(w,x){const H=n.get(w);if(w.isVideoTexture&&ne(w),w.isRenderTargetTexture===!1&&w.version>0&&H.__version!==w.version){const J=w.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{L(H,w,x);return}}t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+x)}function O(w,x){const H=n.get(w);if(w.version>0&&H.__version!==w.version){L(H,w,x);return}t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+x)}function j(w,x){const H=n.get(w);if(w.version>0&&H.__version!==w.version){L(H,w,x);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+x)}function B(w,x){const H=n.get(w);if(w.version>0&&H.__version!==w.version){Y(H,w,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+x)}const z={[Mn]:i.REPEAT,[fi]:i.CLAMP_TO_EDGE,[fo]:i.MIRRORED_REPEAT},F={[nn]:i.NEAREST,[hu]:i.NEAREST_MIPMAP_NEAREST,[tr]:i.NEAREST_MIPMAP_LINEAR,[Sn]:i.LINEAR,[mo]:i.LINEAR_MIPMAP_NEAREST,[mi]:i.LINEAR_MIPMAP_LINEAR},ee={[fu]:i.NEVER,[yu]:i.ALWAYS,[mu]:i.LESS,[wc]:i.LEQUAL,[gu]:i.EQUAL,[xu]:i.GEQUAL,[_u]:i.GREATER,[vu]:i.NOTEQUAL};function de(w,x){if(x.type===wn&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===Sn||x.magFilter===mo||x.magFilter===tr||x.magFilter===mi||x.minFilter===Sn||x.minFilter===mo||x.minFilter===tr||x.minFilter===mi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,z[x.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,z[x.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,z[x.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,F[x.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,F[x.minFilter]),x.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,ee[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===nn||x.minFilter!==tr&&x.minFilter!==mi||x.type===wn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function le(w,x){let H=!1;w.__webglInit===void 0&&(w.__webglInit=!0,x.addEventListener("dispose",T));const J=x.source;let ce=d.get(J);ce===void 0&&(ce={},d.set(J,ce));const ie=U(x);if(ie!==w.__cacheKey){ce[ie]===void 0&&(ce[ie]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),ce[ie].usedTimes++;const be=ce[w.__cacheKey];be!==void 0&&(ce[w.__cacheKey].usedTimes--,be.usedTimes===0&&S(x)),w.__cacheKey=ie,w.__webglTexture=ce[ie].texture}return H}function L(w,x,H){let J=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(J=i.TEXTURE_3D);const ce=le(w,x),ie=x.source;t.bindTexture(J,w.__webglTexture,i.TEXTURE0+H);const be=n.get(ie);if(ie.version!==be.__version||ce===!0){t.activeTexture(i.TEXTURE0+H);const me=st.getPrimaries(st.workingColorSpace),xe=x.colorSpace===Nn?null:st.getPrimaries(x.colorSpace),Ue=x.colorSpace===Nn||me===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);let pe=v(x.image,!1,s.maxTextureSize);pe=oe(x,pe);const Me=r.convert(x.format,x.colorSpace),De=r.convert(x.type);let Ae=b(x.internalFormat,Me,De,x.colorSpace,x.isVideoTexture);de(J,x);let we;const We=x.mipmaps,Oe=x.isVideoTexture!==!0,ze=be.__version===void 0||ce===!0,k=ie.dataReady,ye=D(x,pe);if(x.isDepthTexture)Ae=_(x.format===Gi,x.type),ze&&(Oe?t.texStorage2D(i.TEXTURE_2D,1,Ae,pe.width,pe.height):t.texImage2D(i.TEXTURE_2D,0,Ae,pe.width,pe.height,0,Me,De,null));else if(x.isDataTexture)if(We.length>0){Oe&&ze&&t.texStorage2D(i.TEXTURE_2D,ye,Ae,We[0].width,We[0].height);for(let se=0,fe=We.length;se<fe;se++)we=We[se],Oe?k&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,we.width,we.height,Me,De,we.data):t.texImage2D(i.TEXTURE_2D,se,Ae,we.width,we.height,0,Me,De,we.data);x.generateMipmaps=!1}else Oe?(ze&&t.texStorage2D(i.TEXTURE_2D,ye,Ae,pe.width,pe.height),k&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe.width,pe.height,Me,De,pe.data)):t.texImage2D(i.TEXTURE_2D,0,Ae,pe.width,pe.height,0,Me,De,pe.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Oe&&ze&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ye,Ae,We[0].width,We[0].height,pe.depth);for(let se=0,fe=We.length;se<fe;se++)if(we=We[se],x.format!==gn)if(Me!==null)if(Oe){if(k)if(x.layerUpdates.size>0){const Ce=Dl(we.width,we.height,x.format,x.type);for(const Re of x.layerUpdates){const Xe=we.data.subarray(Re*Ce/we.data.BYTES_PER_ELEMENT,(Re+1)*Ce/we.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,Re,we.width,we.height,1,Me,Xe)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,we.width,we.height,pe.depth,Me,we.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,se,Ae,we.width,we.height,pe.depth,0,we.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Oe?k&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,we.width,we.height,pe.depth,Me,De,we.data):t.texImage3D(i.TEXTURE_2D_ARRAY,se,Ae,we.width,we.height,pe.depth,0,Me,De,we.data)}else{Oe&&ze&&t.texStorage2D(i.TEXTURE_2D,ye,Ae,We[0].width,We[0].height);for(let se=0,fe=We.length;se<fe;se++)we=We[se],x.format!==gn?Me!==null?Oe?k&&t.compressedTexSubImage2D(i.TEXTURE_2D,se,0,0,we.width,we.height,Me,we.data):t.compressedTexImage2D(i.TEXTURE_2D,se,Ae,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Oe?k&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,we.width,we.height,Me,De,we.data):t.texImage2D(i.TEXTURE_2D,se,Ae,we.width,we.height,0,Me,De,we.data)}else if(x.isDataArrayTexture)if(Oe){if(ze&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ye,Ae,pe.width,pe.height,pe.depth),k)if(x.layerUpdates.size>0){const se=Dl(pe.width,pe.height,x.format,x.type);for(const fe of x.layerUpdates){const Ce=pe.data.subarray(fe*se/pe.data.BYTES_PER_ELEMENT,(fe+1)*se/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,fe,pe.width,pe.height,1,Me,De,Ce)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,Me,De,pe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ae,pe.width,pe.height,pe.depth,0,Me,De,pe.data);else if(x.isData3DTexture)Oe?(ze&&t.texStorage3D(i.TEXTURE_3D,ye,Ae,pe.width,pe.height,pe.depth),k&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,Me,De,pe.data)):t.texImage3D(i.TEXTURE_3D,0,Ae,pe.width,pe.height,pe.depth,0,Me,De,pe.data);else if(x.isFramebufferTexture){if(ze)if(Oe)t.texStorage2D(i.TEXTURE_2D,ye,Ae,pe.width,pe.height);else{let se=pe.width,fe=pe.height;for(let Ce=0;Ce<ye;Ce++)t.texImage2D(i.TEXTURE_2D,Ce,Ae,se,fe,0,Me,De,null),se>>=1,fe>>=1}}else if(We.length>0){if(Oe&&ze){const se=ue(We[0]);t.texStorage2D(i.TEXTURE_2D,ye,Ae,se.width,se.height)}for(let se=0,fe=We.length;se<fe;se++)we=We[se],Oe?k&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,Me,De,we):t.texImage2D(i.TEXTURE_2D,se,Ae,Me,De,we);x.generateMipmaps=!1}else if(Oe){if(ze){const se=ue(pe);t.texStorage2D(i.TEXTURE_2D,ye,Ae,se.width,se.height)}k&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Me,De,pe)}else t.texImage2D(i.TEXTURE_2D,0,Ae,Me,De,pe);m(x)&&p(J),be.__version=ie.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function Y(w,x,H){if(x.image.length!==6)return;const J=le(w,x),ce=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+H);const ie=n.get(ce);if(ce.version!==ie.__version||J===!0){t.activeTexture(i.TEXTURE0+H);const be=st.getPrimaries(st.workingColorSpace),me=x.colorSpace===Nn?null:st.getPrimaries(x.colorSpace),xe=x.colorSpace===Nn||be===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);const Ue=x.isCompressedTexture||x.image[0].isCompressedTexture,pe=x.image[0]&&x.image[0].isDataTexture,Me=[];for(let fe=0;fe<6;fe++)!Ue&&!pe?Me[fe]=v(x.image[fe],!0,s.maxCubemapSize):Me[fe]=pe?x.image[fe].image:x.image[fe],Me[fe]=oe(x,Me[fe]);const De=Me[0],Ae=r.convert(x.format,x.colorSpace),we=r.convert(x.type),We=b(x.internalFormat,Ae,we,x.colorSpace),Oe=x.isVideoTexture!==!0,ze=ie.__version===void 0||J===!0,k=ce.dataReady;let ye=D(x,De);de(i.TEXTURE_CUBE_MAP,x);let se;if(Ue){Oe&&ze&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ye,We,De.width,De.height);for(let fe=0;fe<6;fe++){se=Me[fe].mipmaps;for(let Ce=0;Ce<se.length;Ce++){const Re=se[Ce];x.format!==gn?Ae!==null?Oe?k&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ce,0,0,Re.width,Re.height,Ae,Re.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ce,We,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ce,0,0,Re.width,Re.height,Ae,we,Re.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ce,We,Re.width,Re.height,0,Ae,we,Re.data)}}}else{if(se=x.mipmaps,Oe&&ze){se.length>0&&ye++;const fe=ue(Me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ye,We,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(pe){Oe?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Me[fe].width,Me[fe].height,Ae,we,Me[fe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,We,Me[fe].width,Me[fe].height,0,Ae,we,Me[fe].data);for(let Ce=0;Ce<se.length;Ce++){const Xe=se[Ce].image[fe].image;Oe?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ce+1,0,0,Xe.width,Xe.height,Ae,we,Xe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ce+1,We,Xe.width,Xe.height,0,Ae,we,Xe.data)}}else{Oe?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Ae,we,Me[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,We,Ae,we,Me[fe]);for(let Ce=0;Ce<se.length;Ce++){const Re=se[Ce];Oe?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ce+1,0,0,Ae,we,Re.image[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ce+1,We,Ae,we,Re.image[fe])}}}m(x)&&p(i.TEXTURE_CUBE_MAP),ie.__version=ce.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function he(w,x,H,J,ce,ie){const be=r.convert(H.format,H.colorSpace),me=r.convert(H.type),xe=b(H.internalFormat,be,me,H.colorSpace),Ue=n.get(x),pe=n.get(H);if(pe.__renderTarget=x,!Ue.__hasExternalTextures){const Me=Math.max(1,x.width>>ie),De=Math.max(1,x.height>>ie);ce===i.TEXTURE_3D||ce===i.TEXTURE_2D_ARRAY?t.texImage3D(ce,ie,xe,Me,De,x.depth,0,be,me,null):t.texImage2D(ce,ie,xe,Me,De,0,be,me,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),Z(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,ce,pe.__webglTexture,0,N(x)):(ce===i.TEXTURE_2D||ce>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,ce,pe.__webglTexture,ie),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(w,x,H){if(i.bindRenderbuffer(i.RENDERBUFFER,w),x.depthBuffer){const J=x.depthTexture,ce=J&&J.isDepthTexture?J.type:null,ie=_(x.stencilBuffer,ce),be=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=N(x);Z(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me,ie,x.width,x.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,me,ie,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ie,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,w)}else{const J=x.textures;for(let ce=0;ce<J.length;ce++){const ie=J[ce],be=r.convert(ie.format,ie.colorSpace),me=r.convert(ie.type),xe=b(ie.internalFormat,be,me,ie.colorSpace),Ue=N(x);H&&Z(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue,xe,x.width,x.height):Z(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ue,xe,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,xe,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ie(w,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=n.get(x.depthTexture);J.__renderTarget=x,(!J.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),X(x.depthTexture,0);const ce=J.__webglTexture,ie=N(x);if(x.depthTexture.format===Vi)Z(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ce,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ce,0);else if(x.depthTexture.format===Gi)Z(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ce,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function Te(w){const x=n.get(w),H=w.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==w.depthTexture){const J=w.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),J){const ce=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,J.removeEventListener("dispose",ce)};J.addEventListener("dispose",ce),x.__depthDisposeCallback=ce}x.__boundDepthTexture=J}if(w.depthTexture&&!x.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Ie(x.__webglFramebuffer,w)}else if(H){x.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[J]),x.__webglDepthbuffer[J]===void 0)x.__webglDepthbuffer[J]=i.createRenderbuffer(),ae(x.__webglDepthbuffer[J],w,!1);else{const ce=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=x.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,ie)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),ae(x.__webglDepthbuffer,w,!1);else{const J=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,ce)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Le(w,x,H){const J=n.get(w);x!==void 0&&he(J.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Te(w)}function Ge(w){const x=w.texture,H=n.get(w),J=n.get(x);w.addEventListener("dispose",C);const ce=w.textures,ie=w.isWebGLCubeRenderTarget===!0,be=ce.length>1;if(be||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=x.version,o.memory.textures++),ie){H.__webglFramebuffer=[];for(let me=0;me<6;me++)if(x.mipmaps&&x.mipmaps.length>0){H.__webglFramebuffer[me]=[];for(let xe=0;xe<x.mipmaps.length;xe++)H.__webglFramebuffer[me][xe]=i.createFramebuffer()}else H.__webglFramebuffer[me]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){H.__webglFramebuffer=[];for(let me=0;me<x.mipmaps.length;me++)H.__webglFramebuffer[me]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(be)for(let me=0,xe=ce.length;me<xe;me++){const Ue=n.get(ce[me]);Ue.__webglTexture===void 0&&(Ue.__webglTexture=i.createTexture(),o.memory.textures++)}if(w.samples>0&&Z(w)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let me=0;me<ce.length;me++){const xe=ce[me];H.__webglColorRenderbuffer[me]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[me]);const Ue=r.convert(xe.format,xe.colorSpace),pe=r.convert(xe.type),Me=b(xe.internalFormat,Ue,pe,xe.colorSpace,w.isXRRenderTarget===!0),De=N(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,De,Me,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,H.__webglColorRenderbuffer[me])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),ae(H.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ie){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),de(i.TEXTURE_CUBE_MAP,x);for(let me=0;me<6;me++)if(x.mipmaps&&x.mipmaps.length>0)for(let xe=0;xe<x.mipmaps.length;xe++)he(H.__webglFramebuffer[me][xe],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,xe);else he(H.__webglFramebuffer[me],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);m(x)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(be){for(let me=0,xe=ce.length;me<xe;me++){const Ue=ce[me],pe=n.get(Ue);t.bindTexture(i.TEXTURE_2D,pe.__webglTexture),de(i.TEXTURE_2D,Ue),he(H.__webglFramebuffer,w,Ue,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,0),m(Ue)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let me=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(me=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,J.__webglTexture),de(me,x),x.mipmaps&&x.mipmaps.length>0)for(let xe=0;xe<x.mipmaps.length;xe++)he(H.__webglFramebuffer[xe],w,x,i.COLOR_ATTACHMENT0,me,xe);else he(H.__webglFramebuffer,w,x,i.COLOR_ATTACHMENT0,me,0);m(x)&&p(me),t.unbindTexture()}w.depthBuffer&&Te(w)}function $(w){const x=w.textures;for(let H=0,J=x.length;H<J;H++){const ce=x[H];if(m(ce)){const ie=M(w),be=n.get(ce).__webglTexture;t.bindTexture(ie,be),p(ie),t.unbindTexture()}}}const te=[],A=[];function ve(w){if(w.samples>0){if(Z(w)===!1){const x=w.textures,H=w.width,J=w.height;let ce=i.COLOR_BUFFER_BIT;const ie=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=n.get(w),me=x.length>1;if(me)for(let xe=0;xe<x.length;xe++)t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let xe=0;xe<x.length;xe++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(ce|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(ce|=i.STENCIL_BUFFER_BIT)),me){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,be.__webglColorRenderbuffer[xe]);const Ue=n.get(x[xe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ue,0)}i.blitFramebuffer(0,0,H,J,0,0,H,J,ce,i.NEAREST),c===!0&&(te.length=0,A.length=0,te.push(i.COLOR_ATTACHMENT0+xe),w.depthBuffer&&w.resolveDepthBuffer===!1&&(te.push(ie),A.push(ie),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,A)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,te))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),me)for(let xe=0;xe<x.length;xe++){t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,be.__webglColorRenderbuffer[xe]);const Ue=n.get(x[xe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,Ue,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&c){const x=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function N(w){return Math.min(s.maxSamples,w.samples)}function Z(w){const x=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function ne(w){const x=o.render.frame;h.get(w)!==x&&(h.set(w,x),w.update())}function oe(w,x){const H=w.colorSpace,J=w.format,ce=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||H!==Wi&&H!==Nn&&(st.getTransfer(H)===pt?(J!==gn||ce!==Un)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),x}function ue(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=V,this.resetTextureUnits=G,this.setTexture2D=X,this.setTexture2DArray=O,this.setTexture3D=j,this.setTextureCube=B,this.rebindTextures=Le,this.setupRenderTarget=Ge,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=he,this.useMultisampledRTT=Z}function r0(i,e){function t(n,s=Nn){let r;const o=st.getTransfer(s);if(n===Un)return i.UNSIGNED_BYTE;if(n===_o)return i.UNSIGNED_SHORT_4_4_4_4;if(n===vo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===mc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===pc)return i.BYTE;if(n===fc)return i.SHORT;if(n===ys)return i.UNSIGNED_SHORT;if(n===go)return i.INT;if(n===gi)return i.UNSIGNED_INT;if(n===wn)return i.FLOAT;if(n===bs)return i.HALF_FLOAT;if(n===gc)return i.ALPHA;if(n===_c)return i.RGB;if(n===gn)return i.RGBA;if(n===vc)return i.LUMINANCE;if(n===xc)return i.LUMINANCE_ALPHA;if(n===Vi)return i.DEPTH_COMPONENT;if(n===Gi)return i.DEPTH_STENCIL;if(n===xo)return i.RED;if(n===yo)return i.RED_INTEGER;if(n===yc)return i.RG;if(n===bo)return i.RG_INTEGER;if(n===Mo)return i.RGBA_INTEGER;if(n===nr||n===ir||n===sr||n===rr)if(o===pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===nr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===nr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ir)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===sr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===rr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===So||n===wo||n===Eo||n===To)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===So)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Eo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===To)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ao||n===Co||n===Ro)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ao||n===Co)return o===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ro)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Po||n===Io||n===Lo||n===Do||n===Uo||n===No||n===Fo||n===Oo||n===zo||n===ko||n===Bo||n===Ho||n===Vo||n===Go)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Po)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Io)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Lo)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Do)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Uo)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===No)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fo)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Oo)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===zo)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ko)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bo)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ho)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vo)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Go)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===or||n===Wo||n===Xo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===or)return o===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bc||n===qo||n===Yo||n===$o)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===or)return r.COMPRESSED_RED_RGTC1_EXT;if(n===qo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Yo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$o)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Hi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class o0 extends Qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class it extends gt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const a0={type:"move"};class Ca{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new it,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new it,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new it,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(a0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new it;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const c0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,l0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class h0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new Wt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Gn({vertexShader:c0,fragmentShader:l0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new re(new Ht(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class u0 extends _i{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null;const v=new h0,m=t.getContextAttributes();let p=null,M=null;const b=[],_=[],D=new ge;let T=null;const C=new Qt;C.viewport=new ft;const I=new Qt;I.viewport=new ft;const S=[C,I],y=new o0;let P=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(L){let Y=b[L];return Y===void 0&&(Y=new Ca,b[L]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(L){let Y=b[L];return Y===void 0&&(Y=new Ca,b[L]=Y),Y.getGripSpace()},this.getHand=function(L){let Y=b[L];return Y===void 0&&(Y=new Ca,b[L]=Y),Y.getHandSpace()};function V(L){const Y=_.indexOf(L.inputSource);if(Y===-1)return;const he=b[Y];he!==void 0&&(he.update(L.inputSource,L.frame,l||o),he.dispatchEvent({type:L.type,data:L.inputSource}))}function U(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",X);for(let L=0;L<b.length;L++){const Y=_[L];Y!==null&&(_[L]=null,b[L].disconnect(Y))}P=null,G=null,v.reset(),e.setRenderTarget(p),f=null,d=null,u=null,s=null,M=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(L){r=L,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(L){a=L,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(L){l=L},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(L){if(s=L,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",U),s.addEventListener("inputsourceschange",X),m.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(D),s.renderState.layers===void 0){const Y={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Y),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new vi(f.framebufferWidth,f.framebufferHeight,{format:gn,type:Un,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let Y=null,he=null,ae=null;m.depth&&(ae=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Y=m.stencil?Gi:Vi,he=m.stencil?Hi:gi);const Ie={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(Ie),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new vi(d.textureWidth,d.textureHeight,{format:gn,type:Un,depthTexture:new ul(d.textureWidth,d.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),le.setContext(s),le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function X(L){for(let Y=0;Y<L.removed.length;Y++){const he=L.removed[Y],ae=_.indexOf(he);ae>=0&&(_[ae]=null,b[ae].disconnect(he))}for(let Y=0;Y<L.added.length;Y++){const he=L.added[Y];let ae=_.indexOf(he);if(ae===-1){for(let Te=0;Te<b.length;Te++)if(Te>=_.length){_.push(he),ae=Te;break}else if(_[Te]===null){_[Te]=he,ae=Te;break}if(ae===-1)break}const Ie=b[ae];Ie&&Ie.connect(he)}}const O=new R,j=new R;function B(L,Y,he){O.setFromMatrixPosition(Y.matrixWorld),j.setFromMatrixPosition(he.matrixWorld);const ae=O.distanceTo(j),Ie=Y.projectionMatrix.elements,Te=he.projectionMatrix.elements,Le=Ie[14]/(Ie[10]-1),Ge=Ie[14]/(Ie[10]+1),$=(Ie[9]+1)/Ie[5],te=(Ie[9]-1)/Ie[5],A=(Ie[8]-1)/Ie[0],ve=(Te[8]+1)/Te[0],N=Le*A,Z=Le*ve,ne=ae/(-A+ve),oe=ne*-A;if(Y.matrixWorld.decompose(L.position,L.quaternion,L.scale),L.translateX(oe),L.translateZ(ne),L.matrixWorld.compose(L.position,L.quaternion,L.scale),L.matrixWorldInverse.copy(L.matrixWorld).invert(),Ie[10]===-1)L.projectionMatrix.copy(Y.projectionMatrix),L.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{const ue=Le+ne,w=Ge+ne,x=N-oe,H=Z+(ae-oe),J=$*Ge/w*ue,ce=te*Ge/w*ue;L.projectionMatrix.makePerspective(x,H,J,ce,ue,w),L.projectionMatrixInverse.copy(L.projectionMatrix).invert()}}function z(L,Y){Y===null?L.matrixWorld.copy(L.matrix):L.matrixWorld.multiplyMatrices(Y.matrixWorld,L.matrix),L.matrixWorldInverse.copy(L.matrixWorld).invert()}this.updateCamera=function(L){if(s===null)return;let Y=L.near,he=L.far;v.texture!==null&&(v.depthNear>0&&(Y=v.depthNear),v.depthFar>0&&(he=v.depthFar)),y.near=I.near=C.near=Y,y.far=I.far=C.far=he,(P!==y.near||G!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),P=y.near,G=y.far),C.layers.mask=L.layers.mask|2,I.layers.mask=L.layers.mask|4,y.layers.mask=C.layers.mask|I.layers.mask;const ae=L.parent,Ie=y.cameras;z(y,ae);for(let Te=0;Te<Ie.length;Te++)z(Ie[Te],ae);Ie.length===2?B(y,C,I):y.projectionMatrix.copy(C.projectionMatrix),F(L,y,ae)};function F(L,Y,he){he===null?L.matrix.copy(Y.matrixWorld):(L.matrix.copy(he.matrixWorld),L.matrix.invert(),L.matrix.multiply(Y.matrixWorld)),L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(Y.projectionMatrix),L.projectionMatrixInverse.copy(Y.projectionMatrixInverse),L.isPerspectiveCamera&&(L.fov=qi*2*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(L){c=L,d!==null&&(d.fixedFoveation=L),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=L)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let ee=null;function de(L,Y){if(h=Y.getViewerPose(l||o),g=Y,h!==null){const he=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let ae=!1;he.length!==y.cameras.length&&(y.cameras.length=0,ae=!0);for(let Te=0;Te<he.length;Te++){const Le=he[Te];let Ge=null;if(f!==null)Ge=f.getViewport(Le);else{const te=u.getViewSubImage(d,Le);Ge=te.viewport,Te===0&&(e.setRenderTargetTextures(M,te.colorTexture,d.ignoreDepthValues?void 0:te.depthStencilTexture),e.setRenderTarget(M))}let $=S[Te];$===void 0&&($=new Qt,$.layers.enable(Te),$.viewport=new ft,S[Te]=$),$.matrix.fromArray(Le.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(Le.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(Ge.x,Ge.y,Ge.width,Ge.height),Te===0&&(y.matrix.copy($.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ae===!0&&y.cameras.push($)}const Ie=s.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")){const Te=u.getDepthInformation(he[0]);Te&&Te.isValid&&Te.texture&&v.init(e,Te,s.renderState)}}for(let he=0;he<b.length;he++){const ae=_[he],Ie=b[he];ae!==null&&Ie!==void 0&&Ie.update(ae,Y,l||o)}ee&&ee(L,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),g=null}const le=new il;le.setAnimationLoop(de),this.setAnimationLoop=function(L){ee=L},this.dispose=function(){}}}const Ci=new Tn,d0=new tt;function p0(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Kc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,b,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,M,b):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===jt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===jt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=e.get(p),b=M.envMap,_=M.envMapRotation;b&&(m.envMap.value=b,Ci.copy(_),Ci.x*=-1,Ci.y*=-1,Ci.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ci.y*=-1,Ci.z*=-1),m.envMapRotation.value.setFromMatrix4(d0.makeRotationFromEuler(Ci)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,M,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=b*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===jt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function f0(i,e,t,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,b){const _=b.program;n.uniformBlockBinding(M,_)}function l(M,b){let _=s[M.id];_===void 0&&(g(M),_=h(M),s[M.id]=_,M.addEventListener("dispose",m));const D=b.program;n.updateUBOMapping(M,D);const T=e.render.frame;r[M.id]!==T&&(d(M),r[M.id]=T)}function h(M){const b=u();M.__bindingPointIndex=b;const _=i.createBuffer(),D=M.__size,T=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,D,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,_),_}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const b=s[M.id],_=M.uniforms,D=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let T=0,C=_.length;T<C;T++){const I=Array.isArray(_[T])?_[T]:[_[T]];for(let S=0,y=I.length;S<y;S++){const P=I[S];if(f(P,T,S,D)===!0){const G=P.__offset,V=Array.isArray(P.value)?P.value:[P.value];let U=0;for(let X=0;X<V.length;X++){const O=V[X],j=v(O);typeof O=="number"||typeof O=="boolean"?(P.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,G+U,P.__data)):O.isMatrix3?(P.__data[0]=O.elements[0],P.__data[1]=O.elements[1],P.__data[2]=O.elements[2],P.__data[3]=0,P.__data[4]=O.elements[3],P.__data[5]=O.elements[4],P.__data[6]=O.elements[5],P.__data[7]=0,P.__data[8]=O.elements[6],P.__data[9]=O.elements[7],P.__data[10]=O.elements[8],P.__data[11]=0):(O.toArray(P.__data,U),U+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,b,_,D){const T=M.value,C=b+"_"+_;if(D[C]===void 0)return typeof T=="number"||typeof T=="boolean"?D[C]=T:D[C]=T.clone(),!0;{const I=D[C];if(typeof T=="number"||typeof T=="boolean"){if(I!==T)return D[C]=T,!0}else if(I.equals(T)===!1)return I.copy(T),!0}return!1}function g(M){const b=M.uniforms;let _=0;const D=16;for(let C=0,I=b.length;C<I;C++){const S=Array.isArray(b[C])?b[C]:[b[C]];for(let y=0,P=S.length;y<P;y++){const G=S[y],V=Array.isArray(G.value)?G.value:[G.value];for(let U=0,X=V.length;U<X;U++){const O=V[U],j=v(O),B=_%D,z=B%j.boundary,F=B+z;_+=z,F!==0&&D-F<j.storage&&(_+=D-F),G.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=_,_+=j.storage}}}const T=_%D;return T>0&&(_+=D-T),M.__size=_,M.__cache={},this}function v(M){const b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=48,b.storage=48):M.isMatrix4?(b.boundary=64,b.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),b}function m(M){const b=M.target;b.removeEventListener("dispose",m);const _=o.indexOf(b.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(const M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class m0{constructor(e={}){const{canvas:t=Ou(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const M=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=kt,this.toneMapping=Kn,this.toneMappingExposure=1;const _=this;let D=!1,T=0,C=0,I=null,S=-1,y=null;const P=new ft,G=new ft;let V=null;const U=new qe(0);let X=0,O=t.width,j=t.height,B=1,z=null,F=null;const ee=new ft(0,0,O,j),de=new ft(0,0,O,j);let le=!1;const L=new va;let Y=!1,he=!1;const ae=new tt,Ie=new tt,Te=new R,Le=new ft,Ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let $=!1;function te(){return I===null?B:1}let A=n;function ve(E,W){return t.getContext(E,W)}try{const E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${eo}`),t.addEventListener("webglcontextlost",fe,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",Re,!1),A===null){const W="webgl2";if(A=ve(W,E),A===null)throw ve(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let N,Z,ne,oe,ue,w,x,H,J,ce,ie,be,me,xe,Ue,pe,Me,De,Ae,we,We,Oe,ze,k;function ye(){N=new yf(A),N.init(),Oe=new r0(A,N),Z=new ff(A,N,e,Oe),ne=new n0(A,N),Z.reverseDepthBuffer&&d&&ne.buffers.depth.setReversed(!0),oe=new Sf(A),ue=new Hm,w=new s0(A,N,ne,ue,Z,Oe,oe),x=new gf(_),H=new xf(_),J=new ld(A),ze=new df(A,J),ce=new bf(A,J,oe,ze),ie=new Ef(A,ce,J,oe),Ae=new wf(A,Z,w),pe=new mf(ue),be=new Bm(_,x,H,N,Z,ze,pe),me=new p0(_,ue),xe=new Gm,Ue=new jm(N),De=new uf(_,x,H,ne,ie,f,c),Me=new e0(_,ie,Z),k=new f0(A,oe,Z,ne),we=new pf(A,N,oe),We=new Mf(A,N,oe),oe.programs=be.programs,_.capabilities=Z,_.extensions=N,_.properties=ue,_.renderLists=xe,_.shadowMap=Me,_.state=ne,_.info=oe}ye();const se=new u0(_,A);this.xr=se,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){const E=N.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=N.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(E){E!==void 0&&(B=E,this.setSize(O,j,!1))},this.getSize=function(E){return E.set(O,j)},this.setSize=function(E,W,K=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=E,j=W,t.width=Math.floor(E*B),t.height=Math.floor(W*B),K===!0&&(t.style.width=E+"px",t.style.height=W+"px"),this.setViewport(0,0,E,W)},this.getDrawingBufferSize=function(E){return E.set(O*B,j*B).floor()},this.setDrawingBufferSize=function(E,W,K){O=E,j=W,B=K,t.width=Math.floor(E*K),t.height=Math.floor(W*K),this.setViewport(0,0,E,W)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(ee)},this.setViewport=function(E,W,K,Q){E.isVector4?ee.set(E.x,E.y,E.z,E.w):ee.set(E,W,K,Q),ne.viewport(P.copy(ee).multiplyScalar(B).round())},this.getScissor=function(E){return E.copy(de)},this.setScissor=function(E,W,K,Q){E.isVector4?de.set(E.x,E.y,E.z,E.w):de.set(E,W,K,Q),ne.scissor(G.copy(de).multiplyScalar(B).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(E){ne.setScissorTest(le=E)},this.setOpaqueSort=function(E){z=E},this.setTransparentSort=function(E){F=E},this.getClearColor=function(E){return E.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor.apply(De,arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha.apply(De,arguments)},this.clear=function(E=!0,W=!0,K=!0){let Q=0;if(E){let q=!1;if(I!==null){const Ee=I.texture.format;q=Ee===Mo||Ee===bo||Ee===yo}if(q){const Ee=I.texture.type,Ne=Ee===Un||Ee===gi||Ee===ys||Ee===Hi||Ee===_o||Ee===vo,ke=De.getClearColor(),Be=De.getClearAlpha(),$e=ke.r,Je=ke.g,He=ke.b;Ne?(g[0]=$e,g[1]=Je,g[2]=He,g[3]=Be,A.clearBufferuiv(A.COLOR,0,g)):(v[0]=$e,v[1]=Je,v[2]=He,v[3]=Be,A.clearBufferiv(A.COLOR,0,v))}else Q|=A.COLOR_BUFFER_BIT}W&&(Q|=A.DEPTH_BUFFER_BIT),K&&(Q|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),xe.dispose(),Ue.dispose(),ue.dispose(),x.dispose(),H.dispose(),ie.dispose(),ze.dispose(),k.dispose(),be.dispose(),se.dispose(),se.removeEventListener("sessionstart",ci),se.removeEventListener("sessionend",Se),Pe.stop()};function fe(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function Ce(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;const E=oe.autoReset,W=Me.enabled,K=Me.autoUpdate,Q=Me.needsUpdate,q=Me.type;ye(),oe.autoReset=E,Me.enabled=W,Me.autoUpdate=K,Me.needsUpdate=Q,Me.type=q}function Re(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Xe(E){const W=E.target;W.removeEventListener("dispose",Xe),ot(W)}function ot(E){Tt(E),ue.remove(E)}function Tt(E){const W=ue.get(E).programs;W!==void 0&&(W.forEach(function(K){be.releaseProgram(K)}),E.isShaderMaterial&&be.releaseShaderCache(E))}this.renderBufferDirect=function(E,W,K,Q,q,Ee){W===null&&(W=Ge);const Ne=q.isMesh&&q.matrixWorld.determinant()<0,ke=Wn(E,W,K,Q,q);ne.setMaterial(Q,Ne);let Be=K.index,$e=1;if(Q.wireframe===!0){if(Be=ce.getWireframeAttribute(K),Be===void 0)return;$e=2}const Je=K.drawRange,He=K.attributes.position;let at=Je.start*$e,xt=(Je.start+Je.count)*$e;Ee!==null&&(at=Math.max(at,Ee.start*$e),xt=Math.min(xt,(Ee.start+Ee.count)*$e)),Be!==null?(at=Math.max(at,0),xt=Math.min(xt,Be.count)):He!=null&&(at=Math.max(at,0),xt=Math.min(xt,He.count));const bt=xt-at;if(bt<0||bt===1/0)return;ze.setup(q,Q,ke,K,Be);let tn,lt=we;if(Be!==null&&(tn=J.get(Be),lt=We,lt.setIndex(tn)),q.isMesh)Q.wireframe===!0?(ne.setLineWidth(Q.wireframeLinewidth*te()),lt.setMode(A.LINES)):lt.setMode(A.TRIANGLES);else if(q.isLine){let Ve=Q.linewidth;Ve===void 0&&(Ve=1),ne.setLineWidth(Ve*te()),q.isLineSegments?lt.setMode(A.LINES):q.isLineLoop?lt.setMode(A.LINE_LOOP):lt.setMode(A.LINE_STRIP)}else q.isPoints?lt.setMode(A.POINTS):q.isSprite&&lt.setMode(A.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)lt.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(N.get("WEBGL_multi_draw"))lt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const Ve=q._multiDrawStarts,Yn=q._multiDrawCounts,ht=q._multiDrawCount,bn=Be?J.get(Be).bytesPerElement:1,xs=ue.get(Q).currentProgram.getUniforms();for(let ln=0;ln<ht;ln++)xs.setValue(A,"_gl_DrawID",ln),lt.render(Ve[ln]/bn,Yn[ln])}else if(q.isInstancedMesh)lt.renderInstances(at,bt,q.count);else if(K.isInstancedBufferGeometry){const Ve=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Yn=Math.min(K.instanceCount,Ve);lt.renderInstances(at,bt,Yn)}else lt.render(at,bt)};function nt(E,W,K){E.transparent===!0&&E.side===mn&&E.forceSinglePass===!1?(E.side=jt,E.needsUpdate=!0,Pt(E,W,K),E.side=jn,E.needsUpdate=!0,Pt(E,W,K),E.side=mn):Pt(E,W,K)}this.compile=function(E,W,K=null){K===null&&(K=E),p=Ue.get(K),p.init(W),b.push(p),K.traverseVisible(function(q){q.isLight&&q.layers.test(W.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),E!==K&&E.traverseVisible(function(q){q.isLight&&q.layers.test(W.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),p.setupLights();const Q=new Set;return E.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const Ee=q.material;if(Ee)if(Array.isArray(Ee))for(let Ne=0;Ne<Ee.length;Ne++){const ke=Ee[Ne];nt(ke,K,q),Q.add(ke)}else nt(Ee,K,q),Q.add(Ee)}),b.pop(),p=null,Q},this.compileAsync=function(E,W,K=null){const Q=this.compile(E,W,K);return new Promise(q=>{function Ee(){if(Q.forEach(function(Ne){ue.get(Ne).currentProgram.isReady()&&Q.delete(Ne)}),Q.size===0){q(E);return}setTimeout(Ee,10)}N.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let Vt=null;function cn(E){Vt&&Vt(E)}function ci(){Pe.stop()}function Se(){Pe.start()}const Pe=new il;Pe.setAnimationLoop(cn),typeof self<"u"&&Pe.setContext(self),this.setAnimationLoop=function(E){Vt=E,se.setAnimationLoop(E),E===null?Pe.stop():Pe.start()},se.addEventListener("sessionstart",ci),se.addEventListener("sessionend",Se),this.render=function(E,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(W),W=se.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,W,I),p=Ue.get(E,b.length),p.init(W),b.push(p),Ie.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),L.setFromProjectionMatrix(Ie),he=this.localClippingEnabled,Y=pe.init(this.clippingPlanes,he),m=xe.get(E,M.length),m.init(),M.push(m),se.enabled===!0&&se.isPresenting===!0){const Ee=_.xr.getDepthSensingMesh();Ee!==null&&Ke(Ee,W,-1/0,_.sortObjects)}Ke(E,W,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(z,F),$=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,$&&De.addToRenderList(m,E),this.info.render.frame++,Y===!0&&pe.beginShadows();const K=p.state.shadowsArray;Me.render(K,E,W),Y===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset();const Q=m.opaque,q=m.transmissive;if(p.setupLights(),W.isArrayCamera){const Ee=W.cameras;if(q.length>0)for(let Ne=0,ke=Ee.length;Ne<ke;Ne++){const Be=Ee[Ne];zt(Q,q,E,Be)}$&&De.render(E);for(let Ne=0,ke=Ee.length;Ne<ke;Ne++){const Be=Ee[Ne];At(m,E,Be,Be.viewport)}}else q.length>0&&zt(Q,q,E,W),$&&De.render(E),At(m,E,W);I!==null&&(w.updateMultisampleRenderTarget(I),w.updateRenderTargetMipmap(I)),E.isScene===!0&&E.onAfterRender(_,E,W),ze.resetDefaultState(),S=-1,y=null,b.pop(),b.length>0?(p=b[b.length-1],Y===!0&&pe.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Ke(E,W,K,Q){if(E.visible===!1)return;if(E.layers.test(W.layers)){if(E.isGroup)K=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(W);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||L.intersectsSprite(E)){Q&&Le.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ie);const Ne=ie.update(E),ke=E.material;ke.visible&&m.push(E,Ne,ke,K,Le.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||L.intersectsObject(E))){const Ne=ie.update(E),ke=E.material;if(Q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Le.copy(E.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),Le.copy(Ne.boundingSphere.center)),Le.applyMatrix4(E.matrixWorld).applyMatrix4(Ie)),Array.isArray(ke)){const Be=Ne.groups;for(let $e=0,Je=Be.length;$e<Je;$e++){const He=Be[$e],at=ke[He.materialIndex];at&&at.visible&&m.push(E,Ne,at,K,Le.z,He)}}else ke.visible&&m.push(E,Ne,ke,K,Le.z,null)}}const Ee=E.children;for(let Ne=0,ke=Ee.length;Ne<ke;Ne++)Ke(Ee[Ne],W,K,Q)}function At(E,W,K,Q){const q=E.opaque,Ee=E.transmissive,Ne=E.transparent;p.setupLightsView(K),Y===!0&&pe.setGlobalState(_.clippingPlanes,K),Q&&ne.viewport(P.copy(Q)),q.length>0&&Jt(q,W,K),Ee.length>0&&Jt(Ee,W,K),Ne.length>0&&Jt(Ne,W,K),ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),ne.setPolygonOffset(!1)}function zt(E,W,K,Q){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Q.id]===void 0&&(p.state.transmissionRenderTarget[Q.id]=new vi(1,1,{generateMipmaps:!0,type:N.has("EXT_color_buffer_half_float")||N.has("EXT_color_buffer_float")?bs:Un,minFilter:mi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));const Ee=p.state.transmissionRenderTarget[Q.id],Ne=Q.viewport||P;Ee.setSize(Ne.z,Ne.w);const ke=_.getRenderTarget();_.setRenderTarget(Ee),_.getClearColor(U),X=_.getClearAlpha(),X<1&&_.setClearColor(16777215,.5),_.clear(),$&&De.render(K);const Be=_.toneMapping;_.toneMapping=Kn;const $e=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),p.setupLightsView(Q),Y===!0&&pe.setGlobalState(_.clippingPlanes,Q),Jt(E,K,Q),w.updateMultisampleRenderTarget(Ee),w.updateRenderTargetMipmap(Ee),N.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let He=0,at=W.length;He<at;He++){const xt=W[He],bt=xt.object,tn=xt.geometry,lt=xt.material,Ve=xt.group;if(lt.side===mn&&bt.layers.test(Q.layers)){const Yn=lt.side;lt.side=jt,lt.needsUpdate=!0,Dt(bt,K,Q,tn,lt,Ve),lt.side=Yn,lt.needsUpdate=!0,Je=!0}}Je===!0&&(w.updateMultisampleRenderTarget(Ee),w.updateRenderTargetMipmap(Ee))}_.setRenderTarget(ke),_.setClearColor(U,X),$e!==void 0&&(Q.viewport=$e),_.toneMapping=Be}function Jt(E,W,K){const Q=W.isScene===!0?W.overrideMaterial:null;for(let q=0,Ee=E.length;q<Ee;q++){const Ne=E[q],ke=Ne.object,Be=Ne.geometry,$e=Q===null?Ne.material:Q,Je=Ne.group;ke.layers.test(K.layers)&&Dt(ke,W,K,Be,$e,Je)}}function Dt(E,W,K,Q,q,Ee){E.onBeforeRender(_,W,K,Q,q,Ee),E.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),q.onBeforeRender(_,W,K,Q,E,Ee),q.transparent===!0&&q.side===mn&&q.forceSinglePass===!1?(q.side=jt,q.needsUpdate=!0,_.renderBufferDirect(K,W,Q,q,E,Ee),q.side=jn,q.needsUpdate=!0,_.renderBufferDirect(K,W,Q,q,E,Ee),q.side=mn):_.renderBufferDirect(K,W,Q,q,E,Ee),E.onAfterRender(_,W,K,Q,q,Ee)}function Pt(E,W,K){W.isScene!==!0&&(W=Ge);const Q=ue.get(E),q=p.state.lights,Ee=p.state.shadowsArray,Ne=q.state.version,ke=be.getParameters(E,q.state,Ee,W,K),Be=be.getProgramCacheKey(ke);let $e=Q.programs;Q.environment=E.isMeshStandardMaterial?W.environment:null,Q.fog=W.fog,Q.envMap=(E.isMeshStandardMaterial?H:x).get(E.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&E.envMap===null?W.environmentRotation:E.envMapRotation,$e===void 0&&(E.addEventListener("dispose",Xe),$e=new Map,Q.programs=$e);let Je=$e.get(Be);if(Je!==void 0){if(Q.currentProgram===Je&&Q.lightsStateVersion===Ne)return li(E,ke),Je}else ke.uniforms=be.getUniforms(E),E.onBeforeCompile(ke,_),Je=be.acquireProgram(ke,Be),$e.set(Be,Je),Q.uniforms=ke.uniforms;const He=Q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(He.clippingPlanes=pe.uniform),li(E,ke),Q.needsLights=qn(E),Q.lightsStateVersion=Ne,Q.needsLights&&(He.ambientLightColor.value=q.state.ambient,He.lightProbe.value=q.state.probe,He.directionalLights.value=q.state.directional,He.directionalLightShadows.value=q.state.directionalShadow,He.spotLights.value=q.state.spot,He.spotLightShadows.value=q.state.spotShadow,He.rectAreaLights.value=q.state.rectArea,He.ltc_1.value=q.state.rectAreaLTC1,He.ltc_2.value=q.state.rectAreaLTC2,He.pointLights.value=q.state.point,He.pointLightShadows.value=q.state.pointShadow,He.hemisphereLights.value=q.state.hemi,He.directionalShadowMap.value=q.state.directionalShadowMap,He.directionalShadowMatrix.value=q.state.directionalShadowMatrix,He.spotShadowMap.value=q.state.spotShadowMap,He.spotLightMatrix.value=q.state.spotLightMatrix,He.spotLightMap.value=q.state.spotLightMap,He.pointShadowMap.value=q.state.pointShadowMap,He.pointShadowMatrix.value=q.state.pointShadowMatrix),Q.currentProgram=Je,Q.uniformsList=null,Je}function $t(E){if(E.uniformsList===null){const W=E.currentProgram.getUniforms();E.uniformsList=Ir.seqWithValue(W.seq,E.uniforms)}return E.uniformsList}function li(E,W){const K=ue.get(E);K.outputColorSpace=W.outputColorSpace,K.batching=W.batching,K.batchingColor=W.batchingColor,K.instancing=W.instancing,K.instancingColor=W.instancingColor,K.instancingMorph=W.instancingMorph,K.skinning=W.skinning,K.morphTargets=W.morphTargets,K.morphNormals=W.morphNormals,K.morphColors=W.morphColors,K.morphTargetsCount=W.morphTargetsCount,K.numClippingPlanes=W.numClippingPlanes,K.numIntersection=W.numClipIntersection,K.vertexAlphas=W.vertexAlphas,K.vertexTangents=W.vertexTangents,K.toneMapping=W.toneMapping}function Wn(E,W,K,Q,q){W.isScene!==!0&&(W=Ge),w.resetTextureUnits();const Ee=W.fog,Ne=Q.isMeshStandardMaterial?W.environment:null,ke=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Wi,Be=(Q.isMeshStandardMaterial?H:x).get(Q.envMap||Ne),$e=Q.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Je=!!K.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),He=!!K.morphAttributes.position,at=!!K.morphAttributes.normal,xt=!!K.morphAttributes.color;let bt=Kn;Q.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(bt=_.toneMapping);const tn=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,lt=tn!==void 0?tn.length:0,Ve=ue.get(Q),Yn=p.state.lights;if(Y===!0&&(he===!0||E!==y)){const pn=E===y&&Q.id===S;pe.setState(Q,E,pn)}let ht=!1;Q.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==Yn.state.version||Ve.outputColorSpace!==ke||q.isBatchedMesh&&Ve.batching===!1||!q.isBatchedMesh&&Ve.batching===!0||q.isBatchedMesh&&Ve.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Ve.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Ve.instancing===!1||!q.isInstancedMesh&&Ve.instancing===!0||q.isSkinnedMesh&&Ve.skinning===!1||!q.isSkinnedMesh&&Ve.skinning===!0||q.isInstancedMesh&&Ve.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ve.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ve.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ve.instancingMorph===!1&&q.morphTexture!==null||Ve.envMap!==Be||Q.fog===!0&&Ve.fog!==Ee||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==pe.numPlanes||Ve.numIntersection!==pe.numIntersection)||Ve.vertexAlphas!==$e||Ve.vertexTangents!==Je||Ve.morphTargets!==He||Ve.morphNormals!==at||Ve.morphColors!==xt||Ve.toneMapping!==bt||Ve.morphTargetsCount!==lt)&&(ht=!0):(ht=!0,Ve.__version=Q.version);let bn=Ve.currentProgram;ht===!0&&(bn=Pt(Q,W,q));let xs=!1,ln=!1,Js=!1;const Mt=bn.getUniforms(),Ln=Ve.uniforms;if(ne.useProgram(bn.program)&&(xs=!0,ln=!0,Js=!0),Q.id!==S&&(S=Q.id,ln=!0),xs||y!==E){ne.buffers.depth.getReversed()?(ae.copy(E.projectionMatrix),ku(ae),Bu(ae),Mt.setValue(A,"projectionMatrix",ae)):Mt.setValue(A,"projectionMatrix",E.projectionMatrix),Mt.setValue(A,"viewMatrix",E.matrixWorldInverse);const hi=Mt.map.cameraPosition;hi!==void 0&&hi.setValue(A,Te.setFromMatrixPosition(E.matrixWorld)),Z.logarithmicDepthBuffer&&Mt.setValue(A,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Mt.setValue(A,"isOrthographic",E.isOrthographicCamera===!0),y!==E&&(y=E,ln=!0,Js=!0)}if(q.isSkinnedMesh){Mt.setOptional(A,q,"bindMatrix"),Mt.setOptional(A,q,"bindMatrixInverse");const pn=q.skeleton;pn&&(pn.boneTexture===null&&pn.computeBoneTexture(),Mt.setValue(A,"boneTexture",pn.boneTexture,w))}q.isBatchedMesh&&(Mt.setOptional(A,q,"batchingTexture"),Mt.setValue(A,"batchingTexture",q._matricesTexture,w),Mt.setOptional(A,q,"batchingIdTexture"),Mt.setValue(A,"batchingIdTexture",q._indirectTexture,w),Mt.setOptional(A,q,"batchingColorTexture"),q._colorsTexture!==null&&Mt.setValue(A,"batchingColorTexture",q._colorsTexture,w));const Qs=K.morphAttributes;if((Qs.position!==void 0||Qs.normal!==void 0||Qs.color!==void 0)&&Ae.update(q,K,bn),(ln||Ve.receiveShadow!==q.receiveShadow)&&(Ve.receiveShadow=q.receiveShadow,Mt.setValue(A,"receiveShadow",q.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(Ln.envMap.value=Be,Ln.flipEnvMap.value=Be.isCubeTexture&&Be.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&W.environment!==null&&(Ln.envMapIntensity.value=W.environmentIntensity),ln&&(Mt.setValue(A,"toneMappingExposure",_.toneMappingExposure),Ve.needsLights&&Xn(Ln,Js),Ee&&Q.fog===!0&&me.refreshFogUniforms(Ln,Ee),me.refreshMaterialUniforms(Ln,Q,B,j,p.state.transmissionRenderTarget[E.id]),Ir.upload(A,$t(Ve),Ln,w)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Ir.upload(A,$t(Ve),Ln,w),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Mt.setValue(A,"center",q.center),Mt.setValue(A,"modelViewMatrix",q.modelViewMatrix),Mt.setValue(A,"normalMatrix",q.normalMatrix),Mt.setValue(A,"modelMatrix",q.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){const pn=Q.uniformsGroups;for(let hi=0,ui=pn.length;hi<ui;hi++){const vh=pn[hi];k.update(vh,bn),k.bind(vh,bn)}}return bn}function Xn(E,W){E.ambientLightColor.needsUpdate=W,E.lightProbe.needsUpdate=W,E.directionalLights.needsUpdate=W,E.directionalLightShadows.needsUpdate=W,E.pointLights.needsUpdate=W,E.pointLightShadows.needsUpdate=W,E.spotLights.needsUpdate=W,E.spotLightShadows.needsUpdate=W,E.rectAreaLights.needsUpdate=W,E.hemisphereLights.needsUpdate=W}function qn(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(E,W,K){ue.get(E.texture).__webglTexture=W,ue.get(E.depthTexture).__webglTexture=K;const Q=ue.get(E);Q.__hasExternalTextures=!0,Q.__autoAllocateDepthBuffer=K===void 0,Q.__autoAllocateDepthBuffer||N.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,W){const K=ue.get(E);K.__webglFramebuffer=W,K.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(E,W=0,K=0){I=E,T=W,C=K;let Q=!0,q=null,Ee=!1,Ne=!1;if(E){const Be=ue.get(E);if(Be.__useDefaultFramebuffer!==void 0)ne.bindFramebuffer(A.FRAMEBUFFER,null),Q=!1;else if(Be.__webglFramebuffer===void 0)w.setupRenderTarget(E);else if(Be.__hasExternalTextures)w.rebindTextures(E,ue.get(E.texture).__webglTexture,ue.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const He=E.depthTexture;if(Be.__boundDepthTexture!==He){if(He!==null&&ue.has(He)&&(E.width!==He.image.width||E.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(E)}}const $e=E.texture;($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)&&(Ne=!0);const Je=ue.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Je[W])?q=Je[W][K]:q=Je[W],Ee=!0):E.samples>0&&w.useMultisampledRTT(E)===!1?q=ue.get(E).__webglMultisampledFramebuffer:Array.isArray(Je)?q=Je[K]:q=Je,P.copy(E.viewport),G.copy(E.scissor),V=E.scissorTest}else P.copy(ee).multiplyScalar(B).floor(),G.copy(de).multiplyScalar(B).floor(),V=le;if(ne.bindFramebuffer(A.FRAMEBUFFER,q)&&Q&&ne.drawBuffers(E,q),ne.viewport(P),ne.scissor(G),ne.setScissorTest(V),Ee){const Be=ue.get(E.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+W,Be.__webglTexture,K)}else if(Ne){const Be=ue.get(E.texture),$e=W||0;A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,Be.__webglTexture,K||0,$e)}S=-1},this.readRenderTargetPixels=function(E,W,K,Q,q,Ee,Ne){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=ue.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ne!==void 0&&(ke=ke[Ne]),ke){ne.bindFramebuffer(A.FRAMEBUFFER,ke);try{const Be=E.texture,$e=Be.format,Je=Be.type;if(!Z.textureFormatReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Z.textureTypeReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=E.width-Q&&K>=0&&K<=E.height-q&&A.readPixels(W,K,Q,q,Oe.convert($e),Oe.convert(Je),Ee)}finally{const Be=I!==null?ue.get(I).__webglFramebuffer:null;ne.bindFramebuffer(A.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(E,W,K,Q,q,Ee,Ne){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=ue.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ne!==void 0&&(ke=ke[Ne]),ke){const Be=E.texture,$e=Be.format,Je=Be.type;if(!Z.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Z.textureTypeReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=E.width-Q&&K>=0&&K<=E.height-q){ne.bindFramebuffer(A.FRAMEBUFFER,ke);const He=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,He),A.bufferData(A.PIXEL_PACK_BUFFER,Ee.byteLength,A.STREAM_READ),A.readPixels(W,K,Q,q,Oe.convert($e),Oe.convert(Je),0);const at=I!==null?ue.get(I).__webglFramebuffer:null;ne.bindFramebuffer(A.FRAMEBUFFER,at);const xt=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await zu(A,xt,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,He),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,Ee),A.deleteBuffer(He),A.deleteSync(xt),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,W=null,K=0){E.isTexture!==!0&&(ws("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,E=arguments[1]);const Q=Math.pow(2,-K),q=Math.floor(E.image.width*Q),Ee=Math.floor(E.image.height*Q),Ne=W!==null?W.x:0,ke=W!==null?W.y:0;w.setTexture2D(E,0),A.copyTexSubImage2D(A.TEXTURE_2D,K,0,0,Ne,ke,q,Ee),ne.unbindTexture()},this.copyTextureToTexture=function(E,W,K=null,Q=null,q=0){E.isTexture!==!0&&(ws("WebGLRenderer: copyTextureToTexture function signature has changed."),Q=arguments[0]||null,E=arguments[1],W=arguments[2],q=arguments[3]||0,K=null);let Ee,Ne,ke,Be,$e,Je,He,at,xt;const bt=E.isCompressedTexture?E.mipmaps[q]:E.image;K!==null?(Ee=K.max.x-K.min.x,Ne=K.max.y-K.min.y,ke=K.isBox3?K.max.z-K.min.z:1,Be=K.min.x,$e=K.min.y,Je=K.isBox3?K.min.z:0):(Ee=bt.width,Ne=bt.height,ke=bt.depth||1,Be=0,$e=0,Je=0),Q!==null?(He=Q.x,at=Q.y,xt=Q.z):(He=0,at=0,xt=0);const tn=Oe.convert(W.format),lt=Oe.convert(W.type);let Ve;W.isData3DTexture?(w.setTexture3D(W,0),Ve=A.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(w.setTexture2DArray(W,0),Ve=A.TEXTURE_2D_ARRAY):(w.setTexture2D(W,0),Ve=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,W.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,W.unpackAlignment);const Yn=A.getParameter(A.UNPACK_ROW_LENGTH),ht=A.getParameter(A.UNPACK_IMAGE_HEIGHT),bn=A.getParameter(A.UNPACK_SKIP_PIXELS),xs=A.getParameter(A.UNPACK_SKIP_ROWS),ln=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,bt.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,bt.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Be),A.pixelStorei(A.UNPACK_SKIP_ROWS,$e),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Je);const Js=E.isDataArrayTexture||E.isData3DTexture,Mt=W.isDataArrayTexture||W.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const Ln=ue.get(E),Qs=ue.get(W),pn=ue.get(Ln.__renderTarget),hi=ue.get(Qs.__renderTarget);ne.bindFramebuffer(A.READ_FRAMEBUFFER,pn.__webglFramebuffer),ne.bindFramebuffer(A.DRAW_FRAMEBUFFER,hi.__webglFramebuffer);for(let ui=0;ui<ke;ui++)Js&&A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,ue.get(E).__webglTexture,q,Je+ui),E.isDepthTexture?(Mt&&A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,ue.get(W).__webglTexture,q,xt+ui),A.blitFramebuffer(Be,$e,Ee,Ne,He,at,Ee,Ne,A.DEPTH_BUFFER_BIT,A.NEAREST)):Mt?A.copyTexSubImage3D(Ve,q,He,at,xt+ui,Be,$e,Ee,Ne):A.copyTexSubImage2D(Ve,q,He,at,xt+ui,Be,$e,Ee,Ne);ne.bindFramebuffer(A.READ_FRAMEBUFFER,null),ne.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else Mt?E.isDataTexture||E.isData3DTexture?A.texSubImage3D(Ve,q,He,at,xt,Ee,Ne,ke,tn,lt,bt.data):W.isCompressedArrayTexture?A.compressedTexSubImage3D(Ve,q,He,at,xt,Ee,Ne,ke,tn,bt.data):A.texSubImage3D(Ve,q,He,at,xt,Ee,Ne,ke,tn,lt,bt):E.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,q,He,at,Ee,Ne,tn,lt,bt.data):E.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,q,He,at,bt.width,bt.height,tn,bt.data):A.texSubImage2D(A.TEXTURE_2D,q,He,at,Ee,Ne,tn,lt,bt);A.pixelStorei(A.UNPACK_ROW_LENGTH,Yn),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,ht),A.pixelStorei(A.UNPACK_SKIP_PIXELS,bn),A.pixelStorei(A.UNPACK_SKIP_ROWS,xs),A.pixelStorei(A.UNPACK_SKIP_IMAGES,ln),q===0&&W.generateMipmaps&&A.generateMipmap(Ve),ne.unbindTexture()},this.copyTextureToTexture3D=function(E,W,K=null,Q=null,q=0){return E.isTexture!==!0&&(ws("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,Q=arguments[1]||null,E=arguments[2],W=arguments[3],q=arguments[4]||0),ws('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,W,K,Q,q)},this.initRenderTarget=function(E){ue.get(E).__webglFramebuffer===void 0&&w.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?w.setTextureCube(E,0):E.isData3DTexture?w.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?w.setTexture2DArray(E,0):w.setTexture2D(E,0),ne.unbindTexture()},this.resetState=function(){T=0,C=0,I=null,ne.reset(),ze.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}}class Ra{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new qe(e),this.near=t,this.far=n}clone(){return new Ra(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Ul extends gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class g0{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=jo,this.updateRanges=[],this.version=0,this.uuid=En()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=En()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=En()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Kt=new R;class Dr{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=_n(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ut(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=_n(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=_n(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=_n(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=_n(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),s=ut(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),s=ut(s,this.array),r=ut(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new rn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Dr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Nl extends Mi{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let us;const Is=new R,ds=new R,ps=new R,fs=new ge,Ls=new ge,Fl=new tt,Ur=new R,Ds=new R,Nr=new R,Ol=new ge,Pa=new ge,zl=new ge;class _0 extends gt{constructor(e=new Nl){if(super(),this.isSprite=!0,this.type="Sprite",us===void 0){us=new Ut;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new g0(t,5);us.setIndex([0,1,2,0,2,3]),us.setAttribute("position",new Dr(n,3,0,!1)),us.setAttribute("uv",new Dr(n,2,3,!1))}this.geometry=us,this.material=e,this.center=new ge(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ds.setFromMatrixScale(this.matrixWorld),Fl.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ps.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ds.multiplyScalar(-ps.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Fr(Ur.set(-.5,-.5,0),ps,o,ds,s,r),Fr(Ds.set(.5,-.5,0),ps,o,ds,s,r),Fr(Nr.set(.5,.5,0),ps,o,ds,s,r),Ol.set(0,0),Pa.set(1,0),zl.set(1,1);let a=e.ray.intersectTriangle(Ur,Ds,Nr,!1,Is);if(a===null&&(Fr(Ds.set(-.5,.5,0),ps,o,ds,s,r),Pa.set(0,1),a=e.ray.intersectTriangle(Ur,Nr,Ds,!1,Is),a===null))return;const c=e.ray.origin.distanceTo(Is);c<e.near||c>e.far||t.push({distance:c,point:Is.clone(),uv:un.getInterpolation(Is,Ur,Ds,Nr,Ol,Pa,zl,new ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Fr(i,e,t,n,s,r){fs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Ls.x=r*fs.x-s*fs.y,Ls.y=s*fs.x+r*fs.y):Ls.copy(fs),i.copy(e),i.x+=Ls.x,i.y+=Ls.y,i.applyMatrix4(Fl)}class v0 extends Wt{constructor(e=null,t=1,n=1,s,r,o,a,c,l=nn,h=nn,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class kl extends rn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ms=new tt,Bl=new tt,Or=[],Hl=new xi,x0=new tt,Us=new re,Ns=new Ji;class y0 extends re{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new kl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,x0)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new xi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ms),Hl.copy(e.boundingBox).applyMatrix4(ms),this.boundingBox.union(Hl)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ji),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ms),Ns.copy(e.boundingSphere).applyMatrix4(ms),this.boundingSphere.union(Ns)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Us.geometry=this.geometry,Us.material=this.material,Us.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ns.copy(this.boundingSphere),Ns.applyMatrix4(n),e.ray.intersectsSphere(Ns)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ms),Bl.multiplyMatrices(n,ms),Us.matrixWorld=Bl,Us.raycast(e,Or);for(let o=0,a=Or.length;o<a;o++){const c=Or[o];c.instanceId=r,c.object=this,t.push(c)}Or.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new kl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new v0(new Float32Array(s*this.count),s,this.count,xo,wn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Vl extends Mi{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Gl=new tt,Ia=new mr,zr=new Ji,kr=new R;class b0 extends gt{constructor(e=new Ut,t=new Vl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zr.copy(n.boundingSphere),zr.applyMatrix4(s),zr.radius+=r,e.ray.intersectsSphere(zr)===!1)return;Gl.copy(s).invert(),Ia.copy(e.ray).applyMatrix4(Gl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){const d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,v=f;g<v;g++){const m=l.getX(g);kr.fromBufferAttribute(u,m),Wl(kr,m,c,s,e,t,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,v=f;g<v;g++)kr.fromBufferAttribute(u,g),Wl(kr,g,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Wl(i,e,t,n,s,r,o){const a=Ia.distanceSqToPoint(i);if(a<t){const c=new R;Ia.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Fs extends Wt{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Cn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new ge:new R);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new R,s=[],r=[],o=[],a=new R,c=new tt;for(let f=0;f<=e;f++){const g=f/e;s[f]=this.getTangentAt(g,new R)}r[0]=new R,o[0]=new R;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(It(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(It(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class La extends Cn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ge){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class M0 extends La{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Da(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return i+e*r+t*o+n*a}}}const Br=new R,Ua=new Da,Na=new Da,Fa=new Da;class Ri extends Cn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new R){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Br.subVectors(s[0],s[1]).add(s[0]),l=Br);const u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Br.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Br),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Ua.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,v,m),Na.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,v,m),Fa.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Ua.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Na.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Fa.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Ua.calc(c),Na.calc(c),Fa.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new R().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Xl(i,e,t,n,s){const r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function S0(i,e){const t=1-i;return t*t*e}function w0(i,e){return 2*(1-i)*i*e}function E0(i,e){return i*i*e}function Os(i,e,t,n){return S0(i,e)+w0(i,t)+E0(i,n)}function T0(i,e){const t=1-i;return t*t*t*e}function A0(i,e){const t=1-i;return 3*t*t*i*e}function C0(i,e){return 3*(1-i)*i*i*e}function R0(i,e){return i*i*i*e}function zs(i,e,t,n,s){return T0(i,e)+A0(i,t)+C0(i,n)+R0(i,s)}class ql extends Cn{constructor(e=new ge,t=new ge,n=new ge,s=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ge){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(zs(e,s.x,r.x,o.x,a.x),zs(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class P0 extends Cn{constructor(e=new R,t=new R,n=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new R){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(zs(e,s.x,r.x,o.x,a.x),zs(e,s.y,r.y,o.y,a.y),zs(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Yl extends Cn{constructor(e=new ge,t=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ge){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class I0 extends Cn{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class $l extends Cn{constructor(e=new ge,t=new ge,n=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ge){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Os(e,s.x,r.x,o.x),Os(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class jl extends Cn{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Os(e,s.x,r.x,o.x),Os(e,s.y,r.y,o.y),Os(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Zl extends Cn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ge){const n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Xl(a,c.x,l.x,h.x,u.x),Xl(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new ge().fromArray(s))}return this}}var Hr=Object.freeze({__proto__:null,ArcCurve:M0,CatmullRomCurve3:Ri,CubicBezierCurve:ql,CubicBezierCurve3:P0,EllipseCurve:La,LineCurve:Yl,LineCurve3:I0,QuadraticBezierCurve:$l,QuadraticBezierCurve3:jl,SplineCurve:Zl});class L0 extends Cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Hr[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new Hr[s.type]().fromJSON(s))}return this}}class Oa extends L0{constructor(e){super(),this.type="Path",this.currentPoint=new ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Yl(this.currentPoint.clone(),new ge(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new $l(this.currentPoint.clone(),new ge(e,t),new ge(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){const a=new ql(this.currentPoint.clone(),new ge(e,t),new ge(n,s),new ge(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Zl(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){const l=new La(e,t,n,s,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Pi extends Ut{constructor(e=[new ge(0,-.5),new ge(.5,0),new ge(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=It(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/t,u=new R,d=new ge,f=new R,g=new R,v=new R;let m=0,p=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),c.push(f.x,f.y,f.z),v.copy(g)}for(let M=0;M<=t;M++){const b=n+M*h*s,_=Math.sin(b),D=Math.cos(b);for(let T=0;T<=e.length-1;T++){u.x=e[T].x*_,u.y=e[T].y,u.z=e[T].x*D,o.push(u.x,u.y,u.z),d.x=M/t,d.y=T/(e.length-1),a.push(d.x,d.y);const C=c[3*T+0]*_,I=c[3*T+1],S=c[3*T+0]*D;l.push(C,I,S)}}for(let M=0;M<t;M++)for(let b=0;b<e.length-1;b++){const _=b+M*e.length,D=_,T=_+e.length,C=_+e.length+1,I=_+1;r.push(D,T,I),r.push(C,I,T)}this.setIndex(r),this.setAttribute("position",new rt(o,3)),this.setAttribute("uv",new rt(a,2)),this.setAttribute("normal",new rt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pi(e.points,e.segments,e.phiStart,e.phiLength)}}class Vr extends Pi{constructor(e=1,t=1,n=4,s=8){const r=new Oa;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new Vr(e.radius,e.length,e.capSegments,e.radialSegments)}}class za extends Ut{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],c=[],l=new R,h=new ge;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const f=n+u/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new rt(o,3)),this.setAttribute("normal",new rt(a,3)),this.setAttribute("uv",new rt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new za(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class St extends Ut{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let g=0;const v=[],m=n/2;let p=0;M(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new rt(u,3)),this.setAttribute("normal",new rt(d,3)),this.setAttribute("uv",new rt(f,2));function M(){const _=new R,D=new R;let T=0;const C=(t-e)/n;for(let I=0;I<=r;I++){const S=[],y=I/r,P=y*(t-e)+e;for(let G=0;G<=s;G++){const V=G/s,U=V*c+a,X=Math.sin(U),O=Math.cos(U);D.x=P*X,D.y=-y*n+m,D.z=P*O,u.push(D.x,D.y,D.z),_.set(X,C,O).normalize(),d.push(_.x,_.y,_.z),f.push(V,1-y),S.push(g++)}v.push(S)}for(let I=0;I<s;I++)for(let S=0;S<r;S++){const y=v[S][I],P=v[S+1][I],G=v[S+1][I+1],V=v[S][I+1];(e>0||S!==0)&&(h.push(y,P,V),T+=3),(t>0||S!==r-1)&&(h.push(P,G,V),T+=3)}l.addGroup(p,T,0),p+=T}function b(_){const D=g,T=new ge,C=new R;let I=0;const S=_===!0?e:t,y=_===!0?1:-1;for(let G=1;G<=s;G++)u.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),g++;const P=g;for(let G=0;G<=s;G++){const U=G/s*c+a,X=Math.cos(U),O=Math.sin(U);C.x=S*O,C.y=m*y,C.z=S*X,u.push(C.x,C.y,C.z),d.push(0,y,0),T.x=X*.5+.5,T.y=O*.5*y+.5,f.push(T.x,T.y),g++}for(let G=0;G<s;G++){const V=D+G,U=P+G;_===!0?h.push(U,U+1,V):h.push(U+1,U,V),I+=3}l.addGroup(p,I,_===!0?1:2),p+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new St(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ks extends St{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new ks(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ka extends Ut{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new rt(r,3)),this.setAttribute("normal",new rt(r.slice(),3)),this.setAttribute("uv",new rt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const b=new R,_=new R,D=new R;for(let T=0;T<t.length;T+=3)f(t[T+0],b),f(t[T+1],_),f(t[T+2],D),c(b,_,D,M)}function c(M,b,_,D){const T=D+1,C=[];for(let I=0;I<=T;I++){C[I]=[];const S=M.clone().lerp(_,I/T),y=b.clone().lerp(_,I/T),P=T-I;for(let G=0;G<=P;G++)G===0&&I===T?C[I][G]=S:C[I][G]=S.clone().lerp(y,G/P)}for(let I=0;I<T;I++)for(let S=0;S<2*(T-I)-1;S++){const y=Math.floor(S/2);S%2===0?(d(C[I][y+1]),d(C[I+1][y]),d(C[I][y])):(d(C[I][y+1]),d(C[I+1][y+1]),d(C[I+1][y]))}}function l(M){const b=new R;for(let _=0;_<r.length;_+=3)b.x=r[_+0],b.y=r[_+1],b.z=r[_+2],b.normalize().multiplyScalar(M),r[_+0]=b.x,r[_+1]=b.y,r[_+2]=b.z}function h(){const M=new R;for(let b=0;b<r.length;b+=3){M.x=r[b+0],M.y=r[b+1],M.z=r[b+2];const _=m(M)/2/Math.PI+.5,D=p(M)/Math.PI+.5;o.push(_,1-D)}g(),u()}function u(){for(let M=0;M<o.length;M+=6){const b=o[M+0],_=o[M+2],D=o[M+4],T=Math.max(b,_,D),C=Math.min(b,_,D);T>.9&&C<.1&&(b<.2&&(o[M+0]+=1),_<.2&&(o[M+2]+=1),D<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function f(M,b){const _=M*3;b.x=e[_+0],b.y=e[_+1],b.z=e[_+2]}function g(){const M=new R,b=new R,_=new R,D=new R,T=new ge,C=new ge,I=new ge;for(let S=0,y=0;S<r.length;S+=9,y+=6){M.set(r[S+0],r[S+1],r[S+2]),b.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),T.set(o[y+0],o[y+1]),C.set(o[y+2],o[y+3]),I.set(o[y+4],o[y+5]),D.copy(M).add(b).add(_).divideScalar(3);const P=m(D);v(T,y+0,M,P),v(C,y+2,b,P),v(I,y+4,_,P)}}function v(M,b,_,D){D<0&&M.x===1&&(o[b]=M.x-1),_.x===0&&_.z===0&&(o[b]=D/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ka(e.vertices,e.indices,e.radius,e.details)}}class Rn extends Oa{constructor(e){super(e),this.uuid=En(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new Oa().fromJSON(s))}return this}}const D0={triangulate:function(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=Kl(i,0,s,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,d,f;if(n&&(r=z0(i,e,r,t)),i.length>80*t){a=l=i[0],c=h=i[1];for(let g=t;g<s;g+=t)u=i[g],d=i[g+1],u<a&&(a=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);f=Math.max(l-a,h-c),f=f!==0?32767/f:0}return Bs(r,o,t,a,c,f,0),o}};function Kl(i,e,t,n,s){let r,o;if(s===j0(i,e,t,n)>0)for(r=e;r<t;r+=n)o=eh(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=eh(r,i[r],i[r+1],o);return o&&Gr(o,o.next)&&(Vs(o),o=o.next),o}function Ii(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Gr(t,t.next)||Ct(t.prev,t,t.next)===0)){if(Vs(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Bs(i,e,t,n,s,r,o){if(!i)return;!o&&r&&G0(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?N0(i,n,s,r):U0(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),Vs(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=F0(Ii(i),e,t),Bs(i,e,t,n,s,r,2)):o===2&&O0(i,e,t,n,s,r):Bs(Ii(i),e,t,n,s,r,1);break}}}function U0(i){const e=i.prev,t=i,n=i.next;if(Ct(e,t,n)>=0)return!1;const s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,d=s>r?s>o?s:o:r>o?r:o,f=a>c?a>l?a:l:c>l?c:l;let g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&gs(s,a,r,c,o,l,g.x,g.y)&&Ct(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function N0(i,e,t,n){const s=i.prev,r=i,o=i.next;if(Ct(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,f=a<c?a<l?a:l:c<l?c:l,g=h<u?h<d?h:d:u<d?u:d,v=a>c?a>l?a:l:c>l?c:l,m=h>u?h>d?h:d:u>d?u:d,p=Ba(f,g,e,t,n),M=Ba(v,m,e,t,n);let b=i.prevZ,_=i.nextZ;for(;b&&b.z>=p&&_&&_.z<=M;){if(b.x>=f&&b.x<=v&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&gs(a,h,c,u,l,d,b.x,b.y)&&Ct(b.prev,b,b.next)>=0||(b=b.prevZ,_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&gs(a,h,c,u,l,d,_.x,_.y)&&Ct(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;b&&b.z>=p;){if(b.x>=f&&b.x<=v&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&gs(a,h,c,u,l,d,b.x,b.y)&&Ct(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;_&&_.z<=M;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&gs(a,h,c,u,l,d,_.x,_.y)&&Ct(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function F0(i,e,t){let n=i;do{const s=n.prev,r=n.next.next;!Gr(s,r)&&Jl(s,n,n.next,r)&&Hs(s,r)&&Hs(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Vs(n),Vs(n.next),n=i=r),n=n.next}while(n!==i);return Ii(n)}function O0(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&q0(o,a)){let c=Ql(o,a);o=Ii(o,o.next),c=Ii(c,c.next),Bs(o,e,t,n,s,r,0),Bs(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function z0(i,e,t,n){const s=[];let r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=Kl(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(X0(l));for(s.sort(k0),r=0;r<s.length;r++)t=B0(s[r],t);return t}function k0(i,e){return i.x-e.x}function B0(i,e){const t=H0(i,e);if(!t)return e;const n=Ql(t,i);return Ii(n,n.next),Ii(t,t.next)}function H0(i,e){let t=e,n=-1/0,s;const r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;const a=s,c=s.x,l=s.y;let h=1/0,u;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&gs(o<l?r:n,o,c,l,o<l?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),Hs(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&V0(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function V0(i,e){return Ct(i.prev,i,e.prev)<0&&Ct(e.next,i,i.next)<0}function G0(i,e,t,n){let s=i;do s.z===0&&(s.z=Ba(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,W0(s)}function W0(i){let e,t,n,s,r,o,a,c,l=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,l*=2}while(o>1);return i}function Ba(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function X0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function gs(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function q0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Y0(i,e)&&(Hs(i,e)&&Hs(e,i)&&$0(i,e)&&(Ct(i.prev,i,e.prev)||Ct(i,e.prev,e))||Gr(i,e)&&Ct(i.prev,i,i.next)>0&&Ct(e.prev,e,e.next)>0)}function Ct(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Gr(i,e){return i.x===e.x&&i.y===e.y}function Jl(i,e,t,n){const s=Xr(Ct(i,e,t)),r=Xr(Ct(i,e,n)),o=Xr(Ct(t,n,i)),a=Xr(Ct(t,n,e));return!!(s!==r&&o!==a||s===0&&Wr(i,t,e)||r===0&&Wr(i,n,e)||o===0&&Wr(t,i,n)||a===0&&Wr(t,e,n))}function Wr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Xr(i){return i>0?1:i<0?-1:0}function Y0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Jl(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Hs(i,e){return Ct(i.prev,i,i.next)<0?Ct(i,e,i.next)>=0&&Ct(i,i.prev,e)>=0:Ct(i,e,i.prev)<0||Ct(i,i.next,e)<0}function $0(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Ql(i,e){const t=new Ha(i.i,i.x,i.y),n=new Ha(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function eh(i,e,t,n){const s=new Ha(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Vs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ha(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function j0(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class ri{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return ri.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];th(e),nh(n,e);let o=e.length;t.forEach(th);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,nh(n,t[c]);const a=D0.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function th(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function nh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class oi extends Ut{constructor(e=new Rn([new ge(.5,.5),new ge(-.5,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){const l=e[a];o(l)}this.setAttribute("position",new rt(s,3)),this.setAttribute("uv",new rt(r,2)),this.computeVertexNormals();function o(a){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:Z0;let b,_=!1,D,T,C,I;p&&(b=p.getSpacedPoints(h),_=!0,d=!1,D=p.computeFrenetFrames(h,!1),T=new R,C=new R,I=new R),d||(m=0,f=0,g=0,v=0);const S=a.extractPoints(l);let y=S.shape;const P=S.holes;if(!ri.isClockWise(y)){y=y.reverse();for(let $=0,te=P.length;$<te;$++){const A=P[$];ri.isClockWise(A)&&(P[$]=A.reverse())}}const V=ri.triangulateShape(y,P),U=y;for(let $=0,te=P.length;$<te;$++){const A=P[$];y=y.concat(A)}function X($,te,A){return te||console.error("THREE.ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(te,A)}const O=y.length,j=V.length;function B($,te,A){let ve,N,Z;const ne=$.x-te.x,oe=$.y-te.y,ue=A.x-$.x,w=A.y-$.y,x=ne*ne+oe*oe,H=ne*w-oe*ue;if(Math.abs(H)>Number.EPSILON){const J=Math.sqrt(x),ce=Math.sqrt(ue*ue+w*w),ie=te.x-oe/J,be=te.y+ne/J,me=A.x-w/ce,xe=A.y+ue/ce,Ue=((me-ie)*w-(xe-be)*ue)/(ne*w-oe*ue);ve=ie+ne*Ue-$.x,N=be+oe*Ue-$.y;const pe=ve*ve+N*N;if(pe<=2)return new ge(ve,N);Z=Math.sqrt(pe/2)}else{let J=!1;ne>Number.EPSILON?ue>Number.EPSILON&&(J=!0):ne<-Number.EPSILON?ue<-Number.EPSILON&&(J=!0):Math.sign(oe)===Math.sign(w)&&(J=!0),J?(ve=-oe,N=ne,Z=Math.sqrt(x)):(ve=ne,N=oe,Z=Math.sqrt(x/2))}return new ge(ve/Z,N/Z)}const z=[];for(let $=0,te=U.length,A=te-1,ve=$+1;$<te;$++,A++,ve++)A===te&&(A=0),ve===te&&(ve=0),z[$]=B(U[$],U[A],U[ve]);const F=[];let ee,de=z.concat();for(let $=0,te=P.length;$<te;$++){const A=P[$];ee=[];for(let ve=0,N=A.length,Z=N-1,ne=ve+1;ve<N;ve++,Z++,ne++)Z===N&&(Z=0),ne===N&&(ne=0),ee[ve]=B(A[ve],A[Z],A[ne]);F.push(ee),de=de.concat(ee)}for(let $=0;$<m;$++){const te=$/m,A=f*Math.cos(te*Math.PI/2),ve=g*Math.sin(te*Math.PI/2)+v;for(let N=0,Z=U.length;N<Z;N++){const ne=X(U[N],z[N],ve);ae(ne.x,ne.y,-A)}for(let N=0,Z=P.length;N<Z;N++){const ne=P[N];ee=F[N];for(let oe=0,ue=ne.length;oe<ue;oe++){const w=X(ne[oe],ee[oe],ve);ae(w.x,w.y,-A)}}}const le=g+v;for(let $=0;$<O;$++){const te=d?X(y[$],de[$],le):y[$];_?(C.copy(D.normals[0]).multiplyScalar(te.x),T.copy(D.binormals[0]).multiplyScalar(te.y),I.copy(b[0]).add(C).add(T),ae(I.x,I.y,I.z)):ae(te.x,te.y,0)}for(let $=1;$<=h;$++)for(let te=0;te<O;te++){const A=d?X(y[te],de[te],le):y[te];_?(C.copy(D.normals[$]).multiplyScalar(A.x),T.copy(D.binormals[$]).multiplyScalar(A.y),I.copy(b[$]).add(C).add(T),ae(I.x,I.y,I.z)):ae(A.x,A.y,u/h*$)}for(let $=m-1;$>=0;$--){const te=$/m,A=f*Math.cos(te*Math.PI/2),ve=g*Math.sin(te*Math.PI/2)+v;for(let N=0,Z=U.length;N<Z;N++){const ne=X(U[N],z[N],ve);ae(ne.x,ne.y,u+A)}for(let N=0,Z=P.length;N<Z;N++){const ne=P[N];ee=F[N];for(let oe=0,ue=ne.length;oe<ue;oe++){const w=X(ne[oe],ee[oe],ve);_?ae(w.x,w.y+b[h-1].y,b[h-1].x+A):ae(w.x,w.y,u+A)}}}L(),Y();function L(){const $=s.length/3;if(d){let te=0,A=O*te;for(let ve=0;ve<j;ve++){const N=V[ve];Ie(N[2]+A,N[1]+A,N[0]+A)}te=h+m*2,A=O*te;for(let ve=0;ve<j;ve++){const N=V[ve];Ie(N[0]+A,N[1]+A,N[2]+A)}}else{for(let te=0;te<j;te++){const A=V[te];Ie(A[2],A[1],A[0])}for(let te=0;te<j;te++){const A=V[te];Ie(A[0]+O*h,A[1]+O*h,A[2]+O*h)}}n.addGroup($,s.length/3-$,0)}function Y(){const $=s.length/3;let te=0;he(U,te),te+=U.length;for(let A=0,ve=P.length;A<ve;A++){const N=P[A];he(N,te),te+=N.length}n.addGroup($,s.length/3-$,1)}function he($,te){let A=$.length;for(;--A>=0;){const ve=A;let N=A-1;N<0&&(N=$.length-1);for(let Z=0,ne=h+m*2;Z<ne;Z++){const oe=O*Z,ue=O*(Z+1),w=te+ve+oe,x=te+N+oe,H=te+N+ue,J=te+ve+ue;Te(w,x,H,J)}}}function ae($,te,A){c.push($),c.push(te),c.push(A)}function Ie($,te,A){Le($),Le(te),Le(A);const ve=s.length/3,N=M.generateTopUV(n,s,ve-3,ve-2,ve-1);Ge(N[0]),Ge(N[1]),Ge(N[2])}function Te($,te,A,ve){Le($),Le(te),Le(ve),Le(te),Le(A),Le(ve);const N=s.length/3,Z=M.generateSideWallUV(n,s,N-6,N-3,N-2,N-1);Ge(Z[0]),Ge(Z[1]),Ge(Z[3]),Ge(Z[1]),Ge(Z[2]),Ge(Z[3])}function Le($){s.push(c[$*3+0]),s.push(c[$*3+1]),s.push(c[$*3+2])}function Ge($){r.push($.x),r.push($.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return K0(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Hr[s.type]().fromJSON(s)),new oi(n,e.options)}}const Z0={generateTopUV:function(i,e,t,n,s){const r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new ge(r,o),new ge(a,c),new ge(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){const o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],g=e[s*3+2],v=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ge(o,1-c),new ge(l,1-u),new ge(d,1-g),new ge(v,1-p)]:[new ge(a,1-c),new ge(h,1-u),new ge(f,1-g),new ge(m,1-p)]}};function K0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Va extends ka{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Va(e.radius,e.detail)}}class Ga extends Ut{constructor(e=new Rn([new ge(0,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],s=[],r=[],o=[];let a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new rt(s,3)),this.setAttribute("normal",new rt(r,3)),this.setAttribute("uv",new rt(o,2));function l(h){const u=s.length/3,d=h.extractPoints(t);let f=d.shape;const g=d.holes;ri.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){const M=g[m];ri.isClockWise(M)===!0&&(g[m]=M.reverse())}const v=ri.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){const M=g[m];f=f.concat(M)}for(let m=0,p=f.length;m<p;m++){const M=f[m];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let m=0,p=v.length;m<p;m++){const M=v[m],b=M[0]+u,_=M[1]+u,D=M[2]+u;n.push(b,_,D),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return J0(t,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const o=t[e.shapes[s]];n.push(o)}return new Ga(n,e.curveSegments)}}function J0(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}class Yt extends Ut{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new R,d=new R,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const M=[],b=p/n;let _=0;p===0&&o===0?_=.5/t:p===n&&c===Math.PI&&(_=-.5/t);for(let D=0;D<=t;D++){const T=D/t;u.x=-e*Math.cos(s+T*r)*Math.sin(o+b*a),u.y=e*Math.cos(o+b*a),u.z=e*Math.sin(s+T*r)*Math.sin(o+b*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(T+_,1-b),M.push(l++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){const b=h[p][M+1],_=h[p][M],D=h[p+1][M],T=h[p+1][M+1];(p!==0||o>0)&&f.push(b,_,T),(p!==n-1||c<Math.PI)&&f.push(_,D,T)}this.setIndex(f),this.setAttribute("position",new rt(g,3)),this.setAttribute("normal",new rt(v,3)),this.setAttribute("uv",new rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Li extends Ut{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new R,u=new R,d=new R;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const v=g/s*r,m=f/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const v=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,M=(s+1)*f+g;o.push(v,m,M),o.push(m,p,M)}this.setIndex(o),this.setAttribute("position",new rt(a,3)),this.setAttribute("normal",new rt(c,3)),this.setAttribute("uv",new rt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Li(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Gs extends Ut{constructor(e=new jl(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new R,c=new R,l=new ge;let h=new R;const u=[],d=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new rt(u,3)),this.setAttribute("normal",new rt(d,3)),this.setAttribute("uv",new rt(f,2));function v(){for(let b=0;b<t;b++)m(b);m(r===!1?t:0),M(),p()}function m(b){h=e.getPointAt(b/t,h);const _=o.normals[b],D=o.binormals[b];for(let T=0;T<=s;T++){const C=T/s*Math.PI*2,I=Math.sin(C),S=-Math.cos(C);c.x=S*_.x+I*D.x,c.y=S*_.y+I*D.y,c.z=S*_.z+I*D.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let b=1;b<=t;b++)for(let _=1;_<=s;_++){const D=(s+1)*(b-1)+(_-1),T=(s+1)*b+(_-1),C=(s+1)*b+_,I=(s+1)*(b-1)+_;g.push(D,T,I),g.push(T,C,I)}}function M(){for(let b=0;b<=t;b++)for(let _=0;_<=s;_++)l.x=b/t,l.y=_/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Gs(new Hr[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Ye extends Mi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mc,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class wt extends Ye{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ge(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return It(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new qe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new qe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new qe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class qr extends gt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Q0 extends qr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Wa=new tt,ih=new R,sh=new R;class Xa{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new va,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;ih.setFromMatrixPosition(e.matrixWorld),t.position.copy(ih),sh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(sh),t.updateMatrixWorld(),Wa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Wa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class eg extends Xa{constructor(){super(new Qt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=qi*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class tg extends qr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new eg}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const rh=new tt,Ws=new R,qa=new R;class ng extends Xa{constructor(){super(new Qt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ge(4,2),this._viewportCount=6,this._viewports=[new ft(2,1,1,1),new ft(0,1,1,1),new ft(3,1,1,1),new ft(1,1,1,1),new ft(3,0,1,1),new ft(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ws.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ws),qa.copy(n.position),qa.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(qa),n.updateMatrixWorld(),s.makeTranslation(-Ws.x,-Ws.y,-Ws.z),rh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rh)}}class oh extends qr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ng}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class ig extends Xa{constructor(){super(new sl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class sg extends qr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.shadow=new ig}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const ah=new tt;class rg{constructor(e,t,n=0,s=1/0){this.ray=new mr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ra,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ah.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ah),this}intersectObject(e,t=!0,n=[]){return Ya(e,this,n,t),n.sort(ch),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Ya(e[s],this,n,t);return n.sort(ch),n}}function ch(i,e){return i.distance-e.distance}function Ya(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)Ya(r[o],e,t,!0)}}class lh{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(It(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class og extends _i{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:eo}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=eo);const hh={type:"change"},$a={type:"start"},uh={type:"end"},Yr=new mr,dh=new si,ag=Math.cos(70*hn.DEG2RAD),Ot=new R,en=2*Math.PI,mt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ja=1e-6;class cg extends og{constructor(e,t=null){super(e,t),this.state=mt.NONE,this.enabled=!0,this.target=new R,this.cursor=new R,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ni.ROTATE,MIDDLE:Ni.DOLLY,RIGHT:Ni.PAN},this.touches={ONE:Fi.ROTATE,TWO:Fi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new R,this._lastQuaternion=new Xt,this._lastTargetPosition=new R,this._quat=new Xt().setFromUnitVectors(e.up,new R(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new lh,this._sphericalDelta=new lh,this._scale=1,this._panOffset=new R,this._rotateStart=new ge,this._rotateEnd=new ge,this._rotateDelta=new ge,this._panStart=new ge,this._panEnd=new ge,this._panDelta=new ge,this._dollyStart=new ge,this._dollyEnd=new ge,this._dollyDelta=new ge,this._dollyDirection=new R,this._mouse=new ge,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=hg.bind(this),this._onPointerDown=lg.bind(this),this._onPointerUp=ug.bind(this),this._onContextMenu=vg.bind(this),this._onMouseWheel=fg.bind(this),this._onKeyDown=mg.bind(this),this._onTouchStart=gg.bind(this),this._onTouchMove=_g.bind(this),this._onMouseDown=dg.bind(this),this._onMouseMove=pg.bind(this),this._interceptControlDown=xg.bind(this),this._interceptControlUp=yg.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(hh),this.update(),this.state=mt.NONE}update(e=null){const t=this.object.position;Ot.copy(t).sub(this.target),Ot.applyQuaternion(this._quat),this._spherical.setFromVector3(Ot),this.autoRotate&&this.state===mt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=en:n>Math.PI&&(n-=en),s<-Math.PI?s+=en:s>Math.PI&&(s-=en),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Ot.setFromSpherical(this._spherical),Ot.applyQuaternion(this._quatInverse),t.copy(this.target).add(Ot),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=Ot.length();o=this._clampDistance(a*this._scale);const c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){const a=new R(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;const l=new R(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=Ot.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Yr.origin.copy(this.object.position),Yr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Yr.direction))<ag?this.object.lookAt(this.target):(dh.setFromNormalAndCoplanarPoint(this.object.up,this.target),Yr.intersectPlane(dh,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>ja||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ja||this._lastTargetPosition.distanceToSquared(this.target)>ja?(this.dispatchEvent(hh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?en/60*this.autoRotateSpeed*e:en/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Ot.setFromMatrixColumn(t,0),Ot.multiplyScalar(-e),this._panOffset.add(Ot)}_panUp(e,t){this.screenSpacePanning===!0?Ot.setFromMatrixColumn(t,1):(Ot.setFromMatrixColumn(t,0),Ot.crossVectors(this.object.up,Ot)),Ot.multiplyScalar(e),this._panOffset.add(Ot)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Ot.copy(s).sub(this.target);let r=Ot.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(en*this._rotateDelta.x/t.clientHeight),this._rotateUp(en*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(en*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-en*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(en*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-en*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(en*this._rotateDelta.x/t.clientHeight),this._rotateUp(en*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ge,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function lg(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function hg(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function ug(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(uh),this.state=mt.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function dg(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ni.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=mt.DOLLY;break;case Ni.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=mt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=mt.ROTATE}break;case Ni.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=mt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=mt.PAN}break;default:this.state=mt.NONE}this.state!==mt.NONE&&this.dispatchEvent($a)}function pg(i){switch(this.state){case mt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case mt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case mt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function fg(i){this.enabled===!1||this.enableZoom===!1||this.state!==mt.NONE||(i.preventDefault(),this.dispatchEvent($a),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(uh))}function mg(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function gg(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Fi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=mt.TOUCH_ROTATE;break;case Fi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=mt.TOUCH_PAN;break;default:this.state=mt.NONE}break;case 2:switch(this.touches.TWO){case Fi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=mt.TOUCH_DOLLY_PAN;break;case Fi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=mt.TOUCH_DOLLY_ROTATE;break;default:this.state=mt.NONE}break;default:this.state=mt.NONE}this.state!==mt.NONE&&this.dispatchEvent($a)}function _g(i){switch(this._trackPointer(i),this.state){case mt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case mt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case mt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case mt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=mt.NONE}}function vg(i){this.enabled!==!1&&i.preventDefault()}function xg(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function yg(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class Xs extends re{constructor(){const e=Xs.SkyShader,t=new Gn({name:e.name,uniforms:Jc.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:jt,depthWrite:!1});super(new _t(1,1,1),t),this.isSky=!0}}Xs.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new R},up:{value:new R(0,1,0)}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;
		uniform vec3 up;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calcuation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( dot( vSunDirection, up ) );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorbtion + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform vec3 up;

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, dot( up, direction ) ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - dot( up, vSunDirection ), 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisk = smoothstep( sunAngularDiameterCos, sunAngularDiameterCos + 0.00002, cosTheta );
			L0 += ( vSunE * 19000.0 * Fex ) * sundisk;

			vec3 texColor = ( Lin + L0 ) * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

			vec3 retColor = pow( texColor, vec3( 1.0 / ( 1.2 + ( 1.2 * vSunfade ) ) ) );

			gl_FragColor = vec4( retColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function $r(i){return i<0?0:i>255?255:Math.round(i)}function an(i,e,t){return i+(e-i)*t}function Pn(i,e,t){return[an(i[0],e[0],t),an(i[1],e[1],t),an(i[2],e[2],t)]}function ph(i){let e=i>>>0;return()=>{e=e+1831565813>>>0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Rt(i,e){const t=ph(e),n=new Float32Array(i*i);for(let s=0;s<n.length;s++)n[s]=t();return(s,r)=>{const o=(s%1+1)%1*i,a=(r%1+1)%1*i,c=Math.floor(o)%i,l=Math.floor(a)%i,h=(c+1)%i,u=(l+1)%i,d=o-Math.floor(o),f=a-Math.floor(a),g=d*d*(3-2*d),v=f*f*(3-2*f),m=n[l*i+c],p=n[l*i+h],M=n[u*i+c],b=n[u*i+h];return an(an(m,p,g),an(M,b,g),v)}}function fh(i,e,t){let n=0,s=.5,r=0;for(const o of t)n+=o(i,e)*s,r+=s,s*=.5;return r>0?n/r:0}function yt(i,e){const t=document.createElement("canvas");t.width=i,t.height=e;const n=t.getContext("2d");if(!n)throw new Error("2D canvas context unavailable for procedural PBR materials");return{canvas:t,ctx:n}}function Et(i,e,t,n,s,r=255){i[e]=$r(t),i[e+1]=$r(n),i[e+2]=$r(s),i[e+3]=$r(r)}function bg(){const i=[],e=[],t=(N,Z={})=>{const ne=new Fs(N);return ne.wrapS=Mn,ne.wrapT=Mn,ne.repeat.set(Z.repeatX??1,Z.repeatY??1),ne.anisotropy=4,ne.colorSpace=Z.srgb?kt:Nn,ne.needsUpdate=!0,i.push(ne),ne},n=N=>(e.push(N),N),s=N=>{const Z=N.size??512,ne=yt(Z,Z),oe=yt(Z,Z),ue=yt(Z,Z),w=ne.ctx.createImageData(Z,Z),x=oe.ctx.createImageData(Z,Z),H=ue.ctx.createImageData(Z,Z),J=Rt(8,N.seed),ce=Rt(24,N.seed+17),ie=Rt(96,N.seed+53),be=Rt(160,N.seed+109),me=ph(N.seed+211),xe=Array.from({length:N.knotCount},()=>({u:.12+me()*.76,v:.12+me()*.76,radius:.045+me()*.055,strength:.65+me()*.35})),Ue={repeatX:N.repeatX??1,repeatY:N.repeatY??1};for(let pe=0;pe<Z;pe++){const Me=pe/Z;for(let De=0;De<Z;De++){const Ae=De/Z,we=(pe*Z+De)*4;let We=(J(Ae,Me)-.5)*N.waviness+(ce(Ae*.5,Me*2)-.5)*(N.waviness*.45),Oe=0;for(const Se of xe){let Pe=Ae-Se.u,Ke=(Me-Se.v)*2.6;Pe>.5&&(Pe-=1),Pe<-.5&&(Pe+=1);const At=Math.hypot(Pe,Ke);if(At<Se.radius*2.2){const zt=Math.max(0,1-At/(Se.radius*2.2));We+=Math.sin(At*38)*zt*.12,At<Se.radius&&(Oe=Math.max(Oe,(1-At/Se.radius)*Se.strength))}}const ze=(Me+We)*N.ringFreq*Math.PI*2,k=.5+.5*Math.sin(ze),ye=Math.pow(k,2.4),se=ie(Ae*.18,Me*5.2),fe=Math.pow(be(Ae*.35,Me*6),4);let Ce=0,Re=0;if(N.planks>0){const Se=Me*N.planks,Pe=Math.floor(Se),Ke=Se-Pe;Re=Pe*37%11*.015-.07,(Ke<.018||Ke>.982)&&(Ce=1)}const Xe=N.sawMarks?Math.sin(Ae*190+ce(Ae,Me)*2.4)*.06:0,ot=Math.min(1,Math.max(0,ye*.72+se*.28+Re));let Tt=Pn(N.baseRgb,N.grainRgb,ot);Tt=Pn(Tt,N.poreRgb,Math.min(1,fe*.65+Oe*.85));const nt=Xe*45-Ce*95;Et(w.data,we,Tt[0]+nt,Tt[1]+nt,Tt[2]+nt);const Vt=145-ye*34-fe*70-Oe*48-Ce*115+Xe*55+(se-.5)*18;Et(x.data,we,Vt,Vt,Vt);const ci=(N.roughnessMin+(N.roughnessMax-N.roughnessMin)*Math.min(1,Math.max(0,.35*ye+.45*fe+.2*se+Ce*.35)))*255;Et(H.data,we,ci,ci,ci)}}return ne.ctx.putImageData(w,0,0),oe.ctx.putImageData(x,0,0),ue.ctx.putImageData(H,0,0),{map:t(ne.canvas,{...Ue,srgb:!0}),bumpMap:t(oe.canvas,Ue),roughnessMap:t(ue.canvas,Ue)}},r=N=>{const Z=N.size??256,ne=yt(Z,Z),oe=yt(Z,Z),ue=yt(Z,Z),w=ne.ctx.createImageData(Z,Z),x=oe.ctx.createImageData(Z,Z),H=ue.ctx.createImageData(Z,Z),J=Rt(12,N.seed),ce=Rt(36,N.seed+29),ie=Rt(128,N.seed+71),be={repeatX:N.repeatX??1,repeatY:N.repeatY??1};for(let me=0;me<Z;me++){const xe=me/Z;for(let Ue=0;Ue<Z;Ue++){const pe=Ue/Z,Me=(me*Z+Ue)*4;let De=.5,Ae=128;if(N.mode==="forged"){const ze=fh(pe,xe,[J,ce,ie]),k=ze<.36?(.36-ze)*2.4:0;De=ze*.6+k*.4,Ae=152-k*115+(ie(pe,xe)-.5)*30}else{const ze=ie(pe*.14,xe*7.5),k=ce(pe*.25,xe*4);De=ze*.7+k*.3,Ae=128+(ze-.5)*(N.mode==="chrome"?16:42)}const we=Pn(N.baseRgb,N.accentRgb,Math.min(1,Math.max(0,De)));Et(w.data,Me,we[0],we[1],we[2]),Et(x.data,Me,Ae,Ae,Ae);const Oe=an(N.roughnessMin,N.roughnessMax,Math.min(1,Math.max(0,De)))*255;Et(H.data,Me,Oe,Oe,Oe)}}return ne.ctx.putImageData(w,0,0),oe.ctx.putImageData(x,0,0),ue.ctx.putImageData(H,0,0),{map:t(ne.canvas,{...be,srgb:!0}),bumpMap:t(oe.canvas,be),roughnessMap:t(ue.canvas,be)}},o=N=>{const Z=N.size??256,ne=yt(Z,Z),oe=yt(Z,Z),ue=yt(Z,Z),w=ne.ctx.createImageData(Z,Z),x=oe.ctx.createImageData(Z,Z),H=ue.ctx.createImageData(Z,Z),J=Rt(20,N.seed),ce=Rt(96,N.seed+37),ie={repeatX:N.repeatX??4,repeatY:N.repeatY??4};for(let be=0;be<Z;be++){const me=be/Z;for(let xe=0;xe<Z;xe++){const Ue=xe/Z,pe=(be*Z+xe)*4,Me=N.diagonal?(Ue+me)*.7071:Ue,De=N.diagonal?(Ue-me+2)*.7071:me,Ae=N.strandSize*Math.PI*2,we=Math.floor(Me*N.strandSize),We=Math.floor(De*N.strandSize),Oe=(we+We&1)===0,ze=Math.abs(Math.sin(Me*Ae)),k=Math.abs(Math.sin(De*Ae)),ye=Oe?.55*ze+.2*k:.55*k+.2*ze,se=(J(Ue,me)-.5)*.14+(ce(Ue,me)-.5)*.08,fe=Oe?.25:.78,Ce=Pn(N.warpRgb,N.weftRgb,Math.min(1,Math.max(0,fe+se))),Re=.72+ye*.42;Et(w.data,pe,Ce[0]*Re,Ce[1]*Re,Ce[2]*Re);const Xe=72+ye*165+se*60;Et(x.data,pe,Xe,Xe,Xe);const ot=an(N.roughnessMax,N.roughnessMin,ye)*255;Et(H.data,pe,ot,ot,ot)}}return ne.ctx.putImageData(w,0,0),oe.ctx.putImageData(x,0,0),ue.ctx.putImageData(H,0,0),{map:t(ne.canvas,{...ie,srgb:!0}),bumpMap:t(oe.canvas,ie),roughnessMap:t(ue.canvas,ie)}},a=N=>{const ne=yt(256,256),oe=yt(256,256),ue=yt(256,256),w=ne.ctx.createImageData(256,256),x=oe.ctx.createImageData(256,256),H=ue.ctx.createImageData(256,256),J=Rt(64,N);for(let ie=0;ie<256;ie++){const be=ie/256;for(let me=0;me<256;me++){const xe=me/256,Ue=(ie*256+me)*4,pe=Math.abs(Math.sin((xe+be)*18*Math.PI)),Me=Math.abs(Math.sin((xe-be)*18*Math.PI)),De=Math.min(pe,Me),Ae=(J(xe,be)-.5)*14,Oe=Pn([38,41,46],[56,59,66],De);Et(w.data,Ue,Oe[0]+Ae,Oe[1]+Ae,Oe[2]+Ae);const ze=55+De*185+Ae;Et(x.data,Ue,ze,ze,ze);const k=an(.94,.72,De)*255;Et(H.data,Ue,k,k,k)}}ne.ctx.putImageData(w,0,0),oe.ctx.putImageData(x,0,0),ue.ctx.putImageData(H,0,0);const ce={repeatX:3,repeatY:3};return{map:t(ne.canvas,{...ce,srgb:!0}),bumpMap:t(oe.canvas,ce),roughnessMap:t(ue.canvas,ce)}},c=N=>{const ne=yt(256,256),oe=yt(256,256),ue=yt(256,256),w=ne.ctx.createImageData(256,256),x=oe.ctx.createImageData(256,256),H=ue.ctx.createImageData(256,256),J=Rt(14,N),ce=Rt(42,N+19),ie=Rt(112,N+47);for(let me=0;me<256;me++){const xe=me/256;for(let Ue=0;Ue<256;Ue++){const pe=Ue/256,Me=(me*256+Ue)*4,De=ce(pe,xe),Ae=ie(pe,xe),we=1-Math.abs(De*2-1),We=Math.pow(we,1.6),Oe=.88+J(pe,xe)*.22,ye=Pn([24,26,30],[42,45,51],We*.8+Ae*.2);Et(w.data,Me,ye[0]*Oe,ye[1]*Oe,ye[2]*Oe);const se=70+We*165+(Ae-.5)*24;Et(x.data,Me,se,se,se);const fe=an(.76,.44,We)*255;Et(H.data,Me,fe,fe,fe)}}ne.ctx.putImageData(w,0,0),oe.ctx.putImageData(x,0,0),ue.ctx.putImageData(H,0,0);const be={repeatX:4,repeatY:4};return{map:t(ne.canvas,{...be,srgb:!0}),bumpMap:t(oe.canvas,be),roughnessMap:t(ue.canvas,be)}},l=N=>{const ne=yt(256,256),oe=yt(256,256),ue=yt(256,256),w=ne.ctx.createImageData(256,256),x=oe.ctx.createImageData(256,256),H=ue.ctx.createImageData(256,256),J=Rt(10,N),ce=Rt(68,N+23),ie=Rt(32,N+61);for(let me=0;me<256;me++){const xe=me/256;for(let Ue=0;Ue<256;Ue++){const pe=Ue/256,Me=(me*256+Ue)*4,De=J(pe,xe),Ae=Math.abs(Math.sin((pe*14+ie(pe,xe)*1.8)*Math.PI)),we=ce(pe,xe),ze=Pn([218,166,134],[201,141,112],De*.65+(1-Ae)*.2);Et(w.data,Me,ze[0],ze[1],ze[2]);const k=112+Ae*32+we*24;Et(x.data,Me,k,k,k);const ye=an(.46,.68,we*.6+(1-Ae)*.4)*255;Et(H.data,Me,ye,ye,ye)}}ne.ctx.putImageData(w,0,0),oe.ctx.putImageData(x,0,0),ue.ctx.putImageData(H,0,0);const be={repeatX:2,repeatY:2};return{map:t(ne.canvas,{...be,srgb:!0}),bumpMap:t(oe.canvas,be),roughnessMap:t(ue.canvas,be)}},h=N=>{const ne=yt(512,512),oe=yt(512,512),ue=yt(512,512),w=ne.ctx.createImageData(512,512),x=oe.ctx.createImageData(512,512),H=ue.ctx.createImageData(512,512),J=Rt(10,N),ce=Rt(44,N+31),ie=Rt(140,N+83);for(let me=0;me<512;me++){const xe=me/512;for(let Ue=0;Ue<512;Ue++){const pe=Ue/512,Me=(me*512+Ue)*4,De=J(pe,xe),Ae=ce(pe,xe),we=ie(pe*1.6,xe*.65),We=[74,114,52],Oe=[124,152,72],ze=[86,74,54];let k=Pn(We,Oe,Math.min(1,we*.75+De*.25));k=Pn(k,ze,Math.max(0,.35-Ae)*1.4),Et(w.data,Me,k[0],k[1],k[2]);const ye=78+we*135+(Ae-.5)*40;Et(x.data,Me,ye,ye,ye);const se=an(.95,.74,we)*255;Et(H.data,Me,se,se,se)}}ne.ctx.putImageData(w,0,0),oe.ctx.putImageData(x,0,0),ue.ctx.putImageData(H,0,0);const be={repeatX:6,repeatY:6};return{map:t(ne.canvas,{...be,srgb:!0}),bumpMap:t(oe.canvas,be),roughnessMap:t(ue.canvas,be)}},u=N=>{const ne=yt(256,256),oe=yt(256,256),ue=yt(256,256),w=ne.ctx.createImageData(256,256),x=oe.ctx.createImageData(256,256),H=ue.ctx.createImageData(256,256),J=Rt(8,N),ce=Rt(28,N+41),ie=Rt(96,N+89);for(let me=0;me<256;me++){const xe=me/256;for(let Ue=0;Ue<256;Ue++){const pe=Ue/256,Me=(me*256+Ue)*4,De=fh(pe,xe,[J,ce,ie]),We=Pn([242,236,226],[226,218,206],De);Et(w.data,Me,We[0],We[1],We[2]);const Oe=110+(ce(pe,xe)-.5)*45+(ie(pe,xe)-.5)*32;Et(x.data,Me,Oe,Oe,Oe);const ze=an(.84,.96,De)*255;Et(H.data,Me,ze,ze,ze)}}ne.ctx.putImageData(w,0,0),oe.ctx.putImageData(x,0,0),ue.ctx.putImageData(H,0,0);const be={repeatX:3,repeatY:3};return{map:t(ne.canvas,{...be,srgb:!0}),bumpMap:t(oe.canvas,be),roughnessMap:t(ue.canvas,be)}},d=()=>{const{canvas:ne,ctx:oe}=yt(512,1024),ue=oe.createLinearGradient(0,0,0,1024);ue.addColorStop(0,"#f8fafc"),ue.addColorStop(1,"#ede9fe"),oe.fillStyle=ue,oe.fillRect(0,0,512,1024),oe.fillStyle="#0f172a",oe.font="bold 26px sans-serif",oe.fillText("09:41",36,52),oe.fillStyle="#334155",oe.fillRect(420,34,48,22),oe.fillStyle="#22c55e",oe.fillRect(423,37,36,16),oe.fillStyle="#e0e7ff",oe.fillRect(36,108,210,42),oe.fillStyle="#3730a3",oe.font="bold 20px sans-serif",oe.fillText("LIVE DEMO DECK",54,136),oe.fillStyle="#0f172a",oe.font="bold 46px sans-serif",oe.fillText("3 Clever Uses",36,222),oe.fillText("For a Peg",36,276);const w=(J,ce,ie,be,me)=>{oe.fillStyle="#ffffff",oe.fillRect(36,J,440,174),oe.fillStyle=ce,oe.fillRect(36,J,14,174),oe.fillStyle=ce,oe.font="bold 22px sans-serif",oe.fillText(ie,72,J+46),oe.fillStyle="#0f172a",oe.font="bold 30px sans-serif",oe.fillText(be,72,J+92),oe.fillStyle="#475569",oe.font="22px sans-serif",oe.fillText(me,72,J+134)};w(332,"#ea580c","01  OUTDOOR WORKSHOP","Safe Nail Holder","Saves fingers from hammer blows"),w(534,"#0284c7","02  CAR INTERIOR","AC Vent Diffuser","Clips oil-soaked wood to vent"),w(736,"#16a34a","03  INDOOR DESK","Phone Stand & Clip","Dual easel + USB-C tidy"),oe.fillStyle="#cbd5e1",oe.fillRect(156,964,200,10),oe.fillStyle="#0f172a",oe.fillRect(156,964,90,10);const x=t(ne,{srgb:!0}),H=t(ne,{srgb:!0});return{map:x,emissiveMap:H}},f=s({baseRgb:[227,198,157],grainRgb:[193,152,106],poreRgb:[148,108,68],ringFreq:14,waviness:.045,knotCount:1,sawMarks:!1,planks:0,roughnessMin:.56,roughnessMax:.78,repeatX:1.5,repeatY:1.5,seed:101}),g=s({baseRgb:[224,187,134],grainRgb:[176,128,76],poreRgb:[120,79,42],ringFreq:10,waviness:.08,knotCount:4,sawMarks:!0,planks:0,roughnessMin:.68,roughnessMax:.92,repeatX:2,repeatY:2,seed:202}),v=s({baseRgb:[186,134,82],grainRgb:[132,86,48],poreRgb:[92,56,28],ringFreq:18,waviness:.035,knotCount:1,sawMarks:!1,planks:0,roughnessMin:.34,roughnessMax:.56,repeatX:1,repeatY:2,seed:303}),m=s({baseRgb:[196,154,108],grainRgb:[152,110,68],poreRgb:[110,76,44],ringFreq:16,waviness:.055,knotCount:2,sawMarks:!1,planks:4,roughnessMin:.32,roughnessMax:.54,repeatX:2,repeatY:2,seed:404}),p=s({baseRgb:[148,126,102],grainRgb:[108,90,72],poreRgb:[72,60,48],ringFreq:12,waviness:.065,knotCount:3,sawMarks:!0,planks:5,roughnessMin:.78,roughnessMax:.96,repeatX:2,repeatY:2,seed:505}),M=r({baseRgb:[198,204,212],accentRgb:[158,166,176],mode:"brushed",roughnessMin:.18,roughnessMax:.36,repeatX:2,repeatY:2,seed:606}),b=r({baseRgb:[68,73,82],accentRgb:[38,42,48],mode:"forged",roughnessMin:.52,roughnessMax:.78,repeatX:2,repeatY:2,seed:707}),_=r({baseRgb:[226,232,240],accentRgb:[198,206,216],mode:"chrome",roughnessMin:.1,roughnessMax:.24,repeatX:2,repeatY:1,seed:808}),D=r({baseRgb:[212,218,226],accentRgb:[184,192,202],mode:"chrome",roughnessMin:.14,roughnessMax:.28,repeatX:2,repeatY:2,seed:909}),T=r({baseRgb:[52,56,64],accentRgb:[40,44,52],mode:"brushed",roughnessMin:.24,roughnessMax:.38,repeatX:1,repeatY:2,seed:1010}),C=a(1111),I=o({warpRgb:[204,156,98],weftRgb:[176,128,74],diagonal:!1,strandSize:18,roughnessMin:.76,roughnessMax:.94,repeatX:4,repeatY:4,seed:1212}),S=o({warpRgb:[48,54,64],weftRgb:[82,92,108],diagonal:!0,strandSize:14,roughnessMin:.58,roughnessMax:.84,repeatX:2,repeatY:8,seed:1313}),y=l(1414),P=c(1515),G=h(1616),V=u(1717),U=d(),X=n(new wt({map:f.map,bumpMap:f.bumpMap,bumpScale:.012,roughnessMap:f.roughnessMap,roughness:1,metalness:0,sheen:.28,sheenRoughness:.7,sheenColor:new qe("#fff5e6")})),O=n(new Ye({map:g.map,bumpMap:g.bumpMap,bumpScale:.024,roughnessMap:g.roughnessMap,roughness:1,metalness:0})),j=n(new wt({map:v.map,bumpMap:v.bumpMap,bumpScale:.015,roughnessMap:v.roughnessMap,roughness:1,metalness:0,clearcoat:.35,clearcoatRoughness:.36})),B=n(new wt({map:m.map,bumpMap:m.bumpMap,bumpScale:.014,roughnessMap:m.roughnessMap,roughness:1,metalness:0,clearcoat:.3,clearcoatRoughness:.42})),z=n(new Ye({map:M.map,bumpMap:M.bumpMap,bumpScale:.006,roughnessMap:M.roughnessMap,roughness:1,metalness:.94})),F=n(new Ye({map:b.map,bumpMap:b.bumpMap,bumpScale:.018,roughnessMap:b.roughnessMap,roughness:1,metalness:.88})),ee=n(new Ye({map:_.map,bumpMap:_.bumpMap,bumpScale:.003,roughnessMap:_.roughnessMap,roughness:1,metalness:.97})),de=n(new Ye({map:C.map,bumpMap:C.bumpMap,bumpScale:.02,roughnessMap:C.roughnessMap,roughness:1,metalness:.02})),le=n(new wt({map:I.map,bumpMap:I.bumpMap,bumpScale:.018,roughnessMap:I.roughnessMap,roughness:1,metalness:0,sheen:.72,sheenRoughness:.82,sheenColor:new qe("#f7dfbe")})),L=n(new wt({map:y.map,bumpMap:y.bumpMap,bumpScale:.006,roughnessMap:y.roughnessMap,roughness:1,metalness:0,sheen:.35,sheenRoughness:.55,sheenColor:new qe("#ffd9c8")})),Y=n(new wt({map:P.map,bumpMap:P.bumpMap,bumpScale:.016,roughnessMap:P.roughnessMap,roughness:1,metalness:.04,clearcoat:.12,clearcoatRoughness:.65})),he=n(new Ye({map:D.map,bumpMap:D.bumpMap,bumpScale:.002,roughnessMap:D.roughnessMap,roughness:1,metalness:.98})),ae=n(new Ye({color:new qe("#1f2329"),roughness:.68,metalness:.06})),Ie=n(new wt({color:new qe("#b45309"),roughness:.08,metalness:0,transmission:.78,ior:1.52,thickness:.35,clearcoat:1,clearcoatRoughness:.06,transparent:!0,opacity:.9,attenuationColor:new qe("#d97706"),attenuationDistance:.6})),Te=n(new wt({color:new qe("#65a30d"),roughness:.04,metalness:0,transmission:.86,ior:1.47,thickness:.25,clearcoat:1,clearcoatRoughness:.04,transparent:!0,opacity:.92,attenuationColor:new qe("#84cc16"),attenuationDistance:.45})),Le=n(new wt({map:T.map,bumpMap:T.bumpMap,bumpScale:.004,roughnessMap:T.roughnessMap,roughness:1,metalness:.86,clearcoat:.22,clearcoatRoughness:.28})),Ge=n(new wt({map:U.map,emissive:new qe("#ffffff"),emissiveMap:U.emissiveMap,emissiveIntensity:.42,roughness:.1,metalness:0,clearcoat:1,clearcoatRoughness:.05})),$=n(new Ye({map:S.map,bumpMap:S.bumpMap,bumpScale:.018,roughnessMap:S.roughnessMap,roughness:1,metalness:.04})),te=n(new Ye({map:p.map,bumpMap:p.bumpMap,bumpScale:.026,roughnessMap:p.roughnessMap,roughness:1,metalness:0})),A=n(new Ye({map:G.map,bumpMap:G.bumpMap,bumpScale:.032,roughnessMap:G.roughnessMap,roughness:1,metalness:0})),ve=n(new Ye({map:V.map,bumpMap:V.bumpMap,bumpScale:.01,roughnessMap:V.roughnessMap,roughness:1,metalness:0}));return{woodPeg:X,woodPine:O,woodHickory:j,woodOakDesk:B,springSteel:z,forgedSteel:F,polishedSteel:ee,rubberGrip:de,workGlove:le,handSkin:L,carDashLeather:Y,carChromeTrim:he,carSlatMatte:ae,oilGlass:Ie,oilDrop:Te,phoneFrame:Le,phoneScreen:Ge,braidedCable:$,outdoorDeck:te,outdoorGrass:A,homeWallPlaster:ve,dispose(){for(const N of i)N.dispose();for(const N of e)N.dispose()}}}const Za=.075;let Di=null;function Mg(){if(Di)return Di;const i=document.createElement("canvas");i.width=512,i.height=128;const e=i.getContext("2d"),t=e.createLinearGradient(0,0,0,128);t.addColorStop(0,"#e2c08e"),t.addColorStop(1,"#d2a66c"),e.fillStyle=t,e.fillRect(0,0,512,128);for(let n=0;n<70;n++){const s=Math.random()*128;e.strokeStyle=`rgba(140, 88, 40, ${.06+Math.random()*.14})`,e.lineWidth=.6+Math.random()*1.6,e.beginPath(),e.moveTo(0,s);for(let r=0;r<=512;r+=32)e.lineTo(r,s+Math.sin(r*.02+n)*(1+Math.random()*2));e.stroke()}return Di=new Fs(i),Di.colorSpace=kt,Di.wrapS=Di.wrapT=Mn,Di}const _s=-.02,Sg=.13,Ka=.006;function wg(){const i=new Rn;i.moveTo(-.5,.055),i.quadraticCurveTo(-.505,.086,-.47,.09),i.quadraticCurveTo(-.36,.094,-.3,.088),i.quadraticCurveTo(-.22,.07,-.14,.08),i.quadraticCurveTo(-.04,.086,.1,.08),i.lineTo(.4,.064),i.quadraticCurveTo(.5,.06,.5,.03),i.lineTo(.5,.007);for(let t=.47;t>.33;t-=.04)i.lineTo(t,.014),i.lineTo(t-.02,.007);i.lineTo(.315,.007),i.absarc(.27,0,.045,Math.asin(.007/.045),Math.PI-Math.asin(.007/.045),!1),i.lineTo(.06,.005),i.absarc(_s,0,.04,Math.asin(.005/.04),Math.PI-Math.asin(.005/.04),!1),i.quadraticCurveTo(-.2,.012,-.5,.055);const e=new oi(i,{depth:Sg-2*Ka,bevelEnabled:!0,bevelThickness:Ka,bevelSize:Ka*.8,bevelSegments:4,curveSegments:24});return e.translate(-_s,0,-.11800000000000001/2),e.computeVertexNormals(),e}function Eg(){const e=[];for(let t=0;t<=200;t++){const n=t/200,s=n*4*Math.PI*2+Math.PI/2;e.push(new R(Math.cos(s)*.031,Math.sin(s)*.031,-.05+n*.1))}return new Gs(new Ri(e),320,.0068,10,!1)}function Tg(){const i=[new R(0,.031,.05),new R(.01,.06,.062),new R(.03,.086,.04),new R(.06,.091,0),new R(.18,.088,0),new R(.215,.08,0)];return new Gs(new Ri(i,!1,"centripetal"),60,.0068,10,!1)}let Ja=null,mh=null,Qa=null;function Ui(i={},e=!0){const t=new it,n=i.wood?i.wood.clone():new wt({map:Mg(),roughness:.62,sheen:.3}),s=i.steel??new Ye({color:"#b9c0c8",roughness:.25,metalness:.95}),r=n.color.clone(),o=n.roughness;Ja??(Ja=wg()),mh??(mh=Eg()),Qa??(Qa=Tg());const a=new it,c=new it;a.position.x=c.position.x=_s;const l=new re(Ja,n),h=new re(Ja,n);h.scale.y=-1;const u=new re(Qa,s),d=new re(Qa,s);d.scale.set(1,-1,-1),a.add(l,u),c.add(h,d);const f=new re(mh,s);f.position.x=_s;for(const b of[l,h,f,u,d])b.castShadow=!0,b.receiveShadow=!0;const g=(b,_,D)=>{const T=new gt;return T.position.set(b,_,D),t.add(T),T},v={jaw:g(.44,0,0),spring:g(_s,.035,.06),handle:g(-.42,.085,0),pivot:g(_s,-.03,-.06)},m=new it;m.add(a,c,f),t.add(m),t.name="ClothesPeg",e&&t.scale.setScalar(Za);let p=0;const M={group:t,anchors:v,restOnTable:!1,get open(){return p},setOpen(b){p=hn.clamp(b,0,1);const _=p*.11;a.rotation.z=_,c.rotation.z=-_,m.rotation.z=M.restOnTable?_:0,v.jaw.position.y=0},setSoak(b){const _=hn.clamp(b,0,1);n.color.copy(r).multiplyScalar(1-.32*_),n.roughness=o*(1-.45*_)}};return M.setOpen(0),M}function Ag(){const i=document.createElement("canvas");i.width=i.height=256;const e=i.getContext("2d");e.fillStyle="#8c2f2b",e.fillRect(0,0,256,256);const t=(s,r,o,a)=>{e.fillStyle=o,a?e.fillRect(s,0,r,256):e.fillRect(0,s,256,r)};for(const s of[!1,!0])t(20,46,"rgba(25,25,30,0.55)",s),t(150,46,"rgba(25,25,30,0.55)",s),t(100,6,"rgba(230,210,170,0.45)",s),t(228,4,"rgba(230,210,170,0.35)",s);for(let s=0;s<256;s+=2)e.fillStyle=`rgba(0,0,0,${s%4?.05:.1})`,e.fillRect(s,0,1,256),e.fillRect(0,s,256,1);const n=new Fs(i);return n.colorSpace=kt,n.wrapS=n.wrapT=Mn,n.repeat.set(2,2),n}function Cg(){const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d");e.fillStyle="#34485f",e.fillRect(0,0,128,128);for(let n=0;n<128;n+=2)e.strokeStyle=`rgba(255,255,255,${.04+Math.random()*.05})`,e.beginPath(),e.moveTo(n,0),e.lineTo(n+128,128),e.stroke();const t=new Fs(i);return t.colorSpace=kt,t.wrapS=t.wrapT=Mn,t.repeat.set(3,6),t}const Rg=new R(0,1,0);class jr{constructor(e,t,n){xh(this,"mesh");const s=new St(e,t,1,20,1,!0);s.translate(0,.5,0),this.mesh=new re(s,n),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0}set(e,t){const n=new R().subVectors(t,e),s=n.length();this.mesh.position.copy(e),this.mesh.quaternion.setFromUnitVectors(Rg,n.normalize()),this.mesh.scale.set(1,s,1)}}function ec(i,e){const t=new re(new Yt(i,20,14),e);return t.castShadow=!0,t}function Pg(i,e){const t=new it,n=new re(new Yt(1,24,16),i);n.scale.set(.045,.024,.055),n.position.set(0,0,.045),t.add(n);for(let o=0;o<4;o++){const a=-.03+o*.02,c=new re(new Li(.016,.0095-o*5e-4,10,16,Math.PI*1.25),i);c.rotation.y=Math.PI/2,c.rotation.x=-.4,c.position.set(a,-.012,.072),t.add(c)}const s=new re(new Vr(.0105,.035,6,12),i);s.rotation.set(.9,0,-1.2),s.position.set(.04,-.008,.055),t.add(s);const r=new re(new St(.043,.04,.05,20,1,!0),e);return r.rotation.x=Math.PI/2,r.position.z=-.005,t.add(r),t.traverse(o=>{o.isMesh&&(o.castShadow=!0,o.receiveShadow=!0)}),t}function Ig(i){const e=new it;e.name="Worker";const t=new wt({map:Ag(),roughness:.92,sheen:.6,sheenColor:new qe("#d9a3a0"),sheenRoughness:.8}),n=new wt({map:Cg(),roughness:.95,sheen:.3,sheenColor:new qe("#8fa4c0")}),s=new wt({color:"#4a3020",roughness:.55,clearcoat:.3}),r=new Ye({color:"#2e3a2f",roughness:.85}),o=i.handSkin,a=i.workGlove,c=F=>(e.add(F),F),l=.6,h=new R(0,.95,-.03);for(const F of[-1,1]){const ee=new R(F*.095,.93,-.03),de=new R(F*.115,.5,.05),le=new R(F*.125,.09,-.02),L=new jr(.072,.056,n);L.set(ee,de);const Y=new jr(.054,.043,n);Y.set(de,le),c(L.mesh),c(Y.mesh),c(ec(.056,n)).position.copy(de);const he=new re(new Vr(.045,.16,6,14),s);he.rotation.x=Math.PI/2,he.scale.set(1,1,.75),he.position.set(F*.125,.05,.04),he.castShadow=!0,c(he)}const u=new re(new Yt(1,24,16),n);u.scale.set(.17,.11,.12),u.position.copy(h),c(u);const d=new re(new Li(.155,.012,8,32),new Ye({color:"#2b1d14",roughness:.5}));d.rotation.x=Math.PI/2-l*.15,d.scale.set(1,.72,1),d.position.copy(h).add(new R(0,.06,.01)),c(d);const f=[[0,0],[.16,0],[.15,.12],[.165,.26],[.18,.36],[.17,.44],[.12,.5],[.06,.53],[0,.53]].map(([F,ee])=>new ge(F,ee)),g=new re(new Pi(f,32),t);g.scale.set(1.05,1,.66),g.position.copy(h).add(new R(0,.04,0)),g.rotation.x=l,g.castShadow=!0,g.receiveShadow=!0,c(g),g.updateMatrix();const v=(F,ee,de)=>new R(F,ee,de).applyMatrix4(g.matrix),m=v(0,.5,0),p=v(.19,.44,0),M=v(-.19,.44,0);for(const F of[p,M])c(ec(.054,t)).position.copy(F);const b=new re(new Li(.058,.014,8,24),t);b.position.copy(m),b.rotation.x=Math.PI/2+l,c(b);const _=new it;_.position.copy(m).add(new R(0,.035,.02)),c(_);const D=new re(new St(.048,.054,.1,18),o);D.position.y=.03;const T=new re(new Yt(.1,32,24),o);T.scale.set(.9,1.1,1),T.position.set(0,.15,.015);const C=new re(new Yt(.075,24,16),o);C.scale.set(1,.8,1.05),C.position.set(0,.095,.035);const I=new re(new ks(.014,.035,12),o);I.rotation.x=Math.PI/2,I.position.set(0,.14,.112);const S=[-1,1].map(F=>{const ee=new re(new Yt(.022,12,10),o);return ee.scale.set(.5,1,.8),ee.position.set(F*.09,.15,0),ee}),y=new re(new Yt(.102,24,16,0,Math.PI*2,0,Math.PI*.55),new Ye({color:"#1d1510",roughness:.95}));y.scale.set(.92,1.1,1.02),y.position.set(0,.155,.005);const P=new re(new Yt(.106,24,16,0,Math.PI*2,0,Math.PI*.42),r);P.scale.set(.94,1,1.04),P.position.set(0,.17,.01);const G=new re(new St(.085,.085,.008,24,1,!1,-Math.PI*.5,Math.PI),r);G.scale.set(1,1,.9),G.position.set(0,.2,.07),G.rotation.x=.18;for(const F of[D,T,C,I,...S,y,P,G])F.castShadow=!0,_.add(F);const V=(F,ee)=>{const de=new jr(.05,.042,t),le=new jr(.042,.036,t),L=ec(.044,t),Y=Pg(a,t);return c(de.mesh),c(le.mesh),c(L),c(Y),{shoulder:F,side:ee,upper:de,fore:le,elbow:L,fist:Y}},U={right:V(M,-1),left:V(p,1)},X=new gt;U.left.fist.add(X),X.position.set(0,.03,.04);const O=.3,j=.28,B=new R,z=(F,ee)=>{const de=e.worldToLocal(ee.point.clone()),le=ee.axis.clone().transformDirection(new tt().copy(e.matrixWorld).invert()).normalize(),L=B.subVectors(de,F.shoulder),Y=L.clone().sub(le.clone().multiplyScalar(L.dot(le))).normalize(),he=le.clone().multiplyScalar(F.side===1?-1:1),ae=new R().crossVectors(Y,he).normalize();he.crossVectors(ae,Y).normalize(),F.fist.quaternion.setFromRotationMatrix(new tt().makeBasis(he,ae,Y));const Ie=de.clone().sub(Y.clone().multiplyScalar(.07)).add(ae.clone().multiplyScalar(.012));F.fist.position.copy(Ie);const Te=Math.min(Ie.distanceTo(F.shoulder),(O+j)*.995),Le=new R().subVectors(Ie,F.shoulder).normalize(),Ge=(O*O-j*j+Te*Te)/(2*Te),$=Math.sqrt(Math.max(O*O-Ge*Ge,0)),te=new R(F.side*.8,-.6,-.5);te.sub(Le.clone().multiplyScalar(te.dot(Le))).normalize();const A=F.shoulder.clone().add(Le.clone().multiplyScalar(Ge)).add(te.multiplyScalar($)),ve=F.shoulder.clone().add(Le.multiplyScalar(Te));F.upper.set(F.shoulder,A),F.fore.set(A,ve),F.elbow.position.copy(A)};return{group:e,anchors:{safeHand:X},update(F,ee,de){e.updateMatrixWorld(!0),z(U.right,F),z(U.left,ee);const L=e.worldToLocal(de.clone()).sub(_.position).normalize();_.rotation.set(Math.asin(-L.y)*.85-.1,Math.atan2(L.x,L.z)*.7,0,"YXZ")}}}function In(i,e=!0,t=!0){return i.traverse(n=>{n.isMesh&&(n.castShadow=e,n.receiveShadow=t)}),i}function ct(i,e,t,n,s=4){const r=new Rn,o=-i/2+n,a=-e/2+n,c=i-2*n,l=e-2*n;r.moveTo(o,a-n),r.lineTo(o+c,a-n),r.absarc(o+c,a,n,-Math.PI/2,0,!1),r.lineTo(o+c+n,a+l),r.absarc(o+c,a+l,n,0,Math.PI/2,!1),r.lineTo(o,a+l+n),r.absarc(o,a+l,n,Math.PI/2,Math.PI,!1),r.lineTo(o-n,a),r.absarc(o,a,n,Math.PI,Math.PI*1.5,!1);const h=Math.min(n*.6,t*.3),u=new oi(r,{depth:t-2*h,bevelEnabled:!0,bevelSize:h,bevelThickness:h,bevelSegments:s,curveSegments:10});return u.translate(0,0,-(t-2*h)/2),u.computeVertexNormals(),u}function Lg(i){const e=new it,t=[],n=.335;for(let m=0;m<=24;m++){const p=m/24,M=.0135-.0035*p+.0016*Math.sin(p*Math.PI)-(p>.97?.004*(p-.97)/.03:0);t.push(new ge(Math.max(.004,M),p*n))}t.unshift(new ge(0,0)),t.push(new ge(0,n));const s=new Pi(t,28);s.rotateX(Math.PI/2),s.translate(0,0,-.04);const r=new re(s,i.woodHickory),o=[];for(let m=0;m<=20;m++){const p=m/20;o.push(new ge(.0158+.0012*Math.sin(p*Math.PI)-(p<.06?.003*(1-p/.06):0),p*.13))}o.unshift(new ge(0,0));const a=new Pi(o,28);a.rotateX(Math.PI/2),a.translate(0,0,-.045);const c=new re(a,i.rubberGrip),l=new it;l.position.z=.3;const h=new re(new St(.0145,.0155,.05,32),i.forgedSteel);h.position.y=-.03;const u=new re(new St(.0148,.0148,.004,32),i.polishedSteel);u.position.y=-.057;const d=new re(ct(.027,.04,.032,.006),i.forgedSteel);d.position.y=.006,d.rotation.y=Math.PI/2;const f=new Rn;f.moveTo(-.014,.02),f.quadraticCurveTo(-.016,.065,-.05,.085),f.lineTo(-.055,.079),f.quadraticCurveTo(-.025,.058,.014,.02);const g=new oi(f,{depth:.0095,bevelEnabled:!0,bevelSize:.0015,bevelThickness:.0015,bevelSegments:2});for(const m of[-1,1]){const p=new re(g,i.forgedSteel);p.rotation.y=Math.PI/2,p.position.x=m>0?.002:-.0115,l.add(p)}l.add(h,u,d),e.add(r,c,l);const v={head:new gt,handle:new gt};return v.head.position.set(0,0,.3),v.handle.position.set(0,0,.16),e.add(v.head,v.handle),In(e),{group:e,anchors:v}}const qs=.05;function Dg(i){const e=new it,t=new re(new St(.0014,.0014,qs-.006,12),i.polishedSteel);t.position.y=.006+(qs-.006)/2-8e-4;const n=new re(new ks(.0014,.006,12),i.polishedSteel);n.rotation.x=Math.PI,n.position.y=.003;const s=new re(new St(.0036,.0034,.0012,24),i.polishedSteel);return s.position.y=qs-6e-4,e.add(t,n,s),In(e)}function Ug(i){const e=new it,t=new re(ct(1.3,.62,.05,.008),i.outdoorDeck);t.rotation.x=-Math.PI/2,t.position.y=.775,e.add(t);for(const o of[-1,1])for(const a of[-1,1]){const c=new re(new _t(.065,.75,.065),i.outdoorDeck);c.position.set(o*.58,.375,a*.25),e.add(c)}const n=new re(new _t(1.15,.05,.03),i.outdoorDeck);n.position.set(0,.22,-.25),e.add(n);const s=new re(ct(.72,.2,.034,.003),i.woodPine);s.rotation.x=-Math.PI/2,s.position.set(.05,.8+.017,.02),e.add(s);const r=new re(ct(.12,.07,.05,.004),new Ye({color:"#c9a36b",roughness:.85}));return r.rotation.x=-Math.PI/2,r.position.set(-.48,.8+.025,-.12),e.add(r),In(e),{group:e,plank:s,plankTop:.8+.034}}function Ng(i){const e=new it,t=new re(ct(.074,.155,.008,.009,3),i.phoneFrame),n=new re(new Ht(.069,.149),i.phoneScreen);n.position.z=.0042;const s=new re(ct(.03,.03,.002,.006),new Ye({color:"#15171b",roughness:.3,metalness:.6}));return s.position.set(-.018,.055,-.005),e.add(t,n,s),In(e)}function Fg(i){const e=new it,t=[[0,0],[.016,0],[.018,.004],[.018,.05],[.016,.058],[.008,.064],[.008,.07],[0,.07]].map(([a,c])=>new ge(a,c)),n=new re(new Pi(t,32),i.oilGlass),s=new re(new St(.0095,.0095,.012,24),new Ye({color:"#1b1b1b",roughness:.4}));s.position.y=.075;const r=new re(new Yt(.0085,20,14),new Ye({color:"#2a2a2a",roughness:.6}));r.scale.y=1.5,r.position.y=.09;const o=new re(new St(.0182,.0182,.026,32,1,!0),new Ye({color:"#f3ead7",roughness:.8,side:mn}));return o.position.y=.027,e.add(n,s,r,o),In(e)}function Og(i,e){const t=new Ri(e,!1,"catmullrom",.2),n=new Gs(t,220,.0018,10,!1),s=new re(n,i.braidedCable);s.castShadow=!0;const r=n.index?n.index.count:n.attributes.position.count,o=new re(ct(.008,.0035,.02,.0015),i.phoneFrame);return{mesh:s,curve:t,plug:o,setDrawn:c=>{const l=hn.clamp(c,0,1),h=60;n.setDrawRange(0,Math.floor(r*l/h)*h),s.visible=l>.001}}}const tc=i=>Math.min(1,Math.max(0,i)),dt=(i,e,t)=>tc((i-e)/(t-e)),vt=i=>i*i*(3-2*i),_e=(i,e,t)=>new R(i,e,t);function Ys(i,e){const t=i.clone().normalize(),n=new R().crossVectors(t,e).normalize(),s=new R().crossVectors(n,t);return new Xt().setFromRotationMatrix(new tt().makeBasis(t,s,n))}function ai(i,e,t,n){const s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d"));const r=new Fs(s);return r.colorSpace=kt,r.wrapS=r.wrapT=Mn,r.anisotropy=8,n&&r.repeat.set(...n),r}function $s(i,e,t,n,s,r=!0){for(let o=0;o<n;o++)i.fillStyle=r?`rgba(0,0,0,${Math.random()*s})`:`rgba(255,255,255,${Math.random()*s})`,i.fillRect(Math.random()*e,Math.random()*t,1+Math.random()*2,1+Math.random()*2)}function js(i,e,t){const n=i.clone();for(const s of["map","bumpMap","roughnessMap","normalMap"]){const r=n[s];if(r){const o=r.clone();o.wrapS=o.wrapT=Mn,o.repeat.set(e,t),o.needsUpdate=!0,n[s]=o}}return n}function zg(i){const e=new it,t=new re(new za(60,64),js(i.outdoorGrass,40,40));t.rotation.x=-Math.PI/2,t.receiveShadow=!0,e.add(t);const n=new Ye({map:ai(256,256,a=>{a.fillStyle="#b8b3aa",a.fillRect(0,0,256,256),$s(a,256,256,9e3,.12),$s(a,256,256,3e3,.1,!1),a.strokeStyle="rgba(70,65,60,0.35)",a.lineWidth=2,a.strokeRect(0,0,256,256)},[2,6]),roughness:.92}),s=new re(new Ht(3.6,14),n);s.rotation.x=-Math.PI/2,s.position.set(3.7,.004,4),s.receiveShadow=!0;const r=new re(new Ht(1.2,3.5),n);r.rotation.x=-Math.PI/2,r.position.set(1.8,.005,-.9),r.receiveShadow=!0,e.add(s,r);const o=new re(new _t(3.2,.06,2.6),js(i.outdoorDeck,3,2));return o.position.set(-2.2,.03,.9),o.receiveShadow=!0,o.castShadow=!0,e.add(o),e}function vs(i,e,t){const n=new it,s=new Ye({color:"#5b4331",roughness:.95}),r=new re(new St(.12*t,.2*t,2.4*t,10),s);r.position.y=1.2*t,n.add(r);const o=["#3f6b35","#4c7a3c","#36602f"].map(a=>new Ye({color:a,roughness:.85}));for(let a=0;a<9;a++){const c=(.7+Math.random()*.5)*t,l=new re(new Va(c,3),o[a%3]);l.position.set((Math.random()-.5)*1.6*t,(2.5+Math.random()*1.4)*t,(Math.random()-.5)*1.6*t),n.add(l)}return n.position.set(i,0,e),In(n)}function kg(){const i=new it,e=new Ye({color:"#efe9df",roughness:.7});for(let t=0;t<34;t++){const n=new re(new _t(.09,1,.03),e);n.position.set(-9+t*.16*1,.5,6.5),i.add(n)}for(const t of[.3,.75]){const n=new re(new _t(5.6,.07,.04),e);n.position.set(-6.3,t,6.48),i.add(n)}return In(i)}const je={x0:-4.5,x1:4.5,z0:-9.5,z1:-2.5,h:2.9,door:{x:1.8,w:.95,h:2.1}};function Bg(i){const e=new it,t=new Ye({map:ai(256,256,U=>{U.fillStyle="#e9e4da",U.fillRect(0,0,256,256);for(let X=0;X<256;X+=32){const O=U.createLinearGradient(0,X,0,X+32);O.addColorStop(0,"rgba(0,0,0,0.0)"),O.addColorStop(.85,"rgba(0,0,0,0.05)"),O.addColorStop(1,"rgba(0,0,0,0.22)"),U.fillStyle=O,U.fillRect(0,X,256,32)}$s(U,256,256,3e3,.04)},[6,3]),roughness:.8}),n=js(i.homeWallPlaster,3,2),s=.18,r=je.x1-je.x0,o=je.z1-je.z0,a=je.h,c=(je.x0+je.x1)/2,l=(je.z0+je.z1)/2,h=(U,X,O,j,B,z,F)=>{const ee=new re(new _t(U,X,O),t);ee.position.set(j,B,z),e.add(ee);const de=new re(new Ht(F.x?O:U,X),n);de.position.set(j,B,z).addScaledVector(F,(F.x?U:O)/2+.002),de.lookAt(de.position.clone().add(F)),e.add(de)};h(r,a,s,c,a/2,je.z0,_e(0,0,1)),h(s,a,o,je.x0,a/2,l,_e(1,0,0)),h(s,a,o,je.x1,a/2,l,_e(-1,0,0));const u=je.door.x,d=je.door.w,f=je.door.h,g=u-d/2-je.x0,v=je.x1-(u+d/2);h(g,a,s,je.x0+g/2,a/2,je.z1,_e(0,0,-1)),h(v,a,s,je.x1-v/2,a/2,je.z1,_e(0,0,-1)),h(d,a-f,s,u,f+(a-f)/2,je.z1,_e(0,0,-1));const m=new it;m.position.set(u-d/2,0,je.z1+.02);const p=new wt({color:"#7b4a2a",roughness:.45,clearcoat:.4}),M=new re(ct(d-.02,f-.01,.045,.01),p);M.position.set(d/2,f/2,0);for(const[U,X]of[[0,.5],[0,-.45]]){const O=new re(ct(d*.62,.75,.012,.02),p);O.position.set(U,X,.026),M.add(O)}const b=new re(new Yt(.03,16,12),i.polishedSteel);b.position.set(d*.36,-.05,.05),M.add(b),m.add(M),e.add(m);const _=new re(new _t(1.6,.12,.6),new Ye({color:"#9b958c",roughness:.9}));_.position.set(u,.06,je.z1+.35),e.add(_);const D=new Ye({color:"#f7f5f0",roughness:.5}),T=new wt({color:"#4d6476",roughness:.05,metalness:.2,clearcoat:1,envMapIntensity:1.4});for(const U of[-2.6,-.6]){const X=new re(new _t(1.3,1.1,.06),D);X.position.set(U,1.55,je.z1+.09);const O=new re(new Ht(1.16,.96),T);O.position.set(U,1.55,je.z1+.125);const j=new re(new _t(.04,.96,.02),D);j.position.set(U,1.55,je.z1+.13),e.add(X,O,j)}const C=new Ye({map:ai(256,256,U=>{U.fillStyle="#4b4f55",U.fillRect(0,0,256,256);for(let X=0;X<256;X+=16){U.fillStyle="rgba(0,0,0,0.25)",U.fillRect(0,X+14,256,2);for(let O=X/16%2?0:16;O<256;O+=32)U.fillStyle="rgba(0,0,0,0.18)",U.fillRect(O,X,2,16)}$s(U,256,256,5e3,.15,!1)},[6,4]),roughness:.85}),I=.45,S=1.7,y=o/2+I,P=Math.hypot(y,S);for(const U of[-1,1]){const X=new re(new _t(r+2*I,.12,P),C);X.position.set(c,a+S/2,l+U*y/2),X.rotation.x=U*Math.atan2(S,y),e.add(X)}const G=new Rn;G.moveTo(-o/2,0),G.lineTo(o/2,0),G.lineTo(0,S),G.closePath();for(const U of[je.x0,je.x1]){const X=new re(new oi(G,{depth:s,bevelEnabled:!1}),t);X.rotation.y=Math.PI/2,X.position.set(U-s/2,a,l),e.add(X)}const V=new re(new Ht(r,o),new Ye({color:"#f4f1ea",roughness:.9}));return V.rotation.x=Math.PI/2,V.position.set(c,a-.01,l),e.add(V),In(e),{group:e,doorPivot:m}}const et={pos:_e(1.4,0,-6.05),top:.75,thick:.008,w:1.4,d:.7};function Hg(i){const e=new it,t=new re(new Ht(8.8,6.8),new Ye({map:ai(512,512,U=>{for(let X=0;X<512;X+=64)for(let O=X/64%2?-128:0;O<512;O+=256){const j=150+Math.random()*40;U.fillStyle=`rgb(${j},${j*.72},${j*.48})`,U.fillRect(O,X,256,64);for(let B=0;B<14;B++){U.strokeStyle=`rgba(80,45,20,${.05+Math.random()*.1})`,U.beginPath();const z=X+Math.random()*64;U.moveTo(O,z),U.bezierCurveTo(O+80,z+4,O+160,z-4,O+256,z+2),U.stroke()}U.fillStyle="rgba(40,25,15,0.5)",U.fillRect(O,X,256,2),U.fillRect(O,X,2,64)}},[4,4]),roughness:.55}));t.rotation.x=-Math.PI/2,t.position.set(0,.012,-6),t.receiveShadow=!0,e.add(t);const n=js(i.homeWallPlaster,3,1.5),s=new re(new _t(8.8,2.88,.12),n);s.position.set(0,1.44,-6.66),s.receiveShadow=!0,e.add(s);const r=new re(new Ht(1.1,.8),new Cs({map:ai(256,192,U=>{const X=U.createLinearGradient(0,0,0,192);X.addColorStop(0,"#9cc7ec"),X.addColorStop(.65,"#d9ecf7"),X.addColorStop(.66,"#7fa36a"),X.addColorStop(1,"#5d8150"),U.fillStyle=X,U.fillRect(0,0,256,192),U.fillStyle="rgba(70,110,60,0.9)";for(let O=0;O<6;O++)U.beginPath(),U.arc(30+O*45,120,22+O%2*8,0,Math.PI*2),U.fill()})}));r.position.set(2.6,1.55,-6.585);const o=new re(new _t(1.2,.9,.04),new Ye({color:"#fbfaf7",roughness:.5}));o.position.set(2.6,1.55,-6.61),e.add(o,r);const a=new it;a.position.copy(et.pos);const c=js(i.woodOakDesk,1,1),l=new re(ct(et.w,et.d,et.thick,.006,2),c);l.rotation.x=-Math.PI/2,l.position.y=et.top-et.thick/2,a.add(l);const h=new Ye({color:"#2a2b2e",roughness:.4,metalness:.7});for(const U of[-1,1])for(const X of[-1,1]){const O=new re(new _t(.035,et.top-et.thick,.035),h);O.position.set(U*(et.w/2-.06),(et.top-et.thick)/2,X*(et.d/2-.12)),a.add(O)}const u=new re(new _t(et.w-.14,.06,.02),h);u.position.set(0,et.top-et.thick-.03,et.d/2-.14),a.add(u);const d=new Ye({color:"#1f2a33",roughness:.35,metalness:.6}),f=new it,g=new re(new St(.07,.08,.02,24),d),v=new re(new St(.008,.008,.38,10),d);v.position.set(.04,.19,-.02),v.rotation.z=-.25;const m=new re(new ks(.075,.12,24,1,!0),d);m.position.set(.14,.36,0),m.rotation.z=.9;const p=new re(new Yt(.025,12,10),new Cs({color:"#fff3d6"}));p.position.set(.16,.33,0),f.add(g,v,m,p),f.position.set(-.52,et.top+.01,-.18),a.add(f),["#2f5d8a","#a63c32","#d7b04a","#3f6e4b"].forEach((U,X)=>{const O=new re(ct(.035,.22,.16,.004),new Ye({color:U,roughness:.7}));O.position.set(.6-X*.04,et.top+.11,-.22),O.rotation.y=Math.PI/2,a.add(O)});const b=new re(new St(.04,.037,.095,24),new wt({color:"#f1ede4",roughness:.2,clearcoat:1}));b.position.set(-.25,et.top+.048,-.12),a.add(b);const _=new re(ct(.15,.21,.008,.004),new Ye({color:"#f5f1e6",roughness:.9}));_.rotation.x=-Math.PI/2,_.rotation.z=.2,_.position.set(.62,et.top+.004,.02),a.add(_),e.add(a);const D=new it,T=new re(ct(.48,.46,.07,.03),new Ye({color:"#3a3f47",roughness:.85}));T.rotation.x=-Math.PI/2,T.position.y=.48;const C=new re(ct(.46,.5,.06,.04),T.material);C.position.set(0,.8,.22),C.rotation.x=-.12;const I=new re(new St(.025,.025,.45,10),h);I.position.y=.23;const S=new re(new St(.28,.28,.03,5),h);S.position.y=.05,D.add(T,C,I,S),D.position.set(et.pos.x-1.05,0,et.pos.z+.75),D.rotation.y=-.9,e.add(D);const y=new re(new St(.16,.12,.32,24),new Ye({color:"#c46a45",roughness:.8}));y.position.set(-.4,.16,-6.35),e.add(y);for(let U=0;U<12;U++){const X=new re(new Yt(.09,10,8),new Ye({color:U%2?"#3e7a3c":"#2f6531",roughness:.8}));X.scale.set(.5,1.6,.2);const O=U/12*Math.PI*2;X.position.set(-.4+Math.cos(O)*.1,.5+U%3*.08,-6.35+Math.sin(O)*.1),X.rotation.set(Math.sin(O)*.5,O,Math.cos(O)*.5),e.add(X)}const P=new re(new Ht(2.2,1.5),new Ye({map:ai(256,176,U=>{U.fillStyle="#c9b79a",U.fillRect(0,0,256,176),U.strokeStyle="#8a5d3b",U.lineWidth=8,U.strokeRect(14,14,228,148),$s(U,256,176,6e3,.12)}),roughness:1}));P.rotation.x=-Math.PI/2,P.position.set(et.pos.x-.1,.016,et.pos.z+1.1),e.add(P),In(e);const G=new oh("#ffd9a0",1.6,4,2);G.position.copy(et.pos).add(_e(-.36,et.top+.33,-.18)),G.castShadow=!1;const V=new tg("#fff4e6",9,6,.9,.6,1.6);return V.position.set(et.pos.x+.4,2.7,et.pos.z+.9),V.target.position.copy(et.pos).add(_e(.1,et.top,0)),V.castShadow=!0,V.shadow.mapSize.set(1024,1024),V.shadow.bias=-3e-4,V.shadow.camera.near=.5,e.add(G,V,V.target),{group:e,desk:a}}function Vg(i){const e=new it,t={...i,carDashLeather:new wt({color:"#2b2d31",roughness:.62,sheen:.4,sheenColor:new qe("#6b6f78"),clearcoat:.15})},n=new wt({color:"#a3162a",metalness:.55,roughness:.32,clearcoat:1,clearcoatRoughness:.05}),s=new Ye({color:"#16181b",roughness:.6}),r=new wt({color:"#8fa7b8",roughness:.03,metalness:.1,transparent:!0,opacity:.22,depthWrite:!1,side:mn,envMapIntensity:1.6}),o=new Ye({color:"#2b2d31",roughness:.7}),a=1.78,c=new Rn;c.moveTo(-2.2,.32),c.lineTo(-2.25,.62),c.quadraticCurveTo(-2.25,.92,-2,.95),c.lineTo(2,.92),c.quadraticCurveTo(2.28,.86,2.28,.6),c.lineTo(2.22,.32),c.closePath();const l=(j,B)=>{const z=new Rn,F=c.getPoints(24).filter(le=>le.x>=j&&le.x<=B);z.moveTo(j,.32);const ee=le=>{let L=.9,Y=1e9;for(const he of c.getPoints(60))he.y>.6&&Math.abs(he.x-le)<Y&&(Y=Math.abs(he.x-le),L=he.y);return L};z.lineTo(j,ee(j));for(const le of F)le.y>.6&&z.lineTo(le.x,le.y);z.lineTo(B,ee(B)),z.lineTo(B,.32),z.closePath();const de=new oi(z,{depth:a-.08,bevelEnabled:!0,bevelSize:.04,bevelThickness:.04,bevelSegments:4,curveSegments:12});return de.rotateY(-Math.PI/2),de.translate((a-.08)/2,0,0),new re(de,n)};e.add(l(1.2,2.28),l(-2.25,-1.35));for(const j of[-1,1]){const B=new re(ct(2.55,.62,.06,.03),n);B.rotation.y=Math.PI/2,B.position.set(j*(a/2-.01),.64,-.08);const z=new re(ct(.16,.025,.02,.008),t.carChromeTrim);z.rotation.y=Math.PI/2,z.position.set(j*(a/2+.025),.84,.25);const F=z.clone();F.position.z=-.75;const ee=new re(new _t(.05,.06,2.55),s);ee.position.set(j*(a/2-.02),.34,-.08),e.add(B,z,F,ee);const de=new re(new _t(.03,.55,2.5),t.carDashLeather);de.position.set(j*(a/2-.06),.66,-.08),e.add(de)}const h=new re(new _t(a-.1,.06,2.6),s);h.position.set(0,.36,-.08),e.add(h);const u=new re(ct(a-.18,1.55,.06,.12),n);u.rotation.x=-Math.PI/2,u.position.set(0,1.42,-.35),e.add(u);const d=new re(new Ht(a-.25,1.5),new Ye({color:"#cfc9bf",roughness:.95}));d.rotation.x=Math.PI/2,d.position.set(0,1.385,-.35),e.add(d);const f=(j,B)=>{const z=B.clone().sub(j),F=new re(new _t(.07,z.length(),.09),n);F.position.copy(j).addScaledVector(z,.5),F.quaternion.setFromUnitVectors(_e(0,1,0),z.normalize()),e.add(F)};for(const j of[-1,1]){const B=j*(a/2-.1);f(_e(B,.95,1.2),_e(B,1.41,.45)),f(_e(B,.95,-.35),_e(B,1.41,-.35)),f(_e(B,.95,-1.35),_e(B,1.41,-1));const z=new Rn;z.moveTo(1.18,.96),z.lineTo(.47,1.38),z.lineTo(-.98,1.38),z.lineTo(-1.33,.96),z.closePath();const F=new re(new Ga(z),r);F.rotation.y=-Math.PI/2*j,F.position.x=j*(a/2-.08),j<0&&(F.scale.x=-1),e.add(F)}const g=new re(new Ht(a-.2,Math.hypot(.75,.46)),r);g.position.set(0,(.95+1.41)/2,(1.2+.45)/2),g.rotation.x=-(Math.PI/2-Math.atan2(.46,.75));const v=new re(new Ht(a-.2,Math.hypot(.35,.46)),r);v.position.set(0,1.18,-1.18),v.rotation.x=Math.atan2(.35,.46),e.add(g,v);const m=new Ye({color:"#1a1a1a",roughness:.9});for(const j of[-1,1])for(const B of[-1,1]){const z=new it,F=new re(new Li(.25,.09,16,40),m);F.rotation.y=Math.PI/2;const ee=new re(new St(.21,.21,.16,32),t.carChromeTrim);ee.rotation.z=Math.PI/2;const de=new re(new St(.07,.07,.18,16),s);de.rotation.z=Math.PI/2;for(let le=0;le<5;le++){const L=new re(new _t(.03,.36,.05),s);L.rotation.x=le/5*Math.PI,L.position.x=j*.07,z.add(L)}z.add(F,ee,de),z.position.set(j*(a/2-.05),.34,B*1.42),e.add(z)}for(const j of[-1,1]){const B=new re(ct(.36,.1,.05,.03),new wt({color:"#f4f7fb",emissive:"#cfe2ff",emissiveIntensity:.3,roughness:.05,clearcoat:1}));B.position.set(j*.58,.78,2.29);const z=new re(ct(.34,.09,.05,.03),new wt({color:"#8a0d12",emissive:"#5a0006",emissiveIntensity:.6,roughness:.1,clearcoat:1}));z.position.set(j*.6,.8,-2.27),e.add(B,z)}const p=new re(ct(.7,.16,.04,.03),s);p.position.set(0,.6,2.3);const M=new re(new Ht(.42,.11),new Ye({color:"#111",roughness:.6}));M.position.set(0,.45,2.3),e.add(p,M);const b=new Rn;b.moveTo(1.25,.6),b.lineTo(1.25,.95),b.quadraticCurveTo(1,1.06,.82,1.04),b.quadraticCurveTo(.7,1.02,.69,.95),b.lineTo(.7,.78),b.quadraticCurveTo(.74,.62,.9,.6),b.closePath();const _=new oi(b,{depth:a-.16,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:3,curveSegments:16});_.rotateY(-Math.PI/2),_.translate((a-.16)/2,0,0);const D=new re(_,t.carDashLeather);e.add(D);const T=new re(ct(.24,.3,.75,.04),t.carDashLeather);T.position.set(0,.52,.32),e.add(T);const C=new re(ct(.24,.14,.015,.01),new wt({color:"#0d1117",emissive:"#14324d",emissiveIntensity:.6,roughness:.1,clearcoat:1}));C.position.set(0,.99,.74),C.rotation.x=-.25,e.add(C);const I=[];for(const j of[-1,1]){const B=new it,z=new re(ct(.2,.075,.03,.02),t.carChromeTrim),F=new re(ct(.185,.062,.03,.016),new Ye({color:"#07080a",roughness:1}));F.position.z=.004,B.add(z,F);const ee=[];for(let de=0;de<4;de++){const le=new re(ct(.18,.026,.0035,.0015,1),t.carSlatMatte);le.rotation.x=Math.PI/2-.25,le.position.set(0,-.022+de*.0147,.017),B.add(le),ee.push(le)}B.position.set(j*.115,.88,.655),B.rotation.y=Math.PI,e.add(B),I.push({group:B,slats:ee})}const S=new it,y=new re(new Li(.18,.017,14,48),t.carDashLeather),P=new re(new St(.06,.07,.05,24),o);P.rotation.x=Math.PI/2,S.add(y,P);for(const j of[0,Math.PI*.75,-Math.PI*.75]){const B=new re(new _t(.03,.15,.015),o);B.position.set(Math.sin(j)*.09,-Math.cos(j)*.09,0),B.rotation.z=j,S.add(B)}S.position.set(-.4,.95,.5),S.rotation.x=-.35;const G=new re(new St(.035,.05,.3,12),o);G.position.set(-.4,.9,.66),G.rotation.x=Math.PI/2-.35,e.add(S,G);const V=new wt({color:"#2d2f33",roughness:.75,sheen:.4});for(const j of[-1,1]){const B=new it,z=new re(ct(.52,.5,.13,.06),V);z.rotation.x=-Math.PI/2+.08,z.position.y=.5;const F=new re(ct(.5,.62,.12,.07),V);F.position.set(0,.84,-.28),F.rotation.x=-.22;const ee=new re(ct(.26,.16,.09,.05),V);ee.position.set(0,1.22,-.37),ee.rotation.x=-.2,B.add(z,F,ee),B.position.set(j*.42,0,-.15),e.add(B)}const U=new re(ct(a-.3,.55,.14,.06),V);U.position.set(0,.85,-1.2),U.rotation.x=-.25,e.add(U);const X=new re(ct(.24,.07,.02,.02),o);X.position.set(0,1.33,.6),e.add(X),In(e);for(const j of[g,v])j.castShadow=!1,j.receiveShadow=!1;e.traverse(j=>{j.material===r&&(j.castShadow=!1,j.receiveShadow=!1)});const O=new oh("#fff1dc",.9,2.2,2);return O.position.set(.2,1.3,.3),e.add(O),{car:e,vents:I}}function Gg(i){const e=new it;e.add(zg(i)),e.add(vs(-6.5,-1.5,1.2),vs(7.5,-4,1.4),vs(-7.5,4.5,1),vs(8.5,5.5,1.1),vs(-3.5,-12,1.6),vs(4.5,-13,1.5)),e.add(kg());const t=Bg(i);e.add(t.group);const n=Hg(i);e.add(n.group);const s=Vg(i);s.car.position.set(3.7,0,1.6),s.car.rotation.y=-.25,e.add(s.car);const r=[],o=(Se,Pe)=>{const Ke=new gt;return Ke.position.copy(Pe),Se.add(Ke),Ke},a=Ug(i),c=_e(-2.2,.06,1);a.group.position.copy(c),e.add(a.group);const l=c.y+a.plankTop,h=_e(c.x+.12,l-.002,c.z+.02),u=Dg(i);u.position.copy(h),e.add(u);const d=Lg(i);e.add(d.group);const f={wood:i.woodPeg,steel:i.springSteel},g=Ui(f);e.add(g.group);const v=Ig(i);v.group.position.set(h.x-.05,c.y,h.z-.5),e.add(v.group);const m=Ui(f);m.restOnTable=!0,e.add(m.group);const p=_e(c.x-.32,c.y+.8+.0072,c.z+.16);r.push({key:"peg-jaw",section:"nail",object:g.anchors.jaw},{key:"peg-spring",section:"nail",object:g.anchors.spring},{key:"peg-handle",section:"nail",object:g.anchors.handle},{key:"nail",section:"nail",object:o(u,_e(0,qs*.95,0))},{key:"hammer-head",section:"nail",object:o(d.group,_e(0,.03,.3))},{key:"hammer-handle",section:"nail",object:d.anchors.handle},{key:"board",section:"nail",object:o(e,_e(c.x+.3,l,c.z+.1))},{key:"safe-hand",section:"nail",object:v.anchors.safeHand},{key:"jaw",section:"hero",object:m.anchors.jaw},{key:"spring",section:"hero",object:m.anchors.spring},{key:"handle",section:"hero",object:m.anchors.handle},{key:"pivot",section:"hero",object:m.anchors.pivot},{key:"jaw",section:"play",object:m.anchors.jaw},{key:"spring",section:"play",object:m.anchors.spring},{key:"handle",section:"play",object:m.anchors.handle},{key:"pivot",section:"play",object:m.anchors.pivot});const M=_e(-.32,.2,-.92).normalize(),b=M.clone().negate(),_=_e(0,1,0).sub(b.clone().multiplyScalar(b.y)).normalize(),D=new R().crossVectors(_,b).normalize(),T=new Xt().setFromRotationMatrix(new tt().makeBasis(D,_,b)),C=D.clone(),I=new Xt().setFromAxisAngle(C,.5),S=b.clone().applyQuaternion(I).y>b.y?1:-1,y=Ys(_e(-1,0,0),_e(0,0,1)),P=(Se,Pe)=>{const Ke=dt(Se,.5,.74)*3,At=dt(Se,.84,.99)*2,zt=Math.min(3,Math.floor(Ke+.5))+Math.min(2,Math.floor(At+.5)),Jt=Math.min(.0475,zt<=3?zt*.011:.033+(zt-3)*.0073),Dt=.12*(1-vt(dt(Se,.15,.24)));u.position.set(h.x,h.y-Jt,h.z),u.rotation.set(0,0,Dt);const Pt=u.position.y+qs;let $t=.45+.55*vt(dt(Se,.27,.45))+Math.sin(Pe*1.6)*.02*(1-dt(Se,.27,.45));if(Se>=.5&&Se<.76){const Ne=Ke%1;$t=Ke>=3?1:Math.pow(Math.abs(Math.cos(Math.PI*Ne)),.7)}else if(Se>=.76&&Se<.84)$t=1;else if(Se>=.84){const Ne=At%1;$t=At>=2?.6:Math.pow(Math.abs(Math.cos(Math.PI*Ne)),.7)}const Wn=_e(h.x,Pt+.059,h.z).clone().addScaledVector(M,.3),Xn=new Xt().setFromAxisAngle(C,S*$t*1.15),qn=Wn.clone().add(_e(.02,.1,-.06).multiplyScalar($t));d.group.position.copy(qn),d.group.quaternion.copy(Xn).multiply(T);const E=l+.0055,W=_e(h.x+.03,E,h.z);let K=W.clone(),Q=.27;const q=vt(dt(Se,.02,.17));if(Se<.25)K=W.clone().add(_e(.07,.062,-.04).multiplyScalar(1-q)).add(_e(0,.012*(1-vt(dt(Se,.17,.24))),0)),Q=Se<.15?1:hn.lerp(1,.27,vt(dt(Se,.15,.2)));else if(Se>=.76){const Ne=vt(dt(Se,.78,.83));Q=hn.lerp(.27,.9,vt(dt(Se,.76,.79))),Se>.8&&(Q=hn.lerp(.9,0,vt(dt(Se,.83,.86)))),K=W.clone().add(_e(.09,.07,-.05).multiplyScalar(Ne))}g.group.position.copy(K),g.group.quaternion.copy(y),g.setOpen(Q);const Ee=K.clone().add(_e(.47*Za,0,0));v.update({point:qn,axis:b.clone().applyQuaternion(Xn)},{point:Ee,axis:_e(0,1,0)},_e(h.x,Pt,h.z))},G=Ui(f);s.car.add(G.group);const V=Fg(i);s.car.add(V);const U=new re(new Yt(.0035,16,12),i.oilDrop);U.scale.y=1.35,s.car.add(U);const X=s.vents[1].slats[2];X.updateWorldMatrix(!0,!1);const O=s.car.worldToLocal(X.getWorldPosition(new R)),j=220,B=new Float32Array(j*3),z=new Float32Array(j);for(let Se=0;Se<j;Se++)z[Se]=Math.random(),B[Se*3+2]=-Math.random()*.9;const F=new Ut;F.setAttribute("position",new rn(B,3));const ee=ai(64,64,Se=>{const Pe=Se.createRadialGradient(32,32,0,32,32,32);Pe.addColorStop(0,"rgba(255,255,255,1)"),Pe.addColorStop(.4,"rgba(255,255,255,0.45)"),Pe.addColorStop(1,"rgba(255,255,255,0)"),Se.fillStyle=Pe,Se.fillRect(0,0,64,64)}),de=new b0(F,new Vl({color:"#9fe0b5",map:ee,size:.018,transparent:!0,opacity:0,depthWrite:!1,blending:to}));de.position.copy(O),de.frustumCulled=!1,s.car.add(de);const le=Ys(_e(0,0,1),_e(0,1,0)),L=o(s.car,O.clone().add(_e(.03,.06,-.22)));r.push({key:"peg-wood",section:"vent",object:G.anchors.handle},{key:"peg-jaw",section:"vent",object:G.anchors.jaw},{key:"vent-slat",section:"vent",object:o(s.car,O.clone().add(_e(.06,0,-.01)))},{key:"oil-drop",section:"vent",object:U},{key:"aroma",section:"vent",object:L});const Y=O.clone().add(_e(0,.065,-.1)),he=O.clone().add(_e(0,0,-.028)),ae=(Se,Pe,Ke)=>{let At=le.clone(),zt=Y.clone(),Jt=0;Se<.25?At=new Xt().setFromAxisAngle(_e(0,1,0),(1-vt(dt(Se,.12,.25)))*(Pe*.8%(Math.PI*2))).multiply(le.clone()):Se>=.52&&(Jt=Se<.66?vt(dt(Se,.52,.56)):1-.65*vt(dt(Se,.66,.71)),zt=Y.clone().lerp(he,vt(dt(Se,.55,.66)))),G.group.position.copy(zt),G.group.quaternion.copy(At),G.setOpen(Jt),G.setSoak(vt(dt(Se,.32,.5)));const Dt=vt(dt(Se,.25,.29))*(1-vt(dt(Se,.46,.5)));V.visible=Dt>.01;const Pt=Math.PI*.85*Dt,$t=Y.clone().add(_e(0,.035+.08*(1-Dt),0));V.rotation.set(0,0,Pt),V.position.copy($t).sub(_e(-.105*Math.sin(Pt),.105*Math.cos(Pt),0));const Wn=dt(Se,.29,.46)*3%1;U.visible=Se>.29&&Se<.46,U.position.copy($t).lerp(Y.clone().add(_e(0,.006,0)),Wn*Wn);const Xn=vt(dt(Se,.75,.88)),qn=de.material;if(qn.opacity=.75*Xn,de.visible=Xn>.01,de.visible){const E=F.getAttribute("position");for(let W=0;W<j;W++){const K=z[W];let Q=E.getZ(W)-Ke*(.18+K*.25),q=E.getX(W)+Math.sin(Pe*1.7+K*30)*Ke*.03,Ee=E.getY(W)+Ke*.02;Q<-.9&&(Q=0,q=(Math.random()-.5)*.16,Ee=(Math.random()-.5)*.04),E.setXYZ(W,q,Ee,Q)}E.needsUpdate=!0}},Ie=n.desk,Te=et.top,Le=Ui(f),Ge=Ui(f),$=Ui(f);Le.restOnTable=!0;const te=Ng(i);Ie.add(Le.group,Ge.group,$.group,te);const A=Ys(_e(0,0,-1),_e(0,1,0)),ve=_e(0,Te+.0072,0);Le.group.position.copy(ve),Le.group.quaternion.copy(A);const N=_e(0,Te+.008,-.031),Z=.1,ne=_e(0,Math.cos(Z),-Math.sin(Z)),oe=Ys(ne,_e(0,Math.sin(Z),Math.cos(Z))),ue=N.clone().addScaledVector(ne,Za*.5-.009),w=.52,x=_e(0,Math.cos(w),-Math.sin(w)),H=_e(0,Math.sin(w),Math.cos(w)),J=new Xt().setFromRotationMatrix(new tt().makeBasis(new R().crossVectors(x,H),x,H)),ce=_e(0,Te+.0145,.004),ie=ce.clone().addScaledVector(x,.0775).addScaledVector(H,.0045),be=et.d/2,me=Ys(_e(0,0,-1),_e(0,1,0)),xe=_e(.42,Te-et.thick/2,be+.0335),Ue=[ce.clone().add(_e(0,.002,.008)),_e(.02,Te+.003,.05),_e(.18,Te+.003,.16),_e(.36,Te+.003,.28),_e(.415,Te+.003,be-.01),_e(.42,Te-et.thick/2+.004,be+.045),_e(.425,Te-.06,be+.06),_e(.44,Te-.35,be+.05),_e(.46,.3,be+.02)],pe=Og(i,Ue);Ie.add(pe.mesh),r.push({key:"stand-upright",section:"phone",object:Ge.anchors.jaw},{key:"stand-base",section:"phone",object:Le.anchors.handle},{key:"phone",section:"phone",object:o(te,_e(.02,.05,.005))},{key:"clip-peg",section:"phone",object:$.anchors.handle},{key:"clip-spring",section:"phone",object:$.anchors.spring},{key:"cable",section:"phone",object:o(Ie,_e(.18,Te+.003,.16))});const Me=Se=>{const Pe=vt(dt(Se,.03,.2));Le.setOpen(Se<.2?vt(dt(Se,.02,.08))*(1-vt(dt(Se,.18,.23))):0),Ge.group.position.copy(ue).add(_e(-.05,.12,.04).multiplyScalar(1-Pe)),Ge.group.quaternion.copy(oe).multiply(new Xt().setFromAxisAngle(_e(0,1,0),(1-Pe)*1.4));const Ke=vt(dt(Se,.27,.46));te.visible=Se>.25,te.position.copy(ie).add(_e(0,.18,.06).multiplyScalar(1-Ke)),te.quaternion.copy(J).multiply(new Xt().setFromAxisAngle(_e(1,0,0),(1-Ke)*.5));const At=vt(dt(Se,.52,.66));$.group.position.copy(xe).add(_e(.06,.1,.12).multiplyScalar(1-At)),$.group.quaternion.copy(me),$.group.visible=Se>.48,$.setOpen(Se<.52?0:1),pe.setDrawn(vt(dt(Se,.75,.95)))};e.updateMatrixWorld(!0);const De=Ie.localToWorld(_e(-.33,Te+.0072,.12));e.updateMatrixWorld(!0);const Ae=(Se,Pe,Ke)=>Ie.localToWorld(_e(Se,Pe,Ke)),we=(Se,Pe,Ke)=>s.car.localToWorld(_e(Se,Pe,Ke)),We=_e(h.x,l+.03,h.z),Oe={hero:Se=>{const Pe=-.55+Se*.5;return{pos:p.clone().add(_e(Math.sin(Pe)*.17,.045,Math.cos(Pe)*.17)),look:p.clone().add(_e(0,-.022,-.02))}},nailWide:()=>({pos:_e(c.x+1.3,1.65,c.z+3.1),look:_e(c.x-.1,.95,c.z-.3)}),nailClose:Se=>{const Pe=-.42+Se*.3;return{pos:We.clone().add(_e(Math.sin(Pe)*.62,.36-Se*.05,Math.cos(Pe)*.62)),look:We.clone().add(_e(-.03,.09,-.06))}},carOutside:()=>({pos:we(2.6,1.9,4.6),look:we(0,.9,.6)}),carWindshield:()=>({pos:we(.35,1.25,1.9),look:we(.1,.95,.4)}),vent:Se=>{const Pe=O,Ke=.45-Se*.3;return{pos:we(Pe.x+Math.sin(Ke)*.42,Pe.y+.17,Pe.z-Math.cos(Ke)*.42),look:we(Pe.x-.02,Pe.y+.02,Pe.z-.06)}},carExit:()=>({pos:we(1.8,1.6,-.6),look:_e(je.door.x,1.3,je.z1)}),door:()=>({pos:_e(je.door.x+.2,1.6,je.z1+3.2),look:_e(je.door.x,1.2,je.z1)}),doorway:()=>({pos:_e(je.door.x,1.55,je.z1+.2),look:_e(je.door.x-.3,1.1,je.z1-2)}),roomWide:()=>({pos:_e(et.pos.x+.6,1.55,et.pos.z+2.4),look:Ae(.1,Te,-.05)}),phone:(Se,Pe=16/9)=>{const Ke=-.25+Se*.15,At=Ae(.27,Te+.02,.2),zt=At.clone().add(_e(Math.sin(Ke)*.78,.42,Math.cos(Ke)*.78)),Jt=tc((1.05-Pe)/.55);if(Jt<=.001)return{pos:zt,look:At};const Dt=Ae(.01,Te-.01,.02),Pt=Dt.clone().add(_e(.12,.26,.58)),$t=Ae(.39,Te-.07,.36),li=$t.clone().add(_e(.16,.24,.48)),Wn=Ae(.21,Te-.07,.19),Xn=Wn.clone().add(_e(.48,.48,.8)),qn=vt(dt(Se,.4,.52)),E=vt(dt(Se,.68,.8)),W=Dt.clone().lerp($t,qn).lerp(Wn,E),K=Pt.clone().lerp(li,qn).lerp(Xn,E);return{pos:zt.lerp(K,Jt),look:At.lerp(W,Jt)}},aerial:Se=>{const Pe=-.3+Se*.25;return{pos:_e(Math.sin(Pe)*15,11,Math.cos(Pe)*15+2),look:_e(.5,.5,-1.2)}},play:()=>({pos:De.clone().add(_e(.08,.08,.13)),look:De.clone().add(_e(0,.012,0))})},ze=new it;ze.visible=!1,e.add(ze);const k=Ui(f,!1);k.group.scale.setScalar(2.4);const ye=new it;ye.position.set(-1.7,5.6,7.3),ye.add(k.group),ze.add(ye);const se=Se=>ai(128,168,Pe=>{Pe.fillStyle="#c2512d",Pe.beginPath(),Pe.arc(64,60,52,Math.PI,0),Pe.quadraticCurveTo(116,110,64,164),Pe.quadraticCurveTo(12,110,12,60),Pe.fill(),Pe.fillStyle="#fffaf2",Pe.beginPath(),Pe.arc(64,60,36,0,Math.PI*2),Pe.fill(),Pe.fillStyle="#c2512d",Pe.font="bold 44px sans-serif",Pe.textAlign="center",Pe.textBaseline="middle",Pe.fillText(`0${Se}`,64,62)}),fe=[_e(c.x,2.2,c.z),s.car.position.clone().add(_e(0,2.5,0)),_e(je.door.x,3.3,je.z1+.6)],Ce=fe.map((Se,Pe)=>{const Ke=new _0(new Nl({map:se(Pe+1),transparent:!0,depthWrite:!1}));return Ke.scale.set(.9,1.18,1),Ke.position.copy(Se),ze.add(Ke),Ke}),Re=new Ri([_e(c.x+.4,.09,c.z+1),_e(-.4,.04,2.9),_e(1.9,.04,3.4),s.car.position.clone().add(_e(-1.4,.04,1)),_e(1.9,.04,.6),_e(je.door.x,.04,je.z1+.9)],!1,"centripetal"),Xe=Math.floor(Re.getLength()/.32),ot=new y0(new Yt(.07,12,8),new Ye({color:"#e0663a",emissive:"#c2512d",emissiveIntensity:.6,roughness:.4}),Xe),Tt=Array.from({length:Xe},(Se,Pe)=>Re.getPointAt(Pe/(Xe-1)));ze.add(ot);const nt=new tt,Vt=new Xt,cn=new R,ci=(Se,Pe,Ke,At)=>{const zt=tc(Se);if(ze.visible=zt>.01,!ze.visible)return;const Jt=vt(zt);ye.scale.setScalar(Math.max(.001,Jt)),Ke&&At&&ye.position.copy(At).lerp(Ke,.55).add(_e(0,-.35,0)),ye.position.y+=Math.sin(Pe*1.2)*.1,ye.rotation.set(-.62,Math.sin(Pe*.5)*.45,.12+Math.sin(Pe*.7)*.06,"YXZ"),k.setOpen(Math.sin(Pe*1.6)*.5+.5),Ce.forEach((Dt,Pt)=>{Dt.position.y=fe[Pt].y+Math.sin(Pe*2+Pt*1.3)*.12,Dt.material.opacity=vt(dt(zt,.2+Pt*.2,.45+Pt*.2))});for(let Dt=0;Dt<Xe;Dt++){const Pt=Dt/(Xe-1),$t=Pt<=zt*1.05?1:0,li=.75+.6*Math.max(0,Math.cos(Pt*18-Pe*3.2));cn.setScalar($t*li),nt.compose(Tt[Dt],Vt,cn),ot.setMatrixAt(Dt,nt)}ot.instanceMatrix.needsUpdate=!0};return{root:e,anchors:r,heroPeg:m,HERO_SPOT:p,PLAY_SPOT:De,doorPivot:t.doorPivot,shots:Oe,poseNail:P,poseVent:ae,posePhone:Me,poseSummary:ci,focus:{yard:_e(c.x+1.5,0,c.z),car:s.car.position.clone(),study:et.pos.clone()}}}function Wg(i){const e=window.matchMedia("(pointer: coarse)"),t=new m0({canvas:i,antialias:!e.matches});t.outputColorSpace=kt,t.toneMapping=uc,t.toneMappingExposure=.62,t.shadowMap.enabled=!0,t.shadowMap.type=ac;const n=new Ul;n.fog=new Ra("#cfdbe6",30,120);const s=new Xs;s.scale.setScalar(900);const r=s.material.uniforms;r.turbidity.value=4.5,r.rayleigh.value=1.4,r.mieCoefficient.value=.004,r.mieDirectionalG.value=.82;const o=new R().setFromSphericalCoords(1,hn.degToRad(52),hn.degToRad(35));r.sunPosition.value.copy(o),n.add(s);const a=new wa(t),c=new Ul,l=new Xs;l.scale.setScalar(900),l.material.uniforms.sunPosition.value.copy(o);for(const le of["turbidity","rayleigh","mieCoefficient","mieDirectionalG"])l.material.uniforms[le].value=r[le].value;c.add(l);const h=a.fromScene(c,0,.1,1e3);n.environment=h.texture,n.environmentIntensity=.85;const u=new sg("#fff1dc",3.4);u.position.copy(o).multiplyScalar(20),u.castShadow=!0;const d=e.matches?1024:2048;u.shadow.mapSize.set(d,d),u.shadow.bias=-15e-5,u.shadow.normalBias=.015,u.shadow.camera.near=1,u.shadow.camera.far=60,n.add(u,u.target);const f=new Q0("#dfefff","#6b5a45",.35);n.add(f);const g=new Qt(40,1,.01,1500);g.position.set(0,1.6,6);const v=new R(0,1,0),m=bg(),p=Gg(m);n.add(p.root);const M=new Cs({color:"#0b0d10",transparent:!0,opacity:0,depthTest:!1,depthWrite:!1}),b=new re(new Ht(2,2),M);b.position.z=-.05,b.renderOrder=999,b.frustumCulled=!1,g.add(b),n.add(g);const _=new R,D=(le,L)=>{_.copy(le),u.target.position.copy(le),u.position.copy(le).addScaledVector(o,25);const Y=u.shadow.camera;Y.right!==L&&(Y.left=-L,Y.right=L,Y.top=L,Y.bottom=-L,Y.updateProjectionMatrix())};D(new R(-1.5,0,.5),4);const T=new cg(g,i);T.enabled=!1,i.style.touchAction=e.matches?"pan-y pinch-zoom":"none",T.enableDamping=!0,T.enablePan=!1,T.minDistance=.1,T.maxDistance=.32;const C=new rg,I=new ge;let S=!1,y=0;const P=p.heroPeg,G=le=>{if(!S)return;const L=i.getBoundingClientRect();I.set((le.clientX-L.left)/L.width*2-1,-((le.clientY-L.top)/L.height)*2+1),C.setFromCamera(I,g),C.intersectObject(P.group,!0).length&&(y=y>.5?0:1)};i.addEventListener("click",G);const V=()=>{const le=i.clientWidth,L=i.clientHeight,Y=S&&le>1e3;g.fov=le/L<.8?58:40,S?(Y&&(g.fov=Math.max(g.fov,52)),g.setViewOffset(le,L,Y?le*.24:0,Y?0:L*.19,le,L)):g.clearViewOffset();const he=Math.tan(hn.degToRad(g.fov/2))*.05*1.2;b.scale.set(he*g.aspect,he,1)};let U=0,X=0,O=0;const j=()=>{const le=i.clientWidth,L=i.clientHeight,Y=Math.min(window.devicePixelRatio,e.matches?1.25:1.75);!le||!L||le===U&&L===X&&Y===O||(U=le,X=L,O=Y,t.setDrawingBufferSize(le,L,Y),g.aspect=le/L,V())};j(),window.addEventListener("resize",j);const B={scene:n,camera:g,renderer:t,peg:P,props:p,labelAnchors:p.anchors,look:v,onFrame:null,setFade(le,L){M.opacity=hn.clamp(le,0,1),L!==void 0&&M.color.set(L),b.visible=M.opacity>.002},setFocus:D,setInteractive(le){if(S!==le){if(S=le,T.enabled=le,V(),le){const L=p.shots.play();g.position.copy(L.pos),T.target.copy(L.look),T.update(),y=0}i.style.pointerEvents=le?"auto":"none",i.style.cursor=le?"grab":"default"}},setLanguage(){},dispose(){cancelAnimationFrame(ee),window.removeEventListener("resize",j),i.removeEventListener("click",G),T.dispose(),h.dispose(),a.dispose(),t.dispose()}},z=performance.now();let F=z,ee=0;const de=()=>{var he;ee=requestAnimationFrame(de);const le=performance.now(),L=Math.min((le-F)/1e3,.05);F=le;const Y=(le-z)/1e3;(he=B.onFrame)==null||he.call(B,L,Y),S?(P.setOpen(hn.damp(P.open,y,10,L)),T.update()):g.lookAt(v),t.render(n,g)};return de(),B}const Xg=""+new URL("hero-DQxdqE5e.mp3",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,qg=""+new URL("nail-0-xV1qJ4is.mp3",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,Yg=""+new URL("nail-1-Cq12rWOy.mp3",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,$g=""+new URL("nail-2-C8yayD9F.mp3",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,jg=""+new URL("nail-3-Wxb498IZ.mp3",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,Zg=""+new URL("phone-0-BSww9x_b.mp3",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,Kg=""+new URL("phone-1-DR0t8PYS.mp3",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,Jg=""+new URL("phone-2-CqU1POTd.mp3",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,Qg=""+new URL("phone-3-C0cjtZ00.mp3",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,e_=""+new URL("play-8d9xss96.mp3",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,t_=""+new URL("summary-JawH8FvV.mp3",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,n_=""+new URL("vent-0-IEW6rH5w.mp3",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,i_=""+new URL("vent-1-B1EvoKbG.mp3",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,s_=""+new URL("vent-2-BmTd1MAL.mp3",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,r_=""+new URL("vent-3-2kVhpALM.mp3",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,o_=""+new URL("hero-DcDq_3bK.mp3",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,a_=""+new URL("nail-0-BUOjNCgQ.mp3",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,c_=""+new URL("nail-1-DUDiEIcQ.mp3",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,l_=""+new URL("nail-2-D-ZcTIo7.mp3",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,h_=""+new URL("nail-3-t57qwPBA.mp3",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,u_=""+new URL("phone-0-Bn9WPTCh.mp3",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,d_=""+new URL("phone-1--be2WSxB.mp3",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,p_=""+new URL("phone-2-D1lR9_CC.mp3",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,f_=""+new URL("phone-3-B2k1Jckt.mp3",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,m_=""+new URL("play-CXzpx8eR.mp3",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,g_=""+new URL("summary-CkIbXvaT.mp3",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,__=""+new URL("vent-0-CrOxBCy0.mp3",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,v_=""+new URL("vent-1-Dyouk-Hi.mp3",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,x_=""+new URL("vent-2--rpRSIPm.mp3",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,y_=""+new URL("vent-3-DXHvDz-P.mp3",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,b_=["hero","nail","vent","phone","summary","play"],Zr={en:{pageTitle:"One Peg, Three Unexpected Uses — 3D Interactive Presentation",brandText:"CLOTHES PEG · 3D DECK",canvasLabel:"Interactive 3D wooden clothes peg showcase",railLabel:"Presentation sections",controlsLabel:"Slide navigation controls",keyHint:"↑ / ↓ · Space · A Autoplay · 1–6 · F",navLabels:["Moodboard","01 Nail Grip","02 Car Diffuser","03 Phone & Cable","Summary","Peg Challenge"],prevLabel:"↑ Prev",prevAriaLabel:"Previous section or step",nextLabel:"Next ↓",nextAriaLabel:"Next step or section",fullscreenLabel:"Fullscreen",exitFullscreenLabel:"Exit Fullscreen",fullscreenAriaLabel:"Toggle fullscreen mode",tipLabel:"Tip:",stepWord:"Step",scrollCue:"Scroll or ↓",hero:{eyebrow:"Everyday Design Reimagined",title:"One Clothes Peg, Three Unexpected Uses",subtitle:"Follow one birch-and-steel clothes peg from an outdoor workbench, into a car cabin, and back to a home desk. Press Autoplay for hands-free voice narration, or step through in 3D.",ctaLabel:"Start 3D Scroll Demo ↓",scrollHint:"Or scroll down to lift the poster and enter the 3D scenes",specs:["01 · Outdoors · Nail Grip","02 · In Car · Vent Diffuser","03 · Indoors · Phone & Cable"]},useCases:{nail:{key:"nail",index:"01 / 03",sceneBadge:"Outdoor Workshop",property:"Jaw Clamp Force",accent:"terracotta",title:"Safety Nail Holder",tagline:"Keep fingers safely back while hammering small nails outdoors.",whyUnique:"Turns spring tension into a rigid wooden spacer so your hand grips the rear handle instead of the strike zone.",steps:["Squeeze the peg handles and clamp the nail shaft upright against the board.","Hold only the far peg handle while raising the claw hammer into position.","Drive the nail firmly with controlled hammer taps while fingers stay clear.","Release the peg jaws once the nail bites cleanly into the timber."],tip:"Use the inner jaw notch near the coil for thicker panel pins or picture hooks."},vent:{key:"vent",index:"02 / 03",sceneBadge:"Inside the Car",property:"Porous Natural Wood",accent:"botanical",title:"DIY Car Vent Diffuser",tagline:"Slow-release cabin freshness from raw birch grain with zero plastic.",whyUnique:"Unfinished birch fibers drink in essential oils and diffuse scent steadily as cool dashboard airflow passes over.",steps:["Pick an unpainted wooden peg whose open grain absorbs liquid like a sponge.","Drip 3–5 drops of essential oil onto the flat wooden arms before clipping.","Clamp the peg jaws firmly onto the center AC vent slat inside the car.","Run the cabin fan softly so steady airflow carries clean scent forward."],tip:"Refresh with two oil drops weekly — no batteries or synthetic refills needed."},phone:{key:"phone",index:"03 / 03",sceneBadge:"Home Desk",property:"Frame + Spring Geometry",accent:"steel",title:"Phone Stand & Desk Cable Dock",tagline:"A dual-peg viewing stand indoors plus a spring-eye cord keeper.",whyUnique:"Uses one crossed peg as a tilted phone easel while a desk-edge peg routes charging cords through its steel coil.",steps:["Lock one upright peg onto a flat base peg to form an angled tabletop easel.","Rest the smartphone securely against the tilted wood frame for viewing.","Clip a third peg onto the oak desk rim with its steel spring facing outward.","Thread the braided charging cord through the spring eye so it never drops."],tip:"Ideal for cramped study desks, bedside tables, or propping presenter notes."}},summary:{eyebrow:"Takeaway Recap",title:"Three Material Properties, Zero Waste",subtitle:"One simple everyday clamp solves three problems from yard to car to home.",cards:[{number:"01",accent:"terracotta",property:"Outdoors · Jaw Clamp Force",use:"Safety Nail Holder"},{number:"02",accent:"botanical",property:"Inside Car · Porous Wood",use:"Car Vent Diffuser"},{number:"03",accent:"steel",property:"Home Desk · Frame + Coil",use:"Phone Stand & Cable Dock"}],closingCue:"Thank You — Questions?"},play:{eyebrow:"Interactive Q&A Sandbox",title:"Explore the Clothes Peg in 3D",instruction:"Drag in the open stage to orbit 360° and click the wooden peg to snap its jaws.",backLabel:"Back to Start ↑"},narration:{hero:"Hey everyone! Welcome to One Clothes Peg, Three Unexpected Uses. Before we dive into 3D, check out this moodboard — one humble wooden spring peg is about to save your fingers, freshen your car, and rescue your phone. Let’s roll!",useCases:{nail:{intro:"Stop number one, outdoors! Ever whacked your own thumb trying to hammer a tiny nail? Yeah, ouch. Meet the Safety Nail Holder!",steps:["Squeeze the back handles and clamp that tiny nail upright on the board — your fingers stay safely out of the splash zone.","Hold only the far end of the peg while you line up the claw hammer right over the nail head.","Tap it in nice and steady! The peg takes all the risk while your fingers chill way back.","Once the nail bites firmly into the wood, pop the peg off and tap it flush. Zero bruised thumbs!"]},vent:{intro:"Next stop, hop inside the car! Forget pricey plastic air fresheners — raw birch wood is secretly a tiny scent sponge.",steps:["Grab an unpainted wooden peg so those open natural wood pores can soak up fragrance fast.","Drip three to five drops of your favorite essential oil right onto the wooden arms.","Clip the peg straight onto your dashboard air-con vent slat — takes two seconds!","Kick on a gentle breeze, and boom — fresh natural scent all across the cabin with zero plastic waste."]},phone:{intro:"Final stop, back to your home desk! Three simple pegs are about to upgrade your setup into a phone easel and cable catcher.",steps:["Snap one upright peg onto a flat base peg to build a neat angled mini-easel in seconds.","Prop your smartphone right into the wooden cradle — hands-free viewing with zero wobble.","Now clip a third peg onto the oak desk edge with its round steel spring facing out.","Thread your charging cable through the spring eye, and say goodbye to fishing behind the desk forever!"]}},summary:"Pretty clever, right? One everyday clothes peg, three real-life hacks — strong jaw grip outdoors, porous wood in the car, and clever spring geometry at your desk. Zero waste, maximum utility!",play:"Now it’s quiz time! Try the four quick questions in the Peg Challenge to test your memory — and go ahead, spin and click the 3D peg too!"}}},M_=Object.assign({"./assets/audio/en-ana/hero.mp3":Xg,"./assets/audio/en-ana/nail-0.mp3":qg,"./assets/audio/en-ana/nail-1.mp3":Yg,"./assets/audio/en-ana/nail-2.mp3":$g,"./assets/audio/en-ana/nail-3.mp3":jg,"./assets/audio/en-ana/phone-0.mp3":Zg,"./assets/audio/en-ana/phone-1.mp3":Kg,"./assets/audio/en-ana/phone-2.mp3":Jg,"./assets/audio/en-ana/phone-3.mp3":Qg,"./assets/audio/en-ana/play.mp3":e_,"./assets/audio/en-ana/summary.mp3":t_,"./assets/audio/en-ana/vent-0.mp3":n_,"./assets/audio/en-ana/vent-1.mp3":i_,"./assets/audio/en-ana/vent-2.mp3":s_,"./assets/audio/en-ana/vent-3.mp3":r_,"./assets/audio/en-ava/hero.mp3":o_,"./assets/audio/en-ava/nail-0.mp3":a_,"./assets/audio/en-ava/nail-1.mp3":c_,"./assets/audio/en-ava/nail-2.mp3":l_,"./assets/audio/en-ava/nail-3.mp3":h_,"./assets/audio/en-ava/phone-0.mp3":u_,"./assets/audio/en-ava/phone-1.mp3":d_,"./assets/audio/en-ava/phone-2.mp3":p_,"./assets/audio/en-ava/phone-3.mp3":f_,"./assets/audio/en-ava/play.mp3":m_,"./assets/audio/en-ava/summary.mp3":g_,"./assets/audio/en-ava/vent-0.mp3":__,"./assets/audio/en-ava/vent-1.mp3":v_,"./assets/audio/en-ava/vent-2.mp3":x_,"./assets/audio/en-ava/vent-3.mp3":y_}),gh={en:[{id:"en-ava",lang:"en",label:"Voice: Ava (Upbeat)",shortLabel:"Ava · Upbeat"},{id:"en-ana",lang:"en",label:"Voice: Ana (Playful)",shortLabel:"Ana · Playful"}]},S_=i=>i&&!/[.!?]$/.test(i)?`${i}.`:i;function Kr(i){const e=Zr.en.narration;if(i==="hero")return e.hero;if(i==="summary")return e.summary;if(i==="play")return e.play;const t=/^(nail|vent|phone)-([0-3])$/.exec(i);if(t){const n=t[1],s=Number(t[2]),r=e.useCases[n],o=S_(r.steps[s]??"");return s===0?`${r.intro} Step 1. ${o}`:`Step ${s+1}. ${o}`}return""}function w_(i,e){return M_[`./assets/audio/${i}/${e}.mp3`]??null}const E_={en:{play:"Autoplay",pause:"Pause",aria:"Play the presentation automatically with narration",voiceAria:"Switch narrator voice style"}},T_=i=>i<.5?2*i*i:1-Math.pow(-2*i+2,2)/2;function A_(){var Le,Ge;const i=()=>"en",e="speechSynthesis"in window?window.speechSynthesis:null,t=window.matchMedia("(max-width: 860px), (pointer: coarse)"),n=()=>t.matches,s=document.createElement("div");s.className="autoplay-dock",Object.assign(s.style,{position:"fixed",left:"max(12px, env(safe-area-inset-left))",bottom:"calc(0.85rem + env(safe-area-inset-bottom))",zIndex:"30",display:"flex",alignItems:"center",gap:"4px",pointerEvents:"none",fontFamily:"inherit"});const r=document.createElement("details");r.className="autoplay-caption",r.hidden=!0;const o=document.createElement("summary");o.textContent="Transcript";const a=document.createElement("p");a.setAttribute("aria-live","polite"),r.append(o,a);const c=document.createElement("button");c.type="button",Object.assign(c.style,{pointerEvents:"auto",display:"inline-flex",alignItems:"center",gap:"8px",padding:"0 10px",minHeight:"36px",borderRadius:"999px",border:"none",cursor:"pointer",fontWeight:"700",fontSize:"13px",background:"#c2512d",color:"#fff",boxShadow:"0 6px 18px rgba(194,81,45,0.35)",fontFamily:"inherit"});const l=document.createElement("button");l.type="button",l.className="autoplay-voice-btn",Object.assign(l.style,{pointerEvents:"auto",display:"inline-flex",alignItems:"center",gap:"6px",padding:"0 8px",minHeight:"36px",borderRadius:"999px",border:"1px solid rgba(255,255,255,0.65)",cursor:"pointer",fontWeight:"600",fontSize:"12px",background:"rgba(255, 252, 246, 0.94)",color:"#30251e",boxShadow:"0 4px 14px rgba(24,18,12,0.16)",backdropFilter:"blur(8px)",fontFamily:"inherit"}),s.append(r,l,c),document.body.append(s);let h=!1,u=!1,d=null,f="",g=!1;const v=()=>{g=!0};a.addEventListener("pointerdown",v,{passive:!0}),a.addEventListener("touchstart",v,{passive:!0}),a.addEventListener("wheel",v,{passive:!0});const m=($,te,A=!1)=>{(A||$!==f)&&(f=$,a.textContent=$,a.scrollTop=0,g=!1);const ve=te&&!!$;r.hidden=!ve,ve&&n()&&(r.open=!0)},p=()=>{h||u||(n()&&d?m(Kr(d),!0):(r.hidden=!0,n()||(r.open=!1)))},M=()=>{if(h||u){n()&&!r.hidden&&(r.open=!0);return}p()};(Le=t.addEventListener)==null||Le.call(t,"change",M);const b={en:0},_=()=>gh[i()][b[i()]],D=()=>{const $=i(),te=E_[$],A=_();c.innerHTML=h?`<span aria-hidden="true">❚❚</span><span>${te.pause}</span>`:`<span aria-hidden="true">▶</span><span>${te.play}</span>`,c.setAttribute("aria-label",te.aria),c.setAttribute("aria-pressed",String(h)),l.innerHTML=`<span aria-hidden="true">🎙</span><span>${A.shortLabel}</span><span aria-hidden="true">↻</span>`,l.setAttribute("aria-label",`${te.voiceAria}: ${A.label}`),l.title=A.label};D();const T=new MutationObserver(D);T.observe(document.documentElement,{attributes:!0,attributeFilter:["lang"]});let C=[];const I=()=>{C=(e==null?void 0:e.getVoices())??[]};I(),(Ge=e==null?void 0:e.addEventListener)==null||Ge.call(e,"voiceschanged",I);const S=$=>{const te=ve=>C.find(N=>ve.test(N.lang)),A=["Natural","Aria","Jenny","Google UK English","Hazel","Google US English","Zira"];for(const ve of A){const N=C.find(Z=>/^en/i.test(Z.lang)&&Z.name.includes(ve));if(N)return N}return te(/^en/i)??null},y=new Audio;let P;const G={usingAudio:!1,fallbackAt:0},V=()=>{P==null||P(),y.pause()},U=($,te)=>{if(!e||!$){te();return}e.cancel();const A=new SpeechSynthesisUtterance($),ve=S();ve&&(A.voice=ve),A.lang=(ve==null?void 0:ve.lang)??"en-GB",A.rate=1.15,A.pitch=1.08;const N=()=>{window.clearTimeout(Z),A.onend=A.onerror=null,P===N&&(P=void 0),te()},Z=window.setTimeout(N,1e3+$.length*75);P=N,A.onend=A.onerror=N,e.speak(A)};let X=0;const O=($,te,A=!0)=>new Promise(ve=>{if(m($,A,!0),!$){G.usingAudio=!1,G.fallbackAt=0,ve();return}const N=++X;V(),e==null||e.cancel();const Z=te?w_(_().id,te):null;if(Z){G.usingAudio=!0,G.fallbackAt=0;let ne=!1,oe=0;const ue=J=>{window.clearTimeout(oe),oe=window.setTimeout(()=>{y.pause(),x()},J)},w=()=>ne?!1:(ne=!0,window.clearTimeout(oe),y.onloadedmetadata=null,y.onended=null,y.onerror=null,P=void 0,!0),x=()=>{w()&&ve()},H=()=>{w()&&(y.pause(),G.usingAudio=!1,G.fallbackAt=performance.now(),N===X?U($,ve):ve())};ue(Math.max(15e3,$.length*140)),P=x,y.onloadedmetadata=()=>{Number.isFinite(y.duration)&&y.duration>0&&ue(Math.max(15e3,Math.ceil((y.duration+6)*1e3)))},y.src=Z,y.onended=x,y.onerror=H,y.play().catch(H);return}G.usingAudio=!1,G.fallbackAt=performance.now(),U($,ve)}),j=()=>{const $=document.getElementById("stage"),te=($==null?void 0:$.clientHeight)||window.innerHeight,A=Array.from(document.querySelectorAll("[data-section]")),ve=[];return A.forEach((N,Z)=>{const ne=N.getBoundingClientRect().top+window.scrollY,oe=Math.max(0,N.offsetHeight-te);Z>0&&ve.push({from:ne-te,to:Math.ceil(ne)+1,minMs:2200});const ue=N.dataset.section;if(ue==="nail"||ue==="vent"||ue==="phone")for(let w=0;w<4;w++){const x=ne+oe*w/4,H=w===0?Math.ceil(ne)+1:Math.ceil(x)+1,J=Math.max(H,Math.floor(ne+oe*(w+1)/4)-2),ce=`${ue}-${w}`;ve.push({from:H,to:J,minMs:3e3,text:Kr(ce),audioKey:ce})}else if(ue==="hero"||ue==="summary"||ue==="play"){const w=ue==="hero"?0:ne;ve.push({from:w,to:w+oe,minMs:ue==="play"?2e3:1800,text:Kr(ue),audioKey:ue})}}),ve};let B=0,z=0,F;const ee=($,te,A,ve,N,Z)=>new Promise(ne=>{const oe=performance.now();let ue=!1;const w=()=>{ue||(ue=!0,F===w&&(F=void 0),ne())};F=w;const x=()=>{if(ve!==B){w();return}let H=0;if(N&&G.usingAudio)Number.isFinite(y.duration)&&y.duration>0&&(H=Math.min(1,Math.max(0,y.currentTime/y.duration)));else{const J=N&&G.fallbackAt>oe?G.fallbackAt:oe;H=Math.min(1,Math.max(0,(performance.now()-J)/A))}if(te>$){const J=N?H:T_(H);window.scrollTo({top:$+(te-$)*J,behavior:"instant"})}if(N&&!g&&!r.hidden){const J=a.scrollHeight-a.clientHeight;if(J>2){const ce=Math.min(1,Math.max(0,(H-.18)/.6599999999999999));a.scrollTop=ce*J}}if(N&&G.usingAudio){if(Z()){te>$&&window.scrollTo({top:te,behavior:"instant"}),w();return}z=requestAnimationFrame(x);return}H<1?z=requestAnimationFrame(x):w()};x()}),de=async()=>{const $=++B;h=!0,D();const te=j(),A=window.scrollY;let ve=te.findIndex(N=>N.to>A+4||!!N.text&&N.to-N.from<=20&&A>=N.from-4&&A<=N.to+24);for(ve<0&&(ve=0,window.scrollTo({top:0,behavior:"instant"})),te[ve]&&!te[ve].text&&(y.src="data:audio/wav;base64,UklGRnQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YVAAAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==",y.play().catch(()=>{}));ve<te.length;ve++){if($!==B)return;const N=te[ve],Z=Math.max(N.from,Math.min(window.scrollY,N.to)),ne=N.text?N.text.split(/\s+/).length:0,oe=N.to-N.from,ue=oe>0?(N.to-Z)/oe:1,w=Math.max(N.minMs,ne*270+400)*ue;if(!N.text)r.hidden=!0,await ee(Z,N.to,Math.max(w,600),$,!1,()=>!0);else{let x=!1;const H=O(N.text,N.audioKey,!0).finally(()=>{x=!0});await Promise.all([ee(Z,N.to,Math.max(w,600),$,!0,()=>x),H])}if($!==B)return;await new Promise(x=>setTimeout(x,N.text?150:0))}$===B&&le()},le=()=>{B++,cancelAnimationFrame(z),F==null||F(),X++,V(),e==null||e.cancel(),h=!1,u=!1,D(),p()},L=()=>h?le():void de();c.addEventListener("click",$=>{$.stopPropagation(),L()}),l.addEventListener("click",$=>{$.stopPropagation();const te=i();b[te]=(b[te]+1)%gh[te].length,D()});const Y=$=>{h&&!s.contains($.target)&&le()},he=$=>{var A;const te=(A=$.target)==null?void 0:A.tagName;if(!(te==="INPUT"||te==="TEXTAREA"||r.contains($.target))){if($.key==="a"||$.key==="A"){$.preventDefault(),L();return}h&&$.target!==c&&$.target!==l&&le()}};return window.addEventListener("wheel",Y,{passive:!0}),window.addEventListener("touchstart",Y,{passive:!0}),window.addEventListener("keydown",he,!0),{playStep:($,te)=>{le();const A=B;u=!0;const ve=`${$}-${te}`,N=Kr(ve);return O(N,ve,n()).finally(()=>{A===B&&(u=!1,p())})},setScrollTranscript:$=>{d=$,p()},stop:le,dispose:()=>{var $;le(),T.disconnect(),($=t.removeEventListener)==null||$.call(t,"change",M),a.removeEventListener("pointerdown",v),a.removeEventListener("touchstart",v),a.removeEventListener("wheel",v),window.removeEventListener("wheel",Y),window.removeEventListener("touchstart",Y),window.removeEventListener("keydown",he,!0),s.remove()}}}const _h=["nail","vent","phone"],C_=`
${_h.map(i=>`[data-section="${i}"] .story-card`).join(`,
`)} { display: none !important; }
.step-chip, .step-callout { position: fixed; pointer-events: none; z-index: 6; visibility: hidden; }
.step-chip { left: 24px; top: 76px; display: flex; align-items: center; gap: 10px; padding: 8px 16px 8px 10px;
  border-radius: 999px; background: rgba(255,252,246,0.92); box-shadow: 0 6px 20px rgba(0,0,0,0.12);
  font-size: 15px; font-weight: 700; color: #1d1a16; visibility: hidden; }
.step-chip .idx { background: #c2512d; color: #fff; border-radius: 999px; padding: 3px 9px; font-size: 12px; letter-spacing: .04em; }
.step-chip .badge { font-weight: 500; color: #6b6258; font-size: 13px; }
.step-callout { inset: auto max(12px, env(safe-area-inset-right)) calc(5.6rem + env(safe-area-inset-bottom)) max(12px, env(safe-area-inset-left)); max-width: 28rem; margin-inline: auto; padding: 8px 12px; border-radius: 12px; background: #fffcf6; border-left: 4px solid #c2512d; box-shadow: 0 6px 18px rgba(0,0,0,0.15); color: #1d1a16; visibility: hidden; }
.step-callout-header { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.step-listen { pointer-events: auto; min-height: 34px; padding: 0 9px; border-radius: 8px; border: 1px solid #d9c0b4; background: #fff; color: #7c3019; font: inherit; font-size: 13px; font-weight: 700; }
.step-callout .step-no { display: block; font-size: 11px; font-weight: 800; letter-spacing: .1em; color: #c2512d; margin-bottom: 4px; text-transform: uppercase; }
.step-callout .step-text { font-size: 15.5px; line-height: 1.4; font-weight: 600; }
.step-on { visibility: visible; }
@media (max-width: 860px), (pointer: coarse) {
  .step-chip, .step-callout { display: none; }
}
`;function R_(i,e,t){const n=document.createElement("style");n.textContent=C_,document.head.append(n);const s=v=>{const m=document.createElement("div");return m.className=v,document.body.append(m),m},r=s("step-chip"),o=s("step-callout");o.innerHTML='<div class="step-callout-header"><span class="step-no"></span><button type="button" class="step-listen">Listen</button></div><span class="step-text"></span>';const a=o.querySelector(".step-no"),c=o.querySelector(".step-text"),l=o.querySelector(".step-listen");let h="",u,d;l.addEventListener("click",()=>{if(d){e();return}if(!u)return;const{section:v,index:m}=u;d=i(v,m),l.textContent="Stop",d.finally(()=>{d=void 0,l.textContent="Listen"})});const f=()=>{h&&(r.classList.remove("step-on"),o.classList.remove("step-on"),t(null),h="",u=void 0)};return{update:(v,m)=>{var C,I,S,y,P,G,V;if(!v||!_h.includes(v)){f();return}const p=document.querySelector(`[data-section="${v}"]`),M=p?Array.from(p.querySelectorAll(".step-item")):[];if(!p||!M.length){f();return}const b=M.length,_=Math.min(b-1,Math.floor(m*b)),D=`${v}`;if(!h.startsWith(D)){const U=((I=(C=p.querySelector(".card-index"))==null?void 0:C.textContent)==null?void 0:I.trim())??"",X=((y=(S=p.querySelector(".card-title"))==null?void 0:S.textContent)==null?void 0:y.trim())??"",O=((G=(P=p.querySelector(".scene-badge"))==null?void 0:P.textContent)==null?void 0:G.trim())??"";r.innerHTML=`<span class="idx">${U}</span><span>${X}</span><span class="badge">${O}</span>`}r.classList.add("step-on");const T=`${D}|${_}`;if(T!==h){a.textContent=`Step ${_+1} / ${b}`;const U=M[_].querySelectorAll("span");c.textContent=(((V=U[U.length-1])==null?void 0:V.textContent)??M[_].textContent??"").trim(),u={section:v,index:_},t(`${v}-${_}`),h=T}o.classList.add("step-on")},dispose(){f(),n.remove();for(const v of[r,o])v.remove()}}}function P_(i,e,t){const{camera:n,look:s,props:r}=i,o=Array.from(document.querySelectorAll("[data-section]")),a=o.map(L=>L.dataset.section??""),c=o.length,l=window.matchMedia("(prefers-reduced-motion: reduce)").matches,h=L=>Math.min(1,Math.max(0,L)),u=(L,Y,he)=>h((L-Y)/(he-Y)),d=L=>L*L*(3-2*L),f=L=>L<.5?4*L*L*L:1-Math.pow(-2*L+2,3)/2;let g=[],v=[];const m=i.renderer.domElement;let p=m.clientHeight;const M=()=>{p=m.clientHeight,g=o.map(L=>L.getBoundingClientRect().top+window.scrollY),v=o.map(L=>L.offsetHeight)};M();const b=new ResizeObserver(()=>M());o.forEach(L=>b.observe(L)),window.addEventListener("resize",M);const _=L=>{for(let he=c-1;he>=1;he--)if(L>=g[he]-p){if(L<g[he])return{mode:"travel",i:he,p:(L-(g[he]-p))/p};const ae=Math.max(1,v[he]-p);return{mode:"demo",i:he,p:h((L-g[he])/ae)}}const Y=Math.max(1,v[0]-p);return{mode:"demo",i:0,p:h(L/Y)}},D=r.shots,T=(L,Y,he)=>{switch(L){case"hero":return D.hero(Y+he*.02);case"nail":return Y<.14?C(D.nailWide(),D.nailClose(0),f(u(Y,0,.14))):D.nailClose(u(Y,.14,1));case"vent":return D.vent(Y);case"phone":return Y<.1?C(D.roomWide(),D.phone(0,n.aspect),f(u(Y,0,.1))):D.phone(u(Y,.1,1),n.aspect);case"summary":return D.aerial(Y+he*.01);case"play":return D.play();default:return D.aerial(0)}},C=(L,Y,he)=>({pos:L.pos.clone().lerp(Y.pos,he),look:L.look.clone().lerp(Y.look,he)}),I=(L,Y)=>L==="nail"&&Y==="vent"?{via:[D.carOutside(),D.carWindshield()],fades:[[.86,.1]]}:L==="vent"&&Y==="phone"?{via:[D.carExit(),D.door(),D.doorway()],fades:[[.1,.1]],door:[.4,.62]}:L==="phone"&&Y==="summary"?{via:[D.roomWide()],fades:[[.5,.22]]}:L==="summary"&&Y==="play"?{via:[D.door(),D.doorway(),D.roomWide()],fades:[],door:[0,.01]}:L==="hero"&&Y==="nail"?{via:[],fades:[]}:{via:[],fades:[[.5,.25]]},S=(L,Y,he,ae)=>{const Ie=T(L,1,ae),Te=T(Y,0,ae),Le=I(L,Y),Ge=[Ie,...Le.via,Te],$=f(he);let te;if(Ge.length===2)te=C(Ie,Te,$);else{const ve=new Ri(Ge.map(Z=>Z.pos),!1,"centripetal"),N=new Ri(Ge.map(Z=>Z.look),!1,"centripetal");te={pos:ve.getPoint($),look:N.getPoint($)}}let A=0;for(const[ve,N]of Le.fades)A=Math.max(A,1-h(Math.abs(he-ve)/N));return{shot:te,fade:d(A),door:Le.door?d(u(he,Le.door[0],Le.door[1])):null}},y=L=>a.indexOf(L),P=y("nail"),G=y("vent"),V=y("phone"),U=y("summary"),X=y("play");let O=window.scrollY,j=-1,B=-1,z=!1;const F=(L,Y)=>L<0?0:Y.i>L?1:Y.i<L?0:Y.mode==="demo"?Y.p:0,ee=(L,Y)=>{const he=window.scrollY;O=l?he:O+(he-O)*(1-Math.exp(-L*7)),Math.abs(he-O)<.3&&(O=he);const ae=_(O),Ie=he+p/2;let Te=0;for(let x=0;x<c;x++)Ie>=g[x]&&(Te=x);Te!==j&&(j=Te,e==null||e(Te));const Le=_(he),Ge=Le.mode==="demo"&&Le.i===Te?Le.p:Le.i>Te?1:0;Math.abs(Ge-B)>5e-4&&(B=Ge,t==null||t(Te,Ge)),r.poseNail(F(P,ae),Y),r.poseVent(F(G,ae),Y,L),r.posePhone(F(V,ae));let $=0;U>=0&&ae.i===U?$=ae.mode==="travel"?ae.p:1:U>=0&&ae.i===U+1&&ae.mode==="travel"&&($=1-ae.p),r.poseSummary($,Y,n.position,s);const te=a[ae.i];let A,ve=0,N=ae.i>=V&&V>=0?1:0,Z=te;if(ae.mode==="travel"){const x=S(a[ae.i-1],te,ae.p,Y);A=x.shot,ve=x.fade,x.door!==null&&(N=x.door),Z=ae.p<.5?a[ae.i-1]:te}else A=T(te,ae.p,Y);z||(n.position.copy(A.pos),s.copy(A.look)),i.setFade(ve),le.update(Le.mode==="demo"?a[Le.i]:null,Le.p),r.doorPivot.rotation.y=N*1.45;const ne=r.focus;Z==="vent"?(i.setFocus(ne.car,3.2),i.scene.environmentIntensity=.7):Z==="phone"||Z==="play"?(i.setFocus(ne.study,3),i.scene.environmentIntensity=.5):Z==="summary"?(i.setFocus(new R(0,0,-1),13),i.scene.environmentIntensity=.85):(i.setFocus(ne.yard,3.5),i.scene.environmentIntensity=.85);const oe=U>=0&&ae.i>=U&&!(ae.i===U&&ae.mode==="travel"&&ae.p<.5),ue=i.peg.group;ue.position.copy(oe?r.PLAY_SPOT:r.HERO_SPOT),z||(ue.rotation.set(0,oe?.7:.35,0),i.peg.setOpen(ae.i===0?(Math.sin(Y*1.3)*.5+.5)*.8:0));const w=X>=0&&ae.i===X&&(ae.mode==="demo"||ae.p>.97);w!==z&&(z=w,i.setInteractive(w))};i.onFrame=ee;const de=A_(),le=R_(de.playStep,de.stop,de.setScrollTranscript);return()=>{i.onFrame=null,de.dispose(),le.dispose(),b.disconnect(),window.removeEventListener("resize",M),z&&i.setInteractive(!1)}}const Zs=[0,.3,.58,.88],nc=i=>Math.min(1,Math.max(0,i)),Ks=i=>i.replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;");function I_(i,e){return`
    <div class="hero-poster-shell" data-narration-intro="${Ks(i.narration.hero)}">
      <div class="hero-poster-board">
        ${Dh(e)}
      </div>
      <footer class="hero-poster-cta">
        <button type="button" class="primary-btn hero-poster-btn" id="btn-start">${i.hero.ctaLabel}</button>
        <p class="hero-poster-hint">${i.hero.scrollHint}</p>
      </footer>
    </div>
  `}function ic(i,e){const t=i.steps.length,n=e.narration.useCases[i.key],s=i.steps.map((r,o)=>`
      <li class="step-list-row">
        <button
          type="button"
          class="step-item ${o===0?"is-active":"is-upcoming"}"
          data-step-index="${o}"
          data-narration="${Ks(n.steps[o]??r)}"
        >
          <span class="step-num">${o+1}</span>
          <span>${r}</span>
        </button>
      </li>`).join("");return`
    <div class="section-sticky" data-narration-intro="${Ks(n.intro)}">
      <article class="story-card story-card--${i.accent}">
        <div class="card-meta">
          <span class="card-index">${i.index}</span>
          <span class="scene-badge">${i.sceneBadge}</span>
          <span class="property-pill property-pill--${i.accent}">${i.property}</span>
        </div>
        <h2 class="card-title">${i.title}</h2>
        <p class="card-tagline">${i.tagline}</p>
        <div class="step-progress">
          <div class="step-progress__header">
            <span class="step-progress__label" data-step-progress-text>${e.stepWord} 1 / ${t}</span>
            <span class="scroll-cue">${e.scrollCue}</span>
          </div>
          <div class="step-progress__track">
            <div class="step-progress__fill" data-step-progress-fill></div>
          </div>
        </div>
        <p class="card-why">${i.whyUnique}</p>
        <ol class="step-list">${s}</ol>
        <p class="card-tip"><strong>${e.tipLabel}</strong> ${i.tip}</p>
      </article>
    </div>
  `}function L_(i){const e=i.summary.cards.map(t=>`
      <div class="summary-card">
        <div class="summary-num">${t.number} &middot; ${t.property}</div>
        <div class="summary-prop">${t.use}</div>
      </div>`).join("");return`
    <div class="section-sticky" data-narration-intro="${Ks(i.narration.summary)}">
      <div class="summary-header">
        <span class="eyebrow">${i.summary.eyebrow}</span>
        <h2 class="summary-title">${i.summary.title}</h2>
        <p class="summary-subtitle">${i.summary.subtitle}</p>
      </div>
      <div class="summary-footer">
        <div class="summary-grid">${e}</div>
        <div class="closing-cue">${i.summary.closingCue}</div>
      </div>
    </div>
  `}function D_(i){return`
    <div class="section-sticky peg-quiz-scene" data-narration-intro="${Ks(i.narration.play)}">
      <article class="peg-quiz-panel" aria-labelledby="peg-quiz-title" data-peg-quiz></article>
      <button type="button" class="peg-quiz-restart" id="btn-top">${i.play.backLabel}</button>
    </div>
  `}function U_(i){if(!(!i||window.matchMedia("(prefers-reduced-motion: reduce)").matches))for(let e=0;e<16;e++){const t=document.createElement("span");t.className="mote";const n=3+e%4*1.5;t.style.width=`${n}px`,t.style.height=`${n}px`,t.style.left=`${(e*19+7)%96}%`,t.style.top=`${(e*23+15)%92}%`,t.style.setProperty("--dx",`${(e%5-2)*12}px`),t.style.animationDuration=`${8+e%5*2.5}s`,t.style.animationDelay=`${-(e*1.1)}s`,i.appendChild(t)}}function N_(){U_(document.getElementById("ambient-motes"));const i=Array.from(document.querySelectorAll("[data-section]")),e=document.getElementById("stage");if(!e)throw new Error("Missing #stage canvas");const t=document.getElementById("slide-rail"),n=document.getElementById("slide-counter"),s=document.getElementById("brand-text"),r=document.getElementById("key-hint"),o=document.querySelector(".presenter-bar"),a=document.getElementById("btn-prev"),c=document.getElementById("btn-next"),l=document.getElementById("btn-fullscreen"),h=Nh();Sh();let u="en",d=0,f=!1,g=null;const v=i.map(()=>0),m=z=>{var F;return!!((F=i[z])!=null&&F.classList.contains("section--long"))},p=z=>{const F=window.matchMedia("(prefers-reduced-motion: reduce)").matches;window.scrollTo({top:z,behavior:F?"auto":"smooth"})},M=z=>Math.ceil(z.getBoundingClientRect().top+window.scrollY),b=(z,F)=>{const ee=Math.max(0,z.offsetHeight-window.innerHeight),de=Math.max(0,Math.min(Zs.length-1,F));return M(z)+Math.round(ee*Zs[de])+8},_=(z,F=0)=>{const ee=Math.max(0,Math.min(i.length-1,z)),de=i[ee];if(de){if(m(ee)&&F>0){g={sectionIndex:ee,stepIndex:F,until:performance.now()+750},p(b(de,F));return}g=m(ee)?{sectionIndex:ee,stepIndex:0,until:performance.now()+750}:null,p(ee===0?0:M(de)+8)}},D=(z,F)=>{const ee=nc(F);v[z]=ee;const de=i[z];if(!de)return;const le=de.querySelectorAll(".step-item");if(!le.length)return;const L=Math.min(le.length-1,Math.floor(ee*le.length));le.forEach((ae,Ie)=>{ae.classList.toggle("is-done",Ie<L),ae.classList.toggle("is-active",Ie===L),ae.classList.toggle("is-upcoming",Ie>L),Ie===L?ae.setAttribute("aria-current","step"):ae.removeAttribute("aria-current")});const Y=de.querySelector("[data-step-progress-fill]");if(Y){const ae=Math.max(8,Math.round(ee*100));Y.style.width=`${ae}%`}const he=de.querySelector("[data-step-progress-text]");he&&(he.textContent=`${Zr[u].stepWord} ${L+1} / ${le.length}`)},T=z=>{if(g&&g.sectionIndex===z&&performance.now()<g.until)return g.stepIndex;const F=i[z];if(!F)return 0;const ee=Math.max(1,F.offsetHeight-window.innerHeight),de=nc((window.scrollY-M(F))/ee),le=Math.max(de,v[z]??0);return Math.min(3,Math.floor(le*4))},C=z=>{const F=d,ee=i[F];if(!ee)return;if(m(F)){const L=T(F)+z;if(L>=0&&L<Zs.length){g={sectionIndex:F,stepIndex:L,until:performance.now()+750},D(F,Math.max(Zs[L]+.02,0)),p(b(ee,L));return}}const de=Math.max(0,Math.min(i.length-1,F+z));de!==F&&(z<0&&m(de)?_(de,Zs.length-1):_(de,0))},I=[];t&&i.forEach((z,F)=>{const ee=document.createElement("button");ee.type="button",ee.className="rail-btn",ee.innerHTML='<span class="rail-label"></span><span class="rail-dot" aria-hidden="true"></span>',ee.addEventListener("click",()=>_(F)),t.appendChild(ee),I.push(ee)});const S=()=>{const z=Zr[u];l&&(l.textContent=document.fullscreenElement?z.exitFullscreenLabel:z.fullscreenLabel,l.setAttribute("aria-label",z.fullscreenAriaLabel))},y=z=>{var le,L;u=z;const F=Zr[u];document.documentElement.lang=u,document.title=F.pageTitle,e.setAttribute("aria-label",F.canvasLabel),t==null||t.setAttribute("aria-label",F.railLabel),o==null||o.setAttribute("aria-label",F.controlsLabel),s&&(s.textContent=F.brandText),r&&(r.textContent=F.keyHint),a&&(a.textContent=F.prevLabel,a.setAttribute("aria-label",F.prevAriaLabel)),c&&(c.textContent=F.nextLabel,c.setAttribute("aria-label",F.nextAriaLabel)),S();const ee={hero:I_(F,u),nail:ic(F.useCases.nail,F),vent:ic(F.useCases.vent,F),phone:ic(F.useCases.phone,F),summary:L_(F),play:D_(F)};i.forEach((Y,he)=>{const ae=Y.dataset.section??"";ee[ae]&&(Y.innerHTML=ee[ae]),Y.classList.toggle("is-visible",he===d),Y.classList.contains("section--long")&&(D(he,v[he]??0),Y.querySelectorAll(".step-item[data-step-index]").forEach(Ie=>{Ie.addEventListener("click",()=>{const Te=Number(Ie.dataset.stepIndex??0);_(he,Te)})}))}),I.forEach((Y,he)=>{const ae=Y.querySelector(".rail-label");ae&&(ae.textContent=F.navLabels[he]??`Slide ${he+1}`)});const de=document.querySelector("[data-peg-quiz]");de&&h.mount(de,u),(le=document.getElementById("btn-start"))==null||le.addEventListener("click",()=>_(1)),(L=document.getElementById("btn-top"))==null||L.addEventListener("click",()=>_(0))},P=z=>{var ee;d=z;const F=((ee=i[z])==null?void 0:ee.dataset.section)??b_[z]??"hero";if(document.body.dataset.activeSection=F,n){const de=String(z+1).padStart(2,"0"),le=String(i.length).padStart(2,"0");n.textContent=`${de} / ${le}`}I.forEach((de,le)=>{const L=le===z;de.classList.toggle("is-active",L),L?de.setAttribute("aria-current","step"):de.removeAttribute("aria-current")}),i.forEach((de,le)=>{de.classList.toggle("is-visible",le===z)}),a&&(a.disabled=z<=0),c&&(c.disabled=z>=i.length-1)},G=()=>{if(f)return;const z=i[d];if(!z||!z.classList.contains("section--long"))return;const F=Math.max(1,z.offsetHeight-window.innerHeight),ee=nc((window.scrollY-M(z))/F);D(d,ee)};y("en");const V=Wg(e),X=P_(V,P,(z,F)=>{f=!0,D(z,F)});window.addEventListener("scroll",G,{passive:!0}),P(0),a==null||a.addEventListener("click",()=>C(-1)),c==null||c.addEventListener("click",()=>C(1));const O=document.fullscreenEnabled&&typeof document.documentElement.requestFullscreen=="function";l&&(l.hidden=!O);const j=async()=>{if(O)try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{}};l==null||l.addEventListener("click",()=>{j()}),document.addEventListener("fullscreenchange",S);const B=z=>{var ee;if(z.ctrlKey||z.metaKey||z.altKey)return;const F=(ee=z.target)==null?void 0:ee.tagName;if(!(F==="INPUT"||F==="TEXTAREA"||F==="SELECT"))if(z.key==="ArrowDown"||z.key==="PageDown")z.preventDefault(),C(1);else if(z.key==="ArrowUp"||z.key==="PageUp")z.preventDefault(),C(-1);else if(z.key===" ")F!=="BUTTON"&&F!=="A"&&(z.preventDefault(),C(1));else if(z.key==="Home")z.preventDefault(),_(0);else if(z.key==="End")z.preventDefault(),_(i.length-1);else if(z.key>="1"&&z.key<="6"){const de=Number(z.key)-1;de<i.length&&(z.preventDefault(),_(de))}else(z.key==="f"||z.key==="F")&&(z.preventDefault(),j())};window.addEventListener("keydown",B),window.addEventListener("beforeunload",()=>{window.removeEventListener("keydown",B),window.removeEventListener("scroll",G),document.removeEventListener("fullscreenchange",S),X(),V.dispose()})}N_()})();
