var B_=Object.defineProperty;var H_=(jn,fn,ui)=>fn in jn?B_(jn,fn,{enumerable:!0,configurable:!0,writable:!0,value:ui}):jn[fn]=ui;var xh=(jn,fn,ui)=>H_(jn,typeof fn!="symbol"?fn+"":fn,ui);(function(){"use strict";var jn=document.createElement("style");jn.textContent=`:root{--ink: #1a1613;--ink-muted: #4b433b;--ink-soft: #6f6459;--surface: rgba(252, 249, 244, .76);--surface-strong: rgba(255, 253, 249, .86);--border: rgba(26, 22, 19, .13);--border-glass: rgba(255, 255, 255, .58);--shadow: 0 14px 36px rgba(18, 14, 10, .14);--wood: #c58940;--terracotta: #c85232;--terracotta-soft: rgba(200, 82, 50, .14);--steel: #2e67a3;--steel-soft: rgba(46, 103, 163, .14);--botanical: #2b7a53;--botanical-soft: rgba(43, 122, 83, .14);--bg-top: #f6f1e7;--bg-bottom: #ece2d0;--glow-a: rgba(217, 176, 119, .22);--glow-b: rgba(180, 145, 102, .14);--font-display: "Fraunces", Georgia, "Times New Roman", serif;--font-sans: "Plus Jakarta Sans", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;--font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace}*,*:before,*:after{box-sizing:border-box}html{color-scheme:light;overflow-x:clip;overflow-anchor:none}body{margin:0;min-height:100vh;color:var(--ink);font-family:var(--font-sans);line-height:1.5;background:transparent;overflow-x:clip;overflow-anchor:none;-webkit-font-smoothing:antialiased}body[data-active-section=hero]{--bg-top: #f6f1e7;--bg-bottom: #ece2d0;--glow-a: rgba(217, 176, 119, .24);--glow-b: rgba(185, 192, 200, .16)}body[data-active-section=nail]{--bg-top: #eef4f7;--bg-bottom: #e5dfd3;--glow-a: rgba(200, 82, 50, .14);--glow-b: rgba(122, 168, 120, .16)}body[data-active-section=vent]{--bg-top: #e8f0ed;--bg-bottom: #d6e4de;--glow-a: rgba(43, 122, 83, .16);--glow-b: rgba(120, 150, 170, .16)}body[data-active-section=phone]{--bg-top: #eff3f8;--bg-bottom: #e0e8f2;--glow-a: rgba(46, 103, 163, .15);--glow-b: rgba(217, 176, 119, .16)}body[data-active-section=summary]{--bg-top: #f5f0e6;--bg-bottom: #e8decc;--glow-a: rgba(217, 176, 119, .2);--glow-b: rgba(43, 122, 83, .14)}body[data-active-section=play]{--bg-top: #f3ece0;--bg-bottom: #e5d8c2;--glow-a: rgba(197, 137, 64, .2);--glow-b: rgba(185, 192, 200, .16)}.ambient-layer{position:fixed;top:0;right:0;bottom:0;left:0;z-index:0;pointer-events:none;overflow:hidden;background:linear-gradient(165deg,var(--bg-top) 0%,var(--bg-bottom) 100%);transition:background .65s ease}.ambient-grid{position:absolute;top:0;right:0;bottom:0;left:0;background-image:radial-gradient(rgba(26,22,19,.065) 1px,transparent 1px);background-size:28px 28px;-webkit-mask-image:radial-gradient(circle at 50% 45%,rgba(0,0,0,.7),transparent 90%);mask-image:radial-gradient(circle at 50% 45%,rgba(0,0,0,.7),transparent 90%)}.ambient-glow{position:absolute;border-radius:999px;filter:blur(60px);transition:background .65s ease,transform .9s ease}.ambient-glow--top{width:52vw;height:52vw;max-width:680px;max-height:680px;top:-16%;right:-10%;background:radial-gradient(circle,var(--glow-a) 0%,transparent 70%)}.ambient-glow--bottom{width:48vw;height:48vw;max-width:620px;max-height:620px;bottom:-18%;left:-8%;background:radial-gradient(circle,var(--glow-b) 0%,transparent 70%)}.ambient-motes{position:absolute;top:0;right:0;bottom:0;left:0}.mote{position:absolute;border-radius:50%;background:#8a5c2a38;animation:float-mote linear infinite}@keyframes float-mote{0%{transform:translateZ(0) scale(.9);opacity:0}20%{opacity:.6}80%{opacity:.45}to{transform:translate3d(var(--dx, 14px),-70px,0) scale(1.1);opacity:0}}#stage{position:fixed;top:0;right:0;bottom:0;left:0;width:100%;height:100%;height:100lvh;z-index:1;pointer-events:none;display:block}.topbar{position:fixed;top:env(safe-area-inset-top);left:env(safe-area-inset-left);right:env(safe-area-inset-right);z-index:10;display:flex;align-items:center;justify-content:space-between;padding:.75rem clamp(1rem,2.8vw,2rem);pointer-events:none}.brand-badge,.topbar-actions{display:inline-flex;align-items:center;gap:.6rem;padding:.38rem .8rem;border-radius:999px;background:var(--surface-strong);border:1px solid var(--border-glass);box-shadow:0 6px 20px #18120c1a;-webkit-backdrop-filter:blur(12px) saturate(1.15);backdrop-filter:blur(12px) saturate(1.15);pointer-events:auto}.brand-badge{font-family:var(--font-mono);font-size:.7rem;font-weight:500;letter-spacing:.08em;color:var(--ink-muted)}.brand-dot{width:8px;height:8px;border-radius:50%;background:var(--wood);box-shadow:0 0 0 3px #c589403d}.slide-counter{font-family:var(--font-mono);font-size:.76rem;font-weight:600;color:var(--ink);padding-right:.45rem;border-right:1px solid var(--border)}.icon-btn,.nav-btn,.primary-btn{font-family:var(--font-sans);font-weight:600;cursor:pointer;border-radius:999px;border:1px solid var(--border);background:transparent;color:var(--ink);transition:background-color .2s ease,transform .15s ease,border-color .2s ease}.icon-btn{padding:.24rem .62rem;font-size:.74rem}.icon-btn:hover,.nav-btn:hover:not(:disabled){background:#1a161312}.icon-btn:focus-visible,.nav-btn:focus-visible,.primary-btn:focus-visible,.rail-btn:focus-visible,.step-item:focus-visible{outline:2.5px solid var(--wood);outline-offset:2px}.slide-rail{position:fixed;right:clamp(.6rem,1.8vw,1.35rem);top:50%;transform:translateY(-50%);z-index:10;display:flex;flex-direction:column;align-items:flex-end;gap:.4rem;pointer-events:none}.rail-btn{pointer-events:auto;display:inline-flex;align-items:center;gap:.45rem;padding:.25rem .52rem .25rem .65rem;border-radius:999px;border:1px solid var(--border-glass);background:#fcf9f4bd;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);color:var(--ink-muted);font-family:var(--font-mono);font-size:.66rem;letter-spacing:.04em;cursor:pointer;transition:all .22s ease}.rail-btn:hover{background:var(--surface-strong);border-color:var(--border);color:var(--ink)}.rail-btn.is-active{background:var(--ink);color:#fcf9f2;border-color:var(--ink);box-shadow:0 6px 18px #1a161333}.rail-dot{width:6px;height:6px;border-radius:50%;background:currentColor;opacity:.6}.rail-btn.is-active .rail-dot{opacity:1;background:#e9c792}.presenter-bar{position:fixed;bottom:.85rem;left:50%;transform:translate(-50%);z-index:10;display:inline-flex;align-items:center;gap:.5rem;padding:.32rem .42rem;border-radius:999px;background:var(--surface-strong);border:1px solid var(--border-glass);box-shadow:0 10px 28px #140f0a24;-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}.nav-btn{padding:.35rem .8rem;font-size:.78rem}.nav-btn--primary{background:var(--ink);color:#fcf9f2;border-color:var(--ink)}.nav-btn--primary:hover:not(:disabled){background:#312a24}.nav-btn:disabled{opacity:.38;cursor:not-allowed}.key-hint{font-family:var(--font-mono);font-size:.66rem;color:var(--ink-soft);padding:0 .35rem;white-space:nowrap}#btn-fullscreen[hidden]{display:none}@media(hover:none),(pointer:coarse){.key-hint{display:none}}#story{position:relative;z-index:2;background:transparent;pointer-events:none}.section{position:relative;width:100%;min-height:100vh;background:transparent;pointer-events:none}.section--hero{min-height:calc(100vh + 160px)}.section--long{min-height:400vh}.section--play{min-height:100vh}.section-sticky{position:sticky;top:0;height:100vh;width:100%;display:flex;background:transparent;pointer-events:none}.hero-poster-shell{position:relative;z-index:2;isolation:isolate;pointer-events:auto;width:100%;min-height:calc(100vh + 160px);display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:clamp(.5rem,1vh,.85rem);padding:clamp(1.75rem,2.8vh,2.2rem) clamp(1.1rem,4vw,3.25rem) clamp(5.2rem,8.5vh,6.6rem);background:radial-gradient(ellipse at 50% 16%,#f8f3ea,#f1e9dc 58%,#e8decb);border-bottom:1px solid rgba(138,108,76,.28);box-shadow:0 22px 48px #22180f33}@media(min-width:861px){.hero-poster-board .peg-moodboard{width:min(100%,940px)}.hero-poster-board .mb-heading{margin-bottom:clamp(10px,1.6vh,18px)}.hero-poster-board .mb-heading h1{font-size:clamp(2.15rem,4.2vw,3.9rem)}.hero-poster-board .mb-subtitle{margin-top:.45rem;font-size:clamp(.9rem,1.35vw,1.08rem)}.hero-poster-board .mb-collage{padding-bottom:4px}}.hero-poster-shell:before{content:"";position:absolute;top:0;right:0;bottom:0;left:0;z-index:0;pointer-events:none;opacity:.2;mix-blend-mode:multiply;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180' viewBox='0 0 180 180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)' opacity='0.45'/%3E%3C/svg%3E")}.hero-poster-board{position:relative;z-index:1;width:100%}.hero-poster-cta{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:.5rem;text-align:center;padding-top:.35rem}.eyebrow{display:inline-block;font-family:var(--font-mono);font-size:.68rem;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#9e6320;margin-bottom:.22rem}.primary-btn{padding:.52rem 1.15rem;font-size:.84rem;white-space:nowrap;background:var(--ink);color:#fcf9f2;border-color:var(--ink);box-shadow:0 8px 20px #1a16132e}.primary-btn:hover{transform:translateY(-1px);background:#302822}.hero-poster-btn{padding:.68rem 1.45rem;font-size:.92rem;background:#30251e;border-color:#30251e;color:#fbf7ef;box-shadow:0 10px 24px #30251e33}.hero-poster-btn:hover{background:#884029;border-color:#884029;transform:translateY(-1px)}.hero-poster-hint{margin:0;font-family:var(--font-mono);font-size:.72rem;letter-spacing:.04em;color:#645447}@media(min-width:861px)and (max-width:1380px){.hero-poster-shell{padding-left:clamp(1.25rem,3vw,2.5rem);padding-right:clamp(8.5rem,13vw,10.75rem)}}.section--split .section-sticky{align-items:center;padding:4.1rem clamp(1rem,3.2vw,2.75rem) 4.4rem}.section--card-left .section-sticky{justify-content:flex-start}.section--card-right .section-sticky{justify-content:flex-end;padding-right:clamp(1rem,10.5vw,11.5rem)}.story-card{--card-accent: var(--wood);--card-accent-soft: rgba(197, 137, 64, .16);pointer-events:auto;width:min(370px,34vw);max-height:calc(100vh - 8.8rem);overflow-y:auto;padding:clamp(.95rem,1.5vw,1.3rem);border-radius:18px;background:var(--surface);border:1px solid var(--border-glass);box-shadow:var(--shadow);-webkit-backdrop-filter:blur(14px) saturate(1.18);backdrop-filter:blur(14px) saturate(1.18);transform:translateY(8px);opacity:.94;transition:transform .4s ease,opacity .4s ease,border-color .3s ease}.story-card--terracotta{--card-accent: var(--terracotta);--card-accent-soft: var(--terracotta-soft)}.story-card--botanical{--card-accent: var(--botanical);--card-accent-soft: var(--botanical-soft)}.story-card--steel{--card-accent: var(--steel);--card-accent-soft: var(--steel-soft)}.section.is-visible .story-card{transform:translateY(0);opacity:1}.card-meta{display:flex;flex-wrap:wrap;align-items:center;gap:.4rem;margin-bottom:.55rem}.card-index{font-family:var(--font-mono);font-size:.72rem;font-weight:600;color:var(--ink-soft)}.scene-badge{font-family:var(--font-mono);font-size:.66rem;font-weight:600;letter-spacing:.03em;padding:.18rem .5rem;border-radius:999px;background:#1a161312;color:var(--ink)}.property-pill{margin-left:auto;font-family:var(--font-mono);font-size:.66rem;font-weight:600;padding:.2rem .56rem;border-radius:999px}.property-pill--terracotta{background:var(--terracotta-soft);color:#a63d20}.property-pill--steel{background:var(--steel-soft);color:#205288}.property-pill--botanical{background:var(--botanical-soft);color:#1f6140}.card-title{margin:0;font-family:var(--font-display);font-size:clamp(1.25rem,1.9vw,1.62rem);font-weight:700;line-height:1.14;color:var(--ink)}.card-tagline{margin:.3rem 0 .6rem;font-size:.86rem;font-weight:600;line-height:1.38;color:var(--ink-muted)}.step-progress{margin-bottom:.62rem}.step-progress__header{display:flex;align-items:center;justify-content:space-between;gap:.5rem;margin-bottom:.28rem;font-family:var(--font-mono);font-size:.66rem}.step-progress__label{font-weight:600;color:var(--card-accent)}.scroll-cue{color:var(--ink-soft)}.step-progress__track{height:5px;border-radius:999px;background:#1a16131a;overflow:hidden}.step-progress__fill{height:100%;width:12%;border-radius:999px;background:var(--card-accent);transition:width .22s ease}.card-why{margin:0 0 .65rem;padding:.52rem .72rem;border-radius:10px;background:#1a16130d;font-size:.8rem;line-height:1.4;color:var(--ink)}.step-list{margin:0;padding:0;list-style:none;display:grid;gap:.32rem}.step-list-row{margin:0;padding:0}.step-item{width:100%;border:0;background:transparent;font:inherit;text-align:left;cursor:pointer;display:grid;grid-template-columns:1.38rem 1fr;gap:.48rem;align-items:start;padding:.4rem .52rem;border-radius:10px;font-size:.8rem;line-height:1.36;color:var(--ink-muted);transition:opacity .24s ease,background-color .24s ease,transform .24s ease,box-shadow .24s ease}.step-item:hover{background:#ffffff73}.step-num{display:inline-grid;place-items:center;width:1.32rem;height:1.32rem;border-radius:50%;font-family:var(--font-mono);font-size:.68rem;font-weight:600;background:#1a161324;color:var(--ink);margin-top:.04rem;transition:background-color .24s ease,color .24s ease,border-color .24s ease}.step-item.is-done{opacity:.72}.step-item.is-done .step-num{background:var(--card-accent-soft);color:var(--card-accent);border:1px solid var(--card-accent)}.step-item.is-active{opacity:1;background:#ffffffd6;color:var(--ink);font-weight:600;box-shadow:inset 3px 0 0 var(--card-accent),0 4px 12px #1a161314}.step-item.is-active .step-num{background:var(--card-accent);color:#fff}.step-item.is-upcoming{opacity:.42}.card-tip{margin:.68rem 0 0;padding-top:.56rem;border-top:1px dashed var(--border);font-size:.76rem;line-height:1.38;color:var(--ink-muted)}.card-tip strong{color:var(--ink)}.section--summary{min-height:100dvh}.section--summary .section-sticky{height:auto;min-height:100vh;min-height:100dvh;margin-inline:auto;width:calc(100% - env(safe-area-inset-left) - env(safe-area-inset-right));flex-direction:column;justify-content:space-between;align-items:center;padding:calc(4.1rem + env(safe-area-inset-top)) clamp(1.25rem,4vw,3.5rem) calc(4.35rem + env(safe-area-inset-bottom))}.summary-header{pointer-events:auto;text-align:center;max-width:600px;padding:.72rem 1.25rem;border-radius:16px;background:var(--surface);border:1px solid var(--border-glass);box-shadow:0 10px 26px #18120c1a;-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}.summary-title{margin:0;font-family:var(--font-display);font-size:clamp(1.35rem,2.5vw,2.05rem);line-height:1.12}.summary-subtitle{margin:.32rem 0 0;font-size:.88rem;color:var(--ink-muted)}.summary-footer{pointer-events:auto;width:min(920px,100%);display:flex;flex-direction:column;align-items:center;gap:.7rem}.summary-grid{width:100%;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.75rem}.summary-card{padding:.8rem .95rem;border-radius:14px;background:var(--surface);border:1px solid var(--border-glass);box-shadow:0 10px 26px #18120c1a;-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}.summary-num{font-family:var(--font-mono);font-size:.68rem;font-weight:600;color:var(--ink-soft)}.summary-prop{margin:.18rem 0 0;font-weight:700;font-size:.94rem;color:var(--ink)}.closing-cue{font-family:var(--font-display);font-size:1rem;font-weight:700;padding:.3rem .95rem;border-radius:999px;background:var(--surface-strong);border:1px solid var(--border-glass)}.section--play .section-sticky{flex-direction:column;justify-content:space-between;align-items:center;text-align:center;padding:4.1rem 1.25rem}.play-header{pointer-events:auto;padding:.66rem 1.25rem;border-radius:16px;background:var(--surface);border:1px solid var(--border-glass);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}.play-title{margin:0;font-family:var(--font-display);font-size:clamp(1.3rem,2.3vw,1.85rem);line-height:1.15}.play-controls{pointer-events:auto;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:.65rem 1rem;max-width:min(840px,94vw);padding:.5rem 1rem;border-radius:999px;background:var(--surface);border:1px solid var(--border-glass);box-shadow:var(--shadow);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}.play-instruction{margin:0;font-size:.82rem;color:var(--ink-muted)}@media(pointer:coarse){.brand-badge,.topbar-actions,.presenter-bar,.story-card,.play-controls,.summary-header,.summary-card,.play-header{-webkit-backdrop-filter:blur(10px) saturate(1.1);backdrop-filter:blur(10px) saturate(1.1);background-color:#fcf9f4e0}.autoplay-caption{-webkit-backdrop-filter:blur(10px) saturate(1.1);backdrop-filter:blur(10px) saturate(1.1)}}@media(max-width:860px){.slide-rail,.key-hint{display:none}.topbar{padding:.5rem .65rem;gap:.4rem}.brand-badge{font-size:.58rem;padding:.28rem .54rem;gap:.34rem;white-space:nowrap;flex-shrink:1;min-width:0;overflow:hidden;text-overflow:ellipsis}.topbar-actions{gap:.3rem;padding:.28rem .48rem;flex-shrink:0}.slide-counter{font-size:.68rem;padding-right:.32rem;white-space:nowrap}.icon-btn{font-size:.68rem;padding:.2rem .48rem;white-space:nowrap}.presenter-bar{left:auto;right:.75rem;transform:none;bottom:.85rem;gap:.35rem;padding:.28rem .36rem}.nav-btn{padding:.32rem .68rem;font-size:.74rem}.play-controls{border-radius:16px}.hero-poster-shell{padding:3.55rem .9rem 5.9rem;gap:1.2rem}.hero-poster-hint{font-size:.68rem;max-width:34ch}.section--split .section-sticky{align-items:flex-end;justify-content:center;padding:4rem .85rem 4.35rem}.section--card-right .section-sticky{padding-right:.85rem}.story-card{width:min(520px,100%);max-height:54svh;padding:.9rem 1rem}.summary-grid{grid-template-columns:1fr;gap:.5rem}.section--summary .section-sticky{padding:calc(4rem + env(safe-area-inset-top)) .9rem calc(4.35rem + env(safe-area-inset-bottom))}}@media(prefers-reduced-motion:reduce){body,.ambient-layer,.ambient-glow,.story-card,.rail-btn,.primary-btn,.hero-poster-btn,.step-item,.step-num,.step-progress__fill{transition:none}.mote{animation:none;display:none}}.autoplay-caption{position:absolute;bottom:calc(100% + 6px);left:0;width:max-content;max-width:min(26rem,calc(100vw - 32px - env(safe-area-inset-left) - env(safe-area-inset-right)));border-radius:10px;background:#25221e;color:#fff;pointer-events:auto;font-size:.8125rem;line-height:1.4}.autoplay-caption summary{cursor:pointer;padding:8px 11px}.autoplay-caption p{margin:0;padding:0 11px 10px;max-height:min(8rem,24vh);max-height:min(8rem,24svh);overflow:auto;overscroll-behavior:contain}@media(max-width:860px),(pointer:coarse){.autoplay-caption{position:fixed;inset:auto max(12px,env(safe-area-inset-right)) calc(3.6rem + env(safe-area-inset-bottom)) max(12px,env(safe-area-inset-left));width:auto;max-width:36rem;margin:0 auto;overflow:hidden;font-size:.85rem;line-height:1.4;background:#25221eeb;box-shadow:0 6px 20px #00000038}.autoplay-caption summary{display:none}.autoplay-caption p{padding:8px 12px;max-height:min(7.5rem,24vh);max-height:min(7.5rem,24svh)}}.presenter-bar{bottom:calc(.85rem + env(safe-area-inset-bottom))}@media(max-width:860px){.presenter-bar{right:max(.75rem,env(safe-area-inset-right))}}@media(max-width:430px){.autoplay-dock{left:max(8px,env(safe-area-inset-left))!important;gap:3px!important}.autoplay-dock>button{min-height:34px!important;padding:0 7px!important;gap:4px!important;font-size:11px!important}.presenter-bar{right:max(8px,env(safe-area-inset-right));gap:.2rem;padding:.2rem .24rem}.nav-btn{min-height:32px;padding:.28rem .5rem;font-size:.7rem}.topbar{padding:.45rem .5rem}.brand-badge{letter-spacing:.04em}.topbar-actions{gap:.22rem;padding:.24rem .36rem}.icon-btn{padding:.2rem .4rem}}@media(max-width:370px){.autoplay-dock>button{padding:0 6px!important;font-size:10.5px!important}.nav-btn{padding:.28rem .44rem}}@media(max-width:860px){.summary-card{padding:.55rem .8rem}body.has-transcript .section--summary .section-sticky{padding-bottom:calc(11rem + env(safe-area-inset-bottom))}}@media(max-height:500px)and (orientation:landscape){.section--summary .section-sticky{padding:calc(3.1rem + env(safe-area-inset-top)) 1rem calc(4.2rem + env(safe-area-inset-bottom));justify-content:flex-start;gap:.6rem}.summary-header{padding:.45rem 1rem}.summary-subtitle{display:none}.summary-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:.45rem}.summary-card{padding:.45rem .65rem}.summary-footer{gap:.45rem}.closing-cue{font-size:.88rem;padding:.22rem .8rem}body.has-transcript .section--summary .section-sticky{padding-bottom:calc(8.5rem + env(safe-area-inset-bottom))}}.peg-moodboard{--mb-ink: #30251e;--mb-muted: #645447;--mb-paper: #fbf7ef;--mb-accent: #884029;--mb-rule: #aa8d6e55;--mb-serif: Fraunces, Georgia, "Times New Roman", serif;--mb-mono: "JetBrains Mono", Consolas, monospace;width:min(100%,1020px);margin-inline:auto;color:var(--mb-ink);text-align:start}.mb-heading{margin:0 auto clamp(14px,2.2vw,26px);text-align:center}.mb-kicker{display:flex;align-items:center;justify-content:center;gap:1em;margin:0 0 .55rem;color:var(--mb-muted);font-family:var(--mb-mono);font-size:.69rem;letter-spacing:.11em;text-transform:uppercase}.mb-kicker:before,.mb-kicker:after{content:"";width:clamp(22px,5vw,54px);height:1px;background:var(--mb-rule)}.mb-heading h1{margin:0;font-family:var(--mb-serif);font-size:clamp(2.2rem,5vw,4.4rem);font-weight:500;line-height:1;letter-spacing:-.05em}.mb-heading h1 em{color:var(--mb-accent);font-weight:500}.mb-collage{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));grid-template-rows:repeat(2,minmax(0,1fr));grid-template-areas:"peg peg nail vent" "peg peg phone phone";gap:clamp(8px,1.3vw,14px);aspect-ratio:2 / 1}.mb-collage figure,.mb-details figure{margin:0;min-width:0;min-height:0}.mb-tile,.mb-detail{position:relative;overflow:hidden;border:5px solid var(--mb-paper);background:#dbbd98;box-shadow:0 6px 18px #47291626;transition:transform .35s cubic-bezier(.2,.8,.2,1),box-shadow .35s ease}.mb-tile img,.mb-detail img{display:block;width:100%;height:100%;max-width:none;object-fit:cover;transition:transform .7s ease}.mb-tile--peg{grid-area:peg;transform:rotate(-.8deg)}.mb-tile--nail{grid-area:nail;transform:rotate(1.2deg)}.mb-tile--vent{grid-area:vent;transform:rotate(-1deg)}.mb-tile--phone{grid-area:phone;transform:rotate(.6deg)}.mb-tile--nail img{object-position:62% 55%}.mb-tile--vent img{object-position:45% 50%}.mb-tile--phone img{object-position:60% 62%}.mb-tile--peg:before,.mb-tile--nail:before,.mb-tile--phone:before{position:absolute;z-index:2;top:-2px;left:50%;width:4.2rem;height:.95rem;background:#e5c895c4;content:"";transform:translate(-50%) rotate(-5deg)}.mb-tile--nail:before{background:#a4ae8ab8;transform:translate(-50%) rotate(6deg)}.mb-tile--phone:before{background:#beaaa3c4}.mb-label{position:absolute;z-index:2;left:.55rem;bottom:.55rem;display:inline-flex;align-items:baseline;gap:.45em;padding:.3rem .6rem .32rem;border-radius:999px;background:#fbf7efe8;color:var(--mb-ink);font-family:var(--mb-mono);font-size:.68rem;font-weight:600;letter-spacing:.07em;line-height:1.2;text-transform:uppercase;white-space:nowrap;box-shadow:0 2px 8px #30251e26;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}.mb-label span{color:var(--mb-accent)}.mb-label--lg{left:.8rem;bottom:.8rem;padding:.45rem .85rem;font-family:var(--mb-serif);font-size:clamp(.95rem,1.6vw,1.3rem);font-weight:600;letter-spacing:-.01em;text-transform:none}.mb-label--sm{left:.4rem;bottom:.4rem;padding:.2rem .5rem;font-size:.6rem}.mb-pin{position:absolute;z-index:2;top:34%;right:22%;padding:.28rem .6rem .3rem;border-radius:999px;background:var(--mb-ink);color:#fbf7ef;font-family:var(--mb-mono);font-size:.62rem;letter-spacing:.08em;text-transform:uppercase;box-shadow:0 4px 10px #30251e33}.mb-pin:before{position:absolute;top:50%;right:100%;width:2.4rem;height:1px;background:var(--mb-paper);box-shadow:0 0 0 .5px var(--mb-ink);content:""}.mb-details{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(8px,1.3vw,14px);margin-top:clamp(10px,1.6vw,16px)}.mb-detail{aspect-ratio:16 / 9;border-width:4px;border-radius:2px}.mb-detail--spring img{object-position:45% 40%}.mb-detail--oil img{object-position:50% 68%}@media(hover:hover)and (prefers-reduced-motion:no-preference){.mb-tile:hover,.mb-detail:hover{z-index:3;transform:rotate(0) translateY(-4px);box-shadow:0 16px 30px #47291633}.mb-tile:hover img,.mb-detail:hover img{transform:scale(1.06)}}.mb-strip{display:flex;justify-content:center;margin:clamp(10px,1.6vw,16px) auto 0;padding:.55rem 1rem;border-top:1px solid var(--mb-rule);border-bottom:1px solid var(--mb-rule)}.mb-swatches{display:flex;flex-wrap:wrap;justify-content:center;gap:.4rem 1rem;margin:0;padding:0;list-style:none}.mb-swatches li{display:flex;align-items:center;gap:.4rem;color:var(--mb-muted);font-family:var(--mb-mono);font-size:.66rem;letter-spacing:.06em;text-transform:uppercase}.mb-swatch{width:1rem;height:1rem;border-radius:50%;background:var(--sw);border:1px solid #30251e30;box-shadow:inset 0 -2px 3px #00000018}@media(max-width:760px){.mb-collage{grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:auto;grid-template-areas:"peg peg" "nail vent" "phone phone";aspect-ratio:auto;gap:10px}.mb-tile--peg,.mb-tile--nail,.mb-tile--vent{aspect-ratio:1 / 1}.mb-tile--phone{aspect-ratio:16 / 10}.mb-tile{transform:none!important;border-width:4px}.mb-details{grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}.mb-detail{aspect-ratio:1 / 1;border-width:3px}.mb-label--sm{left:50%;transform:translate(-50%);font-size:.54rem;padding:.16rem .4rem}.mb-pin{top:.7rem;right:.7rem}.mb-pin:before{display:none}.mb-swatches{gap:.35rem .75rem}}.hero-poster-shell:has(.peg-moodboard){background:radial-gradient(38% 46% at 6% 10%,#d9775acc,#d9775a00 70%),radial-gradient(34% 40% at 96% 8%,#e6b43fcc,#e6b43f00 70%),radial-gradient(40% 46% at 0% 92%,#9fb07fd9,#9fb07f00 72%),radial-gradient(42% 48% at 100% 90%,#8fb1d1d9,#8fb1d100 72%),radial-gradient(30% 30% at 55% 55%,#f3d9a6aa,#f3d9a600 70%),#f6ecdc}.peg-moodboard{position:relative;isolation:isolate}.mb-collage{position:relative}.mb-collage:before,.mb-collage:after,.mb-details:before{position:absolute;z-index:-1;pointer-events:none;content:""}.mb-collage:before{top:-6%;left:-5%;width:56%;height:112%;background:#e2ae3c;border-radius:58% 42% 47% 53%/44% 56%;transform:rotate(-6deg);opacity:.92}.mb-collage:after{top:-4%;right:-5%;width:54%;height:108%;background:#8db0d3;border-radius:46% 54% 60% 40%/55% 45%;transform:rotate(5deg);opacity:.9}.mb-details{position:relative}.mb-details:before{top:-14%;right:-4%;bottom:-18%;left:-4%;background:radial-gradient(60% 120% at 20% 50%,#c8603f 0 55%,transparent 56%),radial-gradient(60% 120% at 80% 50%,#93a873 0 55%,transparent 56%);border-radius:999px;opacity:.88}.peg-moodboard:before,.peg-moodboard:after{position:absolute;z-index:-1;pointer-events:none;border-radius:50%;content:""}.peg-moodboard:before{top:4%;left:8%;width:46px;height:46px;background:#8db0d3}.peg-moodboard:after{top:1%;right:10%;width:30px;height:30px;background:#c8603f}.mb-heading h1{text-shadow:0 2px 0 #fbf7ef99}.mb-kicker{color:var(--mb-ink)}.mb-strip{border-color:#30251e33;background:#fbf7efb3;border-radius:999px}.mb-swatches li{color:var(--mb-ink)}.mb-tile,.mb-detail{box-shadow:0 10px 24px #30251e40}@media(max-width:760px){.hero-poster-shell:has(.peg-moodboard){background:radial-gradient(70% 22% at 0% 6%,#d9775acc,#d9775a00 70%),radial-gradient(60% 22% at 100% 12%,#e6b43fcc,#e6b43f00 70%),radial-gradient(70% 24% at 0% 78%,#9fb07fd9,#9fb07f00 72%),radial-gradient(70% 26% at 100% 96%,#8fb1d1d9,#8fb1d100 72%),#f6ecdc}.mb-collage:before{top:-2%;left:-6%;width:112%;height:52%;transform:rotate(-3deg)}.mb-collage:after{top:auto;bottom:-3%;right:-6%;width:112%;height:56%;transform:rotate(3deg)}.mb-details:before{top:-20%;right:-3%;bottom:-20%;left:-3%}.peg-moodboard:before{width:26px;height:26px;top:-1.4rem;left:6%}.peg-moodboard:after{width:18px;height:18px;top:-1rem;right:8%}}.section--play .section-sticky.peg-quiz-scene{position:relative;display:grid;justify-content:start;align-content:center;align-items:center;height:auto;min-height:100svh;padding:5.4rem 1rem 6rem 52%;text-align:start}.peg-quiz-panel{--pq-ink: #2b211a;--pq-muted: #665346;--pq-accent: #9e4327;width:min(20rem,25vw);padding:1rem;color:var(--pq-ink);background:#faf2e1;border:1px solid #7e5b3b70;border-radius:20px 20px 20px 5px;box-shadow:0 13px 48px #23160d4f,inset 0 0 0 4px #fff9eb;pointer-events:auto}.pq-header h2{margin:0;font:700 clamp(1.55rem,2.5vw,2.15rem)/1 var(--font-display, Georgia, serif);letter-spacing:-.055em}.pq-header p,.pq-results p{margin:.55rem 0 0;color:var(--pq-muted);line-height:1.45}.pq-progress{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:.8rem 0 .65rem}.pq-progress span{height:4px;border-radius:5px;background:#decdb8}.pq-progress [data-state=current]{background:var(--pq-accent)}.pq-progress [data-state=correct]{background:#527346}.pq-progress [data-state=incorrect]{background:#a66b50}.pq-round{margin:0 0 .38rem;font:600 .68rem/1.25 var(--font-mono, monospace);text-transform:uppercase;letter-spacing:.095em;color:var(--pq-accent)}.pq-question{margin:0 0 .8rem;font:700 clamp(1.05rem,1.55vw,1.35rem)/1.16 var(--font-display, Georgia, serif)}.pq-choices{display:grid;gap:.38rem}.pq-choice{display:grid;grid-template-columns:1.55rem 1fr auto;gap:.58rem;align-items:center;min-height:44px;padding:.35rem .58rem;border:1px solid #c6ac90;border-radius:7px;background:#fff9ed;color:var(--pq-ink);cursor:pointer;font:600 clamp(.75rem,1.05vw,.92rem)/1.32 var(--font-body, system-ui, sans-serif);text-align:left}.pq-letter{display:grid;place-items:center;aspect-ratio:1;border-radius:4px;background:#eaddc8;color:#573925;font:600 .73rem/1 var(--font-mono, monospace)}.pq-choice:not([aria-disabled]):hover{border-color:var(--pq-accent);background:#f3e1c7}.pq-choice[aria-disabled]{cursor:default}.pq-choice.correct{color:#315128;border-color:#69855d;background:#e9f0dc;animation:pq-pop .42s ease}.pq-choice.incorrect{color:#823d28;border-color:#bd7157;background:#fae5dc;animation:pq-shake .42s ease}.pq-choice.correct span[aria-hidden=true]:last-child,.pq-choice.incorrect span[aria-hidden=true]:last-child{display:inline-block;animation:pq-mark-in .3s ease .05s both}.pq-choice:focus-visible,.pq-action:focus-visible{outline:3px solid var(--pq-accent);outline-offset:3px}@keyframes pq-pop{0%{transform:scale(1)}35%{transform:scale(1.035);box-shadow:0 0 0 4px #69855d33}to{transform:scale(1);box-shadow:none}}@keyframes pq-shake{0%,to{transform:translate(0)}20%{transform:translate(-6px)}40%{transform:translate(5px)}60%{transform:translate(-3px)}80%{transform:translate(2px)}}@keyframes pq-mark-in{0%{transform:scale(0) rotate(-20deg);opacity:0}to{transform:scale(1) rotate(0);opacity:1}}@media(prefers-reduced-motion:reduce){.pq-choice.correct,.pq-choice.incorrect,.pq-choice.correct span[aria-hidden=true]:last-child,.pq-choice.incorrect span[aria-hidden=true]:last-child{animation:none}}.pq-footer{display:flex;gap:.55rem;flex-direction:column;align-items:flex-start;padding-top:.65rem}.pq-feedback{margin:0;color:var(--pq-muted);font-size:.83rem;line-height:1.38}.pq-feedback strong{color:var(--pq-ink)}.pq-action{padding:.57rem .82rem;border:1px solid transparent;border-radius:5px;background:var(--pq-accent);color:#fff9ed;cursor:pointer;font:700 .83rem/1.25 var(--font-body, system-ui, sans-serif)}.pq-action:hover{background:#78321e}.pq-action span{margin-left:.35rem}.pq-results{padding:1rem 0 1.25rem}.pq-results .pq-score{margin:0;color:var(--pq-accent);font:700 clamp(3rem,7vw,5.8rem)/.9 var(--font-display, Georgia, serif)}.pq-score span{color:var(--pq-muted);font-size:.43em}.pq-assist{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}.peg-quiz-restart{justify-self:end;padding:.32rem .5rem;margin-top:.65rem;border:1px solid #fff4db;border-radius:4px;background:#34271de8;color:#fff9ed;cursor:pointer;font:600 .74rem/1.3 var(--font-body, system-ui, sans-serif);pointer-events:auto}@media(max-width:1000px){.section--play .section-sticky.peg-quiz-scene{justify-content:center;align-content:start;padding:58svh .8rem 5.45rem}.peg-quiz-panel{width:min(22rem,calc(100vw - 1.6rem))}}@media(max-width:860px),(pointer:coarse){body.has-transcript .section--play .section-sticky.peg-quiz-scene{padding-bottom:calc(11rem + env(safe-area-inset-bottom))}}@media(max-height:500px)and (orientation:landscape){.section--play .section-sticky.peg-quiz-scene{padding-top:42svh}body.has-transcript .section--play .section-sticky.peg-quiz-scene{padding-bottom:calc(8.5rem + env(safe-area-inset-bottom))}}
/*$vite$:1*/`,document.head.appendChild(jn);const fn=60/116,ui=[{bass:[48,55],melody:[72,76,79,76,74]},{bass:[45,52],melody:[72,76,81,79,76]},{bass:[41,48],melody:[77,81,84,81,79]},{bass:[43,50],melody:[74,79,83,79,76]},{bass:[48,55],melody:[79,76,72,76,79]},{bass:[45,52],melody:[81,84,81,79,76]},{bass:[41,48],melody:[77,76,72,74,77]},{bass:[43,50],melody:[79,83,81,79,74]}],yh=[0,.75,1.5,2.5,3.25];function bh(){const e=new OfflineAudioContext(1,Math.round(22050*ui.length*4*fn),22050);function t(n,s,r,o,a){const c=s*fn,l=c+r*fn,h=e.createOscillator(),u=e.createGain();h.type=a,h.frequency.value=440*2**((n-69)/12),u.gain.setValueAtTime(0,c),u.gain.linearRampToValueAtTime(o,c+.008),u.gain.exponentialRampToValueAtTime(1e-4,l),h.connect(u).connect(e.destination),h.start(c),h.stop(l)}return ui.forEach(({bass:n,melody:s},r)=>{const o=r*4;s.forEach((a,c)=>t(a,o+yh[c],.65,.19,"triangle")),n.forEach((a,c)=>{t(a,o+c*2,.85,.16,"sine"),t(a+12,o+c*2+1.25,.35,.07,"sine")})}),e.startRendering()}const Mh=.36,Sh=.1,wh=.12,Eh=.35,sc=["pointerdown","pointerup","touchend","keydown","click"];function Th(){const i=navigator.userActivation;return i?i.hasBeenActive:!1}function Ah(){var g;const i=document.createElement("button");i.type="button",i.className="icon-btn",i.textContent="♫",i.setAttribute("aria-label","Background music"),i.title="Background music",(g=document.getElementById("btn-fullscreen"))==null||g.before(i);let e,t,n,s=!0,r=!1,o=!1;const a=()=>r?o?Sh:Mh:0,c=_=>{if(!e||!t)return;const m=e.currentTime;t.gain.cancelScheduledValues(m),t.gain.setValueAtTime(t.gain.value,m),t.gain.setTargetAtTime(a(),m,_)};function l(){i.setAttribute("aria-pressed",String(r)),i.style.opacity=r?"1":"0.65"}function h(){return n??(n=(async()=>{const _=e??(e=new AudioContext),m=_.createBufferSource();m.buffer=await bh(),m.loop=!0,t=_.createGain(),t.gain.value=0,m.connect(t).connect(_.destination),m.start()})())}async function u(){try{const _=e??(e=new AudioContext);s&&_.state==="suspended"&&_.resume().catch(()=>{}),await h(),s&&_.state!=="running"&&await _.resume(),r=s&&_.state==="running",c(.08),r&&f()}catch{r=!1,i.title="Music could not play"}l()}const p=_=>{if(_.target===i||!s||r)return;const m=navigator.userActivation;m&&!m.isActive||u()},f=()=>sc.forEach(_=>window.removeEventListener(_,p,!0));return sc.forEach(_=>window.addEventListener(_,p,{capture:!0,passive:!0})),i.addEventListener("click",_=>{_.stopPropagation(),s=!r,s||f(),u()}),window.addEventListener("peg:narration",_=>{var d;const m=!!((d=_.detail)!=null&&d.active);m!==o&&(o=m,c(m?wh:Eh))}),l(),Th()&&u(),()=>{}}const Ch=""+new URL("peg-oF6KlCK-.jpg",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,Rh=""+new URL("nail-BibiuMBs.jpg",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,Ph=""+new URL("vent-DqzsbaFL.jpg",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,Lh=""+new URL("phone-Dv1jMLPh.jpg",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,Ih=""+new URL("spring-uAX2u0lO.jpg",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,Dh=""+new URL("grip-DefNXToj.jpg",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,Uh=""+new URL("oil-HM4kuIss.jpg",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,Nh=""+new URL("stand-rKynvJxP.jpg",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,Fh={en:{kicker:"Field notes",title:["One peg.","Three uses."],hero:{src:Ch,label:"The spring peg",tag:"Steel spring",alt:"A wooden clothes peg showing its two wooden arms and central steel spring."},uses:[{key:"nail",src:Rh,label:"Hold a nail",alt:"A wooden peg holds a nail below a claw hammer on an outdoor workbench."},{key:"vent",src:Ph,label:"Scent the car",alt:"A wooden peg clips to a car vent beside a small bottle of scented oil."},{key:"phone",src:Lh,label:"Prop a phone",alt:"A phone rests on a wooden peg stand beside a charging cable."}],detailsLabel:"Close-up",details:[{key:"spring",src:Ih,label:"Spring",alt:"Close-up of the coiled steel spring on a birch peg."},{key:"grip",src:Dh,label:"Grip",alt:"Close-up of the peg jaws gripping a nail."},{key:"oil",src:Uh,label:"Scent",alt:"Close-up of an amber dropper bottle of scented oil."},{key:"stand",src:Nh,label:"Stand",alt:"Close-up of the peg hinge holding up a phone."}],paletteLabel:"Materials",palette:[["#d9b98c","Birch"],["#8c8f93","Steel"],["#884029","Terracotta"],["#a4ae8a","Sage"],["#f4ecdf","Linen"]]}},Qr=(i,e=!1)=>`<img src="${i.src}" alt="${i.alt}" decoding="async"${e?"":' loading="lazy"'}>`;function Oh(i){const e=Fh[i],t=e.uses.map((s,r)=>`
    <figure class="mb-tile mb-tile--${s.key}">
      ${Qr(s,!0)}
      <figcaption class="mb-label"><span aria-hidden="true">0${r+1}</span>${s.label}</figcaption>
    </figure>`).join(""),n=e.details.map(s=>`
    <figure class="mb-detail mb-detail--${s.key}">
      ${Qr(s)}
      <figcaption class="mb-label mb-label--sm">${s.label}</figcaption>
    </figure>`).join("");return`
    <article class="peg-moodboard" aria-labelledby="moodboard-title">
      <header class="mb-heading">
        <p class="mb-kicker">${e.kicker}</p>
        <h1 id="moodboard-title">${e.title[0]} <em>${e.title[1]}</em></h1>
      </header>
      <div class="mb-collage">
        <figure class="mb-tile mb-tile--peg">
          ${Qr(e.hero,!0)}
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
    </article>`}const eo=[1,2,0,1],zh={en:{title:"The Peg Challenge",subtitle:"Four questions from the demos. Pick one answer each.",questionLabel:"Question",correct:"Correct!",incorrect:"Good try!",next:"Next question",results:"See my score",replay:"Play again",perfect:"Perfect grip! You got every question right.",recap:"Challenge complete. Try again to beat your score.",questions:[{question:"What makes the jaws close when you let go?",choices:["The shape of the wood","The steel spring","The weight of the peg"],explanation:"The spring pushes the jaws together as soon as you release the handles."},{question:"Where should the peg grip a nail while you start hammering?",choices:["Only at the nail head","Under the wooden board","Around the nail shaft"],explanation:"The jaws hold the shaft steady while your fingers stay on the far end of the peg."},{question:"What carries the scent around the car?",choices:["Air from the vent","Heat from the spring","Pressure from the jaws"],explanation:"The wood absorbs the oil. Air moving across it carries the scent into the cabin."},{question:"What does the extra peg on the desk do?",choices:["Holds up the phone screen","Keeps the charging cable in reach","Charges the phone"],explanation:"Two pegs support the phone. The third clips to the desk and holds the cable in place."}]}};function kh(){const i=[];let e=0;return{mount(t,n){const s=zh[n],r=s.questions.length;function o(a){var f;const c=s.questions[e],l=i[e],h=eo[e],u=i.filter((g,_)=>g===eo[_]).length,p=s.questions.map((g,_)=>`<span data-state="${_<i.length?i[_]===eo[_]?"correct":"incorrect":_===e?"current":"pending"}"></span>`).join("");t.innerHTML=`
          <header class="pq-header">
            <h2 id="peg-quiz-title">${s.title}</h2>
            <p>${s.subtitle}</p>
          </header>
          <div class="pq-progress" aria-hidden="true">${p}</div>
          ${c?`
            <p class="pq-round">${s.questionLabel} ${e+1} / ${r}</p>
            <h3 class="pq-question" tabindex="-1">${c.question}</h3>
            <div class="pq-choices">
              ${c.choices.map((g,_)=>{const m=l!==void 0&&_===h,d=l===_&&!m,S=m?s.correct:d?s.incorrect:"";return`<button type="button" class="pq-choice${m?" correct":d?" incorrect":""}" data-answer="${_}" ${l!==void 0?'aria-disabled="true" tabindex="-1"':""}>
                  <span class="pq-letter" aria-hidden="true">${String.fromCharCode(65+_)}</span>
                  <span>${g}${S?` <span class="pq-assist">${S}</span>`:""}</span>
                  ${S?`<span aria-hidden="true">${m?"✓":"×"}</span>`:""}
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
 */const to="170",Ui={ROTATE:0,DOLLY:1,PAN:2},Ni={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Bh=0,rc=1,Hh=2,oc=1,ac=2,Un=3,Zn=0,Kt=1,mn=2,Kn=0,Fi=1,no=2,cc=3,lc=4,Vh=5,di=100,Gh=101,Wh=102,Xh=103,qh=104,Yh=200,$h=201,jh=202,Zh=203,io=204,so=205,Kh=206,Jh=207,Qh=208,eu=209,tu=210,nu=211,iu=212,su=213,ru=214,ro=0,oo=1,ao=2,Oi=3,co=4,lo=5,ho=6,uo=7,hc=0,ou=1,au=2,Jn=0,cu=1,lu=2,hu=3,uc=4,uu=5,du=6,pu=7,dc=300,zi=301,ki=302,po=303,fo=304,tr=306,Mn=1e3,pi=1001,mo=1002,sn=1003,fu=1004,nr=1005,Sn=1006,go=1007,fi=1008,Nn=1009,pc=1010,fc=1011,xs=1012,_o=1013,mi=1014,wn=1015,ys=1016,vo=1017,xo=1018,Bi=1020,mc=35902,gc=1021,_c=1022,gn=1023,vc=1024,xc=1025,Hi=1026,Vi=1027,yo=1028,bo=1029,yc=1030,Mo=1031,So=1033,ir=33776,sr=33777,rr=33778,or=33779,wo=35840,Eo=35841,To=35842,Ao=35843,Co=36196,Ro=37492,Po=37496,Lo=37808,Io=37809,Do=37810,Uo=37811,No=37812,Fo=37813,Oo=37814,zo=37815,ko=37816,Bo=37817,Ho=37818,Vo=37819,Go=37820,Wo=37821,ar=36492,Xo=36494,qo=36495,bc=36283,Yo=36284,$o=36285,jo=36286,mu=3200,gu=3201,Mc=0,_u=1,Fn="",Bt="srgb",Gi="srgb-linear",cr="linear",mt="srgb",Wi=7680,Sc=519,vu=512,xu=513,yu=514,wc=515,bu=516,Mu=517,Su=518,wu=519,Zo=35044,Ec="300 es",On=2e3,lr=2001;class gi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Tc=1234567;const bs=Math.PI/180,Xi=180/Math.PI;function En(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xt[i&255]+Xt[i>>8&255]+Xt[i>>16&255]+Xt[i>>24&255]+"-"+Xt[e&255]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[t&63|128]+Xt[t>>8&255]+"-"+Xt[t>>16&255]+Xt[t>>24&255]+Xt[n&255]+Xt[n>>8&255]+Xt[n>>16&255]+Xt[n>>24&255]).toLowerCase()}function Ut(i,e,t){return Math.max(e,Math.min(t,i))}function Ko(i,e){return(i%e+e)%e}function Eu(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Tu(i,e,t){return i!==e?(t-i)/(e-i):0}function Ms(i,e,t){return(1-t)*i+t*e}function Au(i,e,t,n){return Ms(i,e,1-Math.exp(-t*n))}function Cu(i,e=1){return e-Math.abs(Ko(i,e*2)-e)}function Ru(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Pu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Lu(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Iu(i,e){return i+Math.random()*(e-i)}function Du(i){return i*(.5-Math.random())}function Uu(i){i!==void 0&&(Tc=i);let e=Tc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Nu(i){return i*bs}function Fu(i){return i*Xi}function Ou(i){return(i&i-1)===0&&i!==0}function zu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ku(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Bu(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),p=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*u,c*p,a*l);break;case"YZY":i.set(c*p,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*p,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*f,a*l);break;case"YXY":i.set(c*f,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function _n(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ut(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const hn={DEG2RAD:bs,RAD2DEG:Xi,generateUUID:En,clamp:Ut,euclideanModulo:Ko,mapLinear:Eu,inverseLerp:Tu,lerp:Ms,damp:Au,pingpong:Cu,smoothstep:Ru,smootherstep:Pu,randInt:Lu,randFloat:Iu,randFloatSpread:Du,seededRandom:Uu,degToRad:Nu,radToDeg:Fu,isPowerOfTwo:Ou,ceilPowerOfTwo:zu,floorPowerOfTwo:ku,setQuaternionFromProperEuler:Bu,normalize:ut,denormalize:_n};class me{constructor(e=0,t=0){me.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ke{constructor(e,t,n,s,r,o,a,c,l){Ke.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){const h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],p=n[2],f=n[5],g=n[8],_=s[0],m=s[3],d=s[6],S=s[1],y=s[4],x=s[7],D=s[2],T=s[5],C=s[8];return r[0]=o*_+a*S+c*D,r[3]=o*m+a*y+c*T,r[6]=o*d+a*x+c*C,r[1]=l*_+h*S+u*D,r[4]=l*m+h*y+u*T,r[7]=l*d+h*x+u*C,r[2]=p*_+f*S+g*D,r[5]=p*m+f*y+g*T,r[8]=p*d+f*x+g*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,p=a*c-h*r,f=l*r-o*c,g=t*u+n*p+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=u*_,e[1]=(s*l-h*n)*_,e[2]=(a*n-s*o)*_,e[3]=p*_,e[4]=(h*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=f*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Jo.makeScale(e,t)),this}rotate(e){return this.premultiply(Jo.makeRotation(-e)),this}translate(e,t){return this.premultiply(Jo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Jo=new Ke;function Ac(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function hr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Hu(){const i=hr("canvas");return i.style.display="block",i}const Cc={};function Ss(i){i in Cc||(Cc[i]=!0,console.warn(i))}function Vu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Gu(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Wu(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const st={enabled:!0,workingColorSpace:Gi,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===mt&&(i.r=zn(i.r),i.g=zn(i.g),i.b=zn(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===mt&&(i.r=qi(i.r),i.g=qi(i.g),i.b=qi(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Fn?cr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function zn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function qi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Rc=[.64,.33,.3,.6,.15,.06],Pc=[.2126,.7152,.0722],Lc=[.3127,.329],Ic=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dc=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);st.define({[Gi]:{primaries:Rc,whitePoint:Lc,transfer:cr,toXYZ:Ic,fromXYZ:Dc,luminanceCoefficients:Pc,workingColorSpaceConfig:{unpackColorSpace:Bt},outputColorSpaceConfig:{drawingBufferColorSpace:Bt}},[Bt]:{primaries:Rc,whitePoint:Lc,transfer:mt,toXYZ:Ic,fromXYZ:Dc,luminanceCoefficients:Pc,outputColorSpaceConfig:{drawingBufferColorSpace:Bt}}});let Yi;class Xu{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Yi===void 0&&(Yi=hr("canvas")),Yi.width=e.width,Yi.height=e.height;const n=Yi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Yi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=hr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=zn(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(zn(t[n]/255)*255):t[n]=zn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let qu=0;class Uc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=En(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Qo(s[o].image)):r.push(Qo(s[o]))}else r=Qo(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Qo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Yu=0;class qt extends gi{constructor(e=qt.DEFAULT_IMAGE,t=qt.DEFAULT_MAPPING,n=pi,s=pi,r=Sn,o=fi,a=gn,c=Nn,l=qt.DEFAULT_ANISOTROPY,h=Fn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yu++}),this.uuid=En(),this.name="",this.source=new Uc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==dc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Mn:e.x=e.x-Math.floor(e.x);break;case pi:e.x=e.x<0?0:1;break;case mo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Mn:e.y=e.y-Math.floor(e.y);break;case pi:e.y=e.y<0?0:1;break;case mo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}qt.DEFAULT_IMAGE=null,qt.DEFAULT_MAPPING=dc,qt.DEFAULT_ANISOTROPY=1;class gt{constructor(e=0,t=0,n=0,s=1){gt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,l=c[0],h=c[4],u=c[8],p=c[1],f=c[5],g=c[9],_=c[2],m=c[6],d=c[10];if(Math.abs(h-p)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(l+1)/2,x=(f+1)/2,D=(d+1)/2,T=(h+p)/4,C=(u+_)/4,P=(g+m)/4;return y>x&&y>D?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=T/n,r=C/n):x>D?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=T/s,r=P/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=C/r,s=P/r),this.set(n,s,r,t),this}let S=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(p-h)*(p-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(u-_)/S,this.z=(p-h)/S,this.w=Math.acos((l+f+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class $u extends gi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new qt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Uc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class _i extends $u{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Nc extends qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ju extends qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Yt{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const p=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=p,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(u!==_||c!==p||l!==f||h!==g){let m=1-a;const d=c*p+l*f+h*g+u*_,S=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){const D=Math.sqrt(y),T=Math.atan2(D,d*S);m=Math.sin(m*T)/D,a=Math.sin(a*T)/D}const x=a*S;if(c=c*m+p*x,l=l*m+f*x,h=h*m+g*x,u=u*m+_*x,m===1-a){const D=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=D,l*=D,h*=D,u*=D}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],p=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*f-l*p,e[t+1]=c*g+h*p+l*u-a*f,e[t+2]=l*g+h*f+a*p-c*u,e[t+3]=h*g-a*u-c*p-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),p=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=p*h*u+l*f*g,this._y=l*f*u-p*h*g,this._z=l*h*g+p*f*u,this._w=l*h*u-p*f*g;break;case"YXZ":this._x=p*h*u+l*f*g,this._y=l*f*u-p*h*g,this._z=l*h*g-p*f*u,this._w=l*h*u+p*f*g;break;case"ZXY":this._x=p*h*u-l*f*g,this._y=l*f*u+p*h*g,this._z=l*h*g+p*f*u,this._w=l*h*u-p*f*g;break;case"ZYX":this._x=p*h*u-l*f*g,this._y=l*f*u+p*h*g,this._z=l*h*g-p*f*u,this._w=l*h*u+p*f*g;break;case"YZX":this._x=p*h*u+l*f*g,this._y=l*f*u+p*h*g,this._z=l*h*g-p*f*u,this._w=l*h*u-p*f*g;break;case"XZY":this._x=p*h*u-l*f*g,this._y=l*f*u-p*h*g,this._z=l*h*g+p*f*u,this._w=l*h*u+p*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],p=n+a+u;if(p>0){const f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ut(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,p=Math.sin(t*h)/l;return this._w=o*u+this._w*p,this._x=n*u+this._x*p,this._y=s*u+this._y*p,this._z=r*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class A{constructor(e=0,t=0,n=0){A.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ea.copy(this).projectOnVector(e),this.sub(ea)}reflect(e){return this.sub(ea.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ea=new A,Fc=new Yt;class vi{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,vn):vn.fromBufferAttribute(r,o),vn.applyMatrix4(e.matrixWorld),this.expandByPoint(vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ur.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ur.copy(n.boundingBox)),ur.applyMatrix4(e.matrixWorld),this.union(ur)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vn),vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ws),dr.subVectors(this.max,ws),$i.subVectors(e.a,ws),ji.subVectors(e.b,ws),Zi.subVectors(e.c,ws),Qn.subVectors(ji,$i),ei.subVectors(Zi,ji),xi.subVectors($i,Zi);let t=[0,-Qn.z,Qn.y,0,-ei.z,ei.y,0,-xi.z,xi.y,Qn.z,0,-Qn.x,ei.z,0,-ei.x,xi.z,0,-xi.x,-Qn.y,Qn.x,0,-ei.y,ei.x,0,-xi.y,xi.x,0];return!ta(t,$i,ji,Zi,dr)||(t=[1,0,0,0,1,0,0,0,1],!ta(t,$i,ji,Zi,dr))?!1:(pr.crossVectors(Qn,ei),t=[pr.x,pr.y,pr.z],ta(t,$i,ji,Zi,dr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(kn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const kn=[new A,new A,new A,new A,new A,new A,new A,new A],vn=new A,ur=new vi,$i=new A,ji=new A,Zi=new A,Qn=new A,ei=new A,xi=new A,ws=new A,dr=new A,pr=new A,yi=new A;function ta(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){yi.fromArray(i,r);const a=s.x*Math.abs(yi.x)+s.y*Math.abs(yi.y)+s.z*Math.abs(yi.z),c=e.dot(yi),l=t.dot(yi),h=n.dot(yi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Zu=new vi,Es=new A,na=new A;class Ki{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Zu.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Es.subVectors(e,this.center);const t=Es.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Es,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(na.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Es.copy(e.center).add(na)),this.expandByPoint(Es.copy(e.center).sub(na))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Bn=new A,ia=new A,fr=new A,ti=new A,sa=new A,mr=new A,ra=new A;class gr{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Bn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Bn.copy(this.origin).addScaledVector(this.direction,t),Bn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ia.copy(e).add(t).multiplyScalar(.5),fr.copy(t).sub(e).normalize(),ti.copy(this.origin).sub(ia);const r=e.distanceTo(t)*.5,o=-this.direction.dot(fr),a=ti.dot(this.direction),c=-ti.dot(fr),l=ti.lengthSq(),h=Math.abs(1-o*o);let u,p,f,g;if(h>0)if(u=o*c-a,p=o*a-c,g=r*h,u>=0)if(p>=-g)if(p<=g){const _=1/h;u*=_,p*=_,f=u*(u+o*p+2*a)+p*(o*u+p+2*c)+l}else p=r,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*c)+l;else p=-r,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*c)+l;else p<=-g?(u=Math.max(0,-(-o*r+a)),p=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+p*(p+2*c)+l):p<=g?(u=0,p=Math.min(Math.max(-r,-c),r),f=p*(p+2*c)+l):(u=Math.max(0,-(o*r+a)),p=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+p*(p+2*c)+l);else p=o>0?-r:r,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ia).addScaledVector(fr,p),f}intersectSphere(e,t){Bn.subVectors(e.center,this.origin);const n=Bn.dot(this.direction),s=Bn.dot(Bn)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return l>=0?(n=(e.min.x-p.x)*l,s=(e.max.x-p.x)*l):(n=(e.max.x-p.x)*l,s=(e.min.x-p.x)*l),h>=0?(r=(e.min.y-p.y)*h,o=(e.max.y-p.y)*h):(r=(e.max.y-p.y)*h,o=(e.min.y-p.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-p.z)*u,c=(e.max.z-p.z)*u):(a=(e.max.z-p.z)*u,c=(e.min.z-p.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Bn)!==null}intersectTriangle(e,t,n,s,r){sa.subVectors(t,e),mr.subVectors(n,e),ra.crossVectors(sa,mr);let o=this.direction.dot(ra),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ti.subVectors(this.origin,e);const c=a*this.direction.dot(mr.crossVectors(ti,mr));if(c<0)return null;const l=a*this.direction.dot(sa.cross(ti));if(l<0||c+l>o)return null;const h=-a*ti.dot(ra);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class nt{constructor(e,t,n,s,r,o,a,c,l,h,u,p,f,g,_,m){nt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,p,f,g,_,m)}set(e,t,n,s,r,o,a,c,l,h,u,p,f,g,_,m){const d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=u,d[14]=p,d[3]=f,d[7]=g,d[11]=_,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new nt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/Ji.setFromMatrixColumn(e,0).length(),r=1/Ji.setFromMatrixColumn(e,1).length(),o=1/Ji.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const p=o*h,f=o*u,g=a*h,_=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+g*l,t[5]=p-_*l,t[9]=-a*c,t[2]=_-p*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){const p=c*h,f=c*u,g=l*h,_=l*u;t[0]=p+_*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=_+p*a,t[10]=o*c}else if(e.order==="ZXY"){const p=c*h,f=c*u,g=l*h,_=l*u;t[0]=p-_*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=_-p*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const p=o*h,f=o*u,g=a*h,_=a*u;t[0]=c*h,t[4]=g*l-f,t[8]=p*l+_,t[1]=c*u,t[5]=_*l+p,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const p=o*c,f=o*l,g=a*c,_=a*l;t[0]=c*h,t[4]=_-p*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+g,t[10]=p-_*u}else if(e.order==="XZY"){const p=o*c,f=o*l,g=a*c,_=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=p*u+_,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=_*u+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ku,e,Ju)}lookAt(e,t,n){const s=this.elements;return rn.subVectors(e,t),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),ni.crossVectors(n,rn),ni.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),ni.crossVectors(n,rn)),ni.normalize(),_r.crossVectors(rn,ni),s[0]=ni.x,s[4]=_r.x,s[8]=rn.x,s[1]=ni.y,s[5]=_r.y,s[9]=rn.y,s[2]=ni.z,s[6]=_r.z,s[10]=rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],p=n[9],f=n[13],g=n[2],_=n[6],m=n[10],d=n[14],S=n[3],y=n[7],x=n[11],D=n[15],T=s[0],C=s[4],P=s[8],w=s[12],M=s[1],L=s[5],k=s[9],B=s[13],U=s[2],G=s[6],N=s[10],j=s[14],H=s[3],ne=s[7],F=s[11],$=s[15];return r[0]=o*T+a*M+c*U+l*H,r[4]=o*C+a*L+c*G+l*ne,r[8]=o*P+a*k+c*N+l*F,r[12]=o*w+a*B+c*j+l*$,r[1]=h*T+u*M+p*U+f*H,r[5]=h*C+u*L+p*G+f*ne,r[9]=h*P+u*k+p*N+f*F,r[13]=h*w+u*B+p*j+f*$,r[2]=g*T+_*M+m*U+d*H,r[6]=g*C+_*L+m*G+d*ne,r[10]=g*P+_*k+m*N+d*F,r[14]=g*w+_*B+m*j+d*$,r[3]=S*T+y*M+x*U+D*H,r[7]=S*C+y*L+x*G+D*ne,r[11]=S*P+y*k+x*N+D*F,r[15]=S*w+y*B+x*j+D*$,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],p=e[10],f=e[14],g=e[3],_=e[7],m=e[11],d=e[15];return g*(+r*c*u-s*l*u-r*a*p+n*l*p+s*a*f-n*c*f)+_*(+t*c*f-t*l*p+r*o*p-s*o*f+s*l*h-r*c*h)+m*(+t*l*u-t*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+d*(-s*a*h-t*c*u+t*a*p+s*o*u-n*o*p+n*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],p=e[10],f=e[11],g=e[12],_=e[13],m=e[14],d=e[15],S=u*m*l-_*p*l+_*c*f-a*m*f-u*c*d+a*p*d,y=g*p*l-h*m*l-g*c*f+o*m*f+h*c*d-o*p*d,x=h*_*l-g*u*l+g*a*f-o*_*f-h*a*d+o*u*d,D=g*u*c-h*_*c-g*a*p+o*_*p+h*a*m-o*u*m,T=t*S+n*y+s*x+r*D;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/T;return e[0]=S*C,e[1]=(_*p*r-u*m*r-_*s*f+n*m*f+u*s*d-n*p*d)*C,e[2]=(a*m*r-_*c*r+_*s*l-n*m*l-a*s*d+n*c*d)*C,e[3]=(u*c*r-a*p*r-u*s*l+n*p*l+a*s*f-n*c*f)*C,e[4]=y*C,e[5]=(h*m*r-g*p*r+g*s*f-t*m*f-h*s*d+t*p*d)*C,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*d-t*c*d)*C,e[7]=(o*p*r-h*c*r+h*s*l-t*p*l-o*s*f+t*c*f)*C,e[8]=x*C,e[9]=(g*u*r-h*_*r-g*n*f+t*_*f+h*n*d-t*u*d)*C,e[10]=(o*_*r-g*a*r+g*n*l-t*_*l-o*n*d+t*a*d)*C,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*f-t*a*f)*C,e[12]=D*C,e[13]=(h*_*s-g*u*s+g*n*p-t*_*p-h*n*m+t*u*m)*C,e[14]=(g*a*s-o*_*s-g*n*c+t*_*c+o*n*m-t*a*m)*C,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*p+t*a*p)*C,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,p=r*l,f=r*h,g=r*u,_=o*h,m=o*u,d=a*u,S=c*l,y=c*h,x=c*u,D=n.x,T=n.y,C=n.z;return s[0]=(1-(_+d))*D,s[1]=(f+x)*D,s[2]=(g-y)*D,s[3]=0,s[4]=(f-x)*T,s[5]=(1-(p+d))*T,s[6]=(m+S)*T,s[7]=0,s[8]=(g+y)*C,s[9]=(m-S)*C,s[10]=(1-(p+_))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=Ji.set(s[0],s[1],s[2]).length();const o=Ji.set(s[4],s[5],s[6]).length(),a=Ji.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],xn.copy(this);const l=1/r,h=1/o,u=1/a;return xn.elements[0]*=l,xn.elements[1]*=l,xn.elements[2]*=l,xn.elements[4]*=h,xn.elements[5]*=h,xn.elements[6]*=h,xn.elements[8]*=u,xn.elements[9]*=u,xn.elements[10]*=u,t.setFromRotationMatrix(xn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=On){const c=this.elements,l=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),p=(n+s)/(n-s);let f,g;if(a===On)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===lr)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=On){const c=this.elements,l=1/(t-e),h=1/(n-s),u=1/(o-r),p=(t+e)*l,f=(n+s)*h;let g,_;if(a===On)g=(o+r)*u,_=-2*u;else if(a===lr)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-p,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ji=new A,xn=new nt,Ku=new A(0,0,0),Ju=new A(1,1,1),ni=new A,_r=new A,rn=new A,Oc=new nt,zc=new Yt;class Tn{constructor(e=0,t=0,n=0,s=Tn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],p=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ut(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ut(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ut(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Oc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Oc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zc.setFromEuler(this),this.setFromQuaternion(zc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Tn.DEFAULT_ORDER="XYZ";class oa{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Qu=0;const kc=new A,Qi=new Yt,Hn=new nt,vr=new A,Ts=new A,ed=new A,td=new Yt,Bc=new A(1,0,0),Hc=new A(0,1,0),Vc=new A(0,0,1),Gc={type:"added"},nd={type:"removed"},es={type:"childadded",child:null},aa={type:"childremoved",child:null};class vt extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qu++}),this.uuid=En(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=vt.DEFAULT_UP.clone();const e=new A,t=new Tn,n=new Yt,s=new A(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new nt},normalMatrix:{value:new Ke}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=vt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new oa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qi.setFromAxisAngle(e,t),this.quaternion.multiply(Qi),this}rotateOnWorldAxis(e,t){return Qi.setFromAxisAngle(e,t),this.quaternion.premultiply(Qi),this}rotateX(e){return this.rotateOnAxis(Bc,e)}rotateY(e){return this.rotateOnAxis(Hc,e)}rotateZ(e){return this.rotateOnAxis(Vc,e)}translateOnAxis(e,t){return kc.copy(e).applyQuaternion(this.quaternion),this.position.add(kc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bc,e)}translateY(e){return this.translateOnAxis(Hc,e)}translateZ(e){return this.translateOnAxis(Vc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?vr.copy(e):vr.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(Ts,vr,this.up):Hn.lookAt(vr,Ts,this.up),this.quaternion.setFromRotationMatrix(Hn),s&&(Hn.extractRotation(s.matrixWorld),Qi.setFromRotationMatrix(Hn),this.quaternion.premultiply(Qi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Gc),es.child=e,this.dispatchEvent(es),es.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(nd),aa.child=e,this.dispatchEvent(aa),aa.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Gc),es.child=e,this.dispatchEvent(es),es.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,e,ed),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,td,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),p=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}vt.DEFAULT_UP=new A(0,1,0),vt.DEFAULT_MATRIX_AUTO_UPDATE=!0,vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const yn=new A,Vn=new A,ca=new A,Gn=new A,ts=new A,ns=new A,Wc=new A,la=new A,ha=new A,ua=new A,da=new gt,pa=new gt,fa=new gt;class un{constructor(e=new A,t=new A,n=new A){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),yn.subVectors(e,t),s.cross(yn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){yn.subVectors(s,t),Vn.subVectors(n,t),ca.subVectors(e,t);const o=yn.dot(yn),a=yn.dot(Vn),c=yn.dot(ca),l=Vn.dot(Vn),h=Vn.dot(ca),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const p=1/u,f=(l*c-a*h)*p,g=(o*h-a*c)*p;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Gn)===null?!1:Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Gn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Gn.x),c.addScaledVector(o,Gn.y),c.addScaledVector(a,Gn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return da.setScalar(0),pa.setScalar(0),fa.setScalar(0),da.fromBufferAttribute(e,t),pa.fromBufferAttribute(e,n),fa.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(da,r.x),o.addScaledVector(pa,r.y),o.addScaledVector(fa,r.z),o}static isFrontFacing(e,t,n,s){return yn.subVectors(n,t),Vn.subVectors(e,t),yn.cross(Vn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yn.subVectors(this.c,this.b),Vn.subVectors(this.a,this.b),yn.cross(Vn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return un.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return un.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return un.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return un.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return un.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;ts.subVectors(s,n),ns.subVectors(r,n),la.subVectors(e,n);const c=ts.dot(la),l=ns.dot(la);if(c<=0&&l<=0)return t.copy(n);ha.subVectors(e,s);const h=ts.dot(ha),u=ns.dot(ha);if(h>=0&&u<=h)return t.copy(s);const p=c*u-h*l;if(p<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(ts,o);ua.subVectors(e,r);const f=ts.dot(ua),g=ns.dot(ua);if(g>=0&&f<=g)return t.copy(r);const _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(ns,a);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Wc.subVectors(r,s),a=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(Wc,a);const d=1/(m+_+p);return o=_*d,a=p*d,t.copy(n).addScaledVector(ts,o).addScaledVector(ns,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Xc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},xr={h:0,s:0,l:0};function ma(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ye{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=st.workingColorSpace){if(e=Ko(e,1),t=Ut(t,0,1),n=Ut(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=ma(o,r,e+1/3),this.g=ma(o,r,e),this.b=ma(o,r,e-1/3)}return st.toWorkingColorSpace(this,s),this}setStyle(e,t=Bt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bt){const n=Xc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zn(e.r),this.g=zn(e.g),this.b=zn(e.b),this}copyLinearToSRGB(e){return this.r=qi(e.r),this.g=qi(e.g),this.b=qi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bt){return st.fromWorkingColorSpace($t.copy(this),e),Math.round(Ut($t.r*255,0,255))*65536+Math.round(Ut($t.g*255,0,255))*256+Math.round(Ut($t.b*255,0,255))}getHexString(e=Bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.fromWorkingColorSpace($t.copy(this),t);const n=$t.r,s=$t.g,r=$t.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.fromWorkingColorSpace($t.copy(this),t),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=Bt){st.fromWorkingColorSpace($t.copy(this),e);const t=$t.r,n=$t.g,s=$t.b;return e!==Bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ii),this.setHSL(ii.h+e,ii.s+t,ii.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ii),e.getHSL(xr);const n=Ms(ii.h,xr.h,t),s=Ms(ii.s,xr.s,t),r=Ms(ii.l,xr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const $t=new Ye;Ye.NAMES=Xc;let id=0;class bi extends gi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:id++}),this.uuid=En(),this.name="",this.blending=Fi,this.side=Zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=io,this.blendDst=so,this.blendEquation=di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=Oi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wi,this.stencilZFail=Wi,this.stencilZPass=Wi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Fi&&(n.blending=this.blending),this.side!==Zn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==io&&(n.blendSrc=this.blendSrc),this.blendDst!==so&&(n.blendDst=this.blendDst),this.blendEquation!==di&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Oi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Sc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Wi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Wi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Wi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class As extends bi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=hc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Nt=new A,yr=new me;class on{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Zo,this.updateRanges=[],this.gpuType=wn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)yr.fromBufferAttribute(this,t),yr.applyMatrix3(e),this.setXY(t,yr.x,yr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=_n(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ut(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=_n(t,this.array)),t}setX(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=_n(t,this.array)),t}setY(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=_n(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=_n(t,this.array)),t}setW(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),s=ut(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),s=ut(s,this.array),r=ut(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Zo&&(e.usage=this.usage),e}}class qc extends on{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Yc extends on{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class rt extends on{constructor(e,t,n){super(new Float32Array(e),t,n)}}let sd=0;const dn=new nt,ga=new vt,is=new A,an=new vi,Cs=new vi,Ht=new A;class Ft extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=En(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ac(e)?Yc:qc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return dn.makeRotationFromQuaternion(e),this.applyMatrix4(dn),this}rotateX(e){return dn.makeRotationX(e),this.applyMatrix4(dn),this}rotateY(e){return dn.makeRotationY(e),this.applyMatrix4(dn),this}rotateZ(e){return dn.makeRotationZ(e),this.applyMatrix4(dn),this}translate(e,t,n){return dn.makeTranslation(e,t,n),this.applyMatrix4(dn),this}scale(e,t,n){return dn.makeScale(e,t,n),this.applyMatrix4(dn),this}lookAt(e){return ga.lookAt(e),ga.updateMatrix(),this.applyMatrix4(ga.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(is).negate(),this.translate(is.x,is.y,is.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new rt(n,3))}else{for(let n=0,s=t.count;n<s;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];an.setFromBufferAttribute(r),this.morphTargetsRelative?(Ht.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Ht),Ht.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Ht)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ki);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(e){const n=this.boundingSphere.center;if(an.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Cs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ht.addVectors(an.min,Cs.min),an.expandByPoint(Ht),Ht.addVectors(an.max,Cs.max),an.expandByPoint(Ht)):(an.expandByPoint(Cs.min),an.expandByPoint(Cs.max))}an.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Ht.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ht));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ht.fromBufferAttribute(a,l),c&&(is.fromBufferAttribute(e,l),Ht.add(is)),s=Math.max(s,n.distanceToSquared(Ht))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new on(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<n.count;P++)a[P]=new A,c[P]=new A;const l=new A,h=new A,u=new A,p=new me,f=new me,g=new me,_=new A,m=new A;function d(P,w,M){l.fromBufferAttribute(n,P),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,M),p.fromBufferAttribute(r,P),f.fromBufferAttribute(r,w),g.fromBufferAttribute(r,M),h.sub(l),u.sub(l),f.sub(p),g.sub(p);const L=1/(f.x*g.y-g.x*f.y);isFinite(L)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(L),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(L),a[P].add(_),a[w].add(_),a[M].add(_),c[P].add(m),c[w].add(m),c[M].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let P=0,w=S.length;P<w;++P){const M=S[P],L=M.start,k=M.count;for(let B=L,U=L+k;B<U;B+=3)d(e.getX(B+0),e.getX(B+1),e.getX(B+2))}const y=new A,x=new A,D=new A,T=new A;function C(P){D.fromBufferAttribute(s,P),T.copy(D);const w=a[P];y.copy(w),y.sub(D.multiplyScalar(D.dot(w))).normalize(),x.crossVectors(T,w);const L=x.dot(c[P])<0?-1:1;o.setXYZW(P,y.x,y.y,y.z,L)}for(let P=0,w=S.length;P<w;++P){const M=S[P],L=M.start,k=M.count;for(let B=L,U=L+k;B<U;B+=3)C(e.getX(B+0)),C(e.getX(B+1)),C(e.getX(B+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new on(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);const s=new A,r=new A,o=new A,a=new A,c=new A,l=new A,h=new A,u=new A;if(e)for(let p=0,f=e.count;p<f;p+=3){const g=e.getX(p+0),_=e.getX(p+1),m=e.getX(p+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let p=0,f=t.count;p<f;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ht.fromBufferAttribute(e,t),Ht.normalize(),e.setXYZ(t,Ht.x,Ht.y,Ht.z)}toNonIndexed(){function e(a,c){const l=a.array,h=a.itemSize,u=a.normalized,p=new l.constructor(c.length*h);let f=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*h;for(let d=0;d<h;d++)p[g++]=l[f++]}return new on(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ft,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const p=l[h],f=e(p,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,p=l.length;u<p;u++){const f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(t))}const r=e.morphAttributes;for(const l in r){const h=[],u=r[l];for(let p=0,f=u.length;p<f;p++)h.push(u[p].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const $c=new nt,Mi=new gr,br=new Ki,jc=new A,Mr=new A,Sr=new A,wr=new A,_a=new A,Er=new A,Zc=new A,Tr=new A;class ae extends vt{constructor(e=new Ft,t=new As){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){Er.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(_a.fromBufferAttribute(u,e),o?Er.addScaledVector(_a,h):Er.addScaledVector(_a.sub(t),h))}t.add(Er)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),br.copy(n.boundingSphere),br.applyMatrix4(r),Mi.copy(e.ray).recast(e.near),!(br.containsPoint(Mi.origin)===!1&&(Mi.intersectSphere(br,jc)===null||Mi.origin.distanceToSquared(jc)>(e.far-e.near)**2))&&($c.copy(r).invert(),Mi.copy(e.ray).applyMatrix4($c),!(n.boundingBox!==null&&Mi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Mi)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=p.length;g<_;g++){const m=p[g],d=o[m.materialIndex],S=Math.max(m.start,f.start),y=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let x=S,D=y;x<D;x+=3){const T=a.getX(x),C=a.getX(x+1),P=a.getX(x+2);s=Ar(this,d,e,n,l,h,u,T,C,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,d=_;m<d;m+=3){const S=a.getX(m),y=a.getX(m+1),x=a.getX(m+2);s=Ar(this,o,e,n,l,h,u,S,y,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=p.length;g<_;g++){const m=p[g],d=o[m.materialIndex],S=Math.max(m.start,f.start),y=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let x=S,D=y;x<D;x+=3){const T=x,C=x+1,P=x+2;s=Ar(this,d,e,n,l,h,u,T,C,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=g,d=_;m<d;m+=3){const S=m,y=m+1,x=m+2;s=Ar(this,o,e,n,l,h,u,S,y,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function rd(i,e,t,n,s,r,o,a){let c;if(e.side===Kt?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Zn,a),c===null)return null;Tr.copy(a),Tr.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Tr);return l<t.near||l>t.far?null:{distance:l,point:Tr.clone(),object:i}}function Ar(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Mr),i.getVertexPosition(c,Sr),i.getVertexPosition(l,wr);const h=rd(i,e,t,n,Mr,Sr,wr,Zc);if(h){const u=new A;un.getBarycoord(Zc,Mr,Sr,wr,u),s&&(h.uv=un.getInterpolatedAttribute(s,a,c,l,u,new me)),r&&(h.uv1=un.getInterpolatedAttribute(r,a,c,l,u,new me)),o&&(h.normal=un.getInterpolatedAttribute(o,a,c,l,u,new A),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const p={a,b:c,c:l,normal:new A,materialIndex:0};un.getNormal(Mr,Sr,wr,p.normal),h.face=p,h.barycoord=u}return h}class xt extends Ft{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let p=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(h,3)),this.setAttribute("uv",new rt(u,2));function g(_,m,d,S,y,x,D,T,C,P,w){const M=x/C,L=D/P,k=x/2,B=D/2,U=T/2,G=C+1,N=P+1;let j=0,H=0;const ne=new A;for(let F=0;F<N;F++){const $=F*L-B;for(let ce=0;ce<G;ce++){const oe=ce*M-k;ne[_]=oe*S,ne[m]=$*y,ne[d]=U,l.push(ne.x,ne.y,ne.z),ne[_]=0,ne[m]=0,ne[d]=T>0?1:-1,h.push(ne.x,ne.y,ne.z),u.push(ce/C),u.push(1-F/P),j+=1}}for(let F=0;F<P;F++)for(let $=0;$<C;$++){const ce=p+$+G*F,oe=p+$+G*(F+1),I=p+($+1)+G*(F+1),W=p+($+1)+G*F;c.push(ce,oe,W),c.push(oe,I,W),H+=6}a.addGroup(f,H,w),f+=H,p+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ss(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Jt(i){const e={};for(let t=0;t<i.length;t++){const n=ss(i[t]);for(const s in n)e[s]=n[s]}return e}function od(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Kc(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}const Jc={clone:ss,merge:Jt};var ad=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Wn extends bi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ad,this.fragmentShader=cd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ss(e.uniforms),this.uniformsGroups=od(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Qc extends vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nt,this.projectionMatrix=new nt,this.projectionMatrixInverse=new nt,this.coordinateSystem=On}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const si=new A,el=new me,tl=new me;class en extends Qc{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Xi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(bs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xi*2*Math.atan(Math.tan(bs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(si.x,si.y).multiplyScalar(-e/si.z),si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(si.x,si.y).multiplyScalar(-e/si.z)}getViewSize(e,t){return this.getViewBounds(e,el,tl),t.subVectors(tl,el)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(bs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const rs=-90,os=1;class ld extends vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new en(rs,os,e,t);s.layers=this.layers,this.add(s);const r=new en(rs,os,e,t);r.layers=this.layers,this.add(r);const o=new en(rs,os,e,t);o.layers=this.layers,this.add(o);const a=new en(rs,os,e,t);a.layers=this.layers,this.add(a);const c=new en(rs,os,e,t);c.layers=this.layers,this.add(c);const l=new en(rs,os,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===On)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===lr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),p=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,p,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class nl extends qt{constructor(e,t,n,s,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:zi,super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class hd extends _i{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new nl(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Sn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new xt(5,5,5),r=new Wn({name:"CubemapFromEquirect",uniforms:ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Kt,blending:Kn});r.uniforms.tEquirect.value=t;const o=new ae(s,r),a=t.minFilter;return t.minFilter===fi&&(t.minFilter=Sn),new ld(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}const va=new A,ud=new A,dd=new Ke;class ri{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=va.subVectors(n,t).cross(ud.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(va),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||dd.getNormalMatrix(e),s=this.coplanarPoint(va).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Si=new Ki,Cr=new A;class xa{constructor(e=new ri,t=new ri,n=new ri,s=new ri,r=new ri,o=new ri){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=On){const n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],p=s[7],f=s[8],g=s[9],_=s[10],m=s[11],d=s[12],S=s[13],y=s[14],x=s[15];if(n[0].setComponents(c-r,p-l,m-f,x-d).normalize(),n[1].setComponents(c+r,p+l,m+f,x+d).normalize(),n[2].setComponents(c+o,p+h,m+g,x+S).normalize(),n[3].setComponents(c-o,p-h,m-g,x-S).normalize(),n[4].setComponents(c-a,p-u,m-_,x-y).normalize(),t===On)n[5].setComponents(c+a,p+u,m+_,x+y).normalize();else if(t===lr)n[5].setComponents(a,u,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Si.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Si.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Si)}intersectsSprite(e){return Si.center.set(0,0,0),Si.radius=.7071067811865476,Si.applyMatrix4(e.matrixWorld),this.intersectsSphere(Si)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Cr.x=s.normal.x>0?e.max.x:e.min.x,Cr.y=s.normal.y>0?e.max.y:e.min.y,Cr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Cr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function il(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function pd(i){const e=new WeakMap;function t(a,c){const l=a.array,h=a.usage,u=l.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let p=0;for(let f=1;f<u.length;f++){const g=u[p],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++p,u[p]=_)}u.length=p+1;for(let f=0,g=u.length;f<g;f++){const _=u[f];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}class Vt extends Ft{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,p=t/c,f=[],g=[],_=[],m=[];for(let d=0;d<h;d++){const S=d*p-o;for(let y=0;y<l;y++){const x=y*u-r;g.push(x,-S,0),_.push(0,0,1),m.push(y/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let S=0;S<a;S++){const y=S+l*d,x=S+l*(d+1),D=S+1+l*(d+1),T=S+1+l*d;f.push(y,x,T),f.push(x,D,T)}this.setIndex(f),this.setAttribute("position",new rt(g,3)),this.setAttribute("normal",new rt(_,3)),this.setAttribute("uv",new rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vt(e.width,e.height,e.widthSegments,e.heightSegments)}}var fd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,md=`#ifdef USE_ALPHAHASH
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
#endif`,gd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_d=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yd=`#ifdef USE_AOMAP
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
#endif`,bd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Md=`#ifdef USE_BATCHING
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
#endif`,Sd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ed=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Td=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ad=`#ifdef USE_IRIDESCENCE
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
#endif`,Cd=`#ifdef USE_BUMPMAP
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
#endif`,Rd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Pd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ld=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Id=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ud=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Nd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Fd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Od=`#define PI 3.141592653589793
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
} // validated`,zd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,kd=`vec3 transformedNormal = objectNormal;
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
#endif`,Bd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qd=`#ifdef USE_ENVMAP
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
#endif`,Yd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$d=`#ifdef USE_ENVMAP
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
#endif`,jd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zd=`#ifdef USE_ENVMAP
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
#endif`,Kd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ep=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tp=`#ifdef USE_GRADIENTMAP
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
}`,np=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ip=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rp=`uniform bool receiveShadow;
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
#endif`,op=`#ifdef USE_ENVMAP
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
#endif`,ap=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,up=`PhysicalMaterial material;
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
#endif`,dp=`struct PhysicalMaterial {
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
}`,pp=`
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
#endif`,fp=`#if defined( RE_IndirectDiffuse )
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
#endif`,mp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_p=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sp=`#if defined( USE_POINTS_UV )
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
#endif`,wp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ep=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ap=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Cp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rp=`#ifdef USE_MORPHTARGETS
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
#endif`,Pp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ip=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Up=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Np=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Fp=`#ifdef USE_NORMALMAP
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
#endif`,Op=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$p=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jp=`float getShadowMask() {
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
}`,Qp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ef=`#ifdef USE_SKINNING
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
#endif`,tf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nf=`#ifdef USE_SKINNING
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
#endif`,sf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,of=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,af=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cf=`#ifdef USE_TRANSMISSION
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
#endif`,lf=`#ifdef USE_TRANSMISSION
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
#endif`,hf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,df=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Qe={alphahash_fragment:fd,alphahash_pars_fragment:md,alphamap_fragment:gd,alphamap_pars_fragment:_d,alphatest_fragment:vd,alphatest_pars_fragment:xd,aomap_fragment:yd,aomap_pars_fragment:bd,batching_pars_vertex:Md,batching_vertex:Sd,begin_vertex:wd,beginnormal_vertex:Ed,bsdfs:Td,iridescence_fragment:Ad,bumpmap_pars_fragment:Cd,clipping_planes_fragment:Rd,clipping_planes_pars_fragment:Pd,clipping_planes_pars_vertex:Ld,clipping_planes_vertex:Id,color_fragment:Dd,color_pars_fragment:Ud,color_pars_vertex:Nd,color_vertex:Fd,common:Od,cube_uv_reflection_fragment:zd,defaultnormal_vertex:kd,displacementmap_pars_vertex:Bd,displacementmap_vertex:Hd,emissivemap_fragment:Vd,emissivemap_pars_fragment:Gd,colorspace_fragment:Wd,colorspace_pars_fragment:Xd,envmap_fragment:qd,envmap_common_pars_fragment:Yd,envmap_pars_fragment:$d,envmap_pars_vertex:jd,envmap_physical_pars_fragment:op,envmap_vertex:Zd,fog_vertex:Kd,fog_pars_vertex:Jd,fog_fragment:Qd,fog_pars_fragment:ep,gradientmap_pars_fragment:tp,lightmap_pars_fragment:np,lights_lambert_fragment:ip,lights_lambert_pars_fragment:sp,lights_pars_begin:rp,lights_toon_fragment:ap,lights_toon_pars_fragment:cp,lights_phong_fragment:lp,lights_phong_pars_fragment:hp,lights_physical_fragment:up,lights_physical_pars_fragment:dp,lights_fragment_begin:pp,lights_fragment_maps:fp,lights_fragment_end:mp,logdepthbuf_fragment:gp,logdepthbuf_pars_fragment:_p,logdepthbuf_pars_vertex:vp,logdepthbuf_vertex:xp,map_fragment:yp,map_pars_fragment:bp,map_particle_fragment:Mp,map_particle_pars_fragment:Sp,metalnessmap_fragment:wp,metalnessmap_pars_fragment:Ep,morphinstance_vertex:Tp,morphcolor_vertex:Ap,morphnormal_vertex:Cp,morphtarget_pars_vertex:Rp,morphtarget_vertex:Pp,normal_fragment_begin:Lp,normal_fragment_maps:Ip,normal_pars_fragment:Dp,normal_pars_vertex:Up,normal_vertex:Np,normalmap_pars_fragment:Fp,clearcoat_normal_fragment_begin:Op,clearcoat_normal_fragment_maps:zp,clearcoat_pars_fragment:kp,iridescence_pars_fragment:Bp,opaque_fragment:Hp,packing:Vp,premultiplied_alpha_fragment:Gp,project_vertex:Wp,dithering_fragment:Xp,dithering_pars_fragment:qp,roughnessmap_fragment:Yp,roughnessmap_pars_fragment:$p,shadowmap_pars_fragment:jp,shadowmap_pars_vertex:Zp,shadowmap_vertex:Kp,shadowmask_pars_fragment:Jp,skinbase_vertex:Qp,skinning_pars_vertex:ef,skinning_vertex:tf,skinnormal_vertex:nf,specularmap_fragment:sf,specularmap_pars_fragment:rf,tonemapping_fragment:of,tonemapping_pars_fragment:af,transmission_fragment:cf,transmission_pars_fragment:lf,uv_pars_fragment:hf,uv_pars_vertex:uf,uv_vertex:df,worldpos_vertex:pf,background_vert:`varying vec2 vUv;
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
}`},Ne={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},An={basic:{uniforms:Jt([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:Jt([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Ye(0)}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:Jt([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:Jt([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:Jt([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new Ye(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:Jt([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:Jt([Ne.points,Ne.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:Jt([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:Jt([Ne.common,Ne.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:Jt([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:Jt([Ne.sprite,Ne.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distanceRGBA:{uniforms:Jt([Ne.common,Ne.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distanceRGBA_vert,fragmentShader:Qe.distanceRGBA_frag},shadow:{uniforms:Jt([Ne.lights,Ne.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};An.physical={uniforms:Jt([An.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};const Rr={r:0,b:0,g:0},wi=new Tn,ff=new nt;function mf(i,e,t,n,s,r,o){const a=new Ye(0);let c=r===!0?0:1,l,h,u=null,p=0,f=null;function g(S){let y=S.isScene===!0?S.background:null;return y&&y.isTexture&&(y=(S.backgroundBlurriness>0?t:e).get(y)),y}function _(S){let y=!1;const x=g(S);x===null?d(a,c):x&&x.isColor&&(d(x,1),y=!0);const D=i.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,o):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(S,y){const x=g(y);x&&(x.isCubeTexture||x.mapping===tr)?(h===void 0&&(h=new ae(new xt(1,1,1),new Wn({name:"BackgroundCubeMaterial",uniforms:ss(An.backgroundCube.uniforms),vertexShader:An.backgroundCube.vertexShader,fragmentShader:An.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),wi.copy(y.backgroundRotation),wi.x*=-1,wi.y*=-1,wi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(wi.y*=-1,wi.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ff.makeRotationFromEuler(wi)),h.material.toneMapped=st.getTransfer(x.colorSpace)!==mt,(u!==x||p!==x.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=x,p=x.version,f=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ae(new Vt(2,2),new Wn({name:"BackgroundMaterial",uniforms:ss(An.background.uniforms),vertexShader:An.background.vertexShader,fragmentShader:An.background.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=st.getTransfer(x.colorSpace)!==mt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||p!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,p=x.version,f=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function d(S,y){S.getRGB(Rr,Kc(i)),n.buffers.color.setClear(Rr.r,Rr.g,Rr.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(S,y=1){a.set(S),c=y,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,d(a,c)},render:_,addToRenderList:m}}function gf(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null);let r=s,o=!1;function a(M,L,k,B,U){let G=!1;const N=u(B,k,L);r!==N&&(r=N,l(r.object)),G=f(M,B,k,U),G&&g(M,B,k,U),U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,x(M,L,k,B),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,L,k){const B=k.wireframe===!0;let U=n[M.id];U===void 0&&(U={},n[M.id]=U);let G=U[L.id];G===void 0&&(G={},U[L.id]=G);let N=G[B];return N===void 0&&(N=p(c()),G[B]=N),N}function p(M){const L=[],k=[],B=[];for(let U=0;U<t;U++)L[U]=0,k[U]=0,B[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:k,attributeDivisors:B,object:M,attributes:{},index:null}}function f(M,L,k,B){const U=r.attributes,G=L.attributes;let N=0;const j=k.getAttributes();for(const H in j)if(j[H].location>=0){const F=U[H];let $=G[H];if($===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&($=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&($=M.instanceColor)),F===void 0||F.attribute!==$||$&&F.data!==$.data)return!0;N++}return r.attributesNum!==N||r.index!==B}function g(M,L,k,B){const U={},G=L.attributes;let N=0;const j=k.getAttributes();for(const H in j)if(j[H].location>=0){let F=G[H];F===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(F=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(F=M.instanceColor));const $={};$.attribute=F,F&&F.data&&($.data=F.data),U[H]=$,N++}r.attributes=U,r.attributesNum=N,r.index=B}function _(){const M=r.newAttributes;for(let L=0,k=M.length;L<k;L++)M[L]=0}function m(M){d(M,0)}function d(M,L){const k=r.newAttributes,B=r.enabledAttributes,U=r.attributeDivisors;k[M]=1,B[M]===0&&(i.enableVertexAttribArray(M),B[M]=1),U[M]!==L&&(i.vertexAttribDivisor(M,L),U[M]=L)}function S(){const M=r.newAttributes,L=r.enabledAttributes;for(let k=0,B=L.length;k<B;k++)L[k]!==M[k]&&(i.disableVertexAttribArray(k),L[k]=0)}function y(M,L,k,B,U,G,N){N===!0?i.vertexAttribIPointer(M,L,k,U,G):i.vertexAttribPointer(M,L,k,B,U,G)}function x(M,L,k,B){_();const U=B.attributes,G=k.getAttributes(),N=L.defaultAttributeValues;for(const j in G){const H=G[j];if(H.location>=0){let ne=U[j];if(ne===void 0&&(j==="instanceMatrix"&&M.instanceMatrix&&(ne=M.instanceMatrix),j==="instanceColor"&&M.instanceColor&&(ne=M.instanceColor)),ne!==void 0){const F=ne.normalized,$=ne.itemSize,ce=e.get(ne);if(ce===void 0)continue;const oe=ce.buffer,I=ce.type,W=ce.bytesPerElement,he=I===i.INT||I===i.UNSIGNED_INT||ne.gpuType===_o;if(ne.isInterleavedBufferAttribute){const re=ne.data,Ce=re.stride,Ee=ne.offset;if(re.isInstancedInterleavedBuffer){for(let Ie=0;Ie<H.locationSize;Ie++)d(H.location+Ie,re.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Ie=0;Ie<H.locationSize;Ie++)m(H.location+Ie);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let Ie=0;Ie<H.locationSize;Ie++)y(H.location+Ie,$/H.locationSize,I,F,Ce*W,(Ee+$/H.locationSize*Ie)*W,he)}else{if(ne.isInstancedBufferAttribute){for(let re=0;re<H.locationSize;re++)d(H.location+re,ne.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let re=0;re<H.locationSize;re++)m(H.location+re);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let re=0;re<H.locationSize;re++)y(H.location+re,$/H.locationSize,I,F,$*W,$/H.locationSize*re*W,he)}}else if(N!==void 0){const F=N[j];if(F!==void 0)switch(F.length){case 2:i.vertexAttrib2fv(H.location,F);break;case 3:i.vertexAttrib3fv(H.location,F);break;case 4:i.vertexAttrib4fv(H.location,F);break;default:i.vertexAttrib1fv(H.location,F)}}}}S()}function D(){P();for(const M in n){const L=n[M];for(const k in L){const B=L[k];for(const U in B)h(B[U].object),delete B[U];delete L[k]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;const L=n[M.id];for(const k in L){const B=L[k];for(const U in B)h(B[U].object),delete B[U];delete L[k]}delete n[M.id]}function C(M){for(const L in n){const k=n[L];if(k[M.id]===void 0)continue;const B=k[M.id];for(const U in B)h(B[U].object),delete B[U];delete k[M.id]}}function P(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:w,dispose:D,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:m,disableUnusedAttributes:S}}function _f(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function c(l,h,u,p){if(u===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],p[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,p,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*p[_];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function vf(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==gn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const P=C===ys&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Nn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==wn&&!P)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=t.logarithmicDepthBuffer===!0,p=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:p,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:S,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:D,maxSamples:T}}function xf(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new ri,a=new Ke,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){const f=u.length!==0||p||n!==0||s;return s=p,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){t=h(u,p,0)},this.setState=function(u,p,f){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{const S=r?0:n,y=S*4;let x=d.clippingState||null;c.value=x,x=h(g,p,y,f);for(let D=0;D!==y;++D)x[D]=t[D];d.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,p,f,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const d=f+_*4,S=p.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<d)&&(m=new Float32Array(d));for(let y=0,x=f;y!==_;++y,x+=4)o.copy(u[y]).applyMatrix4(S,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function yf(i){let e=new WeakMap;function t(o,a){return a===po?o.mapping=zi:a===fo&&(o.mapping=ki),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===po||a===fo)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new hd(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class sl extends Qc{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const as=4,rl=[.125,.215,.35,.446,.526,.582],Ei=20,ya=new sl,ol=new Ye;let ba=null,Ma=0,Sa=0,wa=!1;const Ti=(1+Math.sqrt(5))/2,cs=1/Ti,al=[new A(-Ti,cs,0),new A(Ti,cs,0),new A(-cs,0,Ti),new A(cs,0,Ti),new A(0,Ti,-cs),new A(0,Ti,cs),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)];class Ea{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){ba=this._renderer.getRenderTarget(),Ma=this._renderer.getActiveCubeFace(),Sa=this._renderer.getActiveMipmapLevel(),wa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ll(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ba,Ma,Sa),this._renderer.xr.enabled=wa,e.scissorTest=!1,Pr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===zi||e.mapping===ki?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ba=this._renderer.getRenderTarget(),Ma=this._renderer.getActiveCubeFace(),Sa=this._renderer.getActiveMipmapLevel(),wa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Sn,minFilter:Sn,generateMipmaps:!1,type:ys,format:gn,colorSpace:Gi,depthBuffer:!1},s=cl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cl(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=bf(r)),this._blurMaterial=Mf(r,e,t)}return s}_compileMaterial(e){const t=new ae(this._lodPlanes[0],e);this._renderer.compile(t,ya)}_sceneToCubeUV(e,t,n,s){const a=new en(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,p=h.toneMapping;h.getClearColor(ol),h.toneMapping=Jn,h.autoClear=!1;const f=new As({name:"PMREM.Background",side:Kt,depthWrite:!1,depthTest:!1}),g=new ae(new xt,f);let _=!1;const m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,_=!0):(f.color.copy(ol),_=!0);for(let d=0;d<6;d++){const S=d%3;S===0?(a.up.set(0,c[d],0),a.lookAt(l[d],0,0)):S===1?(a.up.set(0,0,c[d]),a.lookAt(0,l[d],0)):(a.up.set(0,c[d],0),a.lookAt(0,0,l[d]));const y=this._cubeSize;Pr(s,S*y,d>2?y:0,y,y),h.setRenderTarget(s),_&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=p,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===zi||e.mapping===ki;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=hl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ll());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new ae(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;Pr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,ya)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=al[(s-r-1)%al.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ae(this._lodPlanes[s],l),p=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ei-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Ei;m>Ei&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ei}`);const d=[];let S=0;for(let C=0;C<Ei;++C){const P=C/_,w=Math.exp(-P*P/2);d.push(w),C===0?S+=w:C<m&&(S+=2*w)}for(let C=0;C<d.length;C++)d[C]=d[C]/S;p.envMap.value=e.texture,p.samples.value=m,p.weights.value=d,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);const{_lodMax:y}=this;p.dTheta.value=g,p.mipInt.value=y-n;const x=this._sizeLods[s],D=3*x*(s>y-as?s-y+as:0),T=4*(this._cubeSize-x);Pr(t,D,T,3*x,2*x),c.setRenderTarget(t),c.render(u,ya)}}function bf(i){const e=[],t=[],n=[];let s=i;const r=i-as+1+rl.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let c=1/a;o>i-as?c=rl[o-i+as-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,p=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,d=1,S=new Float32Array(_*g*f),y=new Float32Array(m*g*f),x=new Float32Array(d*g*f);for(let T=0;T<f;T++){const C=T%3*2/3-1,P=T>2?0:-1,w=[C,P,0,C+2/3,P,0,C+2/3,P+1,0,C,P,0,C+2/3,P+1,0,C,P+1,0];S.set(w,_*g*T),y.set(p,m*g*T);const M=[T,T,T,T,T,T];x.set(M,d*g*T)}const D=new Ft;D.setAttribute("position",new on(S,_)),D.setAttribute("uv",new on(y,m)),D.setAttribute("faceIndex",new on(x,d)),e.push(D),s>as&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function cl(i,e,t){const n=new _i(i,e,t);return n.texture.mapping=tr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Pr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Mf(i,e,t){const n=new Float32Array(Ei),s=new A(0,1,0);return new Wn({name:"SphericalGaussianBlur",defines:{n:Ei,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ta(),fragmentShader:`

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
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function ll(){return new Wn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ta(),fragmentShader:`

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
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function hl(){return new Wn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ta(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function Ta(){return`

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
	`}function Sf(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===po||c===fo,h=c===zi||c===ki;if(l||h){let u=e.get(a);const p=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new Ea(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new Ea(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function wf(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Ss("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Ef(i,e,t,n){const s={},r=new WeakMap;function o(u){const p=u.target;p.index!==null&&e.remove(p.index);for(const g in p.attributes)e.remove(p.attributes[g]);for(const g in p.morphAttributes){const _=p.morphAttributes[g];for(let m=0,d=_.length;m<d;m++)e.remove(_[m])}p.removeEventListener("dispose",o),delete s[p.id];const f=r.get(p);f&&(e.remove(f),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(u,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,t.memory.geometries++),p}function c(u){const p=u.attributes;for(const g in p)e.update(p[g],i.ARRAY_BUFFER);const f=u.morphAttributes;for(const g in f){const _=f[g];for(let m=0,d=_.length;m<d;m++)e.update(_[m],i.ARRAY_BUFFER)}}function l(u){const p=[],f=u.index,g=u.attributes.position;let _=0;if(f!==null){const S=f.array;_=f.version;for(let y=0,x=S.length;y<x;y+=3){const D=S[y+0],T=S[y+1],C=S[y+2];p.push(D,T,T,C,C,D)}}else if(g!==void 0){const S=g.array;_=g.version;for(let y=0,x=S.length/3-1;y<x;y+=3){const D=y+0,T=y+1,C=y+2;p.push(D,T,T,C,C,D)}}else return;const m=new(Ac(p)?Yc:qc)(p,1);m.version=_;const d=r.get(u);d&&e.remove(d),r.set(u,m)}function h(u){const p=r.get(u);if(p){const f=u.index;f!==null&&p.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Tf(i,e,t){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function c(p,f){i.drawElements(n,f,r,p*o),t.update(f,n,1)}function l(p,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,p*o,g),t.update(f,n,g))}function h(p,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,p,0,g);let m=0;for(let d=0;d<g;d++)m+=f[d];t.update(m,n,1)}function u(p,f,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<p.length;d++)l(p[d]/o,f[d],_[d]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,p,0,_,0,g);let d=0;for(let S=0;S<g;S++)d+=f[S]*_[S];t.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Af(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Cf(i,e,t){const n=new WeakMap,s=new gt;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let p=n.get(a);if(p===void 0||p.count!==u){let w=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",w)};p!==void 0&&p.texture.dispose();const f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let y=0;f===!0&&(y=1),g===!0&&(y=2),_===!0&&(y=3);let x=a.attributes.position.count*y,D=1;x>e.maxTextureSize&&(D=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);const T=new Float32Array(x*D*4*u),C=new Nc(T,x,D,u);C.type=wn,C.needsUpdate=!0;const P=y*4;for(let M=0;M<u;M++){const L=m[M],k=d[M],B=S[M],U=x*D*4*M;for(let G=0;G<L.count;G++){const N=G*P;f===!0&&(s.fromBufferAttribute(L,G),T[U+N+0]=s.x,T[U+N+1]=s.y,T[U+N+2]=s.z,T[U+N+3]=0),g===!0&&(s.fromBufferAttribute(k,G),T[U+N+4]=s.x,T[U+N+5]=s.y,T[U+N+6]=s.z,T[U+N+7]=0),_===!0&&(s.fromBufferAttribute(B,G),T[U+N+8]=s.x,T[U+N+9]=s.y,T[U+N+10]=s.z,T[U+N+11]=B.itemSize===4?s.w:1)}}p={count:u,texture:C,size:new me(x,D)},n.set(a,p),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];const g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function Rf(i,e,t,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const p=c.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return u}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}class ul extends qt{constructor(e,t,n,s,r,o,a,c,l,h=Hi){if(h!==Hi&&h!==Vi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Hi&&(n=mi),n===void 0&&h===Vi&&(n=Bi),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:sn,this.minFilter=c!==void 0?c:sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const dl=new qt,pl=new ul(1,1),fl=new Nc,ml=new ju,gl=new nl,_l=[],vl=[],xl=new Float32Array(16),yl=new Float32Array(9),bl=new Float32Array(4);function ls(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=_l[s];if(r===void 0&&(r=new Float32Array(s),_l[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Ot(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function zt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Lr(i,e){let t=vl[e];t===void 0&&(t=new Int32Array(e),vl[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Pf(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Lf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2fv(this.addr,e),zt(t,e)}}function If(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;i.uniform3fv(this.addr,e),zt(t,e)}}function Df(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4fv(this.addr,e),zt(t,e)}}function Uf(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(Ot(t,n))return;bl.set(n),i.uniformMatrix2fv(this.addr,!1,bl),zt(t,n)}}function Nf(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(Ot(t,n))return;yl.set(n),i.uniformMatrix3fv(this.addr,!1,yl),zt(t,n)}}function Ff(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(Ot(t,n))return;xl.set(n),i.uniformMatrix4fv(this.addr,!1,xl),zt(t,n)}}function Of(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function zf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2iv(this.addr,e),zt(t,e)}}function kf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3iv(this.addr,e),zt(t,e)}}function Bf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4iv(this.addr,e),zt(t,e)}}function Hf(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Vf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2uiv(this.addr,e),zt(t,e)}}function Gf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3uiv(this.addr,e),zt(t,e)}}function Wf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4uiv(this.addr,e),zt(t,e)}}function Xf(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(pl.compareFunction=wc,r=pl):r=dl,t.setTexture2D(e||r,s)}function qf(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ml,s)}function Yf(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||gl,s)}function $f(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||fl,s)}function jf(i){switch(i){case 5126:return Pf;case 35664:return Lf;case 35665:return If;case 35666:return Df;case 35674:return Uf;case 35675:return Nf;case 35676:return Ff;case 5124:case 35670:return Of;case 35667:case 35671:return zf;case 35668:case 35672:return kf;case 35669:case 35673:return Bf;case 5125:return Hf;case 36294:return Vf;case 36295:return Gf;case 36296:return Wf;case 35678:case 36198:case 36298:case 36306:case 35682:return Xf;case 35679:case 36299:case 36307:return qf;case 35680:case 36300:case 36308:case 36293:return Yf;case 36289:case 36303:case 36311:case 36292:return $f}}function Zf(i,e){i.uniform1fv(this.addr,e)}function Kf(i,e){const t=ls(e,this.size,2);i.uniform2fv(this.addr,t)}function Jf(i,e){const t=ls(e,this.size,3);i.uniform3fv(this.addr,t)}function Qf(i,e){const t=ls(e,this.size,4);i.uniform4fv(this.addr,t)}function em(i,e){const t=ls(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function tm(i,e){const t=ls(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function nm(i,e){const t=ls(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function im(i,e){i.uniform1iv(this.addr,e)}function sm(i,e){i.uniform2iv(this.addr,e)}function rm(i,e){i.uniform3iv(this.addr,e)}function om(i,e){i.uniform4iv(this.addr,e)}function am(i,e){i.uniform1uiv(this.addr,e)}function cm(i,e){i.uniform2uiv(this.addr,e)}function lm(i,e){i.uniform3uiv(this.addr,e)}function hm(i,e){i.uniform4uiv(this.addr,e)}function um(i,e,t){const n=this.cache,s=e.length,r=Lr(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||dl,r[o])}function dm(i,e,t){const n=this.cache,s=e.length,r=Lr(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||ml,r[o])}function pm(i,e,t){const n=this.cache,s=e.length,r=Lr(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||gl,r[o])}function fm(i,e,t){const n=this.cache,s=e.length,r=Lr(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||fl,r[o])}function mm(i){switch(i){case 5126:return Zf;case 35664:return Kf;case 35665:return Jf;case 35666:return Qf;case 35674:return em;case 35675:return tm;case 35676:return nm;case 5124:case 35670:return im;case 35667:case 35671:return sm;case 35668:case 35672:return rm;case 35669:case 35673:return om;case 5125:return am;case 36294:return cm;case 36295:return lm;case 36296:return hm;case 35678:case 36198:case 36298:case 36306:case 35682:return um;case 35679:case 36299:case 36307:return dm;case 35680:case 36300:case 36308:case 36293:return pm;case 36289:case 36303:case 36311:case 36292:return fm}}class gm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=jf(t.type)}}class _m{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=mm(t.type)}}class vm{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const Aa=/(\w+)(\])?(\[|\.)?/g;function Ml(i,e){i.seq.push(e),i.map[e.id]=e}function xm(i,e,t){const n=i.name,s=n.length;for(Aa.lastIndex=0;;){const r=Aa.exec(n),o=Aa.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Ml(t,l===void 0?new gm(a,i,e):new _m(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new vm(a),Ml(t,u)),t=u}}}class Ir{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);xm(r,o,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function Sl(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const ym=37297;let bm=0;function Mm(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const wl=new Ke;function Sm(i){st._getMatrix(wl,st.workingColorSpace,i);const e=`mat3( ${wl.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(i)){case cr:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function El(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Mm(i.getShaderSource(e),o)}else return s}function wm(i,e){const t=Sm(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Em(i,e){let t;switch(e){case cu:t="Linear";break;case lu:t="Reinhard";break;case hu:t="Cineon";break;case uc:t="ACESFilmic";break;case du:t="AgX";break;case pu:t="Neutral";break;case uu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Dr=new A;function Tm(){st.getLuminanceCoefficients(Dr);const i=Dr.x.toFixed(4),e=Dr.y.toFixed(4),t=Dr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Am(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rs).join(`
`)}function Cm(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Rm(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Rs(i){return i!==""}function Tl(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Al(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Pm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ca(i){return i.replace(Pm,Im)}const Lm=new Map;function Im(i,e){let t=Qe[e];if(t===void 0){const n=Lm.get(e);if(n!==void 0)t=Qe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ca(t)}const Dm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cl(i){return i.replace(Dm,Um)}function Um(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Rl(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Nm(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===oc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===ac?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Un&&(e="SHADOWMAP_TYPE_VSM"),e}function Fm(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case zi:case ki:e="ENVMAP_TYPE_CUBE";break;case tr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Om(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ki:e="ENVMAP_MODE_REFRACTION";break}return e}function zm(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case hc:e="ENVMAP_BLENDING_MULTIPLY";break;case ou:e="ENVMAP_BLENDING_MIX";break;case au:e="ENVMAP_BLENDING_ADD";break}return e}function km(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Bm(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=Nm(t),l=Fm(t),h=Om(t),u=zm(t),p=km(t),f=Am(t),g=Cm(r),_=s.createProgram();let m,d,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Rs).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Rs).join(`
`),d.length>0&&(d+=`
`)):(m=[Rl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rs).join(`
`),d=[Rl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Jn?"#define TONE_MAPPING":"",t.toneMapping!==Jn?Qe.tonemapping_pars_fragment:"",t.toneMapping!==Jn?Em("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,wm("linearToOutputTexel",t.outputColorSpace),Tm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Rs).join(`
`)),o=Ca(o),o=Tl(o,t),o=Al(o,t),a=Ca(a),a=Tl(a,t),a=Al(a,t),o=Cl(o),a=Cl(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===Ec?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ec?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const y=S+m+o,x=S+d+a,D=Sl(s,s.VERTEX_SHADER,y),T=Sl(s,s.FRAGMENT_SHADER,x);s.attachShader(_,D),s.attachShader(_,T),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function C(L){if(i.debug.checkShaderErrors){const k=s.getProgramInfoLog(_).trim(),B=s.getShaderInfoLog(D).trim(),U=s.getShaderInfoLog(T).trim();let G=!0,N=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,D,T);else{const j=El(s,D,"vertex"),H=El(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+k+`
`+j+`
`+H)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(B===""||U==="")&&(N=!1);N&&(L.diagnostics={runnable:G,programLog:k,vertexShader:{log:B,prefix:m},fragmentShader:{log:U,prefix:d}})}s.deleteShader(D),s.deleteShader(T),P=new Ir(s,_),w=Rm(s,_)}let P;this.getUniforms=function(){return P===void 0&&C(this),P};let w;this.getAttributes=function(){return w===void 0&&C(this),w};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,ym)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=bm++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=D,this.fragmentShader=T,this}let Hm=0;class Vm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Gm(e),t.set(e,n)),n}}class Gm{constructor(e){this.id=Hm++,this.code=e,this.usedTimes=0}}function Wm(i,e,t,n,s,r,o){const a=new oa,c=new Vm,l=new Set,h=[],u=s.logarithmicDepthBuffer,p=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,M,L,k,B){const U=k.fog,G=B.geometry,N=w.isMeshStandardMaterial?k.environment:null,j=(w.isMeshStandardMaterial?t:e).get(w.envMap||N),H=j&&j.mapping===tr?j.image.height:null,ne=g[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));const F=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,$=F!==void 0?F.length:0;let ce=0;G.morphAttributes.position!==void 0&&(ce=1),G.morphAttributes.normal!==void 0&&(ce=2),G.morphAttributes.color!==void 0&&(ce=3);let oe,I,W,he;if(ne){const et=An[ne];oe=et.vertexShader,I=et.fragmentShader}else oe=w.vertexShader,I=w.fragmentShader,c.update(w),W=c.getVertexShaderID(w),he=c.getFragmentShaderID(w);const re=i.getRenderTarget(),Ce=i.state.buffers.depth.getReversed(),Ee=B.isInstancedMesh===!0,Ie=B.isBatchedMesh===!0,Xe=!!w.map,ue=!!w.matcap,ge=!!j,R=!!w.aoMap,Fe=!!w.lightMap,be=!!w.bumpMap,K=!!w.normalMap,Q=!!w.displacementMap,Me=!!w.emissiveMap,se=!!w.metalnessMap,b=!!w.roughnessMap,v=w.anisotropy>0,O=w.clearcoat>0,q=w.dispersion>0,Y=w.iridescence>0,Z=w.sheen>0,xe=w.transmission>0,pe=v&&!!w.anisotropyMap,le=O&&!!w.clearcoatMap,we=O&&!!w.clearcoatNormalMap,ie=O&&!!w.clearcoatRoughnessMap,fe=Y&&!!w.iridescenceMap,Se=Y&&!!w.iridescenceThicknessMap,Re=Z&&!!w.sheenColorMap,ve=Z&&!!w.sheenRoughnessMap,ze=!!w.specularMap,ke=!!w.specularColorMap,Oe=!!w.specularIntensityMap,z=xe&&!!w.transmissionMap,ye=xe&&!!w.thicknessMap,te=!!w.gradientMap,de=!!w.alphaMap,Le=w.alphaTest>0,Pe=!!w.alphaHash,qe=!!w.extensions;let ot=Jn;w.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(ot=i.toneMapping);const Pt={shaderID:ne,shaderType:w.type,shaderName:w.name,vertexShader:oe,fragmentShader:I,defines:w.defines,customVertexShaderID:W,customFragmentShaderID:he,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:Ie,batchingColor:Ie&&B._colorsTexture!==null,instancing:Ee,instancingColor:Ee&&B.instanceColor!==null,instancingMorph:Ee&&B.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:re===null?i.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:Gi,alphaToCoverage:!!w.alphaToCoverage,map:Xe,matcap:ue,envMap:ge,envMapMode:ge&&j.mapping,envMapCubeUVHeight:H,aoMap:R,lightMap:Fe,bumpMap:be,normalMap:K,displacementMap:p&&Q,emissiveMap:Me,normalMapObjectSpace:K&&w.normalMapType===_u,normalMapTangentSpace:K&&w.normalMapType===Mc,metalnessMap:se,roughnessMap:b,anisotropy:v,anisotropyMap:pe,clearcoat:O,clearcoatMap:le,clearcoatNormalMap:we,clearcoatRoughnessMap:ie,dispersion:q,iridescence:Y,iridescenceMap:fe,iridescenceThicknessMap:Se,sheen:Z,sheenColorMap:Re,sheenRoughnessMap:ve,specularMap:ze,specularColorMap:ke,specularIntensityMap:Oe,transmission:xe,transmissionMap:z,thicknessMap:ye,gradientMap:te,opaque:w.transparent===!1&&w.blending===Fi&&w.alphaToCoverage===!1,alphaMap:de,alphaTest:Le,alphaHash:Pe,combine:w.combine,mapUv:Xe&&_(w.map.channel),aoMapUv:R&&_(w.aoMap.channel),lightMapUv:Fe&&_(w.lightMap.channel),bumpMapUv:be&&_(w.bumpMap.channel),normalMapUv:K&&_(w.normalMap.channel),displacementMapUv:Q&&_(w.displacementMap.channel),emissiveMapUv:Me&&_(w.emissiveMap.channel),metalnessMapUv:se&&_(w.metalnessMap.channel),roughnessMapUv:b&&_(w.roughnessMap.channel),anisotropyMapUv:pe&&_(w.anisotropyMap.channel),clearcoatMapUv:le&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:we&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:fe&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:ve&&_(w.sheenRoughnessMap.channel),specularMapUv:ze&&_(w.specularMap.channel),specularColorMapUv:ke&&_(w.specularColorMap.channel),specularIntensityMapUv:Oe&&_(w.specularIntensityMap.channel),transmissionMapUv:z&&_(w.transmissionMap.channel),thicknessMapUv:ye&&_(w.thicknessMap.channel),alphaMapUv:de&&_(w.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(K||v),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!G.attributes.uv&&(Xe||de),fog:!!U,useFog:w.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ce,skinning:B.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:ce,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:ot,decodeVideoTexture:Xe&&w.map.isVideoTexture===!0&&st.getTransfer(w.map.colorSpace)===mt,decodeVideoTextureEmissive:Me&&w.emissiveMap.isVideoTexture===!0&&st.getTransfer(w.emissiveMap.colorSpace)===mt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===mn,flipSided:w.side===Kt,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:qe&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&w.extensions.multiDraw===!0||Ie)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Pt.vertexUv1s=l.has(1),Pt.vertexUv2s=l.has(2),Pt.vertexUv3s=l.has(3),l.clear(),Pt}function d(w){const M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(const L in w.defines)M.push(L),M.push(w.defines[L]);return w.isRawShaderMaterial===!1&&(S(M,w),y(M,w),M.push(i.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function S(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function y(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function x(w){const M=g[w.type];let L;if(M){const k=An[M];L=Jc.clone(k.uniforms)}else L=w.uniforms;return L}function D(w,M){let L;for(let k=0,B=h.length;k<B;k++){const U=h[k];if(U.cacheKey===M){L=U,++L.usedTimes;break}}return L===void 0&&(L=new Bm(i,M,w,r),h.push(L)),L}function T(w){if(--w.usedTimes===0){const M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function C(w){c.remove(w)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:x,acquireProgram:D,releaseProgram:T,releaseShaderCache:C,programs:h,dispose:P}}function Xm(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function qm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Pl(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ll(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,p,f,g,_,m){let d=i[e];return d===void 0?(d={id:u.id,object:u,geometry:p,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[e]=d):(d.id=u.id,d.object=u,d.geometry=p,d.material=f,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=_,d.group=m),e++,d}function a(u,p,f,g,_,m){const d=o(u,p,f,g,_,m);f.transmission>0?n.push(d):f.transparent===!0?s.push(d):t.push(d)}function c(u,p,f,g,_,m){const d=o(u,p,f,g,_,m);f.transmission>0?n.unshift(d):f.transparent===!0?s.unshift(d):t.unshift(d)}function l(u,p){t.length>1&&t.sort(u||qm),n.length>1&&n.sort(p||Pl),s.length>1&&s.sort(p||Pl)}function h(){for(let u=e,p=i.length;u<p;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Ym(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new Ll,i.set(n,[o])):s>=r.length?(o=new Ll,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function $m(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new A,color:new Ye};break;case"SpotLight":t={position:new A,direction:new A,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new A,halfWidth:new A,halfHeight:new A};break}return i[e.id]=t,t}}}function jm(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Zm=0;function Km(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Jm(i){const e=new $m,t=jm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new A);const s=new A,r=new nt,o=new nt;function a(l){let h=0,u=0,p=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,g=0,_=0,m=0,d=0,S=0,y=0,x=0,D=0,T=0,C=0;l.sort(Km);for(let w=0,M=l.length;w<M;w++){const L=l[w],k=L.color,B=L.intensity,U=L.distance,G=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=k.r*B,u+=k.g*B,p+=k.b*B;else if(L.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(L.sh.coefficients[N],B);C++}else if(L.isDirectionalLight){const N=e.get(L);if(N.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const j=L.shadow,H=t.get(L);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,n.directionalShadow[f]=H,n.directionalShadowMap[f]=G,n.directionalShadowMatrix[f]=L.shadow.matrix,S++}n.directional[f]=N,f++}else if(L.isSpotLight){const N=e.get(L);N.position.setFromMatrixPosition(L.matrixWorld),N.color.copy(k).multiplyScalar(B),N.distance=U,N.coneCos=Math.cos(L.angle),N.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),N.decay=L.decay,n.spot[_]=N;const j=L.shadow;if(L.map&&(n.spotLightMap[D]=L.map,D++,j.updateMatrices(L),L.castShadow&&T++),n.spotLightMatrix[_]=j.matrix,L.castShadow){const H=t.get(L);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,n.spotShadow[_]=H,n.spotShadowMap[_]=G,x++}_++}else if(L.isRectAreaLight){const N=e.get(L);N.color.copy(k).multiplyScalar(B),N.halfWidth.set(L.width*.5,0,0),N.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=N,m++}else if(L.isPointLight){const N=e.get(L);if(N.color.copy(L.color).multiplyScalar(L.intensity),N.distance=L.distance,N.decay=L.decay,L.castShadow){const j=L.shadow,H=t.get(L);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,H.shadowCameraNear=j.camera.near,H.shadowCameraFar=j.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=L.shadow.matrix,y++}n.point[g]=N,g++}else if(L.isHemisphereLight){const N=e.get(L);N.skyColor.copy(L.color).multiplyScalar(B),N.groundColor.copy(L.groundColor).multiplyScalar(B),n.hemi[d]=N,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ne.LTC_FLOAT_1,n.rectAreaLTC2=Ne.LTC_FLOAT_2):(n.rectAreaLTC1=Ne.LTC_HALF_1,n.rectAreaLTC2=Ne.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=p;const P=n.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==m||P.hemiLength!==d||P.numDirectionalShadows!==S||P.numPointShadows!==y||P.numSpotShadows!==x||P.numSpotMaps!==D||P.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+D-T,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,P.directionalLength=f,P.pointLength=g,P.spotLength=_,P.rectAreaLength=m,P.hemiLength=d,P.numDirectionalShadows=S,P.numPointShadows=y,P.numSpotShadows=x,P.numSpotMaps=D,P.numLightProbes=C,n.version=Zm++)}function c(l,h){let u=0,p=0,f=0,g=0,_=0;const m=h.matrixWorldInverse;for(let d=0,S=l.length;d<S;d++){const y=l[d];if(y.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(y.isSpotLight){const x=n.spot[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),f++}else if(y.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){const x=n.point[p];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),p++}else if(y.isHemisphereLight){const x=n.hemi[_];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function Il(i){const e=new Jm(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Qm(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new Il(i),e.set(s,[a])):r>=o.length?(a=new Il(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}class e0 extends bi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=mu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class t0 extends bi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const n0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,i0=`uniform sampler2D shadow_pass;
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
}`;function s0(i,e,t){let n=new xa;const s=new me,r=new me,o=new gt,a=new e0({depthPacking:gu}),c=new t0,l={},h=t.maxTextureSize,u={[Zn]:Kt,[Kt]:Zn,[mn]:mn},p=new Wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:n0,fragmentShader:i0}),f=p.clone();f.defines.HORIZONTAL_PASS=1;const g=new Ft;g.setAttribute("position",new on(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ae(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=oc;let d=this.type;this.render=function(T,C,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const w=i.getRenderTarget(),M=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Kn),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const B=d!==Un&&this.type===Un,U=d===Un&&this.type!==Un;for(let G=0,N=T.length;G<N;G++){const j=T[G],H=j.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const ne=H.getFrameExtents();if(s.multiply(ne),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ne.x),s.x=r.x*ne.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ne.y),s.y=r.y*ne.y,H.mapSize.y=r.y)),H.map===null||B===!0||U===!0){const $=this.type!==Un?{minFilter:sn,magFilter:sn}:{};H.map!==null&&H.map.dispose(),H.map=new _i(s.x,s.y,$),H.map.texture.name=j.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();const F=H.getViewportCount();for(let $=0;$<F;$++){const ce=H.getViewport($);o.set(r.x*ce.x,r.y*ce.y,r.x*ce.z,r.y*ce.w),k.viewport(o),H.updateMatrices(j,$),n=H.getFrustum(),x(C,P,H.camera,j,this.type)}H.isPointLightShadow!==!0&&this.type===Un&&S(H,P),H.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(w,M,L)};function S(T,C){const P=e.update(_);p.defines.VSM_SAMPLES!==T.blurSamples&&(p.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new _i(s.x,s.y)),p.uniforms.shadow_pass.value=T.map.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(C,null,P,p,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(C,null,P,f,_,null)}function y(T,C,P,w){let M=null;const L=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)M=L;else if(M=P.isPointLight===!0?c:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const k=M.uuid,B=C.uuid;let U=l[k];U===void 0&&(U={},l[k]=U);let G=U[B];G===void 0&&(G=M.clone(),U[B]=G,C.addEventListener("dispose",D)),M=G}if(M.visible=C.visible,M.wireframe=C.wireframe,w===Un?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:u[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const k=i.properties.get(M);k.light=P}return M}function x(T,C,P,w,M){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===Un)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);const B=e.update(T),U=T.material;if(Array.isArray(U)){const G=B.groups;for(let N=0,j=G.length;N<j;N++){const H=G[N],ne=U[H.materialIndex];if(ne&&ne.visible){const F=y(T,ne,w,M);T.onBeforeShadow(i,T,C,P,B,F,H),i.renderBufferDirect(P,null,B,F,T,H),T.onAfterShadow(i,T,C,P,B,F,H)}}}else if(U.visible){const G=y(T,U,w,M);T.onBeforeShadow(i,T,C,P,B,G,null),i.renderBufferDirect(P,null,B,G,T,null),T.onAfterShadow(i,T,C,P,B,G,null)}}const k=T.children;for(let B=0,U=k.length;B<U;B++)x(k[B],C,P,w,M)}function D(T){T.target.removeEventListener("dispose",D);for(const P in l){const w=l[P],M=T.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}const r0={[ro]:oo,[ao]:ho,[co]:uo,[Oi]:lo,[oo]:ro,[ho]:ao,[uo]:co,[lo]:Oi};function o0(i,e){function t(){let z=!1;const ye=new gt;let te=null;const de=new gt(0,0,0,0);return{setMask:function(Le){te!==Le&&!z&&(i.colorMask(Le,Le,Le,Le),te=Le)},setLocked:function(Le){z=Le},setClear:function(Le,Pe,qe,ot,Pt){Pt===!0&&(Le*=ot,Pe*=ot,qe*=ot),ye.set(Le,Pe,qe,ot),de.equals(ye)===!1&&(i.clearColor(Le,Pe,qe,ot),de.copy(ye))},reset:function(){z=!1,te=null,de.set(-1,0,0,0)}}}function n(){let z=!1,ye=!1,te=null,de=null,Le=null;return{setReversed:function(Pe){if(ye!==Pe){const qe=e.get("EXT_clip_control");ye?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT);const ot=Le;Le=null,this.setClear(ot)}ye=Pe},getReversed:function(){return ye},setTest:function(Pe){Pe?re(i.DEPTH_TEST):Ce(i.DEPTH_TEST)},setMask:function(Pe){te!==Pe&&!z&&(i.depthMask(Pe),te=Pe)},setFunc:function(Pe){if(ye&&(Pe=r0[Pe]),de!==Pe){switch(Pe){case ro:i.depthFunc(i.NEVER);break;case oo:i.depthFunc(i.ALWAYS);break;case ao:i.depthFunc(i.LESS);break;case Oi:i.depthFunc(i.LEQUAL);break;case co:i.depthFunc(i.EQUAL);break;case lo:i.depthFunc(i.GEQUAL);break;case ho:i.depthFunc(i.GREATER);break;case uo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}de=Pe}},setLocked:function(Pe){z=Pe},setClear:function(Pe){Le!==Pe&&(ye&&(Pe=1-Pe),i.clearDepth(Pe),Le=Pe)},reset:function(){z=!1,te=null,de=null,Le=null,ye=!1}}}function s(){let z=!1,ye=null,te=null,de=null,Le=null,Pe=null,qe=null,ot=null,Pt=null;return{setTest:function(et){z||(et?re(i.STENCIL_TEST):Ce(i.STENCIL_TEST))},setMask:function(et){ye!==et&&!z&&(i.stencilMask(et),ye=et)},setFunc:function(et,Wt,Zt){(te!==et||de!==Wt||Le!==Zt)&&(i.stencilFunc(et,Wt,Zt),te=et,de=Wt,Le=Zt)},setOp:function(et,Wt,Zt){(Pe!==et||qe!==Wt||ot!==Zt)&&(i.stencilOp(et,Wt,Zt),Pe=et,qe=Wt,ot=Zt)},setLocked:function(et){z=et},setClear:function(et){Pt!==et&&(i.clearStencil(et),Pt=et)},reset:function(){z=!1,ye=null,te=null,de=null,Le=null,Pe=null,qe=null,ot=null,Pt=null}}}const r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},u={},p=new WeakMap,f=[],g=null,_=!1,m=null,d=null,S=null,y=null,x=null,D=null,T=null,C=new Ye(0,0,0),P=0,w=!1,M=null,L=null,k=null,B=null,U=null;const G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,j=0;const H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(H)[1]),N=j>=1):H.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),N=j>=2);let ne=null,F={};const $=i.getParameter(i.SCISSOR_BOX),ce=i.getParameter(i.VIEWPORT),oe=new gt().fromArray($),I=new gt().fromArray(ce);function W(z,ye,te,de){const Le=new Uint8Array(4),Pe=i.createTexture();i.bindTexture(z,Pe),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qe=0;qe<te;qe++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(ye,0,i.RGBA,1,1,de,0,i.RGBA,i.UNSIGNED_BYTE,Le):i.texImage2D(ye+qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Le);return Pe}const he={};he[i.TEXTURE_2D]=W(i.TEXTURE_2D,i.TEXTURE_2D,1),he[i.TEXTURE_CUBE_MAP]=W(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[i.TEXTURE_2D_ARRAY]=W(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),he[i.TEXTURE_3D]=W(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),re(i.DEPTH_TEST),o.setFunc(Oi),be(!1),K(rc),re(i.CULL_FACE),R(Kn);function re(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function Ce(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function Ee(z,ye){return u[z]!==ye?(i.bindFramebuffer(z,ye),u[z]=ye,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ye),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ye),!0):!1}function Ie(z,ye){let te=f,de=!1;if(z){te=p.get(ye),te===void 0&&(te=[],p.set(ye,te));const Le=z.textures;if(te.length!==Le.length||te[0]!==i.COLOR_ATTACHMENT0){for(let Pe=0,qe=Le.length;Pe<qe;Pe++)te[Pe]=i.COLOR_ATTACHMENT0+Pe;te.length=Le.length,de=!0}}else te[0]!==i.BACK&&(te[0]=i.BACK,de=!0);de&&i.drawBuffers(te)}function Xe(z){return g!==z?(i.useProgram(z),g=z,!0):!1}const ue={[di]:i.FUNC_ADD,[Gh]:i.FUNC_SUBTRACT,[Wh]:i.FUNC_REVERSE_SUBTRACT};ue[Xh]=i.MIN,ue[qh]=i.MAX;const ge={[Yh]:i.ZERO,[$h]:i.ONE,[jh]:i.SRC_COLOR,[io]:i.SRC_ALPHA,[tu]:i.SRC_ALPHA_SATURATE,[Qh]:i.DST_COLOR,[Kh]:i.DST_ALPHA,[Zh]:i.ONE_MINUS_SRC_COLOR,[so]:i.ONE_MINUS_SRC_ALPHA,[eu]:i.ONE_MINUS_DST_COLOR,[Jh]:i.ONE_MINUS_DST_ALPHA,[nu]:i.CONSTANT_COLOR,[iu]:i.ONE_MINUS_CONSTANT_COLOR,[su]:i.CONSTANT_ALPHA,[ru]:i.ONE_MINUS_CONSTANT_ALPHA};function R(z,ye,te,de,Le,Pe,qe,ot,Pt,et){if(z===Kn){_===!0&&(Ce(i.BLEND),_=!1);return}if(_===!1&&(re(i.BLEND),_=!0),z!==Vh){if(z!==m||et!==w){if((d!==di||x!==di)&&(i.blendEquation(i.FUNC_ADD),d=di,x=di),et)switch(z){case Fi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case no:i.blendFunc(i.ONE,i.ONE);break;case cc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Fi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case no:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case cc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}S=null,y=null,D=null,T=null,C.set(0,0,0),P=0,m=z,w=et}return}Le=Le||ye,Pe=Pe||te,qe=qe||de,(ye!==d||Le!==x)&&(i.blendEquationSeparate(ue[ye],ue[Le]),d=ye,x=Le),(te!==S||de!==y||Pe!==D||qe!==T)&&(i.blendFuncSeparate(ge[te],ge[de],ge[Pe],ge[qe]),S=te,y=de,D=Pe,T=qe),(ot.equals(C)===!1||Pt!==P)&&(i.blendColor(ot.r,ot.g,ot.b,Pt),C.copy(ot),P=Pt),m=z,w=!1}function Fe(z,ye){z.side===mn?Ce(i.CULL_FACE):re(i.CULL_FACE);let te=z.side===Kt;ye&&(te=!te),be(te),z.blending===Fi&&z.transparent===!1?R(Kn):R(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);const de=z.stencilWrite;a.setTest(de),de&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Me(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?re(i.SAMPLE_ALPHA_TO_COVERAGE):Ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function be(z){M!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),M=z)}function K(z){z!==Bh?(re(i.CULL_FACE),z!==L&&(z===rc?i.cullFace(i.BACK):z===Hh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ce(i.CULL_FACE),L=z}function Q(z){z!==k&&(N&&i.lineWidth(z),k=z)}function Me(z,ye,te){z?(re(i.POLYGON_OFFSET_FILL),(B!==ye||U!==te)&&(i.polygonOffset(ye,te),B=ye,U=te)):Ce(i.POLYGON_OFFSET_FILL)}function se(z){z?re(i.SCISSOR_TEST):Ce(i.SCISSOR_TEST)}function b(z){z===void 0&&(z=i.TEXTURE0+G-1),ne!==z&&(i.activeTexture(z),ne=z)}function v(z,ye,te){te===void 0&&(ne===null?te=i.TEXTURE0+G-1:te=ne);let de=F[te];de===void 0&&(de={type:void 0,texture:void 0},F[te]=de),(de.type!==z||de.texture!==ye)&&(ne!==te&&(i.activeTexture(te),ne=te),i.bindTexture(z,ye||he[z]),de.type=z,de.texture=ye)}function O(){const z=F[ne];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function q(){try{i.compressedTexImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Y(){try{i.compressedTexImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Z(){try{i.texSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function xe(){try{i.texSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function pe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function le(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function we(){try{i.texStorage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ie(){try{i.texStorage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function fe(){try{i.texImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Se(){try{i.texImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Re(z){oe.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),oe.copy(z))}function ve(z){I.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),I.copy(z))}function ze(z,ye){let te=l.get(ye);te===void 0&&(te=new WeakMap,l.set(ye,te));let de=te.get(z);de===void 0&&(de=i.getUniformBlockIndex(ye,z.name),te.set(z,de))}function ke(z,ye){const de=l.get(ye).get(z);c.get(ye)!==de&&(i.uniformBlockBinding(ye,de,z.__bindingPointIndex),c.set(ye,de))}function Oe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ne=null,F={},u={},p=new WeakMap,f=[],g=null,_=!1,m=null,d=null,S=null,y=null,x=null,D=null,T=null,C=new Ye(0,0,0),P=0,w=!1,M=null,L=null,k=null,B=null,U=null,oe.set(0,0,i.canvas.width,i.canvas.height),I.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:re,disable:Ce,bindFramebuffer:Ee,drawBuffers:Ie,useProgram:Xe,setBlending:R,setMaterial:Fe,setFlipSided:be,setCullFace:K,setLineWidth:Q,setPolygonOffset:Me,setScissorTest:se,activeTexture:b,bindTexture:v,unbindTexture:O,compressedTexImage2D:q,compressedTexImage3D:Y,texImage2D:fe,texImage3D:Se,updateUBOMapping:ze,uniformBlockBinding:ke,texStorage2D:we,texStorage3D:ie,texSubImage2D:Z,texSubImage3D:xe,compressedTexSubImage2D:pe,compressedTexSubImage3D:le,scissor:Re,viewport:ve,reset:Oe}}function Dl(i,e,t,n){const s=a0(n);switch(t){case gc:return i*e;case vc:return i*e;case xc:return i*e*2;case yo:return i*e/s.components*s.byteLength;case bo:return i*e/s.components*s.byteLength;case yc:return i*e*2/s.components*s.byteLength;case Mo:return i*e*2/s.components*s.byteLength;case _c:return i*e*3/s.components*s.byteLength;case gn:return i*e*4/s.components*s.byteLength;case So:return i*e*4/s.components*s.byteLength;case ir:case sr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case rr:case or:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Eo:case Ao:return Math.max(i,16)*Math.max(e,8)/4;case wo:case To:return Math.max(i,8)*Math.max(e,8)/2;case Co:case Ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Po:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Lo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Io:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Do:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Uo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case No:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Fo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Oo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case zo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ko:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Bo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ho:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Vo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Go:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Wo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ar:case Xo:case qo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case bc:case Yo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case $o:case jo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function a0(i){switch(i){case Nn:case pc:return{byteLength:1,components:1};case xs:case fc:case ys:return{byteLength:2,components:1};case vo:case xo:return{byteLength:2,components:4};case mi:case _o:case wn:return{byteLength:4,components:1};case mc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function c0(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new me,h=new WeakMap;let u;const p=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(b,v){return f?new OffscreenCanvas(b,v):hr("canvas")}function _(b,v,O){let q=1;const Y=se(b);if((Y.width>O||Y.height>O)&&(q=O/Math.max(Y.width,Y.height)),q<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const Z=Math.floor(q*Y.width),xe=Math.floor(q*Y.height);u===void 0&&(u=g(Z,xe));const pe=v?g(Z,xe):u;return pe.width=Z,pe.height=xe,pe.getContext("2d").drawImage(b,0,0,Z,xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+Z+"x"+xe+")."),pe}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),b;return b}function m(b){return b.generateMipmaps}function d(b){i.generateMipmap(b)}function S(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(b,v,O,q,Y=!1){if(b!==null){if(i[b]!==void 0)return i[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let Z=v;if(v===i.RED&&(O===i.FLOAT&&(Z=i.R32F),O===i.HALF_FLOAT&&(Z=i.R16F),O===i.UNSIGNED_BYTE&&(Z=i.R8)),v===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(Z=i.R8UI),O===i.UNSIGNED_SHORT&&(Z=i.R16UI),O===i.UNSIGNED_INT&&(Z=i.R32UI),O===i.BYTE&&(Z=i.R8I),O===i.SHORT&&(Z=i.R16I),O===i.INT&&(Z=i.R32I)),v===i.RG&&(O===i.FLOAT&&(Z=i.RG32F),O===i.HALF_FLOAT&&(Z=i.RG16F),O===i.UNSIGNED_BYTE&&(Z=i.RG8)),v===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(Z=i.RG8UI),O===i.UNSIGNED_SHORT&&(Z=i.RG16UI),O===i.UNSIGNED_INT&&(Z=i.RG32UI),O===i.BYTE&&(Z=i.RG8I),O===i.SHORT&&(Z=i.RG16I),O===i.INT&&(Z=i.RG32I)),v===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),O===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),O===i.UNSIGNED_INT&&(Z=i.RGB32UI),O===i.BYTE&&(Z=i.RGB8I),O===i.SHORT&&(Z=i.RGB16I),O===i.INT&&(Z=i.RGB32I)),v===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),O===i.UNSIGNED_INT&&(Z=i.RGBA32UI),O===i.BYTE&&(Z=i.RGBA8I),O===i.SHORT&&(Z=i.RGBA16I),O===i.INT&&(Z=i.RGBA32I)),v===i.RGB&&O===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),v===i.RGBA){const xe=Y?cr:st.getTransfer(q);O===i.FLOAT&&(Z=i.RGBA32F),O===i.HALF_FLOAT&&(Z=i.RGBA16F),O===i.UNSIGNED_BYTE&&(Z=xe===mt?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function x(b,v){let O;return b?v===null||v===mi||v===Bi?O=i.DEPTH24_STENCIL8:v===wn?O=i.DEPTH32F_STENCIL8:v===xs&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===mi||v===Bi?O=i.DEPTH_COMPONENT24:v===wn?O=i.DEPTH_COMPONENT32F:v===xs&&(O=i.DEPTH_COMPONENT16),O}function D(b,v){return m(b)===!0||b.isFramebufferTexture&&b.minFilter!==sn&&b.minFilter!==Sn?Math.log2(Math.max(v.width,v.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?v.mipmaps.length:1}function T(b){const v=b.target;v.removeEventListener("dispose",T),P(v),v.isVideoTexture&&h.delete(v)}function C(b){const v=b.target;v.removeEventListener("dispose",C),M(v)}function P(b){const v=n.get(b);if(v.__webglInit===void 0)return;const O=b.source,q=p.get(O);if(q){const Y=q[v.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&w(b),Object.keys(q).length===0&&p.delete(O)}n.remove(b)}function w(b){const v=n.get(b);i.deleteTexture(v.__webglTexture);const O=b.source,q=p.get(O);delete q[v.__cacheKey],o.memory.textures--}function M(b){const v=n.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),n.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(v.__webglFramebuffer[q]))for(let Y=0;Y<v.__webglFramebuffer[q].length;Y++)i.deleteFramebuffer(v.__webglFramebuffer[q][Y]);else i.deleteFramebuffer(v.__webglFramebuffer[q]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[q])}else{if(Array.isArray(v.__webglFramebuffer))for(let q=0;q<v.__webglFramebuffer.length;q++)i.deleteFramebuffer(v.__webglFramebuffer[q]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let q=0;q<v.__webglColorRenderbuffer.length;q++)v.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[q]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const O=b.textures;for(let q=0,Y=O.length;q<Y;q++){const Z=n.get(O[q]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(O[q])}n.remove(b)}let L=0;function k(){L=0}function B(){const b=L;return b>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+s.maxTextures),L+=1,b}function U(b){const v=[];return v.push(b.wrapS),v.push(b.wrapT),v.push(b.wrapR||0),v.push(b.magFilter),v.push(b.minFilter),v.push(b.anisotropy),v.push(b.internalFormat),v.push(b.format),v.push(b.type),v.push(b.generateMipmaps),v.push(b.premultiplyAlpha),v.push(b.flipY),v.push(b.unpackAlignment),v.push(b.colorSpace),v.join()}function G(b,v){const O=n.get(b);if(b.isVideoTexture&&Q(b),b.isRenderTargetTexture===!1&&b.version>0&&O.__version!==b.version){const q=b.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{I(O,b,v);return}}t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+v)}function N(b,v){const O=n.get(b);if(b.version>0&&O.__version!==b.version){I(O,b,v);return}t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+v)}function j(b,v){const O=n.get(b);if(b.version>0&&O.__version!==b.version){I(O,b,v);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+v)}function H(b,v){const O=n.get(b);if(b.version>0&&O.__version!==b.version){W(O,b,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+v)}const ne={[Mn]:i.REPEAT,[pi]:i.CLAMP_TO_EDGE,[mo]:i.MIRRORED_REPEAT},F={[sn]:i.NEAREST,[fu]:i.NEAREST_MIPMAP_NEAREST,[nr]:i.NEAREST_MIPMAP_LINEAR,[Sn]:i.LINEAR,[go]:i.LINEAR_MIPMAP_NEAREST,[fi]:i.LINEAR_MIPMAP_LINEAR},$={[vu]:i.NEVER,[wu]:i.ALWAYS,[xu]:i.LESS,[wc]:i.LEQUAL,[yu]:i.EQUAL,[Su]:i.GEQUAL,[bu]:i.GREATER,[Mu]:i.NOTEQUAL};function ce(b,v){if(v.type===wn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Sn||v.magFilter===go||v.magFilter===nr||v.magFilter===fi||v.minFilter===Sn||v.minFilter===go||v.minFilter===nr||v.minFilter===fi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(b,i.TEXTURE_WRAP_S,ne[v.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,ne[v.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,ne[v.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,F[v.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,F[v.minFilter]),v.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,$[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===sn||v.minFilter!==nr&&v.minFilter!==fi||v.type===wn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){const O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(b,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function oe(b,v){let O=!1;b.__webglInit===void 0&&(b.__webglInit=!0,v.addEventListener("dispose",T));const q=v.source;let Y=p.get(q);Y===void 0&&(Y={},p.set(q,Y));const Z=U(v);if(Z!==b.__cacheKey){Y[Z]===void 0&&(Y[Z]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,O=!0),Y[Z].usedTimes++;const xe=Y[b.__cacheKey];xe!==void 0&&(Y[b.__cacheKey].usedTimes--,xe.usedTimes===0&&w(v)),b.__cacheKey=Z,b.__webglTexture=Y[Z].texture}return O}function I(b,v,O){let q=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(q=i.TEXTURE_3D);const Y=oe(b,v),Z=v.source;t.bindTexture(q,b.__webglTexture,i.TEXTURE0+O);const xe=n.get(Z);if(Z.version!==xe.__version||Y===!0){t.activeTexture(i.TEXTURE0+O);const pe=st.getPrimaries(st.workingColorSpace),le=v.colorSpace===Fn?null:st.getPrimaries(v.colorSpace),we=v.colorSpace===Fn||pe===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let ie=_(v.image,!1,s.maxTextureSize);ie=Me(v,ie);const fe=r.convert(v.format,v.colorSpace),Se=r.convert(v.type);let Re=y(v.internalFormat,fe,Se,v.colorSpace,v.isVideoTexture);ce(q,v);let ve;const ze=v.mipmaps,ke=v.isVideoTexture!==!0,Oe=xe.__version===void 0||Y===!0,z=Z.dataReady,ye=D(v,ie);if(v.isDepthTexture)Re=x(v.format===Vi,v.type),Oe&&(ke?t.texStorage2D(i.TEXTURE_2D,1,Re,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,Re,ie.width,ie.height,0,fe,Se,null));else if(v.isDataTexture)if(ze.length>0){ke&&Oe&&t.texStorage2D(i.TEXTURE_2D,ye,Re,ze[0].width,ze[0].height);for(let te=0,de=ze.length;te<de;te++)ve=ze[te],ke?z&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,ve.width,ve.height,fe,Se,ve.data):t.texImage2D(i.TEXTURE_2D,te,Re,ve.width,ve.height,0,fe,Se,ve.data);v.generateMipmaps=!1}else ke?(Oe&&t.texStorage2D(i.TEXTURE_2D,ye,Re,ie.width,ie.height),z&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ie.width,ie.height,fe,Se,ie.data)):t.texImage2D(i.TEXTURE_2D,0,Re,ie.width,ie.height,0,fe,Se,ie.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ke&&Oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ye,Re,ze[0].width,ze[0].height,ie.depth);for(let te=0,de=ze.length;te<de;te++)if(ve=ze[te],v.format!==gn)if(fe!==null)if(ke){if(z)if(v.layerUpdates.size>0){const Le=Dl(ve.width,ve.height,v.format,v.type);for(const Pe of v.layerUpdates){const qe=ve.data.subarray(Pe*Le/ve.data.BYTES_PER_ELEMENT,(Pe+1)*Le/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,Pe,ve.width,ve.height,1,fe,qe)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,ve.width,ve.height,ie.depth,fe,ve.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,Re,ve.width,ve.height,ie.depth,0,ve.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ke?z&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,ve.width,ve.height,ie.depth,fe,Se,ve.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,Re,ve.width,ve.height,ie.depth,0,fe,Se,ve.data)}else{ke&&Oe&&t.texStorage2D(i.TEXTURE_2D,ye,Re,ze[0].width,ze[0].height);for(let te=0,de=ze.length;te<de;te++)ve=ze[te],v.format!==gn?fe!==null?ke?z&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,ve.width,ve.height,fe,ve.data):t.compressedTexImage2D(i.TEXTURE_2D,te,Re,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ke?z&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,ve.width,ve.height,fe,Se,ve.data):t.texImage2D(i.TEXTURE_2D,te,Re,ve.width,ve.height,0,fe,Se,ve.data)}else if(v.isDataArrayTexture)if(ke){if(Oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ye,Re,ie.width,ie.height,ie.depth),z)if(v.layerUpdates.size>0){const te=Dl(ie.width,ie.height,v.format,v.type);for(const de of v.layerUpdates){const Le=ie.data.subarray(de*te/ie.data.BYTES_PER_ELEMENT,(de+1)*te/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,de,ie.width,ie.height,1,fe,Se,Le)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,fe,Se,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Re,ie.width,ie.height,ie.depth,0,fe,Se,ie.data);else if(v.isData3DTexture)ke?(Oe&&t.texStorage3D(i.TEXTURE_3D,ye,Re,ie.width,ie.height,ie.depth),z&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,fe,Se,ie.data)):t.texImage3D(i.TEXTURE_3D,0,Re,ie.width,ie.height,ie.depth,0,fe,Se,ie.data);else if(v.isFramebufferTexture){if(Oe)if(ke)t.texStorage2D(i.TEXTURE_2D,ye,Re,ie.width,ie.height);else{let te=ie.width,de=ie.height;for(let Le=0;Le<ye;Le++)t.texImage2D(i.TEXTURE_2D,Le,Re,te,de,0,fe,Se,null),te>>=1,de>>=1}}else if(ze.length>0){if(ke&&Oe){const te=se(ze[0]);t.texStorage2D(i.TEXTURE_2D,ye,Re,te.width,te.height)}for(let te=0,de=ze.length;te<de;te++)ve=ze[te],ke?z&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,fe,Se,ve):t.texImage2D(i.TEXTURE_2D,te,Re,fe,Se,ve);v.generateMipmaps=!1}else if(ke){if(Oe){const te=se(ie);t.texStorage2D(i.TEXTURE_2D,ye,Re,te.width,te.height)}z&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe,Se,ie)}else t.texImage2D(i.TEXTURE_2D,0,Re,fe,Se,ie);m(v)&&d(q),xe.__version=Z.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function W(b,v,O){if(v.image.length!==6)return;const q=oe(b,v),Y=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+O);const Z=n.get(Y);if(Y.version!==Z.__version||q===!0){t.activeTexture(i.TEXTURE0+O);const xe=st.getPrimaries(st.workingColorSpace),pe=v.colorSpace===Fn?null:st.getPrimaries(v.colorSpace),le=v.colorSpace===Fn||xe===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);const we=v.isCompressedTexture||v.image[0].isCompressedTexture,ie=v.image[0]&&v.image[0].isDataTexture,fe=[];for(let de=0;de<6;de++)!we&&!ie?fe[de]=_(v.image[de],!0,s.maxCubemapSize):fe[de]=ie?v.image[de].image:v.image[de],fe[de]=Me(v,fe[de]);const Se=fe[0],Re=r.convert(v.format,v.colorSpace),ve=r.convert(v.type),ze=y(v.internalFormat,Re,ve,v.colorSpace),ke=v.isVideoTexture!==!0,Oe=Z.__version===void 0||q===!0,z=Y.dataReady;let ye=D(v,Se);ce(i.TEXTURE_CUBE_MAP,v);let te;if(we){ke&&Oe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ye,ze,Se.width,Se.height);for(let de=0;de<6;de++){te=fe[de].mipmaps;for(let Le=0;Le<te.length;Le++){const Pe=te[Le];v.format!==gn?Re!==null?ke?z&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Le,0,0,Pe.width,Pe.height,Re,Pe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Le,ze,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Le,0,0,Pe.width,Pe.height,Re,ve,Pe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Le,ze,Pe.width,Pe.height,0,Re,ve,Pe.data)}}}else{if(te=v.mipmaps,ke&&Oe){te.length>0&&ye++;const de=se(fe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ye,ze,de.width,de.height)}for(let de=0;de<6;de++)if(ie){ke?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,fe[de].width,fe[de].height,Re,ve,fe[de].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,ze,fe[de].width,fe[de].height,0,Re,ve,fe[de].data);for(let Le=0;Le<te.length;Le++){const qe=te[Le].image[de].image;ke?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Le+1,0,0,qe.width,qe.height,Re,ve,qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Le+1,ze,qe.width,qe.height,0,Re,ve,qe.data)}}else{ke?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Re,ve,fe[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,ze,Re,ve,fe[de]);for(let Le=0;Le<te.length;Le++){const Pe=te[Le];ke?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Le+1,0,0,Re,ve,Pe.image[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Le+1,ze,Re,ve,Pe.image[de])}}}m(v)&&d(i.TEXTURE_CUBE_MAP),Z.__version=Y.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function he(b,v,O,q,Y,Z){const xe=r.convert(O.format,O.colorSpace),pe=r.convert(O.type),le=y(O.internalFormat,xe,pe,O.colorSpace),we=n.get(v),ie=n.get(O);if(ie.__renderTarget=v,!we.__hasExternalTextures){const fe=Math.max(1,v.width>>Z),Se=Math.max(1,v.height>>Z);Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?t.texImage3D(Y,Z,le,fe,Se,v.depth,0,xe,pe,null):t.texImage2D(Y,Z,le,fe,Se,0,xe,pe,null)}t.bindFramebuffer(i.FRAMEBUFFER,b),K(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,Y,ie.__webglTexture,0,be(v)):(Y===i.TEXTURE_2D||Y>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,Y,ie.__webglTexture,Z),t.bindFramebuffer(i.FRAMEBUFFER,null)}function re(b,v,O){if(i.bindRenderbuffer(i.RENDERBUFFER,b),v.depthBuffer){const q=v.depthTexture,Y=q&&q.isDepthTexture?q.type:null,Z=x(v.stencilBuffer,Y),xe=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=be(v);K(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe,Z,v.width,v.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,Z,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Z,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xe,i.RENDERBUFFER,b)}else{const q=v.textures;for(let Y=0;Y<q.length;Y++){const Z=q[Y],xe=r.convert(Z.format,Z.colorSpace),pe=r.convert(Z.type),le=y(Z.internalFormat,xe,pe,Z.colorSpace),we=be(v);O&&K(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,we,le,v.width,v.height):K(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we,le,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,le,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ce(b,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,b),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=n.get(v.depthTexture);q.__renderTarget=v,(!q.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),G(v.depthTexture,0);const Y=q.__webglTexture,Z=be(v);if(v.depthTexture.format===Hi)K(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Y,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Y,0);else if(v.depthTexture.format===Vi)K(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Y,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Y,0);else throw new Error("Unknown depthTexture format")}function Ee(b){const v=n.get(b),O=b.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==b.depthTexture){const q=b.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),q){const Y=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,q.removeEventListener("dispose",Y)};q.addEventListener("dispose",Y),v.__depthDisposeCallback=Y}v.__boundDepthTexture=q}if(b.depthTexture&&!v.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Ce(v.__webglFramebuffer,b)}else if(O){v.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[q]),v.__webglDepthbuffer[q]===void 0)v.__webglDepthbuffer[q]=i.createRenderbuffer(),re(v.__webglDepthbuffer[q],b,!1);else{const Y=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=v.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,Z)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),re(v.__webglDepthbuffer,b,!1);else{const q=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,Y)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ie(b,v,O){const q=n.get(b);v!==void 0&&he(q.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Ee(b)}function Xe(b){const v=b.texture,O=n.get(b),q=n.get(v);b.addEventListener("dispose",C);const Y=b.textures,Z=b.isWebGLCubeRenderTarget===!0,xe=Y.length>1;if(xe||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=v.version,o.memory.textures++),Z){O.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(v.mipmaps&&v.mipmaps.length>0){O.__webglFramebuffer[pe]=[];for(let le=0;le<v.mipmaps.length;le++)O.__webglFramebuffer[pe][le]=i.createFramebuffer()}else O.__webglFramebuffer[pe]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){O.__webglFramebuffer=[];for(let pe=0;pe<v.mipmaps.length;pe++)O.__webglFramebuffer[pe]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(xe)for(let pe=0,le=Y.length;pe<le;pe++){const we=n.get(Y[pe]);we.__webglTexture===void 0&&(we.__webglTexture=i.createTexture(),o.memory.textures++)}if(b.samples>0&&K(b)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let pe=0;pe<Y.length;pe++){const le=Y[pe];O.__webglColorRenderbuffer[pe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[pe]);const we=r.convert(le.format,le.colorSpace),ie=r.convert(le.type),fe=y(le.internalFormat,we,ie,le.colorSpace,b.isXRRenderTarget===!0),Se=be(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,Se,fe,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,O.__webglColorRenderbuffer[pe])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),re(O.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),ce(i.TEXTURE_CUBE_MAP,v);for(let pe=0;pe<6;pe++)if(v.mipmaps&&v.mipmaps.length>0)for(let le=0;le<v.mipmaps.length;le++)he(O.__webglFramebuffer[pe][le],b,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,le);else he(O.__webglFramebuffer[pe],b,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);m(v)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(xe){for(let pe=0,le=Y.length;pe<le;pe++){const we=Y[pe],ie=n.get(we);t.bindTexture(i.TEXTURE_2D,ie.__webglTexture),ce(i.TEXTURE_2D,we),he(O.__webglFramebuffer,b,we,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,0),m(we)&&d(i.TEXTURE_2D)}t.unbindTexture()}else{let pe=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(pe=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,q.__webglTexture),ce(pe,v),v.mipmaps&&v.mipmaps.length>0)for(let le=0;le<v.mipmaps.length;le++)he(O.__webglFramebuffer[le],b,v,i.COLOR_ATTACHMENT0,pe,le);else he(O.__webglFramebuffer,b,v,i.COLOR_ATTACHMENT0,pe,0);m(v)&&d(pe),t.unbindTexture()}b.depthBuffer&&Ee(b)}function ue(b){const v=b.textures;for(let O=0,q=v.length;O<q;O++){const Y=v[O];if(m(Y)){const Z=S(b),xe=n.get(Y).__webglTexture;t.bindTexture(Z,xe),d(Z),t.unbindTexture()}}}const ge=[],R=[];function Fe(b){if(b.samples>0){if(K(b)===!1){const v=b.textures,O=b.width,q=b.height;let Y=i.COLOR_BUFFER_BIT;const Z=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=n.get(b),pe=v.length>1;if(pe)for(let le=0;le<v.length;le++)t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let le=0;le<v.length;le++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(Y|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(Y|=i.STENCIL_BUFFER_BIT)),pe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xe.__webglColorRenderbuffer[le]);const we=n.get(v[le]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,we,0)}i.blitFramebuffer(0,0,O,q,0,0,O,q,Y,i.NEAREST),c===!0&&(ge.length=0,R.length=0,ge.push(i.COLOR_ATTACHMENT0+le),b.depthBuffer&&b.resolveDepthBuffer===!1&&(ge.push(Z),R.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,R)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ge))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pe)for(let le=0;le<v.length;le++){t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,xe.__webglColorRenderbuffer[le]);const we=n.get(v[le]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.TEXTURE_2D,we,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&c){const v=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function be(b){return Math.min(s.maxSamples,b.samples)}function K(b){const v=n.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Q(b){const v=o.render.frame;h.get(b)!==v&&(h.set(b,v),b.update())}function Me(b,v){const O=b.colorSpace,q=b.format,Y=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||O!==Gi&&O!==Fn&&(st.getTransfer(O)===mt?(q!==gn||Y!==Nn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),v}function se(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(l.width=b.naturalWidth||b.width,l.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(l.width=b.displayWidth,l.height=b.displayHeight):(l.width=b.width,l.height=b.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=k,this.setTexture2D=G,this.setTexture2DArray=N,this.setTexture3D=j,this.setTextureCube=H,this.rebindTextures=Ie,this.setupRenderTarget=Xe,this.updateRenderTargetMipmap=ue,this.updateMultisampleRenderTarget=Fe,this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=he,this.useMultisampledRTT=K}function l0(i,e){function t(n,s=Fn){let r;const o=st.getTransfer(s);if(n===Nn)return i.UNSIGNED_BYTE;if(n===vo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===mc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===pc)return i.BYTE;if(n===fc)return i.SHORT;if(n===xs)return i.UNSIGNED_SHORT;if(n===_o)return i.INT;if(n===mi)return i.UNSIGNED_INT;if(n===wn)return i.FLOAT;if(n===ys)return i.HALF_FLOAT;if(n===gc)return i.ALPHA;if(n===_c)return i.RGB;if(n===gn)return i.RGBA;if(n===vc)return i.LUMINANCE;if(n===xc)return i.LUMINANCE_ALPHA;if(n===Hi)return i.DEPTH_COMPONENT;if(n===Vi)return i.DEPTH_STENCIL;if(n===yo)return i.RED;if(n===bo)return i.RED_INTEGER;if(n===yc)return i.RG;if(n===Mo)return i.RG_INTEGER;if(n===So)return i.RGBA_INTEGER;if(n===ir||n===sr||n===rr||n===or)if(o===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ir)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ir)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===sr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===rr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===or)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wo||n===Eo||n===To||n===Ao)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Eo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===To)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ao)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Co||n===Ro||n===Po)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Co||n===Ro)return o===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Po)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Lo||n===Io||n===Do||n===Uo||n===No||n===Fo||n===Oo||n===zo||n===ko||n===Bo||n===Ho||n===Vo||n===Go||n===Wo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Lo)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Io)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Do)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Uo)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===No)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fo)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Oo)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===zo)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ko)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bo)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ho)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Vo)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Go)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wo)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ar||n===Xo||n===qo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ar)return o===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bc||n===Yo||n===$o||n===jo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ar)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$o)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===jo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Bi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class h0 extends en{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class it extends vt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const u0={type:"move"};class Ra{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new it,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new it,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new it,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),d=this._getHandJoint(l,_);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],p=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&p>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(u0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new it;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const d0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,p0=`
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

}`;class f0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new qt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Wn({vertexShader:d0,fragmentShader:p0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ae(new Vt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class m0 extends gi{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,p=null,f=null,g=null;const _=new f0,m=t.getContextAttributes();let d=null,S=null;const y=[],x=[],D=new me;let T=null;const C=new en;C.viewport=new gt;const P=new en;P.viewport=new gt;const w=[C,P],M=new h0;let L=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(I){let W=y[I];return W===void 0&&(W=new Ra,y[I]=W),W.getTargetRaySpace()},this.getControllerGrip=function(I){let W=y[I];return W===void 0&&(W=new Ra,y[I]=W),W.getGripSpace()},this.getHand=function(I){let W=y[I];return W===void 0&&(W=new Ra,y[I]=W),W.getHandSpace()};function B(I){const W=x.indexOf(I.inputSource);if(W===-1)return;const he=y[W];he!==void 0&&(he.update(I.inputSource,I.frame,l||o),he.dispatchEvent({type:I.type,data:I.inputSource}))}function U(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",G);for(let I=0;I<y.length;I++){const W=x[I];W!==null&&(x[I]=null,y[I].disconnect(W))}L=null,k=null,_.reset(),e.setRenderTarget(d),f=null,p=null,u=null,s=null,S=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(I){r=I,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(I){a=I,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(I){l=I},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(I){if(s=I,s!==null){if(d=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",U),s.addEventListener("inputsourceschange",G),m.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(D),s.renderState.layers===void 0){const W={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,W),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new _i(f.framebufferWidth,f.framebufferHeight,{format:gn,type:Nn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let W=null,he=null,re=null;m.depth&&(re=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,W=m.stencil?Vi:Hi,he=m.stencil?Bi:mi);const Ce={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:r};u=new XRWebGLBinding(s,t),p=u.createProjectionLayer(Ce),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),S=new _i(p.textureWidth,p.textureHeight,{format:gn,type:Nn,depthTexture:new ul(p.textureWidth,p.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,W),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),oe.setContext(s),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function G(I){for(let W=0;W<I.removed.length;W++){const he=I.removed[W],re=x.indexOf(he);re>=0&&(x[re]=null,y[re].disconnect(he))}for(let W=0;W<I.added.length;W++){const he=I.added[W];let re=x.indexOf(he);if(re===-1){for(let Ee=0;Ee<y.length;Ee++)if(Ee>=x.length){x.push(he),re=Ee;break}else if(x[Ee]===null){x[Ee]=he,re=Ee;break}if(re===-1)break}const Ce=y[re];Ce&&Ce.connect(he)}}const N=new A,j=new A;function H(I,W,he){N.setFromMatrixPosition(W.matrixWorld),j.setFromMatrixPosition(he.matrixWorld);const re=N.distanceTo(j),Ce=W.projectionMatrix.elements,Ee=he.projectionMatrix.elements,Ie=Ce[14]/(Ce[10]-1),Xe=Ce[14]/(Ce[10]+1),ue=(Ce[9]+1)/Ce[5],ge=(Ce[9]-1)/Ce[5],R=(Ce[8]-1)/Ce[0],Fe=(Ee[8]+1)/Ee[0],be=Ie*R,K=Ie*Fe,Q=re/(-R+Fe),Me=Q*-R;if(W.matrixWorld.decompose(I.position,I.quaternion,I.scale),I.translateX(Me),I.translateZ(Q),I.matrixWorld.compose(I.position,I.quaternion,I.scale),I.matrixWorldInverse.copy(I.matrixWorld).invert(),Ce[10]===-1)I.projectionMatrix.copy(W.projectionMatrix),I.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{const se=Ie+Q,b=Xe+Q,v=be-Me,O=K+(re-Me),q=ue*Xe/b*se,Y=ge*Xe/b*se;I.projectionMatrix.makePerspective(v,O,q,Y,se,b),I.projectionMatrixInverse.copy(I.projectionMatrix).invert()}}function ne(I,W){W===null?I.matrixWorld.copy(I.matrix):I.matrixWorld.multiplyMatrices(W.matrixWorld,I.matrix),I.matrixWorldInverse.copy(I.matrixWorld).invert()}this.updateCamera=function(I){if(s===null)return;let W=I.near,he=I.far;_.texture!==null&&(_.depthNear>0&&(W=_.depthNear),_.depthFar>0&&(he=_.depthFar)),M.near=P.near=C.near=W,M.far=P.far=C.far=he,(L!==M.near||k!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),L=M.near,k=M.far),C.layers.mask=I.layers.mask|2,P.layers.mask=I.layers.mask|4,M.layers.mask=C.layers.mask|P.layers.mask;const re=I.parent,Ce=M.cameras;ne(M,re);for(let Ee=0;Ee<Ce.length;Ee++)ne(Ce[Ee],re);Ce.length===2?H(M,C,P):M.projectionMatrix.copy(C.projectionMatrix),F(I,M,re)};function F(I,W,he){he===null?I.matrix.copy(W.matrixWorld):(I.matrix.copy(he.matrixWorld),I.matrix.invert(),I.matrix.multiply(W.matrixWorld)),I.matrix.decompose(I.position,I.quaternion,I.scale),I.updateMatrixWorld(!0),I.projectionMatrix.copy(W.projectionMatrix),I.projectionMatrixInverse.copy(W.projectionMatrixInverse),I.isPerspectiveCamera&&(I.fov=Xi*2*Math.atan(1/I.projectionMatrix.elements[5]),I.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(p===null&&f===null))return c},this.setFoveation=function(I){c=I,p!==null&&(p.fixedFoveation=I),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=I)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let $=null;function ce(I,W){if(h=W.getViewerPose(l||o),g=W,h!==null){const he=h.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let re=!1;he.length!==M.cameras.length&&(M.cameras.length=0,re=!0);for(let Ee=0;Ee<he.length;Ee++){const Ie=he[Ee];let Xe=null;if(f!==null)Xe=f.getViewport(Ie);else{const ge=u.getViewSubImage(p,Ie);Xe=ge.viewport,Ee===0&&(e.setRenderTargetTextures(S,ge.colorTexture,p.ignoreDepthValues?void 0:ge.depthStencilTexture),e.setRenderTarget(S))}let ue=w[Ee];ue===void 0&&(ue=new en,ue.layers.enable(Ee),ue.viewport=new gt,w[Ee]=ue),ue.matrix.fromArray(Ie.transform.matrix),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.projectionMatrix.fromArray(Ie.projectionMatrix),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert(),ue.viewport.set(Xe.x,Xe.y,Xe.width,Xe.height),Ee===0&&(M.matrix.copy(ue.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),re===!0&&M.cameras.push(ue)}const Ce=s.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")){const Ee=u.getDepthInformation(he[0]);Ee&&Ee.isValid&&Ee.texture&&_.init(e,Ee,s.renderState)}}for(let he=0;he<y.length;he++){const re=x[he],Ce=y[he];re!==null&&Ce!==void 0&&Ce.update(re,W,l||o)}$&&$(I,W),W.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:W}),g=null}const oe=new il;oe.setAnimationLoop(ce),this.setAnimationLoop=function(I){$=I},this.dispose=function(){}}}const Ai=new Tn,g0=new nt;function _0(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Kc(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,S,y,x){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),p(m,d),d.isMeshPhysicalMaterial&&f(m,d,x)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),_(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,S,y):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Kt&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Kt&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const S=e.get(d),y=S.envMap,x=S.envMapRotation;y&&(m.envMap.value=y,Ai.copy(x),Ai.x*=-1,Ai.y*=-1,Ai.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ai.y*=-1,Ai.z*=-1),m.envMapRotation.value.setFromMatrix4(g0.makeRotationFromEuler(Ai)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,S,y){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*S,m.scale.value=y*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function p(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function f(m,d,S){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Kt&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function _(m,d){const S=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function v0(i,e,t,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,y){const x=y.program;n.uniformBlockBinding(S,x)}function l(S,y){let x=s[S.id];x===void 0&&(g(S),x=h(S),s[S.id]=x,S.addEventListener("dispose",m));const D=y.program;n.updateUBOMapping(S,D);const T=e.render.frame;r[S.id]!==T&&(p(S),r[S.id]=T)}function h(S){const y=u();S.__bindingPointIndex=y;const x=i.createBuffer(),D=S.__size,T=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,D,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,x),x}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(S){const y=s[S.id],x=S.uniforms,D=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let T=0,C=x.length;T<C;T++){const P=Array.isArray(x[T])?x[T]:[x[T]];for(let w=0,M=P.length;w<M;w++){const L=P[w];if(f(L,T,w,D)===!0){const k=L.__offset,B=Array.isArray(L.value)?L.value:[L.value];let U=0;for(let G=0;G<B.length;G++){const N=B[G],j=_(N);typeof N=="number"||typeof N=="boolean"?(L.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,k+U,L.__data)):N.isMatrix3?(L.__data[0]=N.elements[0],L.__data[1]=N.elements[1],L.__data[2]=N.elements[2],L.__data[3]=0,L.__data[4]=N.elements[3],L.__data[5]=N.elements[4],L.__data[6]=N.elements[5],L.__data[7]=0,L.__data[8]=N.elements[6],L.__data[9]=N.elements[7],L.__data[10]=N.elements[8],L.__data[11]=0):(N.toArray(L.__data,U),U+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(S,y,x,D){const T=S.value,C=y+"_"+x;if(D[C]===void 0)return typeof T=="number"||typeof T=="boolean"?D[C]=T:D[C]=T.clone(),!0;{const P=D[C];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return D[C]=T,!0}else if(P.equals(T)===!1)return P.copy(T),!0}return!1}function g(S){const y=S.uniforms;let x=0;const D=16;for(let C=0,P=y.length;C<P;C++){const w=Array.isArray(y[C])?y[C]:[y[C]];for(let M=0,L=w.length;M<L;M++){const k=w[M],B=Array.isArray(k.value)?k.value:[k.value];for(let U=0,G=B.length;U<G;U++){const N=B[U],j=_(N),H=x%D,ne=H%j.boundary,F=H+ne;x+=ne,F!==0&&D-F<j.storage&&(x+=D-F),k.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=x,x+=j.storage}}}const T=x%D;return T>0&&(x+=D-T),S.__size=x,S.__cache={},this}function _(S){const y={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=48,y.storage=48):S.isMatrix4?(y.boundary=64,y.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),y}function m(S){const y=S.target;y.removeEventListener("dispose",m);const x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function d(){for(const S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}class x0{constructor(e={}){const{canvas:t=Hu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,d=null;const S=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Bt,this.toneMapping=Jn,this.toneMappingExposure=1;const x=this;let D=!1,T=0,C=0,P=null,w=-1,M=null;const L=new gt,k=new gt;let B=null;const U=new Ye(0);let G=0,N=t.width,j=t.height,H=1,ne=null,F=null;const $=new gt(0,0,N,j),ce=new gt(0,0,N,j);let oe=!1;const I=new xa;let W=!1,he=!1;const re=new nt,Ce=new nt,Ee=new A,Ie=new gt,Xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ue=!1;function ge(){return P===null?H:1}let R=n;function Fe(E,V){return t.getContext(E,V)}try{const E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${to}`),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",Pe,!1),R===null){const V="webgl2";if(R=Fe(V,E),R===null)throw Fe(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let be,K,Q,Me,se,b,v,O,q,Y,Z,xe,pe,le,we,ie,fe,Se,Re,ve,ze,ke,Oe,z;function ye(){be=new wf(R),be.init(),ke=new l0(R,be),K=new vf(R,be,e,ke),Q=new o0(R,be),K.reverseDepthBuffer&&p&&Q.buffers.depth.setReversed(!0),Me=new Af(R),se=new Xm,b=new c0(R,be,Q,se,K,ke,Me),v=new yf(x),O=new Sf(x),q=new pd(R),Oe=new gf(R,q),Y=new Ef(R,q,Me,Oe),Z=new Rf(R,Y,q,Me),Re=new Cf(R,K,b),ie=new xf(se),xe=new Wm(x,v,O,be,K,Oe,ie),pe=new _0(x,se),le=new Ym,we=new Qm(be),Se=new mf(x,v,O,Q,Z,f,c),fe=new s0(x,Z,K),z=new v0(R,Me,K,Q),ve=new _f(R,be,Me),ze=new Tf(R,be,Me),Me.programs=xe.programs,x.capabilities=K,x.extensions=be,x.properties=se,x.renderLists=le,x.shadowMap=fe,x.state=Q,x.info=Me}ye();const te=new m0(x,R);this.xr=te,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const E=be.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=be.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(E){E!==void 0&&(H=E,this.setSize(N,j,!1))},this.getSize=function(E){return E.set(N,j)},this.setSize=function(E,V,J=!0){if(te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=E,j=V,t.width=Math.floor(E*H),t.height=Math.floor(V*H),J===!0&&(t.style.width=E+"px",t.style.height=V+"px"),this.setViewport(0,0,E,V)},this.getDrawingBufferSize=function(E){return E.set(N*H,j*H).floor()},this.setDrawingBufferSize=function(E,V,J){N=E,j=V,H=J,t.width=Math.floor(E*J),t.height=Math.floor(V*J),this.setViewport(0,0,E,V)},this.getCurrentViewport=function(E){return E.copy(L)},this.getViewport=function(E){return E.copy($)},this.setViewport=function(E,V,J,ee){E.isVector4?$.set(E.x,E.y,E.z,E.w):$.set(E,V,J,ee),Q.viewport(L.copy($).multiplyScalar(H).round())},this.getScissor=function(E){return E.copy(ce)},this.setScissor=function(E,V,J,ee){E.isVector4?ce.set(E.x,E.y,E.z,E.w):ce.set(E,V,J,ee),Q.scissor(k.copy(ce).multiplyScalar(H).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(E){Q.setScissorTest(oe=E)},this.setOpaqueSort=function(E){ne=E},this.setTransparentSort=function(E){F=E},this.getClearColor=function(E){return E.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor.apply(Se,arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha.apply(Se,arguments)},this.clear=function(E=!0,V=!0,J=!0){let ee=0;if(E){let X=!1;if(P!==null){const Ae=P.texture.format;X=Ae===So||Ae===Mo||Ae===bo}if(X){const Ae=P.texture.type,Ue=Ae===Nn||Ae===mi||Ae===xs||Ae===Bi||Ae===vo||Ae===xo,He=Se.getClearColor(),Ve=Se.getClearAlpha(),je=He.r,Je=He.g,Ge=He.b;Ue?(g[0]=je,g[1]=Je,g[2]=Ge,g[3]=Ve,R.clearBufferuiv(R.COLOR,0,g)):(_[0]=je,_[1]=Je,_[2]=Ge,_[3]=Ve,R.clearBufferiv(R.COLOR,0,_))}else ee|=R.COLOR_BUFFER_BIT}V&&(ee|=R.DEPTH_BUFFER_BIT),J&&(ee|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),le.dispose(),we.dispose(),se.dispose(),v.dispose(),O.dispose(),Z.dispose(),Oe.dispose(),z.dispose(),xe.dispose(),te.dispose(),te.removeEventListener("sessionstart",Js),te.removeEventListener("sessionend",Te),De.stop()};function de(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function Le(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;const E=Me.autoReset,V=fe.enabled,J=fe.autoUpdate,ee=fe.needsUpdate,X=fe.type;ye(),Me.autoReset=E,fe.enabled=V,fe.autoUpdate=J,fe.needsUpdate=ee,fe.type=X}function Pe(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function qe(E){const V=E.target;V.removeEventListener("dispose",qe),ot(V)}function ot(E){Pt(E),se.remove(E)}function Pt(E){const V=se.get(E).programs;V!==void 0&&(V.forEach(function(J){xe.releaseProgram(J)}),E.isShaderMaterial&&xe.releaseShaderCache(E))}this.renderBufferDirect=function(E,V,J,ee,X,Ae){V===null&&(V=Xe);const Ue=X.isMesh&&X.matrixWorld.determinant()<0,He=Xn(E,V,J,ee,X);Q.setMaterial(ee,Ue);let Ve=J.index,je=1;if(ee.wireframe===!0){if(Ve=Y.getWireframeAttribute(J),Ve===void 0)return;je=2}const Je=J.drawRange,Ge=J.attributes.position;let at=Je.start*je,St=(Je.start+Je.count)*je;Ae!==null&&(at=Math.max(at,Ae.start*je),St=Math.min(St,(Ae.start+Ae.count)*je)),Ve!==null?(at=Math.max(at,0),St=Math.min(St,Ve.count)):Ge!=null&&(at=Math.max(at,0),St=Math.min(St,Ge.count));const Et=St-at;if(Et<0||Et===1/0)return;Oe.setup(X,ee,He,J,Ve);let nn,lt=ve;if(Ve!==null&&(nn=q.get(Ve),lt=ze,lt.setIndex(nn)),X.isMesh)ee.wireframe===!0?(Q.setLineWidth(ee.wireframeLinewidth*ge()),lt.setMode(R.LINES)):lt.setMode(R.TRIANGLES);else if(X.isLine){let We=ee.linewidth;We===void 0&&(We=1),Q.setLineWidth(We*ge()),X.isLineSegments?lt.setMode(R.LINES):X.isLineLoop?lt.setMode(R.LINE_LOOP):lt.setMode(R.LINE_STRIP)}else X.isPoints?lt.setMode(R.POINTS):X.isSprite&&lt.setMode(R.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)lt.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(be.get("WEBGL_multi_draw"))lt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const We=X._multiDrawStarts,$n=X._multiDrawCounts,ht=X._multiDrawCount,bn=Ve?q.get(Ve).bytesPerElement:1,vs=se.get(ee).currentProgram.getUniforms();for(let ln=0;ln<ht;ln++)vs.setValue(R,"_gl_DrawID",ln),lt.render(We[ln]/bn,$n[ln])}else if(X.isInstancedMesh)lt.renderInstances(at,Et,X.count);else if(J.isInstancedBufferGeometry){const We=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,$n=Math.min(J.instanceCount,We);lt.renderInstances(at,Et,$n)}else lt.render(at,Et)};function et(E,V,J){E.transparent===!0&&E.side===mn&&E.forceSinglePass===!1?(E.side=Kt,E.needsUpdate=!0,Mt(E,V,J),E.side=Zn,E.needsUpdate=!0,Mt(E,V,J),E.side=mn):Mt(E,V,J)}this.compile=function(E,V,J=null){J===null&&(J=E),d=we.get(J),d.init(V),y.push(d),J.traverseVisible(function(X){X.isLight&&X.layers.test(V.layers)&&(d.pushLight(X),X.castShadow&&d.pushShadow(X))}),E!==J&&E.traverseVisible(function(X){X.isLight&&X.layers.test(V.layers)&&(d.pushLight(X),X.castShadow&&d.pushShadow(X))}),d.setupLights();const ee=new Set;return E.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const Ae=X.material;if(Ae)if(Array.isArray(Ae))for(let Ue=0;Ue<Ae.length;Ue++){const He=Ae[Ue];et(He,J,X),ee.add(He)}else et(Ae,J,X),ee.add(Ae)}),y.pop(),d=null,ee},this.compileAsync=function(E,V,J=null){const ee=this.compile(E,V,J);return new Promise(X=>{function Ae(){if(ee.forEach(function(Ue){se.get(Ue).currentProgram.isReady()&&ee.delete(Ue)}),ee.size===0){X(E);return}setTimeout(Ae,10)}be.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let Wt=null;function Zt(E){Wt&&Wt(E)}function Js(){De.stop()}function Te(){De.start()}const De=new il;De.setAnimationLoop(Zt),typeof self<"u"&&De.setContext(self),this.setAnimationLoop=function(E){Wt=E,te.setAnimationLoop(E),E===null?De.stop():De.start()},te.addEventListener("sessionstart",Js),te.addEventListener("sessionend",Te),this.render=function(E,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(te.cameraAutoUpdate===!0&&te.updateCamera(V),V=te.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,V,P),d=we.get(E,y.length),d.init(V),y.push(d),Ce.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),I.setFromProjectionMatrix(Ce),he=this.localClippingEnabled,W=ie.init(this.clippingPlanes,he),m=le.get(E,S.length),m.init(),S.push(m),te.enabled===!0&&te.isPresenting===!0){const Ae=x.xr.getDepthSensingMesh();Ae!==null&&Be(Ae,V,-1/0,x.sortObjects)}Be(E,V,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(ne,F),ue=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,ue&&Se.addToRenderList(m,E),this.info.render.frame++,W===!0&&ie.beginShadows();const J=d.state.shadowsArray;fe.render(J,E,V),W===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset();const ee=m.opaque,X=m.transmissive;if(d.setupLights(),V.isArrayCamera){const Ae=V.cameras;if(X.length>0)for(let Ue=0,He=Ae.length;Ue<He;Ue++){const Ve=Ae[Ue];ft(ee,X,E,Ve)}ue&&Se.render(E);for(let Ue=0,He=Ae.length;Ue<He;Ue++){const Ve=Ae[Ue];pt(m,E,Ve,Ve.viewport)}}else X.length>0&&ft(ee,X,E,V),ue&&Se.render(E),pt(m,E,V);P!==null&&(b.updateMultisampleRenderTarget(P),b.updateRenderTargetMipmap(P)),E.isScene===!0&&E.onAfterRender(x,E,V),Oe.resetDefaultState(),w=-1,M=null,y.pop(),y.length>0?(d=y[y.length-1],W===!0&&ie.setGlobalState(x.clippingPlanes,d.state.camera)):d=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function Be(E,V,J,ee){if(E.visible===!1)return;if(E.layers.test(V.layers)){if(E.isGroup)J=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(V);else if(E.isLight)d.pushLight(E),E.castShadow&&d.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||I.intersectsSprite(E)){ee&&Ie.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ce);const Ue=Z.update(E),He=E.material;He.visible&&m.push(E,Ue,He,J,Ie.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||I.intersectsObject(E))){const Ue=Z.update(E),He=E.material;if(ee&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ie.copy(E.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),Ie.copy(Ue.boundingSphere.center)),Ie.applyMatrix4(E.matrixWorld).applyMatrix4(Ce)),Array.isArray(He)){const Ve=Ue.groups;for(let je=0,Je=Ve.length;je<Je;je++){const Ge=Ve[je],at=He[Ge.materialIndex];at&&at.visible&&m.push(E,Ue,at,J,Ie.z,Ge)}}else He.visible&&m.push(E,Ue,He,J,Ie.z,null)}}const Ae=E.children;for(let Ue=0,He=Ae.length;Ue<He;Ue++)Be(Ae[Ue],V,J,ee)}function pt(E,V,J,ee){const X=E.opaque,Ae=E.transmissive,Ue=E.transparent;d.setupLightsView(J),W===!0&&ie.setGlobalState(x.clippingPlanes,J),ee&&Q.viewport(L.copy(ee)),X.length>0&&Lt(X,V,J),Ae.length>0&&Lt(Ae,V,J),Ue.length>0&&Lt(Ue,V,J),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function ft(E,V,J,ee){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[ee.id]===void 0&&(d.state.transmissionRenderTarget[ee.id]=new _i(1,1,{generateMipmaps:!0,type:be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float")?ys:Nn,minFilter:fi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));const Ae=d.state.transmissionRenderTarget[ee.id],Ue=ee.viewport||L;Ae.setSize(Ue.z,Ue.w);const He=x.getRenderTarget();x.setRenderTarget(Ae),x.getClearColor(U),G=x.getClearAlpha(),G<1&&x.setClearColor(16777215,.5),x.clear(),ue&&Se.render(J);const Ve=x.toneMapping;x.toneMapping=Jn;const je=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),d.setupLightsView(ee),W===!0&&ie.setGlobalState(x.clippingPlanes,ee),Lt(E,J,ee),b.updateMultisampleRenderTarget(Ae),b.updateRenderTargetMipmap(Ae),be.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let Ge=0,at=V.length;Ge<at;Ge++){const St=V[Ge],Et=St.object,nn=St.geometry,lt=St.material,We=St.group;if(lt.side===mn&&Et.layers.test(ee.layers)){const $n=lt.side;lt.side=Kt,lt.needsUpdate=!0,bt(Et,J,ee,nn,lt,We),lt.side=$n,lt.needsUpdate=!0,Je=!0}}Je===!0&&(b.updateMultisampleRenderTarget(Ae),b.updateRenderTargetMipmap(Ae))}x.setRenderTarget(He),x.setClearColor(U,G),je!==void 0&&(ee.viewport=je),x.toneMapping=Ve}function Lt(E,V,J){const ee=V.isScene===!0?V.overrideMaterial:null;for(let X=0,Ae=E.length;X<Ae;X++){const Ue=E[X],He=Ue.object,Ve=Ue.geometry,je=ee===null?Ue.material:ee,Je=Ue.group;He.layers.test(J.layers)&&bt(He,V,J,Ve,je,Je)}}function bt(E,V,J,ee,X,Ae){E.onBeforeRender(x,V,J,ee,X,Ae),E.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),X.onBeforeRender(x,V,J,ee,E,Ae),X.transparent===!0&&X.side===mn&&X.forceSinglePass===!1?(X.side=Kt,X.needsUpdate=!0,x.renderBufferDirect(J,V,ee,X,E,Ae),X.side=Zn,X.needsUpdate=!0,x.renderBufferDirect(J,V,ee,X,E,Ae),X.side=mn):x.renderBufferDirect(J,V,ee,X,E,Ae),E.onAfterRender(x,V,J,ee,X,Ae)}function Mt(E,V,J){V.isScene!==!0&&(V=Xe);const ee=se.get(E),X=d.state.lights,Ae=d.state.shadowsArray,Ue=X.state.version,He=xe.getParameters(E,X.state,Ae,V,J),Ve=xe.getProgramCacheKey(He);let je=ee.programs;ee.environment=E.isMeshStandardMaterial?V.environment:null,ee.fog=V.fog,ee.envMap=(E.isMeshStandardMaterial?O:v).get(E.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&E.envMap===null?V.environmentRotation:E.envMapRotation,je===void 0&&(E.addEventListener("dispose",qe),je=new Map,ee.programs=je);let Je=je.get(Ve);if(Je!==void 0){if(ee.currentProgram===Je&&ee.lightsStateVersion===Ue)return In(E,He),Je}else He.uniforms=xe.getUniforms(E),E.onBeforeCompile(He,x),Je=xe.acquireProgram(He,Ve),je.set(Ve,Je),ee.uniforms=He.uniforms;const Ge=ee.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ge.clippingPlanes=ie.uniform),In(E,He),ee.needsLights=Yn(E),ee.lightsStateVersion=Ue,ee.needsLights&&(Ge.ambientLightColor.value=X.state.ambient,Ge.lightProbe.value=X.state.probe,Ge.directionalLights.value=X.state.directional,Ge.directionalLightShadows.value=X.state.directionalShadow,Ge.spotLights.value=X.state.spot,Ge.spotLightShadows.value=X.state.spotShadow,Ge.rectAreaLights.value=X.state.rectArea,Ge.ltc_1.value=X.state.rectAreaLTC1,Ge.ltc_2.value=X.state.rectAreaLTC2,Ge.pointLights.value=X.state.point,Ge.pointLightShadows.value=X.state.pointShadow,Ge.hemisphereLights.value=X.state.hemi,Ge.directionalShadowMap.value=X.state.directionalShadowMap,Ge.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ge.spotShadowMap.value=X.state.spotShadowMap,Ge.spotLightMatrix.value=X.state.spotLightMatrix,Ge.spotLightMap.value=X.state.spotLightMap,Ge.pointShadowMap.value=X.state.pointShadowMap,Ge.pointShadowMatrix.value=X.state.pointShadowMatrix),ee.currentProgram=Je,ee.uniformsList=null,Je}function Gt(E){if(E.uniformsList===null){const V=E.currentProgram.getUniforms();E.uniformsList=Ir.seqWithValue(V.seq,E.uniforms)}return E.uniformsList}function In(E,V){const J=se.get(E);J.outputColorSpace=V.outputColorSpace,J.batching=V.batching,J.batchingColor=V.batchingColor,J.instancing=V.instancing,J.instancingColor=V.instancingColor,J.instancingMorph=V.instancingMorph,J.skinning=V.skinning,J.morphTargets=V.morphTargets,J.morphNormals=V.morphNormals,J.morphColors=V.morphColors,J.morphTargetsCount=V.morphTargetsCount,J.numClippingPlanes=V.numClippingPlanes,J.numIntersection=V.numClipIntersection,J.vertexAlphas=V.vertexAlphas,J.vertexTangents=V.vertexTangents,J.toneMapping=V.toneMapping}function Xn(E,V,J,ee,X){V.isScene!==!0&&(V=Xe),b.resetTextureUnits();const Ae=V.fog,Ue=ee.isMeshStandardMaterial?V.environment:null,He=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Gi,Ve=(ee.isMeshStandardMaterial?O:v).get(ee.envMap||Ue),je=ee.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Je=!!J.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),Ge=!!J.morphAttributes.position,at=!!J.morphAttributes.normal,St=!!J.morphAttributes.color;let Et=Jn;ee.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Et=x.toneMapping);const nn=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,lt=nn!==void 0?nn.length:0,We=se.get(ee),$n=d.state.lights;if(W===!0&&(he===!0||E!==M)){const pn=E===M&&ee.id===w;ie.setState(ee,E,pn)}let ht=!1;ee.version===We.__version?(We.needsLights&&We.lightsStateVersion!==$n.state.version||We.outputColorSpace!==He||X.isBatchedMesh&&We.batching===!1||!X.isBatchedMesh&&We.batching===!0||X.isBatchedMesh&&We.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&We.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&We.instancing===!1||!X.isInstancedMesh&&We.instancing===!0||X.isSkinnedMesh&&We.skinning===!1||!X.isSkinnedMesh&&We.skinning===!0||X.isInstancedMesh&&We.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&We.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&We.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&We.instancingMorph===!1&&X.morphTexture!==null||We.envMap!==Ve||ee.fog===!0&&We.fog!==Ae||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==ie.numPlanes||We.numIntersection!==ie.numIntersection)||We.vertexAlphas!==je||We.vertexTangents!==Je||We.morphTargets!==Ge||We.morphNormals!==at||We.morphColors!==St||We.toneMapping!==Et||We.morphTargetsCount!==lt)&&(ht=!0):(ht=!0,We.__version=ee.version);let bn=We.currentProgram;ht===!0&&(bn=Mt(ee,V,X));let vs=!1,ln=!1,Qs=!1;const Tt=bn.getUniforms(),Dn=We.uniforms;if(Q.useProgram(bn.program)&&(vs=!0,ln=!0,Qs=!0),ee.id!==w&&(w=ee.id,ln=!0),vs||M!==E){Q.buffers.depth.getReversed()?(re.copy(E.projectionMatrix),Gu(re),Wu(re),Tt.setValue(R,"projectionMatrix",re)):Tt.setValue(R,"projectionMatrix",E.projectionMatrix),Tt.setValue(R,"viewMatrix",E.matrixWorldInverse);const li=Tt.map.cameraPosition;li!==void 0&&li.setValue(R,Ee.setFromMatrixPosition(E.matrixWorld)),K.logarithmicDepthBuffer&&Tt.setValue(R,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&Tt.setValue(R,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,ln=!0,Qs=!0)}if(X.isSkinnedMesh){Tt.setOptional(R,X,"bindMatrix"),Tt.setOptional(R,X,"bindMatrixInverse");const pn=X.skeleton;pn&&(pn.boneTexture===null&&pn.computeBoneTexture(),Tt.setValue(R,"boneTexture",pn.boneTexture,b))}X.isBatchedMesh&&(Tt.setOptional(R,X,"batchingTexture"),Tt.setValue(R,"batchingTexture",X._matricesTexture,b),Tt.setOptional(R,X,"batchingIdTexture"),Tt.setValue(R,"batchingIdTexture",X._indirectTexture,b),Tt.setOptional(R,X,"batchingColorTexture"),X._colorsTexture!==null&&Tt.setValue(R,"batchingColorTexture",X._colorsTexture,b));const er=J.morphAttributes;if((er.position!==void 0||er.normal!==void 0||er.color!==void 0)&&Re.update(X,J,bn),(ln||We.receiveShadow!==X.receiveShadow)&&(We.receiveShadow=X.receiveShadow,Tt.setValue(R,"receiveShadow",X.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(Dn.envMap.value=Ve,Dn.flipEnvMap.value=Ve.isCubeTexture&&Ve.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&V.environment!==null&&(Dn.envMapIntensity.value=V.environmentIntensity),ln&&(Tt.setValue(R,"toneMappingExposure",x.toneMappingExposure),We.needsLights&&qn(Dn,Qs),Ae&&ee.fog===!0&&pe.refreshFogUniforms(Dn,Ae),pe.refreshMaterialUniforms(Dn,ee,H,j,d.state.transmissionRenderTarget[E.id]),Ir.upload(R,Gt(We),Dn,b)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(Ir.upload(R,Gt(We),Dn,b),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&Tt.setValue(R,"center",X.center),Tt.setValue(R,"modelViewMatrix",X.modelViewMatrix),Tt.setValue(R,"normalMatrix",X.normalMatrix),Tt.setValue(R,"modelMatrix",X.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){const pn=ee.uniformsGroups;for(let li=0,hi=pn.length;li<hi;li++){const vh=pn[li];z.update(vh,bn),z.bind(vh,bn)}}return bn}function qn(E,V){E.ambientLightColor.needsUpdate=V,E.lightProbe.needsUpdate=V,E.directionalLights.needsUpdate=V,E.directionalLightShadows.needsUpdate=V,E.pointLights.needsUpdate=V,E.pointLightShadows.needsUpdate=V,E.spotLights.needsUpdate=V,E.spotLightShadows.needsUpdate=V,E.rectAreaLights.needsUpdate=V,E.hemisphereLights.needsUpdate=V}function Yn(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(E,V,J){se.get(E.texture).__webglTexture=V,se.get(E.depthTexture).__webglTexture=J;const ee=se.get(E);ee.__hasExternalTextures=!0,ee.__autoAllocateDepthBuffer=J===void 0,ee.__autoAllocateDepthBuffer||be.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ee.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,V){const J=se.get(E);J.__webglFramebuffer=V,J.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(E,V=0,J=0){P=E,T=V,C=J;let ee=!0,X=null,Ae=!1,Ue=!1;if(E){const Ve=se.get(E);if(Ve.__useDefaultFramebuffer!==void 0)Q.bindFramebuffer(R.FRAMEBUFFER,null),ee=!1;else if(Ve.__webglFramebuffer===void 0)b.setupRenderTarget(E);else if(Ve.__hasExternalTextures)b.rebindTextures(E,se.get(E.texture).__webglTexture,se.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Ge=E.depthTexture;if(Ve.__boundDepthTexture!==Ge){if(Ge!==null&&se.has(Ge)&&(E.width!==Ge.image.width||E.height!==Ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");b.setupDepthRenderbuffer(E)}}const je=E.texture;(je.isData3DTexture||je.isDataArrayTexture||je.isCompressedArrayTexture)&&(Ue=!0);const Je=se.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Je[V])?X=Je[V][J]:X=Je[V],Ae=!0):E.samples>0&&b.useMultisampledRTT(E)===!1?X=se.get(E).__webglMultisampledFramebuffer:Array.isArray(Je)?X=Je[J]:X=Je,L.copy(E.viewport),k.copy(E.scissor),B=E.scissorTest}else L.copy($).multiplyScalar(H).floor(),k.copy(ce).multiplyScalar(H).floor(),B=oe;if(Q.bindFramebuffer(R.FRAMEBUFFER,X)&&ee&&Q.drawBuffers(E,X),Q.viewport(L),Q.scissor(k),Q.setScissorTest(B),Ae){const Ve=se.get(E.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+V,Ve.__webglTexture,J)}else if(Ue){const Ve=se.get(E.texture),je=V||0;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ve.__webglTexture,J||0,je)}w=-1},this.readRenderTargetPixels=function(E,V,J,ee,X,Ae,Ue){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=se.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ue!==void 0&&(He=He[Ue]),He){Q.bindFramebuffer(R.FRAMEBUFFER,He);try{const Ve=E.texture,je=Ve.format,Je=Ve.type;if(!K.textureFormatReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!K.textureTypeReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=E.width-ee&&J>=0&&J<=E.height-X&&R.readPixels(V,J,ee,X,ke.convert(je),ke.convert(Je),Ae)}finally{const Ve=P!==null?se.get(P).__webglFramebuffer:null;Q.bindFramebuffer(R.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(E,V,J,ee,X,Ae,Ue){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let He=se.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ue!==void 0&&(He=He[Ue]),He){const Ve=E.texture,je=Ve.format,Je=Ve.type;if(!K.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!K.textureTypeReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=E.width-ee&&J>=0&&J<=E.height-X){Q.bindFramebuffer(R.FRAMEBUFFER,He);const Ge=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Ge),R.bufferData(R.PIXEL_PACK_BUFFER,Ae.byteLength,R.STREAM_READ),R.readPixels(V,J,ee,X,ke.convert(je),ke.convert(Je),0);const at=P!==null?se.get(P).__webglFramebuffer:null;Q.bindFramebuffer(R.FRAMEBUFFER,at);const St=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Vu(R,St,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Ge),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,Ae),R.deleteBuffer(Ge),R.deleteSync(St),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,V=null,J=0){E.isTexture!==!0&&(Ss("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,E=arguments[1]);const ee=Math.pow(2,-J),X=Math.floor(E.image.width*ee),Ae=Math.floor(E.image.height*ee),Ue=V!==null?V.x:0,He=V!==null?V.y:0;b.setTexture2D(E,0),R.copyTexSubImage2D(R.TEXTURE_2D,J,0,0,Ue,He,X,Ae),Q.unbindTexture()},this.copyTextureToTexture=function(E,V,J=null,ee=null,X=0){E.isTexture!==!0&&(Ss("WebGLRenderer: copyTextureToTexture function signature has changed."),ee=arguments[0]||null,E=arguments[1],V=arguments[2],X=arguments[3]||0,J=null);let Ae,Ue,He,Ve,je,Je,Ge,at,St;const Et=E.isCompressedTexture?E.mipmaps[X]:E.image;J!==null?(Ae=J.max.x-J.min.x,Ue=J.max.y-J.min.y,He=J.isBox3?J.max.z-J.min.z:1,Ve=J.min.x,je=J.min.y,Je=J.isBox3?J.min.z:0):(Ae=Et.width,Ue=Et.height,He=Et.depth||1,Ve=0,je=0,Je=0),ee!==null?(Ge=ee.x,at=ee.y,St=ee.z):(Ge=0,at=0,St=0);const nn=ke.convert(V.format),lt=ke.convert(V.type);let We;V.isData3DTexture?(b.setTexture3D(V,0),We=R.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(b.setTexture2DArray(V,0),We=R.TEXTURE_2D_ARRAY):(b.setTexture2D(V,0),We=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,V.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,V.unpackAlignment);const $n=R.getParameter(R.UNPACK_ROW_LENGTH),ht=R.getParameter(R.UNPACK_IMAGE_HEIGHT),bn=R.getParameter(R.UNPACK_SKIP_PIXELS),vs=R.getParameter(R.UNPACK_SKIP_ROWS),ln=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Et.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Et.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Ve),R.pixelStorei(R.UNPACK_SKIP_ROWS,je),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Je);const Qs=E.isDataArrayTexture||E.isData3DTexture,Tt=V.isDataArrayTexture||V.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const Dn=se.get(E),er=se.get(V),pn=se.get(Dn.__renderTarget),li=se.get(er.__renderTarget);Q.bindFramebuffer(R.READ_FRAMEBUFFER,pn.__webglFramebuffer),Q.bindFramebuffer(R.DRAW_FRAMEBUFFER,li.__webglFramebuffer);for(let hi=0;hi<He;hi++)Qs&&R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,se.get(E).__webglTexture,X,Je+hi),E.isDepthTexture?(Tt&&R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,se.get(V).__webglTexture,X,St+hi),R.blitFramebuffer(Ve,je,Ae,Ue,Ge,at,Ae,Ue,R.DEPTH_BUFFER_BIT,R.NEAREST)):Tt?R.copyTexSubImage3D(We,X,Ge,at,St+hi,Ve,je,Ae,Ue):R.copyTexSubImage2D(We,X,Ge,at,St+hi,Ve,je,Ae,Ue);Q.bindFramebuffer(R.READ_FRAMEBUFFER,null),Q.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Tt?E.isDataTexture||E.isData3DTexture?R.texSubImage3D(We,X,Ge,at,St,Ae,Ue,He,nn,lt,Et.data):V.isCompressedArrayTexture?R.compressedTexSubImage3D(We,X,Ge,at,St,Ae,Ue,He,nn,Et.data):R.texSubImage3D(We,X,Ge,at,St,Ae,Ue,He,nn,lt,Et):E.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,X,Ge,at,Ae,Ue,nn,lt,Et.data):E.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,X,Ge,at,Et.width,Et.height,nn,Et.data):R.texSubImage2D(R.TEXTURE_2D,X,Ge,at,Ae,Ue,nn,lt,Et);R.pixelStorei(R.UNPACK_ROW_LENGTH,$n),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,ht),R.pixelStorei(R.UNPACK_SKIP_PIXELS,bn),R.pixelStorei(R.UNPACK_SKIP_ROWS,vs),R.pixelStorei(R.UNPACK_SKIP_IMAGES,ln),X===0&&V.generateMipmaps&&R.generateMipmap(We),Q.unbindTexture()},this.copyTextureToTexture3D=function(E,V,J=null,ee=null,X=0){return E.isTexture!==!0&&(Ss("WebGLRenderer: copyTextureToTexture3D function signature has changed."),J=arguments[0]||null,ee=arguments[1]||null,E=arguments[2],V=arguments[3],X=arguments[4]||0),Ss('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,V,J,ee,X)},this.initRenderTarget=function(E){se.get(E).__webglFramebuffer===void 0&&b.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?b.setTextureCube(E,0):E.isData3DTexture?b.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?b.setTexture2DArray(E,0):b.setTexture2D(E,0),Q.unbindTexture()},this.resetState=function(){T=0,C=0,P=null,Q.reset(),Oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}}class Pa{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ye(e),this.near=t,this.far=n}clone(){return new Pa(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Ul extends vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class y0{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Zo,this.updateRanges=[],this.version=0,this.uuid=En()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=En()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=En()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Qt=new A;class Ur{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=_n(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ut(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=_n(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=_n(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=_n(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=_n(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),s=ut(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),s=ut(s,this.array),r=ut(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new on(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ur(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Nl extends bi{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let hs;const Ps=new A,us=new A,ds=new A,ps=new me,Ls=new me,Fl=new nt,Nr=new A,Is=new A,Fr=new A,Ol=new me,La=new me,zl=new me;class b0 extends vt{constructor(e=new Nl){if(super(),this.isSprite=!0,this.type="Sprite",hs===void 0){hs=new Ft;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new y0(t,5);hs.setIndex([0,1,2,0,2,3]),hs.setAttribute("position",new Ur(n,3,0,!1)),hs.setAttribute("uv",new Ur(n,2,3,!1))}this.geometry=hs,this.material=e,this.center=new me(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),us.setFromMatrixScale(this.matrixWorld),Fl.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ds.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&us.multiplyScalar(-ds.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Or(Nr.set(-.5,-.5,0),ds,o,us,s,r),Or(Is.set(.5,-.5,0),ds,o,us,s,r),Or(Fr.set(.5,.5,0),ds,o,us,s,r),Ol.set(0,0),La.set(1,0),zl.set(1,1);let a=e.ray.intersectTriangle(Nr,Is,Fr,!1,Ps);if(a===null&&(Or(Is.set(-.5,.5,0),ds,o,us,s,r),La.set(0,1),a=e.ray.intersectTriangle(Nr,Fr,Is,!1,Ps),a===null))return;const c=e.ray.origin.distanceTo(Ps);c<e.near||c>e.far||t.push({distance:c,point:Ps.clone(),uv:un.getInterpolation(Ps,Nr,Is,Fr,Ol,La,zl,new me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Or(i,e,t,n,s,r){ps.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Ls.x=r*ps.x-s*ps.y,Ls.y=s*ps.x+r*ps.y):Ls.copy(ps),i.copy(e),i.x+=Ls.x,i.y+=Ls.y,i.applyMatrix4(Fl)}class M0 extends qt{constructor(e=null,t=1,n=1,s,r,o,a,c,l=sn,h=sn,u,p){super(null,o,a,c,l,h,s,r,u,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class kl extends on{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const fs=new nt,Bl=new nt,zr=[],Hl=new vi,S0=new nt,Ds=new ae,Us=new Ki;class w0 extends ae{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new kl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,S0)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new vi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fs),Hl.copy(e.boundingBox).applyMatrix4(fs),this.boundingBox.union(Hl)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ki),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fs),Us.copy(e.boundingSphere).applyMatrix4(fs),this.boundingSphere.union(Us)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Ds.geometry=this.geometry,Ds.material=this.material,Ds.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Us.copy(this.boundingSphere),Us.applyMatrix4(n),e.ray.intersectsSphere(Us)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,fs),Bl.multiplyMatrices(n,fs),Ds.matrixWorld=Bl,Ds.raycast(e,zr);for(let o=0,a=zr.length;o<a;o++){const c=zr[o];c.instanceId=r,c.object=this,t.push(c)}zr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new kl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new M0(new Float32Array(s*this.count),s,this.count,yo,wn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Vl extends bi{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Gl=new nt,Ia=new gr,kr=new Ki,Br=new A;class E0 extends vt{constructor(e=new Ft,t=new Vl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),kr.copy(n.boundingSphere),kr.applyMatrix4(s),kr.radius+=r,e.ray.intersectsSphere(kr)===!1)return;Gl.copy(s).invert(),Ia.copy(e.ray).applyMatrix4(Gl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){const p=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=p,_=f;g<_;g++){const m=l.getX(g);Br.fromBufferAttribute(u,m),Wl(Br,m,c,s,e,t,this)}}else{const p=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=p,_=f;g<_;g++)Br.fromBufferAttribute(u,g),Wl(Br,g,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Wl(i,e,t,n,s,r,o){const a=Ia.distanceSqToPoint(i);if(a<t){const c=new A;Ia.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Ns extends qt{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Cn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const h=n[s],p=n[s+1]-h,f=(o-h)/p;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new me:new A);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new A,s=[],r=[],o=[],a=new A,c=new nt;for(let f=0;f<=e;f++){const g=f/e;s[f]=this.getTangentAt(g,new A)}r[0]=new A,o[0]=new A;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),p<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Ut(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Ut(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Da extends Cn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new me){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=c-this.aX,f=l-this.aY;c=p*h-f*u+this.aX,l=p*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class T0 extends Da{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Ua(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let p=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;p*=h,f*=h,s(o,a,p,f)},calc:function(r){const o=r*r,a=o*r;return i+e*r+t*o+n*a}}}const Hr=new A,Na=new Ua,Fa=new Ua,Oa=new Ua;class Ci extends Cn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new A){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Hr.subVectors(s[0],s[1]).add(s[0]),l=Hr);const u=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Hr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Hr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(p),f),m=Math.pow(p.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Na.initNonuniformCatmullRom(l.x,u.x,p.x,h.x,g,_,m),Fa.initNonuniformCatmullRom(l.y,u.y,p.y,h.y,g,_,m),Oa.initNonuniformCatmullRom(l.z,u.z,p.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Na.initCatmullRom(l.x,u.x,p.x,h.x,this.tension),Fa.initCatmullRom(l.y,u.y,p.y,h.y,this.tension),Oa.initCatmullRom(l.z,u.z,p.z,h.z,this.tension));return n.set(Na.calc(c),Fa.calc(c),Oa.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new A().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Xl(i,e,t,n,s){const r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function A0(i,e){const t=1-i;return t*t*e}function C0(i,e){return 2*(1-i)*i*e}function R0(i,e){return i*i*e}function Fs(i,e,t,n){return A0(i,e)+C0(i,t)+R0(i,n)}function P0(i,e){const t=1-i;return t*t*t*e}function L0(i,e){const t=1-i;return 3*t*t*i*e}function I0(i,e){return 3*(1-i)*i*i*e}function D0(i,e){return i*i*i*e}function Os(i,e,t,n,s){return P0(i,e)+L0(i,t)+I0(i,n)+D0(i,s)}class ql extends Cn{constructor(e=new me,t=new me,n=new me,s=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new me){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Os(e,s.x,r.x,o.x,a.x),Os(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class U0 extends Cn{constructor(e=new A,t=new A,n=new A,s=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new A){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Os(e,s.x,r.x,o.x,a.x),Os(e,s.y,r.y,o.y,a.y),Os(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Yl extends Cn{constructor(e=new me,t=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new me){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class N0 extends Cn{constructor(e=new A,t=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new A){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new A){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class $l extends Cn{constructor(e=new me,t=new me,n=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new me){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Fs(e,s.x,r.x,o.x),Fs(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class jl extends Cn{constructor(e=new A,t=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new A){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Fs(e,s.x,r.x,o.x),Fs(e,s.y,r.y,o.y),Fs(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Zl extends Cn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new me){const n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Xl(a,c.x,l.x,h.x,u.x),Xl(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new me().fromArray(s))}return this}}var Vr=Object.freeze({__proto__:null,ArcCurve:T0,CatmullRomCurve3:Ci,CubicBezierCurve:ql,CubicBezierCurve3:U0,EllipseCurve:Da,LineCurve:Yl,LineCurve3:N0,QuadraticBezierCurve:$l,QuadraticBezierCurve3:jl,SplineCurve:Zl});class F0 extends Cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Vr[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new Vr[s.type]().fromJSON(s))}return this}}class za extends F0{constructor(e){super(),this.type="Path",this.currentPoint=new me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Yl(this.currentPoint.clone(),new me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new $l(this.currentPoint.clone(),new me(e,t),new me(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){const a=new ql(this.currentPoint.clone(),new me(e,t),new me(n,s),new me(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Zl(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){const l=new Da(e,t,n,s,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Ri extends Ft{constructor(e=[new me(0,-.5),new me(.5,0),new me(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Ut(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/t,u=new A,p=new me,f=new A,g=new A,_=new A;let m=0,d=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:m=e[S+1].x-e[S].x,d=e[S+1].y-e[S].y,f.x=d*1,f.y=-m,f.z=d*0,_.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(_.x,_.y,_.z);break;default:m=e[S+1].x-e[S].x,d=e[S+1].y-e[S].y,f.x=d*1,f.y=-m,f.z=d*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),c.push(f.x,f.y,f.z),_.copy(g)}for(let S=0;S<=t;S++){const y=n+S*h*s,x=Math.sin(y),D=Math.cos(y);for(let T=0;T<=e.length-1;T++){u.x=e[T].x*x,u.y=e[T].y,u.z=e[T].x*D,o.push(u.x,u.y,u.z),p.x=S/t,p.y=T/(e.length-1),a.push(p.x,p.y);const C=c[3*T+0]*x,P=c[3*T+1],w=c[3*T+0]*D;l.push(C,P,w)}}for(let S=0;S<t;S++)for(let y=0;y<e.length-1;y++){const x=y+S*e.length,D=x,T=x+e.length,C=x+e.length+1,P=x+1;r.push(D,T,P),r.push(C,P,T)}this.setIndex(r),this.setAttribute("position",new rt(o,3)),this.setAttribute("uv",new rt(a,2)),this.setAttribute("normal",new rt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ri(e.points,e.segments,e.phiStart,e.phiLength)}}class Gr extends Ri{constructor(e=1,t=1,n=4,s=8){const r=new za;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new Gr(e.radius,e.length,e.capSegments,e.radialSegments)}}class ka extends Ft{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],c=[],l=new A,h=new me;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,p=3;u<=t;u++,p+=3){const f=n+u/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[p]/e+1)/2,h.y=(o[p+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new rt(o,3)),this.setAttribute("normal",new rt(a,3)),this.setAttribute("uv",new rt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ka(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class At extends Ft{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],p=[],f=[];let g=0;const _=[],m=n/2;let d=0;S(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new rt(u,3)),this.setAttribute("normal",new rt(p,3)),this.setAttribute("uv",new rt(f,2));function S(){const x=new A,D=new A;let T=0;const C=(t-e)/n;for(let P=0;P<=r;P++){const w=[],M=P/r,L=M*(t-e)+e;for(let k=0;k<=s;k++){const B=k/s,U=B*c+a,G=Math.sin(U),N=Math.cos(U);D.x=L*G,D.y=-M*n+m,D.z=L*N,u.push(D.x,D.y,D.z),x.set(G,C,N).normalize(),p.push(x.x,x.y,x.z),f.push(B,1-M),w.push(g++)}_.push(w)}for(let P=0;P<s;P++)for(let w=0;w<r;w++){const M=_[w][P],L=_[w+1][P],k=_[w+1][P+1],B=_[w][P+1];(e>0||w!==0)&&(h.push(M,L,B),T+=3),(t>0||w!==r-1)&&(h.push(L,k,B),T+=3)}l.addGroup(d,T,0),d+=T}function y(x){const D=g,T=new me,C=new A;let P=0;const w=x===!0?e:t,M=x===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,m*M,0),p.push(0,M,0),f.push(.5,.5),g++;const L=g;for(let k=0;k<=s;k++){const U=k/s*c+a,G=Math.cos(U),N=Math.sin(U);C.x=w*N,C.y=m*M,C.z=w*G,u.push(C.x,C.y,C.z),p.push(0,M,0),T.x=G*.5+.5,T.y=N*.5*M+.5,f.push(T.x,T.y),g++}for(let k=0;k<s;k++){const B=D+k,U=L+k;x===!0?h.push(U,U+1,B):h.push(U+1,U,B),P+=3}l.addGroup(d,P,x===!0?1:2),d+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new At(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class zs extends At{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new zs(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ba extends Ft{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new rt(r,3)),this.setAttribute("normal",new rt(r.slice(),3)),this.setAttribute("uv",new rt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){const y=new A,x=new A,D=new A;for(let T=0;T<t.length;T+=3)f(t[T+0],y),f(t[T+1],x),f(t[T+2],D),c(y,x,D,S)}function c(S,y,x,D){const T=D+1,C=[];for(let P=0;P<=T;P++){C[P]=[];const w=S.clone().lerp(x,P/T),M=y.clone().lerp(x,P/T),L=T-P;for(let k=0;k<=L;k++)k===0&&P===T?C[P][k]=w:C[P][k]=w.clone().lerp(M,k/L)}for(let P=0;P<T;P++)for(let w=0;w<2*(T-P)-1;w++){const M=Math.floor(w/2);w%2===0?(p(C[P][M+1]),p(C[P+1][M]),p(C[P][M])):(p(C[P][M+1]),p(C[P+1][M+1]),p(C[P+1][M]))}}function l(S){const y=new A;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(S),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function h(){const S=new A;for(let y=0;y<r.length;y+=3){S.x=r[y+0],S.y=r[y+1],S.z=r[y+2];const x=m(S)/2/Math.PI+.5,D=d(S)/Math.PI+.5;o.push(x,1-D)}g(),u()}function u(){for(let S=0;S<o.length;S+=6){const y=o[S+0],x=o[S+2],D=o[S+4],T=Math.max(y,x,D),C=Math.min(y,x,D);T>.9&&C<.1&&(y<.2&&(o[S+0]+=1),x<.2&&(o[S+2]+=1),D<.2&&(o[S+4]+=1))}}function p(S){r.push(S.x,S.y,S.z)}function f(S,y){const x=S*3;y.x=e[x+0],y.y=e[x+1],y.z=e[x+2]}function g(){const S=new A,y=new A,x=new A,D=new A,T=new me,C=new me,P=new me;for(let w=0,M=0;w<r.length;w+=9,M+=6){S.set(r[w+0],r[w+1],r[w+2]),y.set(r[w+3],r[w+4],r[w+5]),x.set(r[w+6],r[w+7],r[w+8]),T.set(o[M+0],o[M+1]),C.set(o[M+2],o[M+3]),P.set(o[M+4],o[M+5]),D.copy(S).add(y).add(x).divideScalar(3);const L=m(D);_(T,M+0,S,L),_(C,M+2,y,L),_(P,M+4,x,L)}}function _(S,y,x,D){D<0&&S.x===1&&(o[y]=S.x-1),x.x===0&&x.z===0&&(o[y]=D/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function d(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ba(e.vertices,e.indices,e.radius,e.details)}}class Rn extends za{constructor(e){super(e),this.uuid=En(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new za().fromJSON(s))}return this}}const O0={triangulate:function(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=Kl(i,0,s,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,p,f;if(n&&(r=V0(i,e,r,t)),i.length>80*t){a=l=i[0],c=h=i[1];for(let g=t;g<s;g+=t)u=i[g],p=i[g+1],u<a&&(a=u),p<c&&(c=p),u>l&&(l=u),p>h&&(h=p);f=Math.max(l-a,h-c),f=f!==0?32767/f:0}return ks(r,o,t,a,c,f,0),o}};function Kl(i,e,t,n,s){let r,o;if(s===Q0(i,e,t,n)>0)for(r=e;r<t;r+=n)o=eh(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=eh(r,i[r],i[r+1],o);return o&&Wr(o,o.next)&&(Hs(o),o=o.next),o}function Pi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Wr(t,t.next)||It(t.prev,t,t.next)===0)){if(Hs(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ks(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Y0(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?k0(i,n,s,r):z0(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),Hs(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=B0(Pi(i),e,t),ks(i,e,t,n,s,r,2)):o===2&&H0(i,e,t,n,s,r):ks(Pi(i),e,t,n,s,r,1);break}}}function z0(i){const e=i.prev,t=i,n=i.next;if(It(e,t,n)>=0)return!1;const s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,p=s>r?s>o?s:o:r>o?r:o,f=a>c?a>l?a:l:c>l?c:l;let g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=p&&g.y>=u&&g.y<=f&&ms(s,a,r,c,o,l,g.x,g.y)&&It(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function k0(i,e,t,n){const s=i.prev,r=i,o=i.next;if(It(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,p=o.y,f=a<c?a<l?a:l:c<l?c:l,g=h<u?h<p?h:p:u<p?u:p,_=a>c?a>l?a:l:c>l?c:l,m=h>u?h>p?h:p:u>p?u:p,d=Ha(f,g,e,t,n),S=Ha(_,m,e,t,n);let y=i.prevZ,x=i.nextZ;for(;y&&y.z>=d&&x&&x.z<=S;){if(y.x>=f&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&ms(a,h,c,u,l,p,y.x,y.y)&&It(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&ms(a,h,c,u,l,p,x.x,x.y)&&It(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=d;){if(y.x>=f&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&ms(a,h,c,u,l,p,y.x,y.y)&&It(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=S;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&ms(a,h,c,u,l,p,x.x,x.y)&&It(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function B0(i,e,t){let n=i;do{const s=n.prev,r=n.next.next;!Wr(s,r)&&Jl(s,n,n.next,r)&&Bs(s,r)&&Bs(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Hs(n),Hs(n.next),n=i=r),n=n.next}while(n!==i);return Pi(n)}function H0(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Z0(o,a)){let c=Ql(o,a);o=Pi(o,o.next),c=Pi(c,c.next),ks(o,e,t,n,s,r,0),ks(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function V0(i,e,t,n){const s=[];let r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=Kl(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(j0(l));for(s.sort(G0),r=0;r<s.length;r++)t=W0(s[r],t);return t}function G0(i,e){return i.x-e.x}function W0(i,e){const t=X0(i,e);if(!t)return e;const n=Ql(t,i);return Pi(n,n.next),Pi(t,t.next)}function X0(i,e){let t=e,n=-1/0,s;const r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const p=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=r&&p>n&&(n=p,s=t.x<t.next.x?t:t.next,p===r))return s}t=t.next}while(t!==e);if(!s)return null;const a=s,c=s.x,l=s.y;let h=1/0,u;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&ms(o<l?r:n,o,c,l,o<l?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),Bs(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&q0(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function q0(i,e){return It(i.prev,i,e.prev)<0&&It(e.next,i,i.next)<0}function Y0(i,e,t,n){let s=i;do s.z===0&&(s.z=Ha(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,$0(s)}function $0(i){let e,t,n,s,r,o,a,c,l=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,l*=2}while(o>1);return i}function Ha(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function j0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ms(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Z0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!K0(i,e)&&(Bs(i,e)&&Bs(e,i)&&J0(i,e)&&(It(i.prev,i,e.prev)||It(i,e.prev,e))||Wr(i,e)&&It(i.prev,i,i.next)>0&&It(e.prev,e,e.next)>0)}function It(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Wr(i,e){return i.x===e.x&&i.y===e.y}function Jl(i,e,t,n){const s=qr(It(i,e,t)),r=qr(It(i,e,n)),o=qr(It(t,n,i)),a=qr(It(t,n,e));return!!(s!==r&&o!==a||s===0&&Xr(i,t,e)||r===0&&Xr(i,n,e)||o===0&&Xr(t,i,n)||a===0&&Xr(t,e,n))}function Xr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function qr(i){return i>0?1:i<0?-1:0}function K0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Jl(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Bs(i,e){return It(i.prev,i,i.next)<0?It(i,e,i.next)>=0&&It(i,i.prev,e)>=0:It(i,e,i.prev)<0||It(i,i.next,e)<0}function J0(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Ql(i,e){const t=new Va(i.i,i.x,i.y),n=new Va(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function eh(i,e,t,n){const s=new Va(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Hs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Va(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Q0(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class oi{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return oi.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];th(e),nh(n,e);let o=e.length;t.forEach(th);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,nh(n,t[c]);const a=O0.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function th(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function nh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class ai extends Ft{constructor(e=new Rn([new me(.5,.5),new me(-.5,.5),new me(-.5,-.5),new me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){const l=e[a];o(l)}this.setAttribute("position",new rt(s,3)),this.setAttribute("uv",new rt(r,2)),this.computeVertexNormals();function o(a){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const d=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:eg;let y,x=!1,D,T,C,P;d&&(y=d.getSpacedPoints(h),x=!0,p=!1,D=d.computeFrenetFrames(h,!1),T=new A,C=new A,P=new A),p||(m=0,f=0,g=0,_=0);const w=a.extractPoints(l);let M=w.shape;const L=w.holes;if(!oi.isClockWise(M)){M=M.reverse();for(let ue=0,ge=L.length;ue<ge;ue++){const R=L[ue];oi.isClockWise(R)&&(L[ue]=R.reverse())}}const B=oi.triangulateShape(M,L),U=M;for(let ue=0,ge=L.length;ue<ge;ue++){const R=L[ue];M=M.concat(R)}function G(ue,ge,R){return ge||console.error("THREE.ExtrudeGeometry: vec does not exist"),ue.clone().addScaledVector(ge,R)}const N=M.length,j=B.length;function H(ue,ge,R){let Fe,be,K;const Q=ue.x-ge.x,Me=ue.y-ge.y,se=R.x-ue.x,b=R.y-ue.y,v=Q*Q+Me*Me,O=Q*b-Me*se;if(Math.abs(O)>Number.EPSILON){const q=Math.sqrt(v),Y=Math.sqrt(se*se+b*b),Z=ge.x-Me/q,xe=ge.y+Q/q,pe=R.x-b/Y,le=R.y+se/Y,we=((pe-Z)*b-(le-xe)*se)/(Q*b-Me*se);Fe=Z+Q*we-ue.x,be=xe+Me*we-ue.y;const ie=Fe*Fe+be*be;if(ie<=2)return new me(Fe,be);K=Math.sqrt(ie/2)}else{let q=!1;Q>Number.EPSILON?se>Number.EPSILON&&(q=!0):Q<-Number.EPSILON?se<-Number.EPSILON&&(q=!0):Math.sign(Me)===Math.sign(b)&&(q=!0),q?(Fe=-Me,be=Q,K=Math.sqrt(v)):(Fe=Q,be=Me,K=Math.sqrt(v/2))}return new me(Fe/K,be/K)}const ne=[];for(let ue=0,ge=U.length,R=ge-1,Fe=ue+1;ue<ge;ue++,R++,Fe++)R===ge&&(R=0),Fe===ge&&(Fe=0),ne[ue]=H(U[ue],U[R],U[Fe]);const F=[];let $,ce=ne.concat();for(let ue=0,ge=L.length;ue<ge;ue++){const R=L[ue];$=[];for(let Fe=0,be=R.length,K=be-1,Q=Fe+1;Fe<be;Fe++,K++,Q++)K===be&&(K=0),Q===be&&(Q=0),$[Fe]=H(R[Fe],R[K],R[Q]);F.push($),ce=ce.concat($)}for(let ue=0;ue<m;ue++){const ge=ue/m,R=f*Math.cos(ge*Math.PI/2),Fe=g*Math.sin(ge*Math.PI/2)+_;for(let be=0,K=U.length;be<K;be++){const Q=G(U[be],ne[be],Fe);re(Q.x,Q.y,-R)}for(let be=0,K=L.length;be<K;be++){const Q=L[be];$=F[be];for(let Me=0,se=Q.length;Me<se;Me++){const b=G(Q[Me],$[Me],Fe);re(b.x,b.y,-R)}}}const oe=g+_;for(let ue=0;ue<N;ue++){const ge=p?G(M[ue],ce[ue],oe):M[ue];x?(C.copy(D.normals[0]).multiplyScalar(ge.x),T.copy(D.binormals[0]).multiplyScalar(ge.y),P.copy(y[0]).add(C).add(T),re(P.x,P.y,P.z)):re(ge.x,ge.y,0)}for(let ue=1;ue<=h;ue++)for(let ge=0;ge<N;ge++){const R=p?G(M[ge],ce[ge],oe):M[ge];x?(C.copy(D.normals[ue]).multiplyScalar(R.x),T.copy(D.binormals[ue]).multiplyScalar(R.y),P.copy(y[ue]).add(C).add(T),re(P.x,P.y,P.z)):re(R.x,R.y,u/h*ue)}for(let ue=m-1;ue>=0;ue--){const ge=ue/m,R=f*Math.cos(ge*Math.PI/2),Fe=g*Math.sin(ge*Math.PI/2)+_;for(let be=0,K=U.length;be<K;be++){const Q=G(U[be],ne[be],Fe);re(Q.x,Q.y,u+R)}for(let be=0,K=L.length;be<K;be++){const Q=L[be];$=F[be];for(let Me=0,se=Q.length;Me<se;Me++){const b=G(Q[Me],$[Me],Fe);x?re(b.x,b.y+y[h-1].y,y[h-1].x+R):re(b.x,b.y,u+R)}}}I(),W();function I(){const ue=s.length/3;if(p){let ge=0,R=N*ge;for(let Fe=0;Fe<j;Fe++){const be=B[Fe];Ce(be[2]+R,be[1]+R,be[0]+R)}ge=h+m*2,R=N*ge;for(let Fe=0;Fe<j;Fe++){const be=B[Fe];Ce(be[0]+R,be[1]+R,be[2]+R)}}else{for(let ge=0;ge<j;ge++){const R=B[ge];Ce(R[2],R[1],R[0])}for(let ge=0;ge<j;ge++){const R=B[ge];Ce(R[0]+N*h,R[1]+N*h,R[2]+N*h)}}n.addGroup(ue,s.length/3-ue,0)}function W(){const ue=s.length/3;let ge=0;he(U,ge),ge+=U.length;for(let R=0,Fe=L.length;R<Fe;R++){const be=L[R];he(be,ge),ge+=be.length}n.addGroup(ue,s.length/3-ue,1)}function he(ue,ge){let R=ue.length;for(;--R>=0;){const Fe=R;let be=R-1;be<0&&(be=ue.length-1);for(let K=0,Q=h+m*2;K<Q;K++){const Me=N*K,se=N*(K+1),b=ge+Fe+Me,v=ge+be+Me,O=ge+be+se,q=ge+Fe+se;Ee(b,v,O,q)}}}function re(ue,ge,R){c.push(ue),c.push(ge),c.push(R)}function Ce(ue,ge,R){Ie(ue),Ie(ge),Ie(R);const Fe=s.length/3,be=S.generateTopUV(n,s,Fe-3,Fe-2,Fe-1);Xe(be[0]),Xe(be[1]),Xe(be[2])}function Ee(ue,ge,R,Fe){Ie(ue),Ie(ge),Ie(Fe),Ie(ge),Ie(R),Ie(Fe);const be=s.length/3,K=S.generateSideWallUV(n,s,be-6,be-3,be-2,be-1);Xe(K[0]),Xe(K[1]),Xe(K[3]),Xe(K[1]),Xe(K[2]),Xe(K[3])}function Ie(ue){s.push(c[ue*3+0]),s.push(c[ue*3+1]),s.push(c[ue*3+2])}function Xe(ue){r.push(ue.x),r.push(ue.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return tg(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Vr[s.type]().fromJSON(s)),new ai(n,e.options)}}const eg={generateTopUV:function(i,e,t,n,s){const r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new me(r,o),new me(a,c),new me(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){const o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],p=e[s*3],f=e[s*3+1],g=e[s*3+2],_=e[r*3],m=e[r*3+1],d=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new me(o,1-c),new me(l,1-u),new me(p,1-g),new me(_,1-d)]:[new me(a,1-c),new me(h,1-u),new me(f,1-g),new me(m,1-d)]}};function tg(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Ga extends Ba{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ga(e.radius,e.detail)}}class Wa extends Ft{constructor(e=new Rn([new me(0,.5),new me(-.5,-.5),new me(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],s=[],r=[],o=[];let a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new rt(s,3)),this.setAttribute("normal",new rt(r,3)),this.setAttribute("uv",new rt(o,2));function l(h){const u=s.length/3,p=h.extractPoints(t);let f=p.shape;const g=p.holes;oi.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,d=g.length;m<d;m++){const S=g[m];oi.isClockWise(S)===!0&&(g[m]=S.reverse())}const _=oi.triangulateShape(f,g);for(let m=0,d=g.length;m<d;m++){const S=g[m];f=f.concat(S)}for(let m=0,d=f.length;m<d;m++){const S=f[m];s.push(S.x,S.y,0),r.push(0,0,1),o.push(S.x,S.y)}for(let m=0,d=_.length;m<d;m++){const S=_[m],y=S[0]+u,x=S[1]+u,D=S[2]+u;n.push(y,x,D),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return ng(t,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const o=t[e.shapes[s]];n.push(o)}return new Wa(n,e.curveSegments)}}function ng(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}class jt extends Ft{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new A,p=new A,f=[],g=[],_=[],m=[];for(let d=0;d<=n;d++){const S=[],y=d/n;let x=0;d===0&&o===0?x=.5/t:d===n&&c===Math.PI&&(x=-.5/t);for(let D=0;D<=t;D++){const T=D/t;u.x=-e*Math.cos(s+T*r)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(s+T*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),p.copy(u).normalize(),_.push(p.x,p.y,p.z),m.push(T+x,1-y),S.push(l++)}h.push(S)}for(let d=0;d<n;d++)for(let S=0;S<t;S++){const y=h[d][S+1],x=h[d][S],D=h[d+1][S],T=h[d+1][S+1];(d!==0||o>0)&&f.push(y,x,T),(d!==n-1||c<Math.PI)&&f.push(x,D,T)}this.setIndex(f),this.setAttribute("position",new rt(g,3)),this.setAttribute("normal",new rt(_,3)),this.setAttribute("uv",new rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Li extends Ft{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new A,u=new A,p=new A;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const _=g/s*r,m=f/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(_),u.y=(e+t*Math.cos(m))*Math.sin(_),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),p.subVectors(u,h).normalize(),c.push(p.x,p.y,p.z),l.push(g/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const _=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,d=(s+1)*(f-1)+g,S=(s+1)*f+g;o.push(_,m,S),o.push(m,d,S)}this.setIndex(o),this.setAttribute("position",new rt(a,3)),this.setAttribute("normal",new rt(c,3)),this.setAttribute("uv",new rt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Li(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Vs extends Ft{constructor(e=new jl(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new A,c=new A,l=new me;let h=new A;const u=[],p=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new rt(u,3)),this.setAttribute("normal",new rt(p,3)),this.setAttribute("uv",new rt(f,2));function _(){for(let y=0;y<t;y++)m(y);m(r===!1?t:0),S(),d()}function m(y){h=e.getPointAt(y/t,h);const x=o.normals[y],D=o.binormals[y];for(let T=0;T<=s;T++){const C=T/s*Math.PI*2,P=Math.sin(C),w=-Math.cos(C);c.x=w*x.x+P*D.x,c.y=w*x.y+P*D.y,c.z=w*x.z+P*D.z,c.normalize(),p.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function d(){for(let y=1;y<=t;y++)for(let x=1;x<=s;x++){const D=(s+1)*(y-1)+(x-1),T=(s+1)*y+(x-1),C=(s+1)*y+x,P=(s+1)*(y-1)+x;g.push(D,T,P),g.push(T,C,P)}}function S(){for(let y=0;y<=t;y++)for(let x=0;x<=s;x++)l.x=y/t,l.y=x/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Vs(new Vr[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class $e extends bi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mc,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ct extends $e{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new me(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ut(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ye(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ye(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ye(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Yr extends vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class ig extends Yr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Xa=new nt,ih=new A,sh=new A;class qa{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.map=null,this.mapPass=null,this.matrix=new nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xa,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;ih.setFromMatrixPosition(e.matrixWorld),t.position.copy(ih),sh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(sh),t.updateMatrixWorld(),Xa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Xa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class sg extends qa{constructor(){super(new en(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=Xi*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class rg extends Yr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new sg}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const rh=new nt,Gs=new A,Ya=new A;class og extends qa{constructor(){super(new en(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new me(4,2),this._viewportCount=6,this._viewports=[new gt(2,1,1,1),new gt(0,1,1,1),new gt(3,1,1,1),new gt(1,1,1,1),new gt(3,0,1,1),new gt(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Gs.setFromMatrixPosition(e.matrixWorld),n.position.copy(Gs),Ya.copy(n.position),Ya.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ya),n.updateMatrixWorld(),s.makeTranslation(-Gs.x,-Gs.y,-Gs.z),rh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rh)}}class oh extends Yr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new og}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class ag extends qa{constructor(){super(new sl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class cg extends Yr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.shadow=new ag}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const ah=new nt;class lg{constructor(e,t,n=0,s=1/0){this.ray=new gr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new oa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ah.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ah),this}intersectObject(e,t=!0,n=[]){return $a(e,this,n,t),n.sort(ch),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)$a(e[s],this,n,t);return n.sort(ch),n}}function ch(i,e){return i.distance-e.distance}function $a(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)$a(r[o],e,t,!0)}}class lh{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ut(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class hg extends gi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:to}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=to);const hh={type:"change"},ja={type:"start"},uh={type:"end"},$r=new gr,dh=new ri,ug=Math.cos(70*hn.DEG2RAD),kt=new A,tn=2*Math.PI,_t={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Za=1e-6;class dg extends hg{constructor(e,t=null){super(e,t),this.state=_t.NONE,this.enabled=!0,this.target=new A,this.cursor=new A,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ui.ROTATE,MIDDLE:Ui.DOLLY,RIGHT:Ui.PAN},this.touches={ONE:Ni.ROTATE,TWO:Ni.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new A,this._lastQuaternion=new Yt,this._lastTargetPosition=new A,this._quat=new Yt().setFromUnitVectors(e.up,new A(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new lh,this._sphericalDelta=new lh,this._scale=1,this._panOffset=new A,this._rotateStart=new me,this._rotateEnd=new me,this._rotateDelta=new me,this._panStart=new me,this._panEnd=new me,this._panDelta=new me,this._dollyStart=new me,this._dollyEnd=new me,this._dollyDelta=new me,this._dollyDirection=new A,this._mouse=new me,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=fg.bind(this),this._onPointerDown=pg.bind(this),this._onPointerUp=mg.bind(this),this._onContextMenu=Mg.bind(this),this._onMouseWheel=vg.bind(this),this._onKeyDown=xg.bind(this),this._onTouchStart=yg.bind(this),this._onTouchMove=bg.bind(this),this._onMouseDown=gg.bind(this),this._onMouseMove=_g.bind(this),this._interceptControlDown=Sg.bind(this),this._interceptControlUp=wg.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(hh),this.update(),this.state=_t.NONE}update(e=null){const t=this.object.position;kt.copy(t).sub(this.target),kt.applyQuaternion(this._quat),this._spherical.setFromVector3(kt),this.autoRotate&&this.state===_t.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=tn:n>Math.PI&&(n-=tn),s<-Math.PI?s+=tn:s>Math.PI&&(s-=tn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(kt.setFromSpherical(this._spherical),kt.applyQuaternion(this._quatInverse),t.copy(this.target).add(kt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=kt.length();o=this._clampDistance(a*this._scale);const c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){const a=new A(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;const l=new A(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=kt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):($r.origin.copy(this.object.position),$r.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot($r.direction))<ug?this.object.lookAt(this.target):(dh.setFromNormalAndCoplanarPoint(this.object.up,this.target),$r.intersectPlane(dh,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Za||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Za||this._lastTargetPosition.distanceToSquared(this.target)>Za?(this.dispatchEvent(hh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?tn/60*this.autoRotateSpeed*e:tn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){kt.setFromMatrixColumn(t,0),kt.multiplyScalar(-e),this._panOffset.add(kt)}_panUp(e,t){this.screenSpacePanning===!0?kt.setFromMatrixColumn(t,1):(kt.setFromMatrixColumn(t,0),kt.crossVectors(this.object.up,kt)),kt.multiplyScalar(e),this._panOffset.add(kt)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;kt.copy(s).sub(this.target);let r=kt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(tn*this._rotateDelta.x/t.clientHeight),this._rotateUp(tn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(tn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-tn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(tn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-tn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(tn*this._rotateDelta.x/t.clientHeight),this._rotateUp(tn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new me,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function pg(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function fg(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function mg(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(uh),this.state=_t.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function gg(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ui.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=_t.DOLLY;break;case Ui.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=_t.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=_t.ROTATE}break;case Ui.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=_t.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=_t.PAN}break;default:this.state=_t.NONE}this.state!==_t.NONE&&this.dispatchEvent(ja)}function _g(i){switch(this.state){case _t.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case _t.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case _t.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function vg(i){this.enabled===!1||this.enableZoom===!1||this.state!==_t.NONE||(i.preventDefault(),this.dispatchEvent(ja),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(uh))}function xg(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function yg(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ni.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=_t.TOUCH_ROTATE;break;case Ni.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=_t.TOUCH_PAN;break;default:this.state=_t.NONE}break;case 2:switch(this.touches.TWO){case Ni.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=_t.TOUCH_DOLLY_PAN;break;case Ni.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=_t.TOUCH_DOLLY_ROTATE;break;default:this.state=_t.NONE}break;default:this.state=_t.NONE}this.state!==_t.NONE&&this.dispatchEvent(ja)}function bg(i){switch(this._trackPointer(i),this.state){case _t.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case _t.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case _t.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case _t.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=_t.NONE}}function Mg(i){this.enabled!==!1&&i.preventDefault()}function Sg(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function wg(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class Ws extends ae{constructor(){const e=Ws.SkyShader,t=new Wn({name:e.name,uniforms:Jc.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:Kt,depthWrite:!1});super(new xt(1,1,1),t),this.isSky=!0}}Ws.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new A},up:{value:new A(0,1,0)}},vertexShader:`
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

		}`};function jr(i){return i<0?0:i>255?255:Math.round(i)}function cn(i,e,t){return i+(e-i)*t}function Pn(i,e,t){return[cn(i[0],e[0],t),cn(i[1],e[1],t),cn(i[2],e[2],t)]}function ph(i){let e=i>>>0;return()=>{e=e+1831565813>>>0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Dt(i,e){const t=ph(e),n=new Float32Array(i*i);for(let s=0;s<n.length;s++)n[s]=t();return(s,r)=>{const o=(s%1+1)%1*i,a=(r%1+1)%1*i,c=Math.floor(o)%i,l=Math.floor(a)%i,h=(c+1)%i,u=(l+1)%i,p=o-Math.floor(o),f=a-Math.floor(a),g=p*p*(3-2*p),_=f*f*(3-2*f),m=n[l*i+c],d=n[l*i+h],S=n[u*i+c],y=n[u*i+h];return cn(cn(m,d,g),cn(S,y,g),_)}}function fh(i,e,t){let n=0,s=.5,r=0;for(const o of t)n+=o(i,e)*s,r+=s,s*=.5;return r>0?n/r:0}function wt(i,e){const t=document.createElement("canvas");t.width=i,t.height=e;const n=t.getContext("2d");if(!n)throw new Error("2D canvas context unavailable for procedural PBR materials");return{canvas:t,ctx:n}}function Rt(i,e,t,n,s,r=255){i[e]=jr(t),i[e+1]=jr(n),i[e+2]=jr(s),i[e+3]=jr(r)}function Eg(i=4){const e=[],t=[],n=(K,Q={})=>{const Me=new Ns(K);return Me.wrapS=Mn,Me.wrapT=Mn,Me.repeat.set(Q.repeatX??1,Q.repeatY??1),Me.anisotropy=i,Me.colorSpace=Q.srgb?Bt:Fn,Me.needsUpdate=!0,e.push(Me),Me},s=K=>(t.push(K),K),r=K=>{const Q=K.size??512,Me=wt(Q,Q),se=wt(Q,Q),b=wt(Q,Q),v=Me.ctx.createImageData(Q,Q),O=se.ctx.createImageData(Q,Q),q=b.ctx.createImageData(Q,Q),Y=Dt(8,K.seed),Z=Dt(24,K.seed+17),xe=Dt(96,K.seed+53),pe=Dt(160,K.seed+109),le=ph(K.seed+211),we=Array.from({length:K.knotCount},()=>({u:.12+le()*.76,v:.12+le()*.76,radius:.045+le()*.055,strength:.65+le()*.35})),ie={repeatX:K.repeatX??1,repeatY:K.repeatY??1};for(let fe=0;fe<Q;fe++){const Se=fe/Q;for(let Re=0;Re<Q;Re++){const ve=Re/Q,ze=(fe*Q+Re)*4;let ke=(Y(ve,Se)-.5)*K.waviness+(Z(ve*.5,Se*2)-.5)*(K.waviness*.45),Oe=0;for(const De of we){let Be=ve-De.u,pt=(Se-De.v)*2.6;Be>.5&&(Be-=1),Be<-.5&&(Be+=1);const ft=Math.hypot(Be,pt);if(ft<De.radius*2.2){const Lt=Math.max(0,1-ft/(De.radius*2.2));ke+=Math.sin(ft*38)*Lt*.12,ft<De.radius&&(Oe=Math.max(Oe,(1-ft/De.radius)*De.strength))}}const z=(Se+ke)*K.ringFreq*Math.PI*2,ye=.5+.5*Math.sin(z),te=Math.pow(ye,2.4),de=xe(ve*.18,Se*5.2),Le=Math.pow(pe(ve*.35,Se*6),4);let Pe=0,qe=0;if(K.planks>0){const De=Se*K.planks,Be=Math.floor(De),pt=De-Be;qe=Be*37%11*.015-.07,(pt<.018||pt>.982)&&(Pe=1)}const ot=K.sawMarks?Math.sin(ve*190+Z(ve,Se)*2.4)*.06:0,Pt=Math.min(1,Math.max(0,te*.72+de*.28+qe));let et=Pn(K.baseRgb,K.grainRgb,Pt);et=Pn(et,K.poreRgb,Math.min(1,Le*.65+Oe*.85));const Wt=ot*45-Pe*95;Rt(v.data,ze,et[0]+Wt,et[1]+Wt,et[2]+Wt);const Zt=145-te*34-Le*70-Oe*48-Pe*115+ot*55+(de-.5)*18;Rt(O.data,ze,Zt,Zt,Zt);const Te=(K.roughnessMin+(K.roughnessMax-K.roughnessMin)*Math.min(1,Math.max(0,.35*te+.45*Le+.2*de+Pe*.35)))*255;Rt(q.data,ze,Te,Te,Te)}}return Me.ctx.putImageData(v,0,0),se.ctx.putImageData(O,0,0),b.ctx.putImageData(q,0,0),{map:n(Me.canvas,{...ie,srgb:!0}),bumpMap:n(se.canvas,ie),roughnessMap:n(b.canvas,ie)}},o=K=>{const Q=K.size??256,Me=wt(Q,Q),se=wt(Q,Q),b=wt(Q,Q),v=Me.ctx.createImageData(Q,Q),O=se.ctx.createImageData(Q,Q),q=b.ctx.createImageData(Q,Q),Y=Dt(12,K.seed),Z=Dt(36,K.seed+29),xe=Dt(128,K.seed+71),pe={repeatX:K.repeatX??1,repeatY:K.repeatY??1};for(let le=0;le<Q;le++){const we=le/Q;for(let ie=0;ie<Q;ie++){const fe=ie/Q,Se=(le*Q+ie)*4;let Re=.5,ve=128;if(K.mode==="forged"){const z=fh(fe,we,[Y,Z,xe]),ye=z<.36?(.36-z)*2.4:0;Re=z*.6+ye*.4,ve=152-ye*115+(xe(fe,we)-.5)*30}else{const z=xe(fe*.14,we*7.5),ye=Z(fe*.25,we*4);Re=z*.7+ye*.3,ve=128+(z-.5)*(K.mode==="chrome"?16:42)}const ze=Pn(K.baseRgb,K.accentRgb,Math.min(1,Math.max(0,Re)));Rt(v.data,Se,ze[0],ze[1],ze[2]),Rt(O.data,Se,ve,ve,ve);const Oe=cn(K.roughnessMin,K.roughnessMax,Math.min(1,Math.max(0,Re)))*255;Rt(q.data,Se,Oe,Oe,Oe)}}return Me.ctx.putImageData(v,0,0),se.ctx.putImageData(O,0,0),b.ctx.putImageData(q,0,0),{map:n(Me.canvas,{...pe,srgb:!0}),bumpMap:n(se.canvas,pe),roughnessMap:n(b.canvas,pe)}},a=K=>{const Q=K.size??256,Me=wt(Q,Q),se=wt(Q,Q),b=wt(Q,Q),v=Me.ctx.createImageData(Q,Q),O=se.ctx.createImageData(Q,Q),q=b.ctx.createImageData(Q,Q),Y=Dt(20,K.seed),Z=Dt(96,K.seed+37),xe={repeatX:K.repeatX??4,repeatY:K.repeatY??4};for(let pe=0;pe<Q;pe++){const le=pe/Q;for(let we=0;we<Q;we++){const ie=we/Q,fe=(pe*Q+we)*4,Se=K.diagonal?(ie+le)*.7071:ie,Re=K.diagonal?(ie-le+2)*.7071:le,ve=K.strandSize*Math.PI*2,ze=Math.floor(Se*K.strandSize),ke=Math.floor(Re*K.strandSize),Oe=(ze+ke&1)===0,z=Math.abs(Math.sin(Se*ve)),ye=Math.abs(Math.sin(Re*ve)),te=Oe?.55*z+.2*ye:.55*ye+.2*z,de=(Y(ie,le)-.5)*.14+(Z(ie,le)-.5)*.08,Le=Oe?.25:.78,Pe=Pn(K.warpRgb,K.weftRgb,Math.min(1,Math.max(0,Le+de))),qe=.72+te*.42;Rt(v.data,fe,Pe[0]*qe,Pe[1]*qe,Pe[2]*qe);const ot=72+te*165+de*60;Rt(O.data,fe,ot,ot,ot);const Pt=cn(K.roughnessMax,K.roughnessMin,te)*255;Rt(q.data,fe,Pt,Pt,Pt)}}return Me.ctx.putImageData(v,0,0),se.ctx.putImageData(O,0,0),b.ctx.putImageData(q,0,0),{map:n(Me.canvas,{...xe,srgb:!0}),bumpMap:n(se.canvas,xe),roughnessMap:n(b.canvas,xe)}},c=K=>{const Me=wt(256,256),se=wt(256,256),b=wt(256,256),v=Me.ctx.createImageData(256,256),O=se.ctx.createImageData(256,256),q=b.ctx.createImageData(256,256),Y=Dt(64,K);for(let xe=0;xe<256;xe++){const pe=xe/256;for(let le=0;le<256;le++){const we=le/256,ie=(xe*256+le)*4,fe=Math.abs(Math.sin((we+pe)*18*Math.PI)),Se=Math.abs(Math.sin((we-pe)*18*Math.PI)),Re=Math.min(fe,Se),ve=(Y(we,pe)-.5)*14,Oe=Pn([38,41,46],[56,59,66],Re);Rt(v.data,ie,Oe[0]+ve,Oe[1]+ve,Oe[2]+ve);const z=55+Re*185+ve;Rt(O.data,ie,z,z,z);const ye=cn(.94,.72,Re)*255;Rt(q.data,ie,ye,ye,ye)}}Me.ctx.putImageData(v,0,0),se.ctx.putImageData(O,0,0),b.ctx.putImageData(q,0,0);const Z={repeatX:3,repeatY:3};return{map:n(Me.canvas,{...Z,srgb:!0}),bumpMap:n(se.canvas,Z),roughnessMap:n(b.canvas,Z)}},l=K=>{const Me=wt(256,256),se=wt(256,256),b=wt(256,256),v=Me.ctx.createImageData(256,256),O=se.ctx.createImageData(256,256),q=b.ctx.createImageData(256,256),Y=Dt(14,K),Z=Dt(42,K+19),xe=Dt(112,K+47);for(let le=0;le<256;le++){const we=le/256;for(let ie=0;ie<256;ie++){const fe=ie/256,Se=(le*256+ie)*4,Re=Z(fe,we),ve=xe(fe,we),ze=1-Math.abs(Re*2-1),ke=Math.pow(ze,1.6),Oe=.88+Y(fe,we)*.22,te=Pn([24,26,30],[42,45,51],ke*.8+ve*.2);Rt(v.data,Se,te[0]*Oe,te[1]*Oe,te[2]*Oe);const de=70+ke*165+(ve-.5)*24;Rt(O.data,Se,de,de,de);const Le=cn(.76,.44,ke)*255;Rt(q.data,Se,Le,Le,Le)}}Me.ctx.putImageData(v,0,0),se.ctx.putImageData(O,0,0),b.ctx.putImageData(q,0,0);const pe={repeatX:4,repeatY:4};return{map:n(Me.canvas,{...pe,srgb:!0}),bumpMap:n(se.canvas,pe),roughnessMap:n(b.canvas,pe)}},h=K=>{const Me=wt(256,256),se=wt(256,256),b=wt(256,256),v=Me.ctx.createImageData(256,256),O=se.ctx.createImageData(256,256),q=b.ctx.createImageData(256,256),Y=Dt(10,K),Z=Dt(68,K+23),xe=Dt(32,K+61);for(let le=0;le<256;le++){const we=le/256;for(let ie=0;ie<256;ie++){const fe=ie/256,Se=(le*256+ie)*4,Re=Y(fe,we),ve=Math.abs(Math.sin((fe*14+xe(fe,we)*1.8)*Math.PI)),ze=Z(fe,we),z=Pn([218,166,134],[201,141,112],Re*.65+(1-ve)*.2);Rt(v.data,Se,z[0],z[1],z[2]);const ye=112+ve*32+ze*24;Rt(O.data,Se,ye,ye,ye);const te=cn(.46,.68,ze*.6+(1-ve)*.4)*255;Rt(q.data,Se,te,te,te)}}Me.ctx.putImageData(v,0,0),se.ctx.putImageData(O,0,0),b.ctx.putImageData(q,0,0);const pe={repeatX:2,repeatY:2};return{map:n(Me.canvas,{...pe,srgb:!0}),bumpMap:n(se.canvas,pe),roughnessMap:n(b.canvas,pe)}},u=K=>{const Me=wt(512,512),se=wt(512,512),b=wt(512,512),v=Me.ctx.createImageData(512,512),O=se.ctx.createImageData(512,512),q=b.ctx.createImageData(512,512),Y=Dt(10,K),Z=Dt(44,K+31),xe=Dt(140,K+83);for(let le=0;le<512;le++){const we=le/512;for(let ie=0;ie<512;ie++){const fe=ie/512,Se=(le*512+ie)*4,Re=Y(fe,we),ve=Z(fe,we),ze=xe(fe*1.6,we*.65),ke=[74,114,52],Oe=[124,152,72],z=[86,74,54];let ye=Pn(ke,Oe,Math.min(1,ze*.75+Re*.25));ye=Pn(ye,z,Math.max(0,.35-ve)*1.4),Rt(v.data,Se,ye[0],ye[1],ye[2]);const te=78+ze*135+(ve-.5)*40;Rt(O.data,Se,te,te,te);const de=cn(.95,.74,ze)*255;Rt(q.data,Se,de,de,de)}}Me.ctx.putImageData(v,0,0),se.ctx.putImageData(O,0,0),b.ctx.putImageData(q,0,0);const pe={repeatX:6,repeatY:6};return{map:n(Me.canvas,{...pe,srgb:!0}),bumpMap:n(se.canvas,pe),roughnessMap:n(b.canvas,pe)}},p=K=>{const Me=wt(256,256),se=wt(256,256),b=wt(256,256),v=Me.ctx.createImageData(256,256),O=se.ctx.createImageData(256,256),q=b.ctx.createImageData(256,256),Y=Dt(8,K),Z=Dt(28,K+41),xe=Dt(96,K+89);for(let le=0;le<256;le++){const we=le/256;for(let ie=0;ie<256;ie++){const fe=ie/256,Se=(le*256+ie)*4,Re=fh(fe,we,[Y,Z,xe]),ke=Pn([242,236,226],[226,218,206],Re);Rt(v.data,Se,ke[0],ke[1],ke[2]);const Oe=110+(Z(fe,we)-.5)*45+(xe(fe,we)-.5)*32;Rt(O.data,Se,Oe,Oe,Oe);const z=cn(.84,.96,Re)*255;Rt(q.data,Se,z,z,z)}}Me.ctx.putImageData(v,0,0),se.ctx.putImageData(O,0,0),b.ctx.putImageData(q,0,0);const pe={repeatX:3,repeatY:3};return{map:n(Me.canvas,{...pe,srgb:!0}),bumpMap:n(se.canvas,pe),roughnessMap:n(b.canvas,pe)}},f=()=>{const{canvas:Me,ctx:se}=wt(512,1024),b=se.createLinearGradient(0,0,0,1024);b.addColorStop(0,"#f8fafc"),b.addColorStop(1,"#ede9fe"),se.fillStyle=b,se.fillRect(0,0,512,1024),se.fillStyle="#0f172a",se.font="bold 26px sans-serif",se.fillText("09:41",36,52),se.fillStyle="#334155",se.fillRect(420,34,48,22),se.fillStyle="#22c55e",se.fillRect(423,37,36,16),se.fillStyle="#e0e7ff",se.fillRect(36,108,210,42),se.fillStyle="#3730a3",se.font="bold 20px sans-serif",se.fillText("LIVE DEMO DECK",54,136),se.fillStyle="#0f172a",se.font="bold 46px sans-serif",se.fillText("3 Clever Uses",36,222),se.fillText("For a Peg",36,276);const v=(Y,Z,xe,pe,le)=>{se.fillStyle="#ffffff",se.fillRect(36,Y,440,174),se.fillStyle=Z,se.fillRect(36,Y,14,174),se.fillStyle=Z,se.font="bold 22px sans-serif",se.fillText(xe,72,Y+46),se.fillStyle="#0f172a",se.font="bold 30px sans-serif",se.fillText(pe,72,Y+92),se.fillStyle="#475569",se.font="22px sans-serif",se.fillText(le,72,Y+134)};v(332,"#ea580c","01  OUTDOOR WORKSHOP","Safe Nail Holder","Saves fingers from hammer blows"),v(534,"#0284c7","02  CAR INTERIOR","AC Vent Diffuser","Clips oil-soaked wood to vent"),v(736,"#16a34a","03  INDOOR DESK","Phone Stand & Clip","Dual easel + USB-C tidy"),se.fillStyle="#cbd5e1",se.fillRect(156,964,200,10),se.fillStyle="#0f172a",se.fillRect(156,964,90,10);const O=n(Me,{srgb:!0}),q=n(Me,{srgb:!0});return{map:O,emissiveMap:q}},g=r({baseRgb:[227,198,157],grainRgb:[193,152,106],poreRgb:[148,108,68],ringFreq:14,waviness:.045,knotCount:1,sawMarks:!1,planks:0,roughnessMin:.56,roughnessMax:.78,repeatX:1.5,repeatY:1.5,seed:101}),_=r({baseRgb:[224,187,134],grainRgb:[176,128,76],poreRgb:[120,79,42],ringFreq:10,waviness:.08,knotCount:4,sawMarks:!0,planks:0,roughnessMin:.68,roughnessMax:.92,repeatX:2,repeatY:2,seed:202}),m=r({baseRgb:[186,134,82],grainRgb:[132,86,48],poreRgb:[92,56,28],ringFreq:18,waviness:.035,knotCount:1,sawMarks:!1,planks:0,roughnessMin:.34,roughnessMax:.56,repeatX:1,repeatY:2,seed:303}),d=r({baseRgb:[196,154,108],grainRgb:[152,110,68],poreRgb:[110,76,44],ringFreq:16,waviness:.055,knotCount:2,sawMarks:!1,planks:4,roughnessMin:.32,roughnessMax:.54,repeatX:2,repeatY:2,seed:404}),S=r({baseRgb:[148,126,102],grainRgb:[108,90,72],poreRgb:[72,60,48],ringFreq:12,waviness:.065,knotCount:3,sawMarks:!0,planks:5,roughnessMin:.78,roughnessMax:.96,repeatX:2,repeatY:2,seed:505}),y=o({baseRgb:[198,204,212],accentRgb:[158,166,176],mode:"brushed",roughnessMin:.18,roughnessMax:.36,repeatX:2,repeatY:2,seed:606}),x=o({baseRgb:[68,73,82],accentRgb:[38,42,48],mode:"forged",roughnessMin:.52,roughnessMax:.78,repeatX:2,repeatY:2,seed:707}),D=o({baseRgb:[226,232,240],accentRgb:[198,206,216],mode:"chrome",roughnessMin:.1,roughnessMax:.24,repeatX:2,repeatY:1,seed:808}),T=o({baseRgb:[212,218,226],accentRgb:[184,192,202],mode:"chrome",roughnessMin:.14,roughnessMax:.28,repeatX:2,repeatY:2,seed:909}),C=o({baseRgb:[52,56,64],accentRgb:[40,44,52],mode:"brushed",roughnessMin:.24,roughnessMax:.38,repeatX:1,repeatY:2,seed:1010}),P=c(1111),w=a({warpRgb:[204,156,98],weftRgb:[176,128,74],diagonal:!1,strandSize:18,roughnessMin:.76,roughnessMax:.94,repeatX:4,repeatY:4,seed:1212}),M=a({warpRgb:[48,54,64],weftRgb:[82,92,108],diagonal:!0,strandSize:14,roughnessMin:.58,roughnessMax:.84,repeatX:2,repeatY:8,seed:1313}),L=h(1414),k=l(1515),B=u(1616),U=p(1717),G=f(),N=s(new Ct({map:g.map,bumpMap:g.bumpMap,bumpScale:.012,roughnessMap:g.roughnessMap,roughness:1,metalness:0,sheen:.28,sheenRoughness:.7,sheenColor:new Ye("#fff5e6")})),j=s(new $e({map:_.map,bumpMap:_.bumpMap,bumpScale:.024,roughnessMap:_.roughnessMap,roughness:1,metalness:0})),H=s(new Ct({map:m.map,bumpMap:m.bumpMap,bumpScale:.015,roughnessMap:m.roughnessMap,roughness:1,metalness:0,clearcoat:.35,clearcoatRoughness:.36})),ne=s(new Ct({map:d.map,bumpMap:d.bumpMap,bumpScale:.014,roughnessMap:d.roughnessMap,roughness:1,metalness:0,clearcoat:.3,clearcoatRoughness:.42})),F=s(new $e({map:y.map,bumpMap:y.bumpMap,bumpScale:.006,roughnessMap:y.roughnessMap,roughness:1,metalness:.94})),$=s(new $e({map:x.map,bumpMap:x.bumpMap,bumpScale:.018,roughnessMap:x.roughnessMap,roughness:1,metalness:.88})),ce=s(new $e({map:D.map,bumpMap:D.bumpMap,bumpScale:.003,roughnessMap:D.roughnessMap,roughness:1,metalness:.97})),oe=s(new $e({map:P.map,bumpMap:P.bumpMap,bumpScale:.02,roughnessMap:P.roughnessMap,roughness:1,metalness:.02})),I=s(new Ct({map:w.map,bumpMap:w.bumpMap,bumpScale:.018,roughnessMap:w.roughnessMap,roughness:1,metalness:0,sheen:.72,sheenRoughness:.82,sheenColor:new Ye("#f7dfbe")})),W=s(new Ct({map:L.map,bumpMap:L.bumpMap,bumpScale:.006,roughnessMap:L.roughnessMap,roughness:1,metalness:0,sheen:.35,sheenRoughness:.55,sheenColor:new Ye("#ffd9c8")})),he=s(new Ct({map:k.map,bumpMap:k.bumpMap,bumpScale:.016,roughnessMap:k.roughnessMap,roughness:1,metalness:.04,clearcoat:.12,clearcoatRoughness:.65})),re=s(new $e({map:T.map,bumpMap:T.bumpMap,bumpScale:.002,roughnessMap:T.roughnessMap,roughness:1,metalness:.98})),Ce=s(new $e({color:new Ye("#1f2329"),roughness:.68,metalness:.06})),Ee=s(new Ct({color:new Ye("#b45309"),roughness:.08,metalness:0,transmission:.78,ior:1.52,thickness:.35,clearcoat:1,clearcoatRoughness:.06,transparent:!0,opacity:.9,attenuationColor:new Ye("#d97706"),attenuationDistance:.6})),Ie=s(new Ct({color:new Ye("#65a30d"),roughness:.04,metalness:0,transmission:.86,ior:1.47,thickness:.25,clearcoat:1,clearcoatRoughness:.04,transparent:!0,opacity:.92,attenuationColor:new Ye("#84cc16"),attenuationDistance:.45})),Xe=s(new Ct({map:C.map,bumpMap:C.bumpMap,bumpScale:.004,roughnessMap:C.roughnessMap,roughness:1,metalness:.86,clearcoat:.22,clearcoatRoughness:.28})),ue=s(new Ct({map:G.map,emissive:new Ye("#ffffff"),emissiveMap:G.emissiveMap,emissiveIntensity:.42,roughness:.1,metalness:0,clearcoat:1,clearcoatRoughness:.05})),ge=s(new $e({map:M.map,bumpMap:M.bumpMap,bumpScale:.018,roughnessMap:M.roughnessMap,roughness:1,metalness:.04})),R=s(new $e({map:S.map,bumpMap:S.bumpMap,bumpScale:.026,roughnessMap:S.roughnessMap,roughness:1,metalness:0})),Fe=s(new $e({map:B.map,bumpMap:B.bumpMap,bumpScale:.032,roughnessMap:B.roughnessMap,roughness:1,metalness:0})),be=s(new $e({map:U.map,bumpMap:U.bumpMap,bumpScale:.01,roughnessMap:U.roughnessMap,roughness:1,metalness:0}));return{woodPeg:N,woodPine:j,woodHickory:H,woodOakDesk:ne,springSteel:F,forgedSteel:$,polishedSteel:ce,rubberGrip:oe,workGlove:I,handSkin:W,carDashLeather:he,carChromeTrim:re,carSlatMatte:Ce,oilGlass:Ee,oilDrop:Ie,phoneFrame:Xe,phoneScreen:ue,braidedCable:ge,outdoorDeck:R,outdoorGrass:Fe,homeWallPlaster:be,dispose(){for(const K of e)K.dispose();for(const K of t)K.dispose()}}}const Ka=.075;let Ii=null;function Tg(){if(Ii)return Ii;const i=document.createElement("canvas");i.width=512,i.height=128;const e=i.getContext("2d"),t=e.createLinearGradient(0,0,0,128);t.addColorStop(0,"#e2c08e"),t.addColorStop(1,"#d2a66c"),e.fillStyle=t,e.fillRect(0,0,512,128);for(let n=0;n<70;n++){const s=Math.random()*128;e.strokeStyle=`rgba(140, 88, 40, ${.06+Math.random()*.14})`,e.lineWidth=.6+Math.random()*1.6,e.beginPath(),e.moveTo(0,s);for(let r=0;r<=512;r+=32)e.lineTo(r,s+Math.sin(r*.02+n)*(1+Math.random()*2));e.stroke()}return Ii=new Ns(i),Ii.colorSpace=Bt,Ii.wrapS=Ii.wrapT=Mn,Ii}const gs=-.02,Ag=.13,Ja=.006;function Cg(){const i=new Rn;i.moveTo(-.5,.055),i.quadraticCurveTo(-.505,.086,-.47,.09),i.quadraticCurveTo(-.36,.094,-.3,.088),i.quadraticCurveTo(-.22,.07,-.14,.08),i.quadraticCurveTo(-.04,.086,.1,.08),i.lineTo(.4,.064),i.quadraticCurveTo(.5,.06,.5,.03),i.lineTo(.5,.007);for(let t=.47;t>.33;t-=.04)i.lineTo(t,.014),i.lineTo(t-.02,.007);i.lineTo(.315,.007),i.absarc(.27,0,.045,Math.asin(.007/.045),Math.PI-Math.asin(.007/.045),!1),i.lineTo(.06,.005),i.absarc(gs,0,.04,Math.asin(.005/.04),Math.PI-Math.asin(.005/.04),!1),i.quadraticCurveTo(-.2,.012,-.5,.055);const e=new ai(i,{depth:Ag-2*Ja,bevelEnabled:!0,bevelThickness:Ja,bevelSize:Ja*.8,bevelSegments:4,curveSegments:24});return e.translate(-gs,0,-.11800000000000001/2),e.computeVertexNormals(),e}function Rg(){const e=[];for(let t=0;t<=200;t++){const n=t/200,s=n*4*Math.PI*2+Math.PI/2;e.push(new A(Math.cos(s)*.031,Math.sin(s)*.031,-.05+n*.1))}return new Vs(new Ci(e),320,.0068,10,!1)}function Pg(){const i=[new A(0,.031,.05),new A(.01,.06,.062),new A(.03,.086,.04),new A(.06,.091,0),new A(.18,.088,0),new A(.215,.08,0)];return new Vs(new Ci(i,!1,"centripetal"),60,.0068,10,!1)}let Qa=null,mh=null,ec=null;function Di(i={},e=!0){const t=new it,n=i.wood?i.wood.clone():new Ct({map:Tg(),roughness:.62,sheen:.3}),s=i.steel??new $e({color:"#b9c0c8",roughness:.25,metalness:.95}),r=n.color.clone(),o=n.roughness;Qa??(Qa=Cg()),mh??(mh=Rg()),ec??(ec=Pg());const a=new it,c=new it;a.position.x=c.position.x=gs;const l=new ae(Qa,n),h=new ae(Qa,n);h.scale.y=-1;const u=new ae(ec,s),p=new ae(ec,s);p.scale.set(1,-1,-1),a.add(l,u),c.add(h,p);const f=new ae(mh,s);f.position.x=gs;for(const y of[l,h,f,u,p])y.castShadow=!0,y.receiveShadow=!0;const g=(y,x,D)=>{const T=new vt;return T.position.set(y,x,D),t.add(T),T},_={jaw:g(.44,0,0),spring:g(gs,.035,.06),handle:g(-.42,.085,0),pivot:g(gs,-.03,-.06)},m=new it;m.add(a,c,f),t.add(m),t.name="ClothesPeg",e&&t.scale.setScalar(Ka);let d=0;const S={group:t,anchors:_,restOnTable:!1,get open(){return d},setOpen(y){d=hn.clamp(y,0,1);const x=d*.11;a.rotation.z=x,c.rotation.z=-x,m.rotation.z=S.restOnTable?x:0,_.jaw.position.y=0},setSoak(y){const x=hn.clamp(y,0,1);n.color.copy(r).multiplyScalar(1-.32*x),n.roughness=o*(1-.45*x)}};return S.setOpen(0),S}function Lg(){const i=document.createElement("canvas");i.width=i.height=256;const e=i.getContext("2d");e.fillStyle="#8c2f2b",e.fillRect(0,0,256,256);const t=(s,r,o,a)=>{e.fillStyle=o,a?e.fillRect(s,0,r,256):e.fillRect(0,s,256,r)};for(const s of[!1,!0])t(20,46,"rgba(25,25,30,0.55)",s),t(150,46,"rgba(25,25,30,0.55)",s),t(100,6,"rgba(230,210,170,0.45)",s),t(228,4,"rgba(230,210,170,0.35)",s);for(let s=0;s<256;s+=2)e.fillStyle=`rgba(0,0,0,${s%4?.05:.1})`,e.fillRect(s,0,1,256),e.fillRect(0,s,256,1);const n=new Ns(i);return n.colorSpace=Bt,n.wrapS=n.wrapT=Mn,n.repeat.set(2,2),n}function Ig(){const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d");e.fillStyle="#34485f",e.fillRect(0,0,128,128);for(let n=0;n<128;n+=2)e.strokeStyle=`rgba(255,255,255,${.04+Math.random()*.05})`,e.beginPath(),e.moveTo(n,0),e.lineTo(n+128,128),e.stroke();const t=new Ns(i);return t.colorSpace=Bt,t.wrapS=t.wrapT=Mn,t.repeat.set(3,6),t}const Dg=new A(0,1,0);class Zr{constructor(e,t,n){xh(this,"mesh");const s=new At(e,t,1,20,1,!0);s.translate(0,.5,0),this.mesh=new ae(s,n),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0}set(e,t){const n=new A().subVectors(t,e),s=n.length();this.mesh.position.copy(e),this.mesh.quaternion.setFromUnitVectors(Dg,n.normalize()),this.mesh.scale.set(1,s,1)}}function tc(i,e){const t=new ae(new jt(i,20,14),e);return t.castShadow=!0,t}function Ug(i,e){const t=new it,n=new ae(new jt(1,24,16),i);n.scale.set(.045,.024,.055),n.position.set(0,0,.045),t.add(n);for(let o=0;o<4;o++){const a=-.03+o*.02,c=new ae(new Li(.016,.0095-o*5e-4,10,16,Math.PI*1.25),i);c.rotation.y=Math.PI/2,c.rotation.x=-.4,c.position.set(a,-.012,.072),t.add(c)}const s=new ae(new Gr(.0105,.035,6,12),i);s.rotation.set(.9,0,-1.2),s.position.set(.04,-.008,.055),t.add(s);const r=new ae(new At(.043,.04,.05,20,1,!0),e);return r.rotation.x=Math.PI/2,r.position.z=-.005,t.add(r),t.traverse(o=>{o.isMesh&&(o.castShadow=!0,o.receiveShadow=!0)}),t}function Ng(i){const e=new it;e.name="Worker";const t=new Ct({map:Lg(),roughness:.92,sheen:.6,sheenColor:new Ye("#d9a3a0"),sheenRoughness:.8}),n=new Ct({map:Ig(),roughness:.95,sheen:.3,sheenColor:new Ye("#8fa4c0")}),s=new Ct({color:"#4a3020",roughness:.55,clearcoat:.3}),r=new $e({color:"#2e3a2f",roughness:.85}),o=i.handSkin,a=i.workGlove,c=F=>(e.add(F),F),l=.6,h=new A(0,.95,-.03);for(const F of[-1,1]){const $=new A(F*.095,.93,-.03),ce=new A(F*.115,.5,.05),oe=new A(F*.125,.09,-.02),I=new Zr(.072,.056,n);I.set($,ce);const W=new Zr(.054,.043,n);W.set(ce,oe),c(I.mesh),c(W.mesh),c(tc(.056,n)).position.copy(ce);const he=new ae(new Gr(.045,.16,6,14),s);he.rotation.x=Math.PI/2,he.scale.set(1,1,.75),he.position.set(F*.125,.05,.04),he.castShadow=!0,c(he)}const u=new ae(new jt(1,24,16),n);u.scale.set(.17,.11,.12),u.position.copy(h),c(u);const p=new ae(new Li(.155,.012,8,32),new $e({color:"#2b1d14",roughness:.5}));p.rotation.x=Math.PI/2-l*.15,p.scale.set(1,.72,1),p.position.copy(h).add(new A(0,.06,.01)),c(p);const f=[[0,0],[.16,0],[.15,.12],[.165,.26],[.18,.36],[.17,.44],[.12,.5],[.06,.53],[0,.53]].map(([F,$])=>new me(F,$)),g=new ae(new Ri(f,32),t);g.scale.set(1.05,1,.66),g.position.copy(h).add(new A(0,.04,0)),g.rotation.x=l,g.castShadow=!0,g.receiveShadow=!0,c(g),g.updateMatrix();const _=(F,$,ce)=>new A(F,$,ce).applyMatrix4(g.matrix),m=_(0,.5,0),d=_(.19,.44,0),S=_(-.19,.44,0);for(const F of[d,S])c(tc(.054,t)).position.copy(F);const y=new ae(new Li(.058,.014,8,24),t);y.position.copy(m),y.rotation.x=Math.PI/2+l,c(y);const x=new it;x.position.copy(m).add(new A(0,.035,.02)),c(x);const D=new ae(new At(.048,.054,.1,18),o);D.position.y=.03;const T=new ae(new jt(.1,32,24),o);T.scale.set(.9,1.1,1),T.position.set(0,.15,.015);const C=new ae(new jt(.075,24,16),o);C.scale.set(1,.8,1.05),C.position.set(0,.095,.035);const P=new ae(new zs(.014,.035,12),o);P.rotation.x=Math.PI/2,P.position.set(0,.14,.112);const w=[-1,1].map(F=>{const $=new ae(new jt(.022,12,10),o);return $.scale.set(.5,1,.8),$.position.set(F*.09,.15,0),$}),M=new ae(new jt(.102,24,16,0,Math.PI*2,0,Math.PI*.55),new $e({color:"#1d1510",roughness:.95}));M.scale.set(.92,1.1,1.02),M.position.set(0,.155,.005);const L=new ae(new jt(.106,24,16,0,Math.PI*2,0,Math.PI*.42),r);L.scale.set(.94,1,1.04),L.position.set(0,.17,.01);const k=new ae(new At(.085,.085,.008,24,1,!1,-Math.PI*.5,Math.PI),r);k.scale.set(1,1,.9),k.position.set(0,.2,.07),k.rotation.x=.18;for(const F of[D,T,C,P,...w,M,L,k])F.castShadow=!0,x.add(F);const B=(F,$)=>{const ce=new Zr(.05,.042,t),oe=new Zr(.042,.036,t),I=tc(.044,t),W=Ug(a,t);return c(ce.mesh),c(oe.mesh),c(I),c(W),{shoulder:F,side:$,upper:ce,fore:oe,elbow:I,fist:W}},U={right:B(S,-1),left:B(d,1)},G=new vt;U.left.fist.add(G),G.position.set(0,.03,.04);const N=.3,j=.28,H=new A,ne=(F,$)=>{const ce=e.worldToLocal($.point.clone()),oe=$.axis.clone().transformDirection(new nt().copy(e.matrixWorld).invert()).normalize(),I=H.subVectors(ce,F.shoulder),W=I.clone().sub(oe.clone().multiplyScalar(I.dot(oe))).normalize(),he=oe.clone().multiplyScalar(F.side===1?-1:1),re=new A().crossVectors(W,he).normalize();he.crossVectors(re,W).normalize(),F.fist.quaternion.setFromRotationMatrix(new nt().makeBasis(he,re,W));const Ce=ce.clone().sub(W.clone().multiplyScalar(.07)).add(re.clone().multiplyScalar(.012));F.fist.position.copy(Ce);const Ee=Math.min(Ce.distanceTo(F.shoulder),(N+j)*.995),Ie=new A().subVectors(Ce,F.shoulder).normalize(),Xe=(N*N-j*j+Ee*Ee)/(2*Ee),ue=Math.sqrt(Math.max(N*N-Xe*Xe,0)),ge=new A(F.side*.8,-.6,-.5);ge.sub(Ie.clone().multiplyScalar(ge.dot(Ie))).normalize();const R=F.shoulder.clone().add(Ie.clone().multiplyScalar(Xe)).add(ge.multiplyScalar(ue)),Fe=F.shoulder.clone().add(Ie.multiplyScalar(Ee));F.upper.set(F.shoulder,R),F.fore.set(R,Fe),F.elbow.position.copy(R)};return{group:e,anchors:{safeHand:G},update(F,$,ce){e.updateMatrixWorld(!0),ne(U.right,F),ne(U.left,$);const I=e.worldToLocal(ce.clone()).sub(x.position).normalize();x.rotation.set(Math.asin(-I.y)*.85-.1,Math.atan2(I.x,I.z)*.7,0,"YXZ")}}}function Ln(i,e=!0,t=!0){return i.traverse(n=>{n.isMesh&&(n.castShadow=e,n.receiveShadow=t)}),i}function ct(i,e,t,n,s=4){const r=new Rn,o=-i/2+n,a=-e/2+n,c=i-2*n,l=e-2*n;r.moveTo(o,a-n),r.lineTo(o+c,a-n),r.absarc(o+c,a,n,-Math.PI/2,0,!1),r.lineTo(o+c+n,a+l),r.absarc(o+c,a+l,n,0,Math.PI/2,!1),r.lineTo(o,a+l+n),r.absarc(o,a+l,n,Math.PI/2,Math.PI,!1),r.lineTo(o-n,a),r.absarc(o,a,n,Math.PI,Math.PI*1.5,!1);const h=Math.min(n*.6,t*.3),u=new ai(r,{depth:t-2*h,bevelEnabled:!0,bevelSize:h,bevelThickness:h,bevelSegments:s,curveSegments:10});return u.translate(0,0,-(t-2*h)/2),u.computeVertexNormals(),u}function Fg(i){const e=new it,t=[],n=.335;for(let m=0;m<=24;m++){const d=m/24,S=.0135-.0035*d+.0016*Math.sin(d*Math.PI)-(d>.97?.004*(d-.97)/.03:0);t.push(new me(Math.max(.004,S),d*n))}t.unshift(new me(0,0)),t.push(new me(0,n));const s=new Ri(t,28);s.rotateX(Math.PI/2),s.translate(0,0,-.04);const r=new ae(s,i.woodHickory),o=[];for(let m=0;m<=20;m++){const d=m/20;o.push(new me(.0158+.0012*Math.sin(d*Math.PI)-(d<.06?.003*(1-d/.06):0),d*.13))}o.unshift(new me(0,0));const a=new Ri(o,28);a.rotateX(Math.PI/2),a.translate(0,0,-.045);const c=new ae(a,i.rubberGrip),l=new it;l.position.z=.3;const h=new ae(new At(.0145,.0155,.05,32),i.forgedSteel);h.position.y=-.03;const u=new ae(new At(.0148,.0148,.004,32),i.polishedSteel);u.position.y=-.057;const p=new ae(ct(.027,.04,.032,.006),i.forgedSteel);p.position.y=.006,p.rotation.y=Math.PI/2;const f=new Rn;f.moveTo(-.014,.02),f.quadraticCurveTo(-.016,.065,-.05,.085),f.lineTo(-.055,.079),f.quadraticCurveTo(-.025,.058,.014,.02);const g=new ai(f,{depth:.0095,bevelEnabled:!0,bevelSize:.0015,bevelThickness:.0015,bevelSegments:2});for(const m of[-1,1]){const d=new ae(g,i.forgedSteel);d.rotation.y=Math.PI/2,d.position.x=m>0?.002:-.0115,l.add(d)}l.add(h,u,p),e.add(r,c,l);const _={head:new vt,handle:new vt};return _.head.position.set(0,0,.3),_.handle.position.set(0,0,.16),e.add(_.head,_.handle),Ln(e),{group:e,anchors:_}}const Xs=.05;function Og(i){const e=new it,t=new ae(new At(.0014,.0014,Xs-.006,12),i.polishedSteel);t.position.y=.006+(Xs-.006)/2-8e-4;const n=new ae(new zs(.0014,.006,12),i.polishedSteel);n.rotation.x=Math.PI,n.position.y=.003;const s=new ae(new At(.0036,.0034,.0012,24),i.polishedSteel);return s.position.y=Xs-6e-4,e.add(t,n,s),Ln(e)}function zg(i){const e=new it,t=new ae(ct(1.3,.62,.05,.008),i.outdoorDeck);t.rotation.x=-Math.PI/2,t.position.y=.775,e.add(t);for(const o of[-1,1])for(const a of[-1,1]){const c=new ae(new xt(.065,.75,.065),i.outdoorDeck);c.position.set(o*.58,.375,a*.25),e.add(c)}const n=new ae(new xt(1.15,.05,.03),i.outdoorDeck);n.position.set(0,.22,-.25),e.add(n);const s=new ae(ct(.72,.2,.034,.003),i.woodPine);s.rotation.x=-Math.PI/2,s.position.set(.05,.8+.017,.02),e.add(s);const r=new ae(ct(.12,.07,.05,.004),new $e({color:"#c9a36b",roughness:.85}));return r.rotation.x=-Math.PI/2,r.position.set(-.48,.8+.025,-.12),e.add(r),Ln(e),{group:e,plank:s,plankTop:.8+.034}}function kg(i){const e=new it,t=new ae(ct(.074,.155,.008,.009,3),i.phoneFrame),n=new ae(new Vt(.069,.149),i.phoneScreen);n.position.z=.0042;const s=new ae(ct(.03,.03,.002,.006),new $e({color:"#15171b",roughness:.3,metalness:.6}));return s.position.set(-.018,.055,-.005),e.add(t,n,s),Ln(e)}function Bg(i){const e=new it,t=[[0,0],[.016,0],[.018,.004],[.018,.05],[.016,.058],[.008,.064],[.008,.07],[0,.07]].map(([a,c])=>new me(a,c)),n=new ae(new Ri(t,32),i.oilGlass),s=new ae(new At(.0095,.0095,.012,24),new $e({color:"#1b1b1b",roughness:.4}));s.position.y=.075;const r=new ae(new jt(.0085,20,14),new $e({color:"#2a2a2a",roughness:.6}));r.scale.y=1.5,r.position.y=.09;const o=new ae(new At(.0182,.0182,.026,32,1,!0),new $e({color:"#f3ead7",roughness:.8,side:mn}));return o.position.y=.027,e.add(n,s,r,o),Ln(e)}function Hg(i,e){const t=new Ci(e,!1,"catmullrom",.2),n=new Vs(t,220,.0018,10,!1),s=new ae(n,i.braidedCable);s.castShadow=!0;const r=n.index?n.index.count:n.attributes.position.count,o=new ae(ct(.008,.0035,.02,.0015),i.phoneFrame);return{mesh:s,curve:t,plug:o,setDrawn:c=>{const l=hn.clamp(c,0,1),h=60;n.setDrawRange(0,Math.floor(r*l/h)*h),s.visible=l>.001}}}const qs=i=>Math.min(1,Math.max(0,i)),dt=(i,e,t)=>qs((i-e)/(t-e)),yt=i=>i*i*(3-2*i),_e=(i,e,t)=>new A(i,e,t);function Ys(i,e){const t=i.clone().normalize(),n=new A().crossVectors(t,e).normalize(),s=new A().crossVectors(n,t);return new Yt().setFromRotationMatrix(new nt().makeBasis(t,s,n))}function ci(i,e,t,n){const s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d"));const r=new Ns(s);return r.colorSpace=Bt,r.wrapS=r.wrapT=Mn,r.anisotropy=8,n&&r.repeat.set(...n),r}function $s(i,e,t,n,s,r=!0){for(let o=0;o<n;o++)i.fillStyle=r?`rgba(0,0,0,${Math.random()*s})`:`rgba(255,255,255,${Math.random()*s})`,i.fillRect(Math.random()*e,Math.random()*t,1+Math.random()*2,1+Math.random()*2)}function js(i,e,t){const n=i.clone();for(const s of["map","bumpMap","roughnessMap","normalMap"]){const r=n[s];if(r){const o=r.clone();o.wrapS=o.wrapT=Mn,o.repeat.set(e,t),o.needsUpdate=!0,n[s]=o}}return n}function Vg(i){const e=new it,t=new ae(new ka(60,64),js(i.outdoorGrass,40,40));t.rotation.x=-Math.PI/2,t.receiveShadow=!0,e.add(t);const n=new $e({map:ci(256,256,a=>{a.fillStyle="#b8b3aa",a.fillRect(0,0,256,256),$s(a,256,256,9e3,.12),$s(a,256,256,3e3,.1,!1),a.strokeStyle="rgba(70,65,60,0.35)",a.lineWidth=2,a.strokeRect(0,0,256,256)},[2,6]),roughness:.92}),s=new ae(new Vt(3.6,14),n);s.rotation.x=-Math.PI/2,s.position.set(3.7,.004,4),s.receiveShadow=!0;const r=new ae(new Vt(1.2,3.5),n);r.rotation.x=-Math.PI/2,r.position.set(1.8,.005,-.9),r.receiveShadow=!0,e.add(s,r);const o=new ae(new xt(3.2,.06,2.6),js(i.outdoorDeck,3,2));return o.position.set(-2.2,.03,.9),o.receiveShadow=!0,o.castShadow=!0,e.add(o),e}function _s(i,e,t){const n=new it,s=new $e({color:"#5b4331",roughness:.95}),r=new ae(new At(.12*t,.2*t,2.4*t,10),s);r.position.y=1.2*t,n.add(r);const o=["#3f6b35","#4c7a3c","#36602f"].map(a=>new $e({color:a,roughness:.85}));for(let a=0;a<9;a++){const c=(.7+Math.random()*.5)*t,l=new ae(new Ga(c,3),o[a%3]);l.position.set((Math.random()-.5)*1.6*t,(2.5+Math.random()*1.4)*t,(Math.random()-.5)*1.6*t),n.add(l)}return n.position.set(i,0,e),Ln(n)}function Gg(){const i=new it,e=new $e({color:"#efe9df",roughness:.7});for(let t=0;t<34;t++){const n=new ae(new xt(.09,1,.03),e);n.position.set(-9+t*.16*1,.5,6.5),i.add(n)}for(const t of[.3,.75]){const n=new ae(new xt(5.6,.07,.04),e);n.position.set(-6.3,t,6.48),i.add(n)}return Ln(i)}const Ze={x0:-4.5,x1:4.5,z0:-9.5,z1:-2.5,h:2.9,door:{x:1.8,w:.95,h:2.1}};function Wg(i){const e=new it,t=new $e({map:ci(256,256,U=>{U.fillStyle="#e9e4da",U.fillRect(0,0,256,256);for(let G=0;G<256;G+=32){const N=U.createLinearGradient(0,G,0,G+32);N.addColorStop(0,"rgba(0,0,0,0.0)"),N.addColorStop(.85,"rgba(0,0,0,0.05)"),N.addColorStop(1,"rgba(0,0,0,0.22)"),U.fillStyle=N,U.fillRect(0,G,256,32)}$s(U,256,256,3e3,.04)},[6,3]),roughness:.8}),n=js(i.homeWallPlaster,3,2),s=.18,r=Ze.x1-Ze.x0,o=Ze.z1-Ze.z0,a=Ze.h,c=(Ze.x0+Ze.x1)/2,l=(Ze.z0+Ze.z1)/2,h=(U,G,N,j,H,ne,F)=>{const $=new ae(new xt(U,G,N),t);$.position.set(j,H,ne),e.add($);const ce=new ae(new Vt(F.x?N:U,G),n);ce.position.set(j,H,ne).addScaledVector(F,(F.x?U:N)/2+.002),ce.lookAt(ce.position.clone().add(F)),e.add(ce)};h(r,a,s,c,a/2,Ze.z0,_e(0,0,1)),h(s,a,o,Ze.x0,a/2,l,_e(1,0,0)),h(s,a,o,Ze.x1,a/2,l,_e(-1,0,0));const u=Ze.door.x,p=Ze.door.w,f=Ze.door.h,g=u-p/2-Ze.x0,_=Ze.x1-(u+p/2);h(g,a,s,Ze.x0+g/2,a/2,Ze.z1,_e(0,0,-1)),h(_,a,s,Ze.x1-_/2,a/2,Ze.z1,_e(0,0,-1)),h(p,a-f,s,u,f+(a-f)/2,Ze.z1,_e(0,0,-1));const m=new it;m.position.set(u-p/2,0,Ze.z1+.02);const d=new Ct({color:"#7b4a2a",roughness:.45,clearcoat:.4}),S=new ae(ct(p-.02,f-.01,.045,.01),d);S.position.set(p/2,f/2,0);for(const[U,G]of[[0,.5],[0,-.45]]){const N=new ae(ct(p*.62,.75,.012,.02),d);N.position.set(U,G,.026),S.add(N)}const y=new ae(new jt(.03,16,12),i.polishedSteel);y.position.set(p*.36,-.05,.05),S.add(y),m.add(S),e.add(m);const x=new ae(new xt(1.6,.12,.6),new $e({color:"#9b958c",roughness:.9}));x.position.set(u,.06,Ze.z1+.35),e.add(x);const D=new $e({color:"#f7f5f0",roughness:.5}),T=new Ct({color:"#4d6476",roughness:.05,metalness:.2,clearcoat:1,envMapIntensity:1.4});for(const U of[-2.6,-.6]){const G=new ae(new xt(1.3,1.1,.06),D);G.position.set(U,1.55,Ze.z1+.09);const N=new ae(new Vt(1.16,.96),T);N.position.set(U,1.55,Ze.z1+.125);const j=new ae(new xt(.04,.96,.02),D);j.position.set(U,1.55,Ze.z1+.13),e.add(G,N,j)}const C=new $e({map:ci(256,256,U=>{U.fillStyle="#4b4f55",U.fillRect(0,0,256,256);for(let G=0;G<256;G+=16){U.fillStyle="rgba(0,0,0,0.25)",U.fillRect(0,G+14,256,2);for(let N=G/16%2?0:16;N<256;N+=32)U.fillStyle="rgba(0,0,0,0.18)",U.fillRect(N,G,2,16)}$s(U,256,256,5e3,.15,!1)},[6,4]),roughness:.85}),P=.45,w=1.7,M=o/2+P,L=Math.hypot(M,w);for(const U of[-1,1]){const G=new ae(new xt(r+2*P,.12,L),C);G.position.set(c,a+w/2,l+U*M/2),G.rotation.x=U*Math.atan2(w,M),e.add(G)}const k=new Rn;k.moveTo(-o/2,0),k.lineTo(o/2,0),k.lineTo(0,w),k.closePath();for(const U of[Ze.x0,Ze.x1]){const G=new ae(new ai(k,{depth:s,bevelEnabled:!1}),t);G.rotation.y=Math.PI/2,G.position.set(U-s/2,a,l),e.add(G)}const B=new ae(new Vt(r,o),new $e({color:"#f4f1ea",roughness:.9}));return B.rotation.x=Math.PI/2,B.position.set(c,a-.01,l),e.add(B),Ln(e),{group:e,doorPivot:m}}const tt={pos:_e(1.4,0,-6.05),top:.75,thick:.008,w:1.4,d:.7};function Xg(i){const e=new it,t=new ae(new Vt(8.8,6.8),new $e({map:ci(512,512,U=>{for(let G=0;G<512;G+=64)for(let N=G/64%2?-128:0;N<512;N+=256){const j=150+Math.random()*40;U.fillStyle=`rgb(${j},${j*.72},${j*.48})`,U.fillRect(N,G,256,64);for(let H=0;H<14;H++){U.strokeStyle=`rgba(80,45,20,${.05+Math.random()*.1})`,U.beginPath();const ne=G+Math.random()*64;U.moveTo(N,ne),U.bezierCurveTo(N+80,ne+4,N+160,ne-4,N+256,ne+2),U.stroke()}U.fillStyle="rgba(40,25,15,0.5)",U.fillRect(N,G,256,2),U.fillRect(N,G,2,64)}},[4,4]),roughness:.55}));t.rotation.x=-Math.PI/2,t.position.set(0,.012,-6),t.receiveShadow=!0,e.add(t);const n=js(i.homeWallPlaster,3,1.5),s=new ae(new xt(8.8,2.88,.12),n);s.position.set(0,1.44,-6.66),s.receiveShadow=!0,e.add(s);const r=new ae(new Vt(1.1,.8),new As({map:ci(256,192,U=>{const G=U.createLinearGradient(0,0,0,192);G.addColorStop(0,"#9cc7ec"),G.addColorStop(.65,"#d9ecf7"),G.addColorStop(.66,"#7fa36a"),G.addColorStop(1,"#5d8150"),U.fillStyle=G,U.fillRect(0,0,256,192),U.fillStyle="rgba(70,110,60,0.9)";for(let N=0;N<6;N++)U.beginPath(),U.arc(30+N*45,120,22+N%2*8,0,Math.PI*2),U.fill()})}));r.position.set(2.6,1.55,-6.585);const o=new ae(new xt(1.2,.9,.04),new $e({color:"#fbfaf7",roughness:.5}));o.position.set(2.6,1.55,-6.61),e.add(o,r);const a=new it;a.position.copy(tt.pos);const c=js(i.woodOakDesk,1,1),l=new ae(ct(tt.w,tt.d,tt.thick,.006,2),c);l.rotation.x=-Math.PI/2,l.position.y=tt.top-tt.thick/2,a.add(l);const h=new $e({color:"#2a2b2e",roughness:.4,metalness:.7});for(const U of[-1,1])for(const G of[-1,1]){const N=new ae(new xt(.035,tt.top-tt.thick,.035),h);N.position.set(U*(tt.w/2-.06),(tt.top-tt.thick)/2,G*(tt.d/2-.12)),a.add(N)}const u=new ae(new xt(tt.w-.14,.06,.02),h);u.position.set(0,tt.top-tt.thick-.03,tt.d/2-.14),a.add(u);const p=new $e({color:"#1f2a33",roughness:.35,metalness:.6}),f=new it,g=new ae(new At(.07,.08,.02,24),p),_=new ae(new At(.008,.008,.38,10),p);_.position.set(.04,.19,-.02),_.rotation.z=-.25;const m=new ae(new zs(.075,.12,24,1,!0),p);m.position.set(.14,.36,0),m.rotation.z=.9;const d=new ae(new jt(.025,12,10),new As({color:"#fff3d6"}));d.position.set(.16,.33,0),f.add(g,_,m,d),f.position.set(-.52,tt.top+.01,-.18),a.add(f),["#2f5d8a","#a63c32","#d7b04a","#3f6e4b"].forEach((U,G)=>{const N=new ae(ct(.035,.22,.16,.004),new $e({color:U,roughness:.7}));N.position.set(.6-G*.04,tt.top+.11,-.22),N.rotation.y=Math.PI/2,a.add(N)});const y=new ae(new At(.04,.037,.095,24),new Ct({color:"#f1ede4",roughness:.2,clearcoat:1}));y.position.set(-.25,tt.top+.048,-.12),a.add(y);const x=new ae(ct(.15,.21,.008,.004),new $e({color:"#f5f1e6",roughness:.9}));x.rotation.x=-Math.PI/2,x.rotation.z=.2,x.position.set(.62,tt.top+.004,.02),a.add(x),e.add(a);const D=new it,T=new ae(ct(.48,.46,.07,.03),new $e({color:"#3a3f47",roughness:.85}));T.rotation.x=-Math.PI/2,T.position.y=.48;const C=new ae(ct(.46,.5,.06,.04),T.material);C.position.set(0,.8,.22),C.rotation.x=-.12;const P=new ae(new At(.025,.025,.45,10),h);P.position.y=.23;const w=new ae(new At(.28,.28,.03,5),h);w.position.y=.05,D.add(T,C,P,w),D.position.set(tt.pos.x-1.05,0,tt.pos.z+.75),D.rotation.y=-.9,e.add(D);const M=new ae(new At(.16,.12,.32,24),new $e({color:"#c46a45",roughness:.8}));M.position.set(-.4,.16,-6.35),e.add(M);for(let U=0;U<12;U++){const G=new ae(new jt(.09,10,8),new $e({color:U%2?"#3e7a3c":"#2f6531",roughness:.8}));G.scale.set(.5,1.6,.2);const N=U/12*Math.PI*2;G.position.set(-.4+Math.cos(N)*.1,.5+U%3*.08,-6.35+Math.sin(N)*.1),G.rotation.set(Math.sin(N)*.5,N,Math.cos(N)*.5),e.add(G)}const L=new ae(new Vt(2.2,1.5),new $e({map:ci(256,176,U=>{U.fillStyle="#c9b79a",U.fillRect(0,0,256,176),U.strokeStyle="#8a5d3b",U.lineWidth=8,U.strokeRect(14,14,228,148),$s(U,256,176,6e3,.12)}),roughness:1}));L.rotation.x=-Math.PI/2,L.position.set(tt.pos.x-.1,.016,tt.pos.z+1.1),e.add(L),Ln(e);const k=new oh("#ffd9a0",1.6,4,2);k.position.copy(tt.pos).add(_e(-.36,tt.top+.33,-.18)),k.castShadow=!1;const B=new rg("#fff4e6",9,6,.9,.6,1.6);return B.position.set(tt.pos.x+.4,2.7,tt.pos.z+.9),B.target.position.copy(tt.pos).add(_e(.1,tt.top,0)),B.castShadow=!0,B.shadow.mapSize.set(2048,2048),B.shadow.bias=-3e-4,B.shadow.camera.near=.5,e.add(k,B,B.target),{group:e,desk:a}}function qg(i){const e=new it,t={...i,carDashLeather:new Ct({color:"#2b2d31",roughness:.62,sheen:.4,sheenColor:new Ye("#6b6f78"),clearcoat:.15})},n=new Ct({color:"#a3162a",metalness:.55,roughness:.32,clearcoat:1,clearcoatRoughness:.05}),s=new $e({color:"#16181b",roughness:.6}),r=new Ct({color:"#8fa7b8",roughness:.03,metalness:.1,transparent:!0,opacity:.22,depthWrite:!1,side:mn,envMapIntensity:1.6}),o=new $e({color:"#2b2d31",roughness:.7}),a=1.78,c=new Rn;c.moveTo(-2.2,.32),c.lineTo(-2.25,.62),c.quadraticCurveTo(-2.25,.92,-2,.95),c.lineTo(2,.92),c.quadraticCurveTo(2.28,.86,2.28,.6),c.lineTo(2.22,.32),c.closePath();const l=(j,H)=>{const ne=new Rn,F=c.getPoints(24).filter(oe=>oe.x>=j&&oe.x<=H);ne.moveTo(j,.32);const $=oe=>{let I=.9,W=1e9;for(const he of c.getPoints(60))he.y>.6&&Math.abs(he.x-oe)<W&&(W=Math.abs(he.x-oe),I=he.y);return I};ne.lineTo(j,$(j));for(const oe of F)oe.y>.6&&ne.lineTo(oe.x,oe.y);ne.lineTo(H,$(H)),ne.lineTo(H,.32),ne.closePath();const ce=new ai(ne,{depth:a-.08,bevelEnabled:!0,bevelSize:.04,bevelThickness:.04,bevelSegments:4,curveSegments:12});return ce.rotateY(-Math.PI/2),ce.translate((a-.08)/2,0,0),new ae(ce,n)};e.add(l(1.2,2.28),l(-2.25,-1.35));for(const j of[-1,1]){const H=new ae(ct(2.55,.62,.06,.03),n);H.rotation.y=Math.PI/2,H.position.set(j*(a/2-.01),.64,-.08);const ne=new ae(ct(.16,.025,.02,.008),t.carChromeTrim);ne.rotation.y=Math.PI/2,ne.position.set(j*(a/2+.025),.84,.25);const F=ne.clone();F.position.z=-.75;const $=new ae(new xt(.05,.06,2.55),s);$.position.set(j*(a/2-.02),.34,-.08),e.add(H,ne,F,$);const ce=new ae(new xt(.03,.55,2.5),t.carDashLeather);ce.position.set(j*(a/2-.06),.66,-.08),e.add(ce)}const h=new ae(new xt(a-.1,.06,2.6),s);h.position.set(0,.36,-.08),e.add(h);const u=new ae(ct(a-.18,1.55,.06,.12),n);u.rotation.x=-Math.PI/2,u.position.set(0,1.42,-.35),e.add(u);const p=new ae(new Vt(a-.25,1.5),new $e({color:"#cfc9bf",roughness:.95}));p.rotation.x=Math.PI/2,p.position.set(0,1.385,-.35),e.add(p);const f=(j,H)=>{const ne=H.clone().sub(j),F=new ae(new xt(.07,ne.length(),.09),n);F.position.copy(j).addScaledVector(ne,.5),F.quaternion.setFromUnitVectors(_e(0,1,0),ne.normalize()),e.add(F)};for(const j of[-1,1]){const H=j*(a/2-.1);f(_e(H,.95,1.2),_e(H,1.41,.45)),f(_e(H,.95,-.35),_e(H,1.41,-.35)),f(_e(H,.95,-1.35),_e(H,1.41,-1));const ne=new Rn;ne.moveTo(1.18,.96),ne.lineTo(.47,1.38),ne.lineTo(-.98,1.38),ne.lineTo(-1.33,.96),ne.closePath();const F=new ae(new Wa(ne),r);F.rotation.y=-Math.PI/2*j,F.position.x=j*(a/2-.08),j<0&&(F.scale.x=-1),e.add(F)}const g=new ae(new Vt(a-.2,Math.hypot(.75,.46)),r);g.position.set(0,(.95+1.41)/2,(1.2+.45)/2),g.rotation.x=-(Math.PI/2-Math.atan2(.46,.75));const _=new ae(new Vt(a-.2,Math.hypot(.35,.46)),r);_.position.set(0,1.18,-1.18),_.rotation.x=Math.atan2(.35,.46),e.add(g,_);const m=new $e({color:"#1a1a1a",roughness:.9});for(const j of[-1,1])for(const H of[-1,1]){const ne=new it,F=new ae(new Li(.25,.09,16,40),m);F.rotation.y=Math.PI/2;const $=new ae(new At(.21,.21,.16,32),t.carChromeTrim);$.rotation.z=Math.PI/2;const ce=new ae(new At(.07,.07,.18,16),s);ce.rotation.z=Math.PI/2;for(let oe=0;oe<5;oe++){const I=new ae(new xt(.03,.36,.05),s);I.rotation.x=oe/5*Math.PI,I.position.x=j*.07,ne.add(I)}ne.add(F,$,ce),ne.position.set(j*(a/2-.05),.34,H*1.42),e.add(ne)}for(const j of[-1,1]){const H=new ae(ct(.36,.1,.05,.03),new Ct({color:"#f4f7fb",emissive:"#cfe2ff",emissiveIntensity:.3,roughness:.05,clearcoat:1}));H.position.set(j*.58,.78,2.29);const ne=new ae(ct(.34,.09,.05,.03),new Ct({color:"#8a0d12",emissive:"#5a0006",emissiveIntensity:.6,roughness:.1,clearcoat:1}));ne.position.set(j*.6,.8,-2.27),e.add(H,ne)}const d=new ae(ct(.7,.16,.04,.03),s);d.position.set(0,.6,2.3);const S=new ae(new Vt(.42,.11),new $e({color:"#111",roughness:.6}));S.position.set(0,.45,2.3),e.add(d,S);const y=new Rn;y.moveTo(1.25,.6),y.lineTo(1.25,.95),y.quadraticCurveTo(1,1.06,.82,1.04),y.quadraticCurveTo(.7,1.02,.69,.95),y.lineTo(.7,.78),y.quadraticCurveTo(.74,.62,.9,.6),y.closePath();const x=new ai(y,{depth:a-.16,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:3,curveSegments:16});x.rotateY(-Math.PI/2),x.translate((a-.16)/2,0,0);const D=new ae(x,t.carDashLeather);e.add(D);const T=new ae(ct(.24,.3,.75,.04),t.carDashLeather);T.position.set(0,.52,.32),e.add(T);const C=new ae(ct(.24,.14,.015,.01),new Ct({color:"#0d1117",emissive:"#14324d",emissiveIntensity:.6,roughness:.1,clearcoat:1}));C.position.set(0,.99,.74),C.rotation.x=-.25,e.add(C);const P=[];for(const j of[-1,1]){const H=new it,ne=new ae(ct(.2,.075,.03,.02),t.carChromeTrim),F=new ae(ct(.185,.062,.03,.016),new $e({color:"#07080a",roughness:1}));F.position.z=.004,H.add(ne,F);const $=[];for(let ce=0;ce<4;ce++){const oe=new ae(ct(.18,.026,.0035,.0015,1),t.carSlatMatte);oe.rotation.x=Math.PI/2-.25,oe.position.set(0,-.022+ce*.0147,.017),H.add(oe),$.push(oe)}H.position.set(j*.115,.88,.655),H.rotation.y=Math.PI,e.add(H),P.push({group:H,slats:$})}const w=new it,M=new ae(new Li(.18,.017,14,48),t.carDashLeather),L=new ae(new At(.06,.07,.05,24),o);L.rotation.x=Math.PI/2,w.add(M,L);for(const j of[0,Math.PI*.75,-Math.PI*.75]){const H=new ae(new xt(.03,.15,.015),o);H.position.set(Math.sin(j)*.09,-Math.cos(j)*.09,0),H.rotation.z=j,w.add(H)}w.position.set(-.4,.95,.5),w.rotation.x=-.35;const k=new ae(new At(.035,.05,.3,12),o);k.position.set(-.4,.9,.66),k.rotation.x=Math.PI/2-.35,e.add(w,k);const B=new Ct({color:"#2d2f33",roughness:.75,sheen:.4});for(const j of[-1,1]){const H=new it,ne=new ae(ct(.52,.5,.13,.06),B);ne.rotation.x=-Math.PI/2+.08,ne.position.y=.5;const F=new ae(ct(.5,.62,.12,.07),B);F.position.set(0,.84,-.28),F.rotation.x=-.22;const $=new ae(ct(.26,.16,.09,.05),B);$.position.set(0,1.22,-.37),$.rotation.x=-.2,H.add(ne,F,$),H.position.set(j*.42,0,-.15),e.add(H)}const U=new ae(ct(a-.3,.55,.14,.06),B);U.position.set(0,.85,-1.2),U.rotation.x=-.25,e.add(U);const G=new ae(ct(.24,.07,.02,.02),o);G.position.set(0,1.33,.6),e.add(G),Ln(e);for(const j of[g,_])j.castShadow=!1,j.receiveShadow=!1;e.traverse(j=>{j.material===r&&(j.castShadow=!1,j.receiveShadow=!1)});const N=new oh("#fff1dc",.9,2.2,2);return N.position.set(.2,1.3,.3),e.add(N),{car:e,vents:P}}function Yg(i){const e=new it;e.add(Vg(i)),e.add(_s(-6.5,-1.5,1.2),_s(7.5,-4,1.4),_s(-7.5,4.5,1),_s(8.5,5.5,1.1),_s(-3.5,-12,1.6),_s(4.5,-13,1.5)),e.add(Gg());const t=Wg(i);e.add(t.group);const n=Xg(i);e.add(n.group);const s=qg(i);s.car.position.set(3.7,0,1.6),s.car.rotation.y=-.25,e.add(s.car);const r=[],o=(Te,De)=>{const Be=new vt;return Be.position.copy(De),Te.add(Be),Be},a=zg(i),c=_e(-2.2,.06,1);a.group.position.copy(c),e.add(a.group);const l=c.y+a.plankTop,h=_e(c.x+.12,l-.002,c.z+.02),u=Og(i);u.position.copy(h),e.add(u);const p=Fg(i);e.add(p.group);const f={wood:i.woodPeg,steel:i.springSteel},g=Di(f);e.add(g.group);const _=Ng(i);_.group.position.set(h.x-.05,c.y,h.z-.5),e.add(_.group);const m=Di(f);m.restOnTable=!0,e.add(m.group);const d=_e(c.x-.32,c.y+.8+.0072,c.z+.16);r.push({key:"peg-jaw",section:"nail",object:g.anchors.jaw},{key:"peg-spring",section:"nail",object:g.anchors.spring},{key:"peg-handle",section:"nail",object:g.anchors.handle},{key:"nail",section:"nail",object:o(u,_e(0,Xs*.95,0))},{key:"hammer-head",section:"nail",object:o(p.group,_e(0,.03,.3))},{key:"hammer-handle",section:"nail",object:p.anchors.handle},{key:"board",section:"nail",object:o(e,_e(c.x+.3,l,c.z+.1))},{key:"safe-hand",section:"nail",object:_.anchors.safeHand},{key:"jaw",section:"hero",object:m.anchors.jaw},{key:"spring",section:"hero",object:m.anchors.spring},{key:"handle",section:"hero",object:m.anchors.handle},{key:"pivot",section:"hero",object:m.anchors.pivot},{key:"jaw",section:"play",object:m.anchors.jaw},{key:"spring",section:"play",object:m.anchors.spring},{key:"handle",section:"play",object:m.anchors.handle},{key:"pivot",section:"play",object:m.anchors.pivot});const S=_e(-.32,.2,-.92).normalize(),y=S.clone().negate(),x=_e(0,1,0).sub(y.clone().multiplyScalar(y.y)).normalize(),D=new A().crossVectors(x,y).normalize(),T=new Yt().setFromRotationMatrix(new nt().makeBasis(D,x,y)),C=D.clone(),P=new Yt().setFromAxisAngle(C,.5),w=y.clone().applyQuaternion(P).y>y.y?1:-1,M=Ys(_e(-1,0,0),_e(0,0,1)),L=(Te,De)=>{const Be=dt(Te,.5,.74)*3,pt=dt(Te,.84,.99)*2,ft=Math.min(3,Math.floor(Be+.5))+Math.min(2,Math.floor(pt+.5)),Lt=Math.min(.0475,ft<=3?ft*.011:.033+(ft-3)*.0073),bt=.12*(1-yt(dt(Te,.15,.24)));u.position.set(h.x,h.y-Lt,h.z),u.rotation.set(0,0,bt);const Mt=u.position.y+Xs;let Gt=.45+.55*yt(dt(Te,.27,.45))+Math.sin(De*1.6)*.02*(1-dt(Te,.27,.45));if(Te>=.5&&Te<.76){const Ue=Be%1;Gt=Be>=3?1:Math.pow(Math.abs(Math.cos(Math.PI*Ue)),.7)}else if(Te>=.76&&Te<.84)Gt=1;else if(Te>=.84){const Ue=pt%1;Gt=pt>=2?.6:Math.pow(Math.abs(Math.cos(Math.PI*Ue)),.7)}const Xn=_e(h.x,Mt+.059,h.z).clone().addScaledVector(S,.3),qn=new Yt().setFromAxisAngle(C,w*Gt*1.15),Yn=Xn.clone().add(_e(.02,.1,-.06).multiplyScalar(Gt));p.group.position.copy(Yn),p.group.quaternion.copy(qn).multiply(T);const E=l+.0055,V=_e(h.x+.03,E,h.z);let J=V.clone(),ee=.27;const X=yt(dt(Te,.02,.17));if(Te<.25)J=V.clone().add(_e(.07,.062,-.04).multiplyScalar(1-X)).add(_e(0,.012*(1-yt(dt(Te,.17,.24))),0)),ee=Te<.15?1:hn.lerp(1,.27,yt(dt(Te,.15,.2)));else if(Te>=.76){const Ue=yt(dt(Te,.78,.83));ee=hn.lerp(.27,.9,yt(dt(Te,.76,.79))),Te>.8&&(ee=hn.lerp(.9,0,yt(dt(Te,.83,.86)))),J=V.clone().add(_e(.09,.07,-.05).multiplyScalar(Ue))}g.group.position.copy(J),g.group.quaternion.copy(M),g.setOpen(ee);const Ae=J.clone().add(_e(.47*Ka,0,0));_.update({point:Yn,axis:y.clone().applyQuaternion(qn)},{point:Ae,axis:_e(0,1,0)},_e(h.x,Mt,h.z))},k=Di(f);s.car.add(k.group);const B=Bg(i);s.car.add(B);const U=new ae(new jt(.0035,16,12),i.oilDrop);U.scale.y=1.35,s.car.add(U);const G=s.vents[1].slats[2];G.updateWorldMatrix(!0,!1);const N=s.car.worldToLocal(G.getWorldPosition(new A)),j=220,H=new Float32Array(j*3),ne=new Float32Array(j);for(let Te=0;Te<j;Te++)ne[Te]=Math.random(),H[Te*3+2]=-Math.random()*.9;const F=new Ft;F.setAttribute("position",new on(H,3));const $=ci(64,64,Te=>{const De=Te.createRadialGradient(32,32,0,32,32,32);De.addColorStop(0,"rgba(255,255,255,1)"),De.addColorStop(.4,"rgba(255,255,255,0.45)"),De.addColorStop(1,"rgba(255,255,255,0)"),Te.fillStyle=De,Te.fillRect(0,0,64,64)}),ce=new E0(F,new Vl({color:"#9fe0b5",map:$,size:.018,transparent:!0,opacity:0,depthWrite:!1,blending:no}));ce.position.copy(N),ce.frustumCulled=!1,s.car.add(ce);const oe=Ys(_e(0,0,1),_e(0,1,0)),I=o(s.car,N.clone().add(_e(.03,.06,-.22)));r.push({key:"peg-wood",section:"vent",object:k.anchors.handle},{key:"peg-jaw",section:"vent",object:k.anchors.jaw},{key:"vent-slat",section:"vent",object:o(s.car,N.clone().add(_e(.06,0,-.01)))},{key:"oil-drop",section:"vent",object:U},{key:"aroma",section:"vent",object:I});const W=N.clone().add(_e(0,.065,-.1)),he=N.clone().add(_e(0,0,-.028)),re=(Te,De,Be)=>{let pt=oe.clone(),ft=W.clone(),Lt=0;Te<.25?pt=new Yt().setFromAxisAngle(_e(0,1,0),(1-yt(dt(Te,.12,.25)))*(De*.8%(Math.PI*2))).multiply(oe.clone()):Te>=.52&&(Lt=Te<.66?yt(dt(Te,.52,.56)):1-.65*yt(dt(Te,.66,.71)),ft=W.clone().lerp(he,yt(dt(Te,.55,.66)))),k.group.position.copy(ft),k.group.quaternion.copy(pt),k.setOpen(Lt),k.setSoak(yt(dt(Te,.32,.5)));const bt=yt(dt(Te,.25,.29))*(1-yt(dt(Te,.46,.5)));B.visible=bt>.01;const Mt=Math.PI*.85*bt,Gt=W.clone().add(_e(0,.035+.08*(1-bt),0));B.rotation.set(0,0,Mt),B.position.copy(Gt).sub(_e(-.105*Math.sin(Mt),.105*Math.cos(Mt),0));const Xn=dt(Te,.29,.46)*3%1;U.visible=Te>.29&&Te<.46,U.position.copy(Gt).lerp(W.clone().add(_e(0,.006,0)),Xn*Xn);const qn=yt(dt(Te,.75,.88)),Yn=ce.material;if(Yn.opacity=.75*qn,ce.visible=qn>.01,ce.visible){const E=F.getAttribute("position");for(let V=0;V<j;V++){const J=ne[V];let ee=E.getZ(V)-Be*(.18+J*.25),X=E.getX(V)+Math.sin(De*1.7+J*30)*Be*.03,Ae=E.getY(V)+Be*.02;ee<-.9&&(ee=0,X=(Math.random()-.5)*.16,Ae=(Math.random()-.5)*.04),E.setXYZ(V,X,Ae,ee)}E.needsUpdate=!0}},Ce=n.desk,Ee=tt.top,Ie=Di(f),Xe=Di(f),ue=Di(f);Ie.restOnTable=!0;const ge=kg(i);Ce.add(Ie.group,Xe.group,ue.group,ge);const R=Ys(_e(0,0,-1),_e(0,1,0)),Fe=_e(0,Ee+.0072,0);Ie.group.position.copy(Fe),Ie.group.quaternion.copy(R);const be=_e(0,Ee+.008,-.031),K=.1,Q=_e(0,Math.cos(K),-Math.sin(K)),Me=Ys(Q,_e(0,Math.sin(K),Math.cos(K))),se=be.clone().addScaledVector(Q,Ka*.5-.009),b=.52,v=_e(0,Math.cos(b),-Math.sin(b)),O=_e(0,Math.sin(b),Math.cos(b)),q=new Yt().setFromRotationMatrix(new nt().makeBasis(new A().crossVectors(v,O),v,O)),Y=_e(0,Ee+.0145,.004),Z=Y.clone().addScaledVector(v,.0775).addScaledVector(O,.0045),xe=tt.d/2,pe=Ys(_e(0,0,-1),_e(0,1,0)),le=_e(.42,Ee-tt.thick/2,xe+.0335),we=[Y.clone().add(_e(0,.002,.008)),_e(.02,Ee+.003,.05),_e(.18,Ee+.003,.16),_e(.36,Ee+.003,.28),_e(.415,Ee+.003,xe-.01),_e(.42,Ee-tt.thick/2+.004,xe+.045),_e(.425,Ee-.06,xe+.06),_e(.44,Ee-.35,xe+.05),_e(.46,.3,xe+.02)],ie=Hg(i,we);Ce.add(ie.mesh),r.push({key:"stand-upright",section:"phone",object:Xe.anchors.jaw},{key:"stand-base",section:"phone",object:Ie.anchors.handle},{key:"phone",section:"phone",object:o(ge,_e(.02,.05,.005))},{key:"clip-peg",section:"phone",object:ue.anchors.handle},{key:"clip-spring",section:"phone",object:ue.anchors.spring},{key:"cable",section:"phone",object:o(Ce,_e(.18,Ee+.003,.16))});const fe=Te=>{const De=yt(dt(Te,.03,.2));Ie.setOpen(Te<.2?yt(dt(Te,.02,.08))*(1-yt(dt(Te,.18,.23))):0),Xe.group.position.copy(se).add(_e(-.05,.12,.04).multiplyScalar(1-De)),Xe.group.quaternion.copy(Me).multiply(new Yt().setFromAxisAngle(_e(0,1,0),(1-De)*1.4));const Be=yt(dt(Te,.27,.46));ge.visible=Te>.25,ge.position.copy(Z).add(_e(0,.18,.06).multiplyScalar(1-Be)),ge.quaternion.copy(q).multiply(new Yt().setFromAxisAngle(_e(1,0,0),(1-Be)*.5));const pt=yt(dt(Te,.52,.66));ue.group.position.copy(le).add(_e(.06,.1,.12).multiplyScalar(1-pt)),ue.group.quaternion.copy(pe),ue.group.visible=Te>.48,ue.setOpen(Te<.52?0:1),ie.setDrawn(yt(dt(Te,.75,.95)))};e.updateMatrixWorld(!0);const Se=Ce.localToWorld(_e(-.33,Ee+.0072,.12));e.updateMatrixWorld(!0);const Re=(Te,De,Be)=>Ce.localToWorld(_e(Te,De,Be)),ve=(Te,De,Be)=>s.car.localToWorld(_e(Te,De,Be)),ze=_e(h.x,l+.03,h.z),ke={hero:Te=>{const De=-.55+Te*.5;return{pos:d.clone().add(_e(Math.sin(De)*.17,.045,Math.cos(De)*.17)),look:d.clone().add(_e(0,-.022,-.02))}},nailWide:()=>({pos:_e(c.x+1.3,1.65,c.z+3.1),look:_e(c.x-.1,.95,c.z-.3)}),nailClose:(Te,De=16/9)=>{const Be=-.42+Te*.3,pt=ze.clone().add(_e(Math.sin(Be)*.62,.36-Te*.05,Math.cos(Be)*.62)),ft=ze.clone().add(_e(-.03,.09,-.06)),Lt=qs((1.05-De)/.55);if(Lt<=.001)return{pos:pt,look:ft};const bt=ze.clone().add(_e(Math.sin(Be)*.84,.4-Te*.05,Math.cos(Be)*.84)),Mt=ze.clone().add(_e(.02,.105,-.05));return{pos:pt.lerp(bt,Lt),look:ft.lerp(Mt,Lt)}},carOutside:()=>({pos:ve(2.6,1.9,4.6),look:ve(0,.9,.6)}),carWindshield:()=>({pos:ve(.35,1.25,1.9),look:ve(.1,.95,.4)}),vent:(Te,De=16/9)=>{const Be=N,pt=.45-Te*.3,ft=ve(Be.x+Math.sin(pt)*.42,Be.y+.17,Be.z-Math.cos(pt)*.42),Lt=ve(Be.x-.02,Be.y+.02,Be.z-.06),bt=qs((1.05-De)/.55);if(bt<=.001)return{pos:ft,look:Lt};const Mt=.3-Te*.2,Gt=ve(Be.x+Math.sin(Mt)*.57,Be.y+.18,Be.z-Math.cos(Mt)*.57),In=ve(Be.x,Be.y+.005,Be.z-.05);return{pos:ft.lerp(Gt,bt),look:Lt.lerp(In,bt)}},carExit:()=>({pos:ve(1.8,1.6,-.6),look:_e(Ze.door.x,1.3,Ze.z1)}),door:()=>({pos:_e(Ze.door.x+.2,1.6,Ze.z1+3.2),look:_e(Ze.door.x,1.2,Ze.z1)}),doorway:()=>({pos:_e(Ze.door.x,1.55,Ze.z1+.2),look:_e(Ze.door.x-.3,1.1,Ze.z1-2)}),roomWide:()=>({pos:_e(tt.pos.x+.6,1.55,tt.pos.z+2.4),look:Re(.1,Ee,-.05)}),phone:(Te,De=16/9)=>{const Be=-.25+Te*.15,pt=Re(.27,Ee+.02,.2),ft=pt.clone().add(_e(Math.sin(Be)*.78,.42,Math.cos(Be)*.78)),Lt=qs((1.05-De)/.55);if(Lt<=.001)return{pos:ft,look:pt};const bt=Re(.01,Ee-.01,.02),Mt=bt.clone().add(_e(.12,.26,.58)),Gt=Re(.39,Ee-.07,.36),In=Gt.clone().add(_e(.16,.24,.48)),Xn=Re(.21,Ee-.07,.19),qn=Xn.clone().add(_e(.48,.48,.8)),Yn=yt(dt(Te,.4,.52)),E=yt(dt(Te,.68,.8)),V=bt.clone().lerp(Gt,Yn).lerp(Xn,E),J=Mt.clone().lerp(In,Yn).lerp(qn,E);return{pos:ft.lerp(J,Lt),look:pt.lerp(V,Lt)}},aerial:Te=>{const De=-.3+Te*.25;return{pos:_e(Math.sin(De)*15,11,Math.cos(De)*15+2),look:_e(.5,.5,-1.2)}},play:()=>({pos:Se.clone().add(_e(.08,.08,.13)),look:Se.clone().add(_e(0,.012,0))})},Oe=new it;Oe.visible=!1,e.add(Oe);const z=Di(f,!1);z.group.scale.setScalar(2.4);const ye=new it;ye.position.set(-1.7,5.6,7.3),ye.add(z.group),Oe.add(ye);const te=Te=>ci(128,168,De=>{De.fillStyle="#c2512d",De.beginPath(),De.arc(64,60,52,Math.PI,0),De.quadraticCurveTo(116,110,64,164),De.quadraticCurveTo(12,110,12,60),De.fill(),De.fillStyle="#fffaf2",De.beginPath(),De.arc(64,60,36,0,Math.PI*2),De.fill(),De.fillStyle="#c2512d",De.font="bold 44px sans-serif",De.textAlign="center",De.textBaseline="middle",De.fillText(`0${Te}`,64,62)}),de=[_e(c.x,2.2,c.z),s.car.position.clone().add(_e(0,2.5,0)),_e(Ze.door.x,3.3,Ze.z1+.6)],Le=de.map((Te,De)=>{const Be=new b0(new Nl({map:te(De+1),transparent:!0,depthWrite:!1}));return Be.scale.set(.9,1.18,1),Be.position.copy(Te),Oe.add(Be),Be}),Pe=new Ci([_e(c.x+.4,.09,c.z+1),_e(-.4,.04,2.9),_e(1.9,.04,3.4),s.car.position.clone().add(_e(-1.4,.04,1)),_e(1.9,.04,.6),_e(Ze.door.x,.04,Ze.z1+.9)],!1,"centripetal"),qe=Math.floor(Pe.getLength()/.32),ot=new w0(new jt(.07,12,8),new $e({color:"#e0663a",emissive:"#c2512d",emissiveIntensity:.6,roughness:.4}),qe),Pt=Array.from({length:qe},(Te,De)=>Pe.getPointAt(De/(qe-1)));Oe.add(ot);const et=new nt,Wt=new Yt,Zt=new A,Js=(Te,De,Be,pt)=>{const ft=qs(Te);if(Oe.visible=ft>.01,!Oe.visible)return;const Lt=yt(ft);ye.scale.setScalar(Math.max(.001,Lt)),Be&&pt&&ye.position.copy(pt).lerp(Be,.55).add(_e(0,-.35,0)),ye.position.y+=Math.sin(De*1.2)*.1,ye.rotation.set(-.62,Math.sin(De*.5)*.45,.12+Math.sin(De*.7)*.06,"YXZ"),z.setOpen(Math.sin(De*1.6)*.5+.5),Le.forEach((bt,Mt)=>{bt.position.y=de[Mt].y+Math.sin(De*2+Mt*1.3)*.12,bt.material.opacity=yt(dt(ft,.2+Mt*.2,.45+Mt*.2))});for(let bt=0;bt<qe;bt++){const Mt=bt/(qe-1),Gt=Mt<=ft*1.05?1:0,In=.75+.6*Math.max(0,Math.cos(Mt*18-De*3.2));Zt.setScalar(Gt*In),et.compose(Pt[bt],Wt,Zt),ot.setMatrixAt(bt,et)}ot.instanceMatrix.needsUpdate=!0};return{root:e,anchors:r,heroPeg:m,HERO_SPOT:d,PLAY_SPOT:Se,doorPivot:t.doorPivot,shots:ke,poseNail:L,poseVent:re,posePhone:fe,poseSummary:Js,focus:{yard:_e(c.x+1.5,0,c.z),car:s.car.position.clone(),study:tt.pos.clone()}}}function $g(i){const e=window.matchMedia("(pointer: coarse)"),t=new x0({canvas:i,antialias:!0,powerPreference:"high-performance"});t.outputColorSpace=Bt,t.toneMapping=uc,t.toneMappingExposure=.62,t.shadowMap.enabled=!0,t.shadowMap.type=ac;const n=new Ul;n.fog=new Pa("#cfdbe6",30,120);const s=new Ws;s.scale.setScalar(900);const r=s.material.uniforms;r.turbidity.value=4.5,r.rayleigh.value=1.4,r.mieCoefficient.value=.004,r.mieDirectionalG.value=.82;const o=new A().setFromSphericalCoords(1,hn.degToRad(52),hn.degToRad(35));r.sunPosition.value.copy(o),n.add(s);const a=new Ea(t),c=new Ul,l=new Ws;l.scale.setScalar(900),l.material.uniforms.sunPosition.value.copy(o);for(const oe of["turbidity","rayleigh","mieCoefficient","mieDirectionalG"])l.material.uniforms[oe].value=r[oe].value;c.add(l);const h=a.fromScene(c,0,.1,1e3);n.environment=h.texture,n.environmentIntensity=.85;const u=new cg("#fff1dc",3.4);u.position.copy(o).multiplyScalar(20),u.castShadow=!0,u.shadow.mapSize.set(2048,2048),u.shadow.bias=-15e-5,u.shadow.normalBias=.015,u.shadow.camera.near=1,u.shadow.camera.far=60,n.add(u,u.target);const p=new ig("#dfefff","#6b5a45",.35);n.add(p);const f=new en(40,1,.01,1500);f.position.set(0,1.6,6);const g=new A(0,1,0),_=Math.min(8,t.capabilities.getMaxAnisotropy()),m=Eg(_),d=Yg(m);n.add(d.root);const S=new As({color:"#0b0d10",transparent:!0,opacity:0,depthTest:!1,depthWrite:!1}),y=new ae(new Vt(2,2),S);y.position.z=-.05,y.renderOrder=999,y.frustumCulled=!1,f.add(y),n.add(f);const x=new A,D=(oe,I)=>{x.copy(oe),u.target.position.copy(oe),u.position.copy(oe).addScaledVector(o,25);const W=u.shadow.camera;W.right!==I&&(W.left=-I,W.right=I,W.top=I,W.bottom=-I,W.updateProjectionMatrix())};D(new A(-1.5,0,.5),4);const T=new dg(f,i);T.enabled=!1,i.style.touchAction=e.matches?"pan-y pinch-zoom":"none",T.enableDamping=!0,T.enablePan=!1,T.minDistance=.1,T.maxDistance=.32;const C=new lg,P=new me;let w=!1,M=0;const L=d.heroPeg,k=oe=>{if(!w)return;const I=i.getBoundingClientRect();P.set((oe.clientX-I.left)/I.width*2-1,-((oe.clientY-I.top)/I.height)*2+1),C.setFromCamera(P,f),C.intersectObject(L.group,!0).length&&(M=M>.5?0:1)};i.addEventListener("click",k);const B=()=>{const oe=i.clientWidth,I=i.clientHeight,W=w&&oe>1e3;f.fov=oe/I<.8?58:40,w?(W&&(f.fov=Math.max(f.fov,52)),f.setViewOffset(oe,I,W?oe*.24:0,W?0:I*.19,oe,I)):f.clearViewOffset();const he=Math.tan(hn.degToRad(f.fov/2))*.05*1.2;y.scale.set(he*f.aspect,he,1)};let U=0,G=0,N=0;const j=()=>{const oe=i.clientWidth,I=i.clientHeight,W=Math.min(window.devicePixelRatio||1,2);!oe||!I||oe===U&&I===G&&W===N||(U=oe,G=I,N=W,t.setDrawingBufferSize(oe,I,W),f.aspect=oe/I,B())};j(),window.addEventListener("resize",j);const H={scene:n,camera:f,renderer:t,peg:L,props:d,labelAnchors:d.anchors,look:g,onFrame:null,setFade(oe,I){S.opacity=hn.clamp(oe,0,1),I!==void 0&&S.color.set(I),y.visible=S.opacity>.002},setFocus:D,setInteractive(oe){if(w!==oe){if(w=oe,T.enabled=oe,B(),oe){const I=d.shots.play();f.position.copy(I.pos),T.target.copy(I.look),T.update(),M=0}i.style.pointerEvents=oe?"auto":"none",i.style.cursor=oe?"grab":"default"}},setLanguage(){},dispose(){cancelAnimationFrame($),window.removeEventListener("resize",j),i.removeEventListener("click",k),T.dispose(),h.dispose(),a.dispose(),t.dispose()}},ne=performance.now();let F=ne,$=0;const ce=()=>{var he;$=requestAnimationFrame(ce);const oe=performance.now(),I=Math.min((oe-F)/1e3,.05);F=oe;const W=(oe-ne)/1e3;(he=H.onFrame)==null||he.call(H,I,W),w?(L.setOpen(hn.damp(L.open,M,10,I)),T.update()):f.lookAt(g),t.render(n,f)};return ce(),H}const jg=""+new URL("hero-DQxdqE5e.mp3",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,Zg=""+new URL("nail-0-xV1qJ4is.mp3",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,Kg=""+new URL("nail-1-Cq12rWOy.mp3",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,Jg=""+new URL("nail-2-C8yayD9F.mp3",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,Qg=""+new URL("nail-3-Wxb498IZ.mp3",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,e_=""+new URL("phone-0-BSww9x_b.mp3",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,t_=""+new URL("phone-1-DR0t8PYS.mp3",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,n_=""+new URL("phone-2-CqU1POTd.mp3",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,i_=""+new URL("phone-3-C0cjtZ00.mp3",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,s_=""+new URL("play-8d9xss96.mp3",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,r_=""+new URL("summary-JawH8FvV.mp3",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,o_=""+new URL("vent-0-IEW6rH5w.mp3",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,a_=""+new URL("vent-1-B1EvoKbG.mp3",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,c_=""+new URL("vent-2-BmTd1MAL.mp3",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,l_=""+new URL("vent-3-2kVhpALM.mp3",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,h_=""+new URL("hero-DcDq_3bK.mp3",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,u_=""+new URL("nail-0-BUOjNCgQ.mp3",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,d_=""+new URL("nail-1-DUDiEIcQ.mp3",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,p_=""+new URL("nail-2-D-ZcTIo7.mp3",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,f_=""+new URL("nail-3-t57qwPBA.mp3",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,m_=""+new URL("phone-0-Bn9WPTCh.mp3",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,g_=""+new URL("phone-1--be2WSxB.mp3",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,__=""+new URL("phone-2-D1lR9_CC.mp3",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,v_=""+new URL("phone-3-B2k1Jckt.mp3",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,x_=""+new URL("play-CXzpx8eR.mp3",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,y_=""+new URL("summary-CkIbXvaT.mp3",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,b_=""+new URL("vent-0-CrOxBCy0.mp3",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,M_=""+new URL("vent-1-Dyouk-Hi.mp3",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,S_=""+new URL("vent-2--rpRSIPm.mp3",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,w_=""+new URL("vent-3-DXHvDz-P.mp3",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href,E_=["hero","nail","vent","phone","summary","play"],Kr={en:{pageTitle:"One Peg, Three Unexpected Uses — 3D Interactive Presentation",brandText:"CLOTHES PEG · 3D DECK",canvasLabel:"Interactive 3D wooden clothes peg showcase",railLabel:"Presentation sections",controlsLabel:"Slide navigation controls",keyHint:"↑ / ↓ · Space · A Autoplay · 1–6 · F",navLabels:["Moodboard","01 Nail Grip","02 Car Diffuser","03 Phone & Cable","Summary","Peg Challenge"],prevLabel:"↑ Prev",prevAriaLabel:"Previous section or step",nextLabel:"Next ↓",nextAriaLabel:"Next step or section",fullscreenLabel:"Fullscreen",exitFullscreenLabel:"Exit Fullscreen",fullscreenAriaLabel:"Toggle fullscreen mode",tipLabel:"Tip:",stepWord:"Step",scrollCue:"Scroll or ↓",hero:{eyebrow:"Everyday Design Reimagined",title:"One Clothes Peg, Three Unexpected Uses",subtitle:"Follow one birch-and-steel clothes peg from an outdoor workbench, into a car cabin, and back to a home desk. Press Autoplay for hands-free voice narration, or step through in 3D.",ctaLabel:"Start 3D Scroll Demo ↓",scrollHint:"Or scroll down to lift the poster and enter the 3D scenes",specs:["01 · Outdoors · Nail Grip","02 · In Car · Vent Diffuser","03 · Indoors · Phone & Cable"]},useCases:{nail:{key:"nail",index:"01 / 03",sceneBadge:"Outdoor Workshop",property:"Jaw Clamp Force",accent:"terracotta",title:"Safety Nail Holder",tagline:"Keep fingers safely back while hammering small nails outdoors.",whyUnique:"Turns spring tension into a rigid wooden spacer so your hand grips the rear handle instead of the strike zone.",steps:["Squeeze the peg handles and clamp the nail shaft upright against the board.","Hold only the far peg handle while raising the claw hammer into position.","Drive the nail firmly with controlled hammer taps while fingers stay clear.","Release the peg jaws once the nail bites cleanly into the timber."],tip:"Use the inner jaw notch near the coil for thicker panel pins or picture hooks."},vent:{key:"vent",index:"02 / 03",sceneBadge:"Inside the Car",property:"Porous Natural Wood",accent:"botanical",title:"DIY Car Vent Diffuser",tagline:"Slow-release cabin freshness from raw birch grain with zero plastic.",whyUnique:"Unfinished birch fibers drink in essential oils and diffuse scent steadily as cool dashboard airflow passes over.",steps:["Pick an unpainted wooden peg whose open grain absorbs liquid like a sponge.","Drip 3–5 drops of essential oil onto the flat wooden arms before clipping.","Clamp the peg jaws firmly onto the center AC vent slat inside the car.","Run the cabin fan softly so steady airflow carries clean scent forward."],tip:"Refresh with two oil drops weekly — no batteries or synthetic refills needed."},phone:{key:"phone",index:"03 / 03",sceneBadge:"Home Desk",property:"Frame + Spring Geometry",accent:"steel",title:"Phone Stand & Desk Cable Dock",tagline:"A dual-peg viewing stand indoors plus a spring-eye cord keeper.",whyUnique:"Uses one crossed peg as a tilted phone easel while a desk-edge peg routes charging cords through its steel coil.",steps:["Lock one upright peg onto a flat base peg to form an angled tabletop easel.","Rest the smartphone securely against the tilted wood frame for viewing.","Clip a third peg onto the oak desk rim with its steel spring facing outward.","Thread the braided charging cord through the spring eye so it never drops."],tip:"Ideal for cramped study desks, bedside tables, or propping presenter notes."}},summary:{eyebrow:"Takeaway Recap",title:"Three Material Properties, Zero Waste",subtitle:"One simple everyday clamp solves three problems from yard to car to home.",cards:[{number:"01",accent:"terracotta",property:"Outdoors · Jaw Clamp Force",use:"Safety Nail Holder"},{number:"02",accent:"botanical",property:"Inside Car · Porous Wood",use:"Car Vent Diffuser"},{number:"03",accent:"steel",property:"Home Desk · Frame + Coil",use:"Phone Stand & Cable Dock"}],closingCue:"Thank You — Questions?"},play:{eyebrow:"Interactive Q&A Sandbox",title:"Explore the Clothes Peg in 3D",instruction:"Drag in the open stage to orbit 360° and click the wooden peg to snap its jaws.",backLabel:"Back to Start ↑"},narration:{hero:"Hey everyone! Welcome to One Clothes Peg, Three Unexpected Uses. Before we dive into 3D, check out this moodboard — one humble wooden spring peg is about to save your fingers, freshen your car, and rescue your phone. Let’s roll!",useCases:{nail:{intro:"Stop number one, outdoors! Ever whacked your own thumb trying to hammer a tiny nail? Yeah, ouch. Meet the Safety Nail Holder!",steps:["Squeeze the back handles and clamp that tiny nail upright on the board — your fingers stay safely out of the splash zone.","Hold only the far end of the peg while you line up the claw hammer right over the nail head.","Tap it in nice and steady! The peg takes all the risk while your fingers chill way back.","Once the nail bites firmly into the wood, pop the peg off and tap it flush. Zero bruised thumbs!"]},vent:{intro:"Next stop, hop inside the car! Forget pricey plastic air fresheners — raw birch wood is secretly a tiny scent sponge.",steps:["Grab an unpainted wooden peg so those open natural wood pores can soak up fragrance fast.","Drip three to five drops of your favorite essential oil right onto the wooden arms.","Clip the peg straight onto your dashboard air-con vent slat — takes two seconds!","Kick on a gentle breeze, and boom — fresh natural scent all across the cabin with zero plastic waste."]},phone:{intro:"Final stop, back to your home desk! Three simple pegs are about to upgrade your setup into a phone easel and cable catcher.",steps:["Snap one upright peg onto a flat base peg to build a neat angled mini-easel in seconds.","Prop your smartphone right into the wooden cradle — hands-free viewing with zero wobble.","Now clip a third peg onto the oak desk edge with its round steel spring facing out.","Thread your charging cable through the spring eye, and say goodbye to fishing behind the desk forever!"]}},summary:"Pretty clever, right? One everyday clothes peg, three real-life hacks — strong jaw grip outdoors, porous wood in the car, and clever spring geometry at your desk. Zero waste, maximum utility!",play:"Now it’s quiz time! Try the four quick questions in the Peg Challenge to test your memory — and go ahead, spin and click the 3D peg too!"}}},T_=Object.assign({"./assets/audio/en-ana/hero.mp3":jg,"./assets/audio/en-ana/nail-0.mp3":Zg,"./assets/audio/en-ana/nail-1.mp3":Kg,"./assets/audio/en-ana/nail-2.mp3":Jg,"./assets/audio/en-ana/nail-3.mp3":Qg,"./assets/audio/en-ana/phone-0.mp3":e_,"./assets/audio/en-ana/phone-1.mp3":t_,"./assets/audio/en-ana/phone-2.mp3":n_,"./assets/audio/en-ana/phone-3.mp3":i_,"./assets/audio/en-ana/play.mp3":s_,"./assets/audio/en-ana/summary.mp3":r_,"./assets/audio/en-ana/vent-0.mp3":o_,"./assets/audio/en-ana/vent-1.mp3":a_,"./assets/audio/en-ana/vent-2.mp3":c_,"./assets/audio/en-ana/vent-3.mp3":l_,"./assets/audio/en-ava/hero.mp3":h_,"./assets/audio/en-ava/nail-0.mp3":u_,"./assets/audio/en-ava/nail-1.mp3":d_,"./assets/audio/en-ava/nail-2.mp3":p_,"./assets/audio/en-ava/nail-3.mp3":f_,"./assets/audio/en-ava/phone-0.mp3":m_,"./assets/audio/en-ava/phone-1.mp3":g_,"./assets/audio/en-ava/phone-2.mp3":__,"./assets/audio/en-ava/phone-3.mp3":v_,"./assets/audio/en-ava/play.mp3":x_,"./assets/audio/en-ava/summary.mp3":y_,"./assets/audio/en-ava/vent-0.mp3":b_,"./assets/audio/en-ava/vent-1.mp3":M_,"./assets/audio/en-ava/vent-2.mp3":S_,"./assets/audio/en-ava/vent-3.mp3":w_}),gh={en:[{id:"en-ava",lang:"en",label:"Voice: Ava (Upbeat)",shortLabel:"Ava · Upbeat"},{id:"en-ana",lang:"en",label:"Voice: Ana (Playful)",shortLabel:"Ana · Playful"}]},A_=i=>i&&!/[.!?]$/.test(i)?`${i}.`:i;function Jr(i){const e=Kr.en.narration;if(i==="hero")return e.hero;if(i==="summary")return e.summary;if(i==="play")return e.play;const t=/^(nail|vent|phone)-([0-3])$/.exec(i);if(t){const n=t[1],s=Number(t[2]),r=e.useCases[n],o=A_(r.steps[s]??"");return s===0?`${r.intro} Step 1. ${o}`:`Step ${s+1}. ${o}`}return""}function C_(i,e){return T_[`./assets/audio/${i}/${e}.mp3`]??null}const R_={en:{play:"Autoplay",pause:"Pause",aria:"Play the presentation automatically with narration",voiceAria:"Switch narrator voice style"}},P_=i=>i<.5?2*i*i:1-Math.pow(-2*i+2,2)/2;function L_(){var Me,se;const i=()=>"en",e="speechSynthesis"in window?window.speechSynthesis:null,t=window.matchMedia("(max-width: 860px), (pointer: coarse)"),n=()=>t.matches,s=document.createElement("div");s.className="autoplay-dock",Object.assign(s.style,{position:"fixed",left:"max(12px, env(safe-area-inset-left))",bottom:"calc(0.85rem + env(safe-area-inset-bottom))",zIndex:"30",display:"flex",alignItems:"center",gap:"4px",pointerEvents:"none",fontFamily:"inherit"});const r=document.createElement("details");r.className="autoplay-caption",r.hidden=!0;const o=document.createElement("summary");o.textContent="Transcript";const a=document.createElement("p");a.setAttribute("aria-live","polite"),r.append(o,a);const c=document.createElement("button");c.type="button",Object.assign(c.style,{pointerEvents:"auto",display:"inline-flex",alignItems:"center",gap:"8px",padding:"0 10px",minHeight:"36px",borderRadius:"999px",border:"none",cursor:"pointer",fontWeight:"700",fontSize:"13px",background:"#c2512d",color:"#fff",boxShadow:"0 6px 18px rgba(194,81,45,0.35)",fontFamily:"inherit"});const l=document.createElement("button");l.type="button",l.className="autoplay-voice-btn",Object.assign(l.style,{pointerEvents:"auto",display:"inline-flex",alignItems:"center",gap:"6px",padding:"0 8px",minHeight:"36px",borderRadius:"999px",border:"1px solid rgba(255,255,255,0.65)",cursor:"pointer",fontWeight:"600",fontSize:"12px",background:"rgba(255, 252, 246, 0.94)",color:"#30251e",boxShadow:"0 4px 14px rgba(24,18,12,0.16)",backdropFilter:"blur(8px)",fontFamily:"inherit"}),s.append(r,l,c),document.body.append(s);let h=!1,u=!1,p=null,f="",g=!1;const _=()=>{g=!0};a.addEventListener("pointerdown",_,{passive:!0}),a.addEventListener("touchstart",_,{passive:!0}),a.addEventListener("wheel",_,{passive:!0});const m=(b,v,O=!1)=>{(O||b!==f)&&(f=b,a.textContent=b,a.scrollTop=0,g=!1);const q=v&&!!b;r.hidden=!q,q&&n()&&(r.open=!0)},d=()=>{h||u||(n()&&p?m(Jr(p),!0):(r.hidden=!0,n()||(r.open=!1)))},S=()=>{if(h||u){n()&&!r.hidden&&(r.open=!0);return}d()};(Me=t.addEventListener)==null||Me.call(t,"change",S);const y=()=>document.body.classList.toggle("has-transcript",!r.hidden),x=new MutationObserver(y);x.observe(r,{attributes:!0,attributeFilter:["hidden"]}),y();const D={en:0},T=()=>gh[i()][D[i()]],C=()=>{const b=i(),v=R_[b],O=T();c.innerHTML=h?`<span aria-hidden="true">❚❚</span><span>${v.pause}</span>`:`<span aria-hidden="true">▶</span><span>${v.play}</span>`,c.setAttribute("aria-label",v.aria),c.setAttribute("aria-pressed",String(h)),l.innerHTML=`<span aria-hidden="true">🎙</span><span>${O.shortLabel}</span><span aria-hidden="true">↻</span>`,l.setAttribute("aria-label",`${v.voiceAria}: ${O.label}`),l.title=O.label};C();const P=new MutationObserver(C);P.observe(document.documentElement,{attributes:!0,attributeFilter:["lang"]});let w=[];const M=()=>{w=(e==null?void 0:e.getVoices())??[]};M(),(se=e==null?void 0:e.addEventListener)==null||se.call(e,"voiceschanged",M);const L=b=>{const v=q=>w.find(Y=>q.test(Y.lang)),O=["Natural","Aria","Jenny","Google UK English","Hazel","Google US English","Zira"];for(const q of O){const Y=w.find(Z=>/^en/i.test(Z.lang)&&Z.name.includes(q));if(Y)return Y}return v(/^en/i)??null},k=new Audio;let B=!1;const U=b=>{B!==b&&(B=b,window.dispatchEvent(new CustomEvent("peg:narration",{detail:{active:b}})))};let G;const N={usingAudio:!1,fallbackAt:0},j=()=>{G==null||G(),k.pause()},H=(b,v)=>{if(!e||!b){v();return}e.cancel();const O=new SpeechSynthesisUtterance(b),q=L();q&&(O.voice=q),O.lang=(q==null?void 0:q.lang)??"en-GB",O.rate=1.15,O.pitch=1.08;const Y=()=>{window.clearTimeout(Z),O.onend=O.onerror=null,G===Y&&(G=void 0),v()},Z=window.setTimeout(Y,1e3+b.length*75);G=Y,O.onend=O.onerror=Y,e.speak(O)};let ne=0;const F=(b,v,O=!0)=>new Promise(q=>{m(b,O,!0);let Y=0;const Z=()=>{Y===ne&&U(!1),q()};if(!b){N.usingAudio=!1,N.fallbackAt=0,Z();return}Y=++ne,j(),e==null||e.cancel(),U(!0);const xe=v?C_(T().id,v):null;if(xe){N.usingAudio=!0,N.fallbackAt=0;let pe=!1,le=0;const we=ve=>{window.clearTimeout(le),le=window.setTimeout(()=>{k.pause(),fe()},ve)},ie=()=>pe?!1:(pe=!0,window.clearTimeout(le),k.onloadedmetadata=null,k.onended=null,k.onerror=null,G=void 0,!0),fe=()=>{ie()&&Z()},Se=()=>{ie()&&(k.pause(),N.usingAudio=!1,N.fallbackAt=performance.now(),Y===ne?H(b,Z):Z())};we(Math.max(15e3,b.length*140)),G=fe,k.onloadedmetadata=()=>{Number.isFinite(k.duration)&&k.duration>0&&we(Math.max(15e3,Math.ceil((k.duration+6)*1e3)))};const Re=new URL(xe,window.location.href).href;if(k.src===Re&&!k.error){try{k.currentTime=0}catch{}Number.isFinite(k.duration)&&k.duration>0&&we(Math.max(15e3,Math.ceil((k.duration+6)*1e3)))}else k.src=xe;k.onended=fe,k.onerror=Se,k.play().catch(Se);return}N.usingAudio=!1,N.fallbackAt=performance.now(),H(b,Z)}),$=()=>{const b=document.getElementById("stage"),v=(b==null?void 0:b.clientHeight)||window.innerHeight,O=Array.from(document.querySelectorAll("[data-section]")),q=[];return O.forEach((Y,Z)=>{const xe=Y.getBoundingClientRect().top+window.scrollY,pe=Math.max(0,Y.offsetHeight-v);Z>0&&q.push({from:xe-v,to:Math.ceil(xe)+1,minMs:2200});const le=Y.dataset.section;if(le==="nail"||le==="vent"||le==="phone")for(let we=0;we<4;we++){const ie=xe+pe*we/4,fe=we===0?Math.ceil(xe)+1:Math.ceil(ie)+1,Se=Math.max(fe,Math.floor(xe+pe*(we+1)/4)-2),Re=`${le}-${we}`;q.push({from:fe,to:Se,minMs:3e3,text:Jr(Re),audioKey:Re})}else if(le==="hero"||le==="summary"||le==="play"){const we=le==="hero"?0:xe;q.push({from:we,to:we+pe,minMs:le==="play"?2e3:1800,text:Jr(le),audioKey:le})}}),q};let ce=0,oe=0,I;const W=(b,v,O,q,Y,Z)=>new Promise(xe=>{const pe=performance.now();let le=!1;const we=()=>{le||(le=!0,I===we&&(I=void 0),xe())};I=we;const ie=()=>{if(q!==ce){we();return}let fe=0;if(Y&&N.usingAudio)Number.isFinite(k.duration)&&k.duration>0&&(fe=Math.min(1,Math.max(0,k.currentTime/k.duration)));else{const Se=Y&&N.fallbackAt>pe?N.fallbackAt:pe;fe=Math.min(1,Math.max(0,(performance.now()-Se)/O))}if(v>b){const Se=Y?fe:P_(fe);window.scrollTo({top:b+(v-b)*Se,behavior:"instant"})}if(Y&&!g&&!r.hidden){const Se=a.scrollHeight-a.clientHeight;if(Se>2){const Re=Math.min(1,Math.max(0,(fe-.18)/.6599999999999999));a.scrollTop=Re*Se}}if(Y&&N.usingAudio){if(Z()){v>b&&window.scrollTo({top:v,behavior:"instant"}),we();return}oe=requestAnimationFrame(ie);return}fe<1?oe=requestAnimationFrame(ie):we()};ie()}),he=async()=>{const b=++ce;h=!0,C();const v=$(),O=window.scrollY;let q=v.findIndex(Y=>Y.to>O+4||!!Y.text&&Y.to-Y.from<=20&&O>=Y.from-4&&O<=Y.to+24);for(q<0&&(q=0,window.scrollTo({top:0,behavior:"instant"})),v[q]&&!v[q].text&&(k.src="data:audio/wav;base64,UklGRnQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YVAAAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==",k.play().catch(()=>{}));q<v.length;q++){if(b!==ce)return;const Y=v[q],Z=Math.max(Y.from,Math.min(window.scrollY,Y.to)),xe=Y.text?Y.text.split(/\s+/).length:0,pe=Y.to-Y.from,le=pe>0?(Y.to-Z)/pe:1,we=Math.max(Y.minMs,xe*270+400)*le;if(!Y.text)r.hidden=!0,await W(Z,Y.to,Math.max(we,600),b,!1,()=>!0);else{let ie=!1;const fe=F(Y.text,Y.audioKey,!0).finally(()=>{ie=!0});await Promise.all([W(Z,Y.to,Math.max(we,600),b,!0,()=>ie),fe])}if(b!==ce)return;await new Promise(ie=>setTimeout(ie,Y.text?150:0))}b===ce&&re()},re=()=>{ce++,cancelAnimationFrame(oe),I==null||I(),ne++,j(),e==null||e.cancel(),U(!1),h=!1,u=!1,C(),d()},Ce=()=>h?re():void he();c.addEventListener("click",b=>{b.stopPropagation(),Ce()}),l.addEventListener("click",b=>{b.stopPropagation();const v=i();D[v]=(D[v]+1)%gh[v].length,C()});const Ee=".autoplay-dock, .icon-btn, #btn-fullscreen",Ie="#btn-prev, #btn-next, #btn-start, #btn-top, .rail-btn, .step-item, .peg-quiz-panel",Xe=b=>b.target instanceof Element?b.target:null,ue=b=>{var v;return!!((v=Xe(b))!=null&&v.closest(Ee))||s.contains(b.target)},ge=b=>{h&&!ue(b)&&re()},R=b=>{var v;!h||ue(b)||(v=Xe(b))!=null&&v.closest(Ie)&&re()},Fe=b=>{var O;const v=(O=b.target)==null?void 0:O.tagName;if(!(v==="INPUT"||v==="TEXTAREA"||r.contains(b.target))){if(b.key==="a"||b.key==="A"){b.preventDefault(),Ce();return}h&&b.target!==c&&b.target!==l&&re()}};return window.addEventListener("wheel",ge,{passive:!0}),window.addEventListener("touchstart",ge,{passive:!0}),window.addEventListener("keydown",Fe,!0),window.addEventListener("pointerdown",R,!0),window.addEventListener("click",R,!0),{playStep:(b,v)=>{re();const O=ce;u=!0;const q=`${b}-${v}`,Y=Jr(q);return F(Y,q,n()).finally(()=>{O===ce&&(u=!1,d())})},setScrollTranscript:b=>{p=b,d()},stop:re,dispose:()=>{var b;re(),P.disconnect(),x.disconnect(),document.body.classList.remove("has-transcript"),(b=t.removeEventListener)==null||b.call(t,"change",S),a.removeEventListener("pointerdown",_),a.removeEventListener("touchstart",_),a.removeEventListener("wheel",_),window.removeEventListener("wheel",ge),window.removeEventListener("touchstart",ge),window.removeEventListener("keydown",Fe,!0),window.removeEventListener("pointerdown",R,!0),window.removeEventListener("click",R,!0),s.remove()}}}const _h=["nail","vent","phone"],I_=`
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
`;function D_(i,e,t){const n=document.createElement("style");n.textContent=I_,document.head.append(n);const s=_=>{const m=document.createElement("div");return m.className=_,document.body.append(m),m},r=s("step-chip"),o=s("step-callout");o.innerHTML='<div class="step-callout-header"><span class="step-no"></span><button type="button" class="step-listen">Listen</button></div><span class="step-text"></span>';const a=o.querySelector(".step-no"),c=o.querySelector(".step-text"),l=o.querySelector(".step-listen");let h="",u,p;l.addEventListener("click",()=>{if(p){e();return}if(!u)return;const{section:_,index:m}=u;p=i(_,m),l.textContent="Stop",p.finally(()=>{p=void 0,l.textContent="Listen"})});const f=()=>{h&&(r.classList.remove("step-on"),o.classList.remove("step-on"),t(null),h="",u=void 0)};return{update:(_,m)=>{var C,P,w,M,L,k,B;if(!_||!_h.includes(_)){f();return}const d=document.querySelector(`[data-section="${_}"]`),S=d?Array.from(d.querySelectorAll(".step-item")):[];if(!d||!S.length){f();return}const y=S.length,x=Math.min(y-1,Math.floor(m*y)),D=`${_}`;if(!h.startsWith(D)){const U=((P=(C=d.querySelector(".card-index"))==null?void 0:C.textContent)==null?void 0:P.trim())??"",G=((M=(w=d.querySelector(".card-title"))==null?void 0:w.textContent)==null?void 0:M.trim())??"",N=((k=(L=d.querySelector(".scene-badge"))==null?void 0:L.textContent)==null?void 0:k.trim())??"";r.innerHTML=`<span class="idx">${U}</span><span>${G}</span><span class="badge">${N}</span>`}r.classList.add("step-on");const T=`${D}|${x}`;if(T!==h){a.textContent=`Step ${x+1} / ${y}`;const U=S[x].querySelectorAll("span");c.textContent=(((B=U[U.length-1])==null?void 0:B.textContent)??S[x].textContent??"").trim(),u={section:_,index:x},t(`${_}-${x}`),h=T}o.classList.add("step-on")},dispose(){f(),n.remove();for(const _ of[r,o])_.remove()}}}function U_(i,e,t){const{camera:n,look:s,props:r}=i,o=Array.from(document.querySelectorAll("[data-section]")),a=o.map(I=>I.dataset.section??""),c=o.length,l=window.matchMedia("(prefers-reduced-motion: reduce)").matches,h=I=>Math.min(1,Math.max(0,I)),u=(I,W,he)=>h((I-W)/(he-W)),p=I=>I*I*(3-2*I),f=I=>I<.5?4*I*I*I:1-Math.pow(-2*I+2,3)/2;let g=[],_=[];const m=i.renderer.domElement;let d=m.clientHeight;const S=()=>{d=m.clientHeight,g=o.map(I=>I.getBoundingClientRect().top+window.scrollY),_=o.map(I=>I.offsetHeight)};S();const y=new ResizeObserver(()=>S());o.forEach(I=>y.observe(I)),window.addEventListener("resize",S);const x=I=>{for(let he=c-1;he>=1;he--)if(I>=g[he]-d){if(I<g[he])return{mode:"travel",i:he,p:(I-(g[he]-d))/d};const re=Math.max(1,_[he]-d);return{mode:"demo",i:he,p:h((I-g[he])/re)}}const W=Math.max(1,_[0]-d);return{mode:"demo",i:0,p:h(I/W)}},D=r.shots,T=(I,W,he)=>{switch(I){case"hero":return D.hero(W+he*.02);case"nail":return W<.14?C(D.nailWide(),D.nailClose(0,n.aspect),f(u(W,0,.14))):D.nailClose(u(W,.14,1),n.aspect);case"vent":return D.vent(W,n.aspect);case"phone":return W<.1?C(D.roomWide(),D.phone(0,n.aspect),f(u(W,0,.1))):D.phone(u(W,.1,1),n.aspect);case"summary":return D.aerial(W+he*.01);case"play":return D.play();default:return D.aerial(0)}},C=(I,W,he)=>({pos:I.pos.clone().lerp(W.pos,he),look:I.look.clone().lerp(W.look,he)}),P=(I,W)=>I==="nail"&&W==="vent"?{via:[D.carOutside(),D.carWindshield()],fades:[[.86,.1]]}:I==="vent"&&W==="phone"?{via:[D.carExit(),D.door(),D.doorway()],fades:[[.1,.1]],door:[.4,.62]}:I==="phone"&&W==="summary"?{via:[D.roomWide()],fades:[[.5,.22]]}:I==="summary"&&W==="play"?{via:[D.door(),D.doorway(),D.roomWide()],fades:[],door:[0,.01]}:I==="hero"&&W==="nail"?{via:[],fades:[]}:{via:[],fades:[[.5,.25]]},w=(I,W,he,re)=>{const Ce=T(I,1,re),Ee=T(W,0,re),Ie=P(I,W),Xe=[Ce,...Ie.via,Ee],ue=f(he);let ge;if(Xe.length===2)ge=C(Ce,Ee,ue);else{const Fe=new Ci(Xe.map(K=>K.pos),!1,"centripetal"),be=new Ci(Xe.map(K=>K.look),!1,"centripetal");ge={pos:Fe.getPoint(ue),look:be.getPoint(ue)}}let R=0;for(const[Fe,be]of Ie.fades)R=Math.max(R,1-h(Math.abs(he-Fe)/be));return{shot:ge,fade:p(R),door:Ie.door?p(u(he,Ie.door[0],Ie.door[1])):null}},M=I=>a.indexOf(I),L=M("nail"),k=M("vent"),B=M("phone"),U=M("summary"),G=M("play");let N=window.scrollY,j=-1,H=-1,ne=!1;const F=(I,W)=>I<0?0:W.i>I?1:W.i<I?0:W.mode==="demo"?W.p:0,$=(I,W)=>{const he=window.scrollY;N=l?he:N+(he-N)*(1-Math.exp(-I*7)),Math.abs(he-N)<.3&&(N=he);const re=x(N),Ce=he+d/2;let Ee=0;for(let v=0;v<c;v++)Ce>=g[v]&&(Ee=v);Ee!==j&&(j=Ee,e==null||e(Ee));const Ie=x(he),Xe=Ie.mode==="demo"&&Ie.i===Ee?Ie.p:Ie.i>Ee?1:0;Math.abs(Xe-H)>5e-4&&(H=Xe,t==null||t(Ee,Xe)),r.poseNail(F(L,re),W),r.poseVent(F(k,re),W,I),r.posePhone(F(B,re));let ue=0;U>=0&&re.i===U?ue=re.mode==="travel"?re.p:1:U>=0&&re.i===U+1&&re.mode==="travel"&&(ue=1-re.p),r.poseSummary(ue,W,n.position,s);const ge=a[re.i];let R,Fe=0,be=re.i>=B&&B>=0?1:0,K=ge;if(re.mode==="travel"){const v=w(a[re.i-1],ge,re.p,W);R=v.shot,Fe=v.fade,v.door!==null&&(be=v.door),K=re.p<.5?a[re.i-1]:ge}else R=T(ge,re.p,W);ne||(n.position.copy(R.pos),s.copy(R.look)),i.setFade(Fe),oe.update(Ie.mode==="demo"?a[Ie.i]:null,Ie.p),r.doorPivot.rotation.y=be*1.45;const Q=r.focus;K==="vent"?(i.setFocus(Q.car,3.2),i.scene.environmentIntensity=.7):K==="phone"||K==="play"?(i.setFocus(Q.study,3),i.scene.environmentIntensity=.5):K==="summary"?(i.setFocus(new A(0,0,-1),13),i.scene.environmentIntensity=.85):(i.setFocus(Q.yard,3.5),i.scene.environmentIntensity=.85);const Me=U>=0&&re.i>=U&&!(re.i===U&&re.mode==="travel"&&re.p<.5),se=i.peg.group;se.position.copy(Me?r.PLAY_SPOT:r.HERO_SPOT),ne||(se.rotation.set(0,Me?.7:.35,0),i.peg.setOpen(re.i===0?(Math.sin(W*1.3)*.5+.5)*.8:0));const b=G>=0&&re.i===G&&(re.mode==="demo"||re.p>.97);b!==ne&&(ne=b,i.setInteractive(b))};i.onFrame=$;const ce=L_(),oe=D_(ce.playStep,ce.stop,ce.setScrollTranscript);return()=>{i.onFrame=null,ce.dispose(),oe.dispose(),y.disconnect(),window.removeEventListener("resize",S),ne&&i.setInteractive(!1)}}const Zs=[0,.3,.58,.88],nc=i=>Math.min(1,Math.max(0,i)),Ks=i=>i.replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;");function N_(i,e){return`
    <div class="hero-poster-shell" data-narration-intro="${Ks(i.narration.hero)}">
      <div class="hero-poster-board">
        ${Oh(e)}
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
  `}function F_(i){const e=i.summary.cards.map(t=>`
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
  `}function O_(i){return`
    <div class="section-sticky peg-quiz-scene" data-narration-intro="${Ks(i.narration.play)}">
      <article class="peg-quiz-panel" aria-labelledby="peg-quiz-title" data-peg-quiz></article>
      <button type="button" class="peg-quiz-restart" id="btn-top">${i.play.backLabel}</button>
    </div>
  `}function z_(i){if(!(!i||window.matchMedia("(prefers-reduced-motion: reduce)").matches))for(let e=0;e<16;e++){const t=document.createElement("span");t.className="mote";const n=3+e%4*1.5;t.style.width=`${n}px`,t.style.height=`${n}px`,t.style.left=`${(e*19+7)%96}%`,t.style.top=`${(e*23+15)%92}%`,t.style.setProperty("--dx",`${(e%5-2)*12}px`),t.style.animationDuration=`${8+e%5*2.5}s`,t.style.animationDelay=`${-(e*1.1)}s`,i.appendChild(t)}}function k_(){z_(document.getElementById("ambient-motes"));const i=Array.from(document.querySelectorAll("[data-section]")),e=document.getElementById("stage");if(!e)throw new Error("Missing #stage canvas");const t=document.getElementById("slide-rail"),n=document.getElementById("slide-counter"),s=document.getElementById("brand-text"),r=document.getElementById("key-hint"),o=document.querySelector(".presenter-bar"),a=document.getElementById("btn-prev"),c=document.getElementById("btn-next"),l=document.getElementById("btn-fullscreen"),h=kh();Ah();let u="en",p=0,f=!1,g=null;const _=i.map(()=>0),m=F=>{var $;return!!(($=i[F])!=null&&$.classList.contains("section--long"))},d=F=>{const $=window.matchMedia("(prefers-reduced-motion: reduce)").matches;window.scrollTo({top:F,behavior:$?"auto":"smooth"})},S=()=>e.clientHeight||window.innerHeight,y=F=>Math.ceil(F.getBoundingClientRect().top+window.scrollY),x=(F,$)=>{const ce=Math.max(0,F.offsetHeight-S()),oe=Math.max(0,Math.min(Zs.length-1,$));return y(F)+Math.round(ce*Zs[oe])+8},D=(F,$=0)=>{const ce=Math.max(0,Math.min(i.length-1,F)),oe=i[ce];if(oe){if(m(ce)&&$>0){g={sectionIndex:ce,stepIndex:$,until:performance.now()+750},d(x(oe,$));return}g=m(ce)?{sectionIndex:ce,stepIndex:0,until:performance.now()+750}:null,d(ce===0?0:y(oe)+8)}},T=(F,$)=>{const ce=nc($);_[F]=ce;const oe=i[F];if(!oe)return;const I=oe.querySelectorAll(".step-item");if(!I.length)return;const W=Math.min(I.length-1,Math.floor(ce*I.length));I.forEach((Ce,Ee)=>{Ce.classList.toggle("is-done",Ee<W),Ce.classList.toggle("is-active",Ee===W),Ce.classList.toggle("is-upcoming",Ee>W),Ee===W?Ce.setAttribute("aria-current","step"):Ce.removeAttribute("aria-current")});const he=oe.querySelector("[data-step-progress-fill]");if(he){const Ce=Math.max(8,Math.round(ce*100));he.style.width=`${Ce}%`}const re=oe.querySelector("[data-step-progress-text]");re&&(re.textContent=`${Kr[u].stepWord} ${W+1} / ${I.length}`)},C=F=>{if(g&&g.sectionIndex===F&&performance.now()<g.until)return g.stepIndex;const $=i[F];if(!$)return 0;const ce=Math.max(1,$.offsetHeight-S()),oe=nc((window.scrollY-y($))/ce),I=Math.max(oe,_[F]??0);return Math.min(3,Math.floor(I*4))},P=F=>{const $=p,ce=i[$];if(!ce)return;if(m($)){const W=C($)+F;if(W>=0&&W<Zs.length){g={sectionIndex:$,stepIndex:W,until:performance.now()+750},T($,Math.max(Zs[W]+.02,0)),d(x(ce,W));return}}const oe=Math.max(0,Math.min(i.length-1,$+F));oe!==$&&(F<0&&m(oe)?D(oe,Zs.length-1):D(oe,0))},w=[];t&&i.forEach((F,$)=>{const ce=document.createElement("button");ce.type="button",ce.className="rail-btn",ce.innerHTML='<span class="rail-label"></span><span class="rail-dot" aria-hidden="true"></span>',ce.addEventListener("click",()=>D($)),t.appendChild(ce),w.push(ce)});const M=()=>{const F=Kr[u];l&&(l.textContent=document.fullscreenElement?F.exitFullscreenLabel:F.fullscreenLabel,l.setAttribute("aria-label",F.fullscreenAriaLabel))},L=F=>{var I,W;u=F;const $=Kr[u];document.documentElement.lang=u,document.title=$.pageTitle,e.setAttribute("aria-label",$.canvasLabel),t==null||t.setAttribute("aria-label",$.railLabel),o==null||o.setAttribute("aria-label",$.controlsLabel),s&&(s.textContent=$.brandText),r&&(r.textContent=$.keyHint),a&&(a.textContent=$.prevLabel,a.setAttribute("aria-label",$.prevAriaLabel)),c&&(c.textContent=$.nextLabel,c.setAttribute("aria-label",$.nextAriaLabel)),M();const ce={hero:N_($,u),nail:ic($.useCases.nail,$),vent:ic($.useCases.vent,$),phone:ic($.useCases.phone,$),summary:F_($),play:O_($)};i.forEach((he,re)=>{const Ce=he.dataset.section??"";ce[Ce]&&(he.innerHTML=ce[Ce]),he.classList.toggle("is-visible",re===p),he.classList.contains("section--long")&&(T(re,_[re]??0),he.querySelectorAll(".step-item[data-step-index]").forEach(Ee=>{Ee.addEventListener("click",()=>{const Ie=Number(Ee.dataset.stepIndex??0);D(re,Ie)})}))}),w.forEach((he,re)=>{const Ce=he.querySelector(".rail-label");Ce&&(Ce.textContent=$.navLabels[re]??`Slide ${re+1}`)});const oe=document.querySelector("[data-peg-quiz]");oe&&h.mount(oe,u),(I=document.getElementById("btn-start"))==null||I.addEventListener("click",()=>D(1)),(W=document.getElementById("btn-top"))==null||W.addEventListener("click",()=>D(0))},k=F=>{var ce;p=F;const $=((ce=i[F])==null?void 0:ce.dataset.section)??E_[F]??"hero";if(document.body.dataset.activeSection=$,n){const oe=String(F+1).padStart(2,"0"),I=String(i.length).padStart(2,"0");n.textContent=`${oe} / ${I}`}w.forEach((oe,I)=>{const W=I===F;oe.classList.toggle("is-active",W),W?oe.setAttribute("aria-current","step"):oe.removeAttribute("aria-current")}),i.forEach((oe,I)=>{oe.classList.toggle("is-visible",I===F)}),a&&(a.disabled=F<=0),c&&(c.disabled=F>=i.length-1)},B=()=>{if(f)return;const F=i[p];if(!F||!F.classList.contains("section--long"))return;const $=Math.max(1,F.offsetHeight-S()),ce=nc((window.scrollY-y(F))/$);T(p,ce)};L("en");const U=$g(e),N=U_(U,k,(F,$)=>{f=!0,T(F,$)});window.addEventListener("scroll",B,{passive:!0}),k(0),a==null||a.addEventListener("click",()=>P(-1)),c==null||c.addEventListener("click",()=>P(1));const j=document.fullscreenEnabled&&typeof document.documentElement.requestFullscreen=="function";l&&(l.hidden=!j);const H=async()=>{if(j)try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{}};l==null||l.addEventListener("click",()=>{H()}),document.addEventListener("fullscreenchange",M);const ne=F=>{var ce;if(F.ctrlKey||F.metaKey||F.altKey)return;const $=(ce=F.target)==null?void 0:ce.tagName;if(!($==="INPUT"||$==="TEXTAREA"||$==="SELECT"))if(F.key==="ArrowDown"||F.key==="PageDown")F.preventDefault(),P(1);else if(F.key==="ArrowUp"||F.key==="PageUp")F.preventDefault(),P(-1);else if(F.key===" ")$!=="BUTTON"&&$!=="A"&&(F.preventDefault(),P(1));else if(F.key==="Home")F.preventDefault(),D(0);else if(F.key==="End")F.preventDefault(),D(i.length-1);else if(F.key>="1"&&F.key<="6"){const oe=Number(F.key)-1;oe<i.length&&(F.preventDefault(),D(oe))}else(F.key==="f"||F.key==="F")&&(F.preventDefault(),H())};window.addEventListener("keydown",ne),window.addEventListener("beforeunload",()=>{window.removeEventListener("keydown",ne),window.removeEventListener("scroll",B),document.removeEventListener("fullscreenchange",M),N(),U.dispose()})}k_()})();
