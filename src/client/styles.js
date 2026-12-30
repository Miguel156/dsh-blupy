const CSS = `
.bd-stage{width:100%;display:flex;justify-content:center;padding:2px 0 6px;font-family:inherit;color:var(--dsw-alias-label-primary,#e8edf7)}
.bd-stage-inner{position:relative;width:min(100%,var(--bd-w,896px));isolation:isolate}
.bd-stage-inner::before{content:"";position:absolute;inset:12% 9% 4%;z-index:-1;border-radius:50%;background:radial-gradient(ellipse at center,color-mix(in srgb,var(--dsw-alias-brand-primary,#4d6bfe) 14%,transparent),transparent 70%);pointer-events:none}
*:has(> [data-composer-dock]):has(.bd-stage,.bd-restore-wrap){--bd-chat-width:var(--dsh-composer-card-max-width,100%)}
[data-composer-dock]:has(.bd-stage,.bd-restore-wrap){box-sizing:border-box;width:min(var(--bd-chat-width,100%),100%);max-width:100%;align-self:center;justify-content:flex-start}
[data-composer-dock] [data-composer-stat]{flex:0 0 auto}
[data-composer-dock] .bd-stage{order:99;flex:0 1 var(--bd-dock-w,620px);width:var(--bd-dock-w,620px);min-width:0;max-width:100%;margin-left:auto}
[data-composer-dock] .bd-restore-wrap{order:99;flex:0 0 auto;width:auto;max-width:100%;margin-left:auto;padding:2px 4px 5px}
.bd-pet-canvas{display:block;width:100%;margin:0;padding:0;border:0;border-radius:26px;background:transparent;cursor:pointer;line-height:0;outline:none;-webkit-tap-highlight-color:transparent}
.bd-pet-canvas canvas{display:block;width:100%;height:auto;aspect-ratio:448/60;image-rendering:pixelated;image-rendering:crisp-edges}
.bd-pet-canvas:focus-visible{outline:2px solid var(--dsw-alias-brand-primary,#4d6bfe);outline-offset:-4px}
.bd-controls{position:absolute;left:calc(50% - 190px);top:8px;z-index:4;display:flex;gap:5px;pointer-events:none;opacity:0;translate:0 -3px;transition:opacity .16s ease,translate .16s ease}
.bd-pet-canvas:hover~.bd-controls,.bd-overlay-hit:hover~.bd-controls,.bd-controls:hover,.bd-controls:focus-within{opacity:1;translate:0 0;pointer-events:auto}
@media (hover:none){.bd-controls{opacity:1;translate:0 0;pointer-events:auto}}
.bd-ctl{display:grid;place-items:center;width:26px;height:26px;padding:0;border:1px solid var(--dsw-alias-border-l1,#3a4258);border-radius:999px;background:var(--dsw-alias-bg-layer-2,#1d2230);color:var(--dsw-alias-label-secondary,#a5b0c7);cursor:pointer;opacity:.64;transition:opacity .15s,border-color .15s,color .15s,transform .15s}
.bd-ctl:hover,.bd-ctl:focus-visible{opacity:1;color:var(--dsw-alias-label-primary,#edf2ff);border-color:var(--dsw-alias-border-l2,#5a6684);transform:translateY(-1px);outline:none}
.bd-ctl:focus-visible{outline:2px solid var(--dsw-alias-brand-primary,#4d6bfe);outline-offset:2px}
.bd-overlay-anchor{width:100%;height:0;pointer-events:none}
.bd-floating{position:fixed;z-index:20;display:flex;align-items:flex-end;pointer-events:none;font-family:inherit;color:var(--dsw-alias-label-primary,#e8edf7)}
.bd-floating .bd-stage{width:100%;padding:0;background:transparent}
.bd-floating .bd-stage-inner{pointer-events:none}
.bd-stage-overlay{width:100%;padding:0}
.bd-stage-overlay .bd-stage-inner{width:100%;max-width:none}
.bd-stage-overlay .bd-stage-inner::before{display:none}
.bd-stage-overlay .bd-controls{left:50%;top:1px;bottom:auto;transform:translateX(-50%)}
.bd-stage-overlay .bd-live-offline{left:calc(46% - 74px);bottom:5%}
.bd-pet-passive{pointer-events:none;cursor:default}
.bd-overlay-hit{position:absolute;left:46%;bottom:5%;width:220px;height:84%;transform:translateX(-50%);z-index:2;padding:0;border:0;border-radius:26px;background:transparent;cursor:pointer;pointer-events:auto}
.bd-overlay-hit:focus-visible{outline:2px solid var(--dsw-alias-brand-primary,#4d6bfe);outline-offset:-4px}
.bd-restore-wrap{display:flex;justify-content:center;width:100%;padding:2px 0 5px}
.bd-restore{display:inline-flex;align-items:center;gap:6px;height:28px;padding:0 10px 0 4px;border:1px solid var(--dsw-alias-border-l1,#3a4258);border-radius:999px;background:var(--dsw-alias-bg-layer-2,#1d2230);color:var(--dsw-alias-label-secondary,#a5b0c7);font:inherit;font-size:11px;font-weight:600;line-height:1;cursor:pointer;opacity:.92;pointer-events:auto;box-shadow:0 4px 16px rgba(0,0,0,.24);transition:opacity .15s,border-color .15s,color .15s}
.bd-restore:hover,.bd-restore:focus-visible{opacity:1;color:var(--dsw-alias-label-primary,#edf2ff);border-color:var(--dsw-alias-border-l2,#5a6684);outline:none}
.bd-restore:focus-visible{outline:2px solid var(--dsw-alias-brand-primary,#4d6bfe);outline-offset:2px}
.bd-restore-badge{display:grid;place-items:center;width:20px;height:20px;border-radius:50%;background:linear-gradient(145deg,#4d6bfe,#2b46c9);color:#fff;font-size:10px;font-weight:800}
.bd-sr-only{position:absolute!important;width:1px!important;height:1px!important;padding:0!important;margin:-1px!important;overflow:hidden!important;clip:rect(0,0,0,0)!important;white-space:nowrap!important;border:0!important}
.bd-overlay{position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(3,8,22,.62);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);font-family:inherit;color:var(--dsw-alias-label-primary,#e8edf7);pointer-events:auto;box-sizing:border-box}
.bd-overlay *,.bd-overlay *::before,.bd-overlay *::after{box-sizing:border-box}
.bd-modal{display:flex;flex-direction:column;width:min(744px,100%);max-height:min(740px,calc(100vh - 36px));overflow:hidden;background:var(--dsw-alias-bg-layer-1,#1c1e25);border:1px solid var(--dsw-alias-border-l2,#3e4861);border-radius:20px;box-shadow:0 28px 90px rgba(0,0,0,.48);outline:none}
.bd-head{display:flex;align-items:flex-start;gap:12px;padding:18px 20px 12px}
.bd-head-badge{flex:none;display:grid;place-items:center;width:38px;height:38px;border-radius:12px;background:linear-gradient(145deg,#4d6bfe,#1b2f99);box-shadow:inset 0 1px 0 rgba(255,255,255,.32);color:#fff;font-weight:800;font-size:19px;letter-spacing:-.04em}
.bd-head-copy{flex:1;min-width:0}
.bd-head h2{margin:0;font-size:17px;line-height:1.25;font-weight:700;letter-spacing:-.01em}
.bd-head p{margin:3px 0 0;font-size:12px;line-height:1.45;color:var(--dsw-alias-label-secondary,#9ba7bd)}
.bd-close{flex:none;display:grid;place-items:center;width:30px;height:30px;border:1px solid transparent;border-radius:9px;background:transparent;color:var(--dsw-alias-label-secondary,#9ba7bd);cursor:pointer;font-size:17px;line-height:1}
.bd-close:hover,.bd-close:focus-visible{background:var(--dsw-alias-bg-layer-2,#242b3b);color:var(--dsw-alias-label-primary,#eef2fb);outline:none}
.bd-tabs{display:flex;gap:2px;padding:0 16px;border-bottom:1px solid var(--dsw-alias-border-l1,#333c53);overflow-x:auto;scrollbar-width:none}
.bd-tabs::-webkit-scrollbar{display:none}
.bd-tab{flex:none;padding:9px 12px 10px;border:0;border-bottom:2px solid transparent;background:transparent;color:var(--dsw-alias-label-secondary,#9ba7bd);font:inherit;font-size:12.5px;font-weight:600;cursor:pointer;white-space:nowrap}
.bd-tab:hover{color:var(--dsw-alias-label-primary,#e8edf7)}
.bd-tab[aria-selected="true"]{color:var(--dsw-alias-label-primary,#e8edf7);border-bottom-color:var(--dsw-alias-brand-primary,#4d6bfe)}
.bd-tab:focus-visible{outline:2px solid var(--dsw-alias-brand-primary,#4d6bfe);outline-offset:-2px;border-radius:6px}
.bd-content{flex:1;min-height:0;overflow-y:auto;padding:16px 20px 22px;scrollbar-width:thin;scrollbar-color:var(--dsw-alias-border-l2,#4b5875) transparent}
.bd-content::-webkit-scrollbar{width:9px}.bd-content::-webkit-scrollbar-thumb{background:var(--dsw-alias-border-l2,#4b5875);border-radius:8px;border:2px solid transparent;background-clip:content-box}
.bd-showcase{display:flex;align-items:center;gap:16px;margin-bottom:14px;padding:10px 14px 10px 8px;border:1px solid var(--dsw-alias-border-l1,#333c53);border-radius:16px;background:linear-gradient(135deg,color-mix(in srgb,var(--dsw-alias-brand-primary,#4d6bfe) 13%,transparent),transparent 65%)}
.bd-showcase-preview{flex:none;width:104px;height:113px;display:grid;place-items:center;border-radius:14px;background:radial-gradient(ellipse at 50% 72%,color-mix(in srgb,var(--dsw-alias-brand-primary,#4d6bfe) 20%,transparent),transparent 68%)}
.bd-showcase-preview canvas{width:100px;height:108px;image-rendering:pixelated;display:block}
.bd-showcase-copy{min-width:0}
.bd-showcase-copy strong{display:block;font-size:15px;font-weight:700;line-height:1.3}
.bd-showcase-copy span{display:block;margin-top:3px;font-size:12px;line-height:1.5;color:var(--dsw-alias-label-secondary,#9ba7bd)}
.bd-showcase-copy em{display:inline-block;margin-top:7px;padding:2px 8px;border-radius:999px;background:color-mix(in srgb,var(--dsw-alias-brand-primary,#4d6bfe) 17%,transparent);color:var(--dsw-alias-label-primary,#e8edf7);font-size:10.5px;font-style:normal;font-weight:600;letter-spacing:.02em}
.bd-help{margin:0 0 12px;font-size:12px;line-height:1.55;color:var(--dsw-alias-label-secondary,#9ba7bd)}
.bd-grid-presets{display:grid;grid-template-columns:repeat(auto-fill,minmax(108px,1fr));gap:9px}
.bd-preset{position:relative;display:flex;flex-direction:column;align-items:center;gap:2px;padding:7px 6px 9px;border:1px solid var(--dsw-alias-border-l1,#333c53);border-radius:14px;background:var(--dsw-alias-bg-layer-2,#232a3a);color:var(--dsw-alias-label-primary,#e8edf7);font:inherit;font-size:11.5px;font-weight:600;cursor:pointer;transition:transform .15s,border-color .15s,box-shadow .15s}
.bd-preset:hover{transform:translateY(-1px);border-color:var(--dsw-alias-border-l2,#5b6b8d)}
.bd-preset[aria-pressed="true"]{border-color:var(--dsw-alias-brand-primary,#4d6bfe);box-shadow:0 0 0 2px color-mix(in srgb,var(--dsw-alias-brand-primary,#4d6bfe) 32%,transparent)}
.bd-preset canvas{width:72px;height:78px;image-rendering:pixelated;display:block}
.bd-preset:focus-visible,.bd-chip:focus-visible,.bd-test:focus-visible,.bd-reset:focus-visible{outline:2px solid var(--dsw-alias-brand-primary,#4d6bfe);outline-offset:2px}
.bd-costume-tag{position:absolute;top:6px;right:7px;display:grid;place-items:center;width:16px;height:16px;padding:0;border-radius:999px;background:var(--dsw-alias-brand-primary,#4d6bfe);color:var(--dsw-alias-bg-base,#081020);font-size:10px;font-weight:800;line-height:1}
.bd-section{font-size:11px;font-weight:700;letter-spacing:.075em;text-transform:uppercase;color:var(--dsw-alias-label-secondary,#95a1b8);margin:17px 0 8px}
.bd-section:first-child{margin-top:0}
.bd-row{display:flex;flex-wrap:wrap;gap:6px}
.bd-chip{display:inline-flex;align-items:center;gap:6px;min-height:30px;padding:5px 11px;border:1px solid var(--dsw-alias-border-l1,#333c53);border-radius:999px;background:transparent;color:var(--dsw-alias-label-primary,#dce5f5);font:inherit;font-size:12px;font-weight:550;line-height:1.2;cursor:pointer;transition:border-color .15s,background .15s}
.bd-chip:hover{border-color:var(--dsw-alias-border-l2,#5b6b8d);background:var(--dsw-alias-bg-layer-2,#232a3a)}
.bd-chip[aria-pressed="true"]{border-color:var(--dsw-alias-brand-primary,#4d6bfe);background:color-mix(in srgb,var(--dsw-alias-brand-primary,#4d6bfe) 16%,transparent)}
.bd-chip:disabled{opacity:.45;cursor:not-allowed}
.bd-swatch{width:11px;height:11px;border-radius:50%;border:1px solid rgba(255,255,255,.4);box-shadow:0 0 0 1px rgba(0,0,0,.25)}
.bd-check-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:2px 14px}
.bd-check{display:flex;align-items:center;gap:8px;min-height:32px;padding:3px 6px;border-radius:8px;font-size:12px;line-height:1.3;cursor:pointer}
.bd-check:hover{background:var(--dsw-alias-bg-layer-2,#232a3a)}
.bd-check input{flex:none;width:15px;height:15px;margin:0;accent-color:var(--dsw-alias-brand-primary,#4d6bfe);cursor:pointer}
.bd-check span{flex:1;min-width:0}
.bd-check .bd-test{flex:none}
.bd-test{padding:3px 8px;border:1px solid var(--dsw-alias-border-l1,#333c53);border-radius:8px;background:transparent;color:var(--dsw-alias-label-secondary,#a5b0c7);font:inherit;font-size:10.5px;font-weight:600;cursor:pointer}
.bd-test:hover{color:var(--dsw-alias-label-primary,#eef2fb);border-color:var(--dsw-alias-brand-primary,#4d6bfe)}
.bd-field{margin-bottom:17px}
.bd-field-title{display:block;font-size:12.5px;font-weight:650;color:var(--dsw-alias-label-primary,#eaf0fb)}
.bd-field-help{margin:3px 0 0;font-size:11.5px;line-height:1.5;color:var(--dsw-alias-label-secondary,#9ba7bd)}
.bd-field .bd-row{margin-top:8px}
.bd-range-row{display:flex;align-items:center;gap:12px;margin-top:8px}
.bd-range-row input[type="range"]{flex:1;max-width:260px;accent-color:var(--dsw-alias-brand-primary,#4d6bfe);cursor:pointer}
.bd-range-value{min-width:32px;font-size:12px;font-weight:700;text-align:center;font-variant-numeric:tabular-nums}
.bd-setting-foot{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding-top:4px}
.bd-reset{min-height:32px;padding:6px 12px;border:1px solid var(--dsw-alias-border-l2,#4b5875);border-radius:9px;background:transparent;color:var(--dsw-alias-label-primary,#e8edf7);font:inherit;font-size:12px;font-weight:600;cursor:pointer}
.bd-reset:hover{border-color:var(--dsw-alias-state-error-primary,#ef7272);color:var(--dsw-alias-state-error-primary,#ef7272)}
.bd-foot{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:10px 20px;border-top:1px solid var(--dsw-alias-border-l1,#333c53);font-size:11px;line-height:1.5;color:var(--dsw-alias-label-secondary,#8f9bb2)}
.bd-foot .bd-kbd{display:inline-block;padding:1px 5px;border:1px solid var(--dsw-alias-border-l1,#3a4860);border-radius:5px;font:inherit;font-size:10px}
.bd-live-offline{position:absolute;left:10px;bottom:12px;font-size:10px;color:var(--dsw-alias-state-warn-primary,#e6b86a);opacity:.85;pointer-events:none}
@media (max-width:560px){
  .bd-overlay{padding:0;align-items:flex-end}
  .bd-modal{width:100%;max-height:92vh;border-radius:20px 20px 0 0;border-bottom:0}
  .bd-head{padding:16px 16px 10px}.bd-tabs{padding:0 10px}.bd-content{padding:14px 16px 20px}
  .bd-check-grid{grid-template-columns:1fr}
  .bd-showcase{gap:10px}.bd-showcase-preview{width:84px;height:92px}.bd-showcase-preview canvas{width:80px;height:87px}
  .bd-grid-presets{grid-template-columns:repeat(auto-fill,minmax(96px,1fr))}
}
@media (prefers-reduced-motion:reduce){
  .bd-preset,.bd-chip,.bd-ctl,.bd-controls,.bd-restore,.bd-pet-canvas{transition:none}
  .bd-preset:hover,.bd-ctl:hover{transform:none}
}
`
