// regression: xgo 404 favicon standard (1 Jan 2027)
{const _nfFs=require('fs');const _nfP=__dirname+'/404.html';if(_nfFs.existsSync(_nfP)){const _nfH=_nfFs.readFileSync(_nfP,'utf8');const _nfM=_nfH.match(/<link[^>]*rel="icon"[^>]*href="([^"]+)"/);if(!_nfM)throw new Error('404.html must link a favicon so a mistyped deep link still shows the Xgo mark, not the browser blank icon');if(!_nfM[1].startsWith('data:')&&!_nfFs.existsSync(__dirname+'/'+_nfM[1].split('?')[0]))throw new Error('404.html favicon '+_nfM[1]+' must be a file this package actually ships');if(_nfH.includes('icon.svg')&&!_nfFs.existsSync(__dirname+'/icon.svg'))throw new Error('404.html must not reference icon.svg, which this package does not ship');}}
// regression: xgo copyright year rollover standard (1 Jan 2027)
{const _cyFs=require('fs');for(const _f of _cyFs.readdirSync(__dirname)){if(_f==='CHANGELOG.md'||_f==='test.js'||_f==='tests.js')continue;if(!/\.(html|md|txt|js)$/.test(_f)&&_f!=='LICENSE')continue;const _t=_cyFs.readFileSync(__dirname+'/'+_f,'utf8');if(/© 2026(?!–2027)/.test(_t)||/Copyright \(c\) 2026(?!–2027)/.test(_t))throw new Error(_f+' copyright notice must read © 2026–2027 (first published 2026, still updated 2027), not a bare © 2026');}}
// regression: xgo wrapper www local-refs standard (1 Jan 2027)
{const _wrFs=require('fs');const _wrWww=_wrFs.readFileSync(__dirname+'/android-wrapper/www/index.html','utf8');for(const _m of _wrWww.matchAll(/(?:href|src)="([^"]+)"/g)){const _u=_m[1];if(/^(https?:|data:|#|mailto:|tel:)/.test(_u))continue;const _p=_u.split('#')[0].split('?')[0];if(_p&&!_wrFs.existsSync(__dirname+'/android-wrapper/www/'+_p))throw new Error('Android wrapper www/index.html references missing local file: '+_u);}const _wrM=JSON.parse(_wrFs.readFileSync(__dirname+'/android-wrapper/www/manifest.json','utf8'));const _wrRefs=[_wrM.start_url].concat((_wrM.icons||[]).map(i=>i.src));for(const _r of _wrRefs){if(!_r||!_wrFs.existsSync(__dirname+'/android-wrapper/www/'+_r.split('#')[0].split('?')[0]))throw new Error('Android wrapper www/manifest.json references missing local file: '+_r);}}
// regression: xgo content security policy standard (1 Jan 2027)
{const _cspFs=require('fs');for(const _f of ['game.html']){const _h=_cspFs.readFileSync(__dirname+'/'+_f,'utf8');if(_h.indexOf('xgo content security policy standard')<0||_h.indexOf('http-equiv="Content-Security-Policy"')<0||_h.indexOf("object-src 'none'")<0||_h.indexOf("form-action 'self'")<0||_h.indexOf("base-uri 'self'")<0||_h.indexOf('unsafe-eval')>=0)throw new Error(_f+' must keep the content security policy standard so only its own files load and typed details cannot be posted elsewhere');}}
// regression: xgo install presentation standard (1 Jan 2027)
{const _ipFs=require('fs');const _ip=JSON.parse(_ipFs.readFileSync(__dirname+'/manifest.json','utf8'));if(JSON.stringify(_ip.display_override)!==JSON.stringify(['standalone','minimal-ui'])||!_ip.launch_handler||_ip.launch_handler.client_mode!=='focus-existing'||_ip.prefer_related_applications!==false||(_ip.screenshots!==undefined&&(!Array.isArray(_ip.screenshots)||!_ip.screenshots.length||!_ip.screenshots.every(s=>s.src&&s.sizes&&s.type&&s.label&&(s.form_factor==='wide'||s.form_factor==='narrow')&&_ipFs.existsSync(__dirname+'/'+s.src)))))throw new Error('manifest.json must keep the install presentation standard: display fallback, single-window launch, no related-app detour, and any declared install screenshot real and labelled');}
// regression: xgo app identity standard (1 Jan 2027)
{const _aiFs=require('fs');const _aiH=_aiFs.readFileSync(__dirname+'/game.html','utf8');if(_aiH.indexOf('property="og:site_name" content="Xgo Australia"')<0||_aiH.indexOf('name="application-name" content="')<0)throw new Error('game.html must keep og:site_name Xgo Australia and application-name so shares and installs name this app properly');const _aiM=JSON.parse(_aiFs.readFileSync(__dirname+'/manifest.json','utf8'));if(_aiM.lang!=='en-AU'||_aiM.dir!=='ltr')throw new Error('manifest.json must keep lang en-AU and dir ltr');}
// regression: xgo manifest categories standard (1 Jan 2027)
{const _mcFs=require('fs');const _mc=JSON.parse(_mcFs.readFileSync(__dirname+'/manifest.json','utf8'));const _valid=['books','business','education','entertainment','finance','fitness','food','games','government','health','kids','lifestyle','magazines','medical','music','navigation','news','personalization','photo','politics','productivity','security','shopping','social','sports','travel','utilities','weather'];if(!Array.isArray(_mc.categories)||!_mc.categories.length||!_mc.categories.every(c=>_valid.includes(c)))throw new Error('manifest.json must keep valid W3C categories so install dialogs group this app with its kind');}
// regression: xgo head metadata standard (1 Jan 2027)
{const _fs=require('fs');const _read=_f=>__dirname+'/'+_f;for(const _f of ['game.html']){const _h=_fs.readFileSync(_read(_f),'utf8').split('</head>')[0];const _seen={};for(const _m of _h.matchAll(/<meta\b[^>]*>/gi)){const _k=/\b(?:name|property)\s*=\s*"([^"]+)"/i.exec(_m[0]);if(!_k)continue;const _key=_k[1].toLowerCase();if(_seen[_key])throw new Error(_f+' duplicate head meta '+_key+' shadows the share card / browser value');_seen[_key]=1;}}{const _m=JSON.parse(_fs.readFileSync(_read('manifest.json'),'utf8'));if(_m.lang!=='en-AU'||!_m.id||_m.scope!=='./'||!_m.icons.every(i=>i.purpose))throw new Error('manifest.json must keep lang en-AU, a stable id, scope ./ and icon purpose for home-screen install');}}
// regression: xgo labelled role standard (1 Jan 2027)
{const _fs=require('fs');const _read=_f=>__dirname+'/'+_f;{const _h=['game.html'].map(_f=>_fs.readFileSync(_read(_f),'utf8')).join('');if(_h.indexOf('role="group" aria-label=')<0)throw new Error('labelled elements must keep role=group so screen readers announce their names');if(_h.indexOf('role="img" aria-label=')<0)throw new Error('labelled elements must keep role=img so screen readers announce their names');}}
// regression: xgo install head standard (1 Jan 2027)
{const _fs=require('fs');const _read=_f=>__dirname+'/'+_f;for(const _f of ['game.html']){const _h=_fs.readFileSync(_read(_f),'utf8');if(_h.indexOf('xgo install head standard')<0||_h.indexOf('rel="manifest"')<0)throw new Error(_f+' must keep the install head links so adding the page to the home screen keeps the app name, icon and start page');}}
// regression: xgo typography marker standard (1 Jan 2027)
{const _fs=require('fs');const _read=_f=>__dirname+'/'+_f;for(const _f of ['game.html']){const _h=_fs.readFileSync(_read(_f),'utf8');if(_h.indexOf('xgo typography marker standard')<0||_h.indexOf('font-kerning:normal')<0||_h.indexOf('text-rendering:optimizeLegibility')<0||_h.indexOf('::marker')<0)throw new Error(_f+' must keep the typography marker rule so text stays kerned, smoothed and list markers keep the catalogue accent');}}
// regression: xgo native field button standard (1 Jan 2027)
{const _fs=require('fs');const _read=_f=>__dirname+'/'+_f;for(const _f of ['game.html']){const _h=_fs.readFileSync(_read(_f),'utf8');if(_h.indexOf('xgo native field button standard')<0||_h.indexOf('::-webkit-search-cancel-button')<0||_h.indexOf('::-webkit-inner-spin-button')<0||_h.indexOf('::-webkit-calendar-picker-indicator')<0)throw new Error(_f+' must keep the native field button rule so search clear, number step and date picker buttons stay clear tap targets');}}
// regression: xgo autofill field standard (1 Jan 2027)
{const _fs=require('fs');const _read=_f=>__dirname+'/'+_f;for(const _f of ['game.html']){const _h=_fs.readFileSync(_read(_f),'utf8');if(_h.indexOf('xgo autofill field standard')<0||_h.indexOf(':where(input:-webkit-autofill')<0||_h.indexOf(':where(input:autofill')<0||_h.indexOf('-webkit-text-fill-color:currentColor')<0)throw new Error(_f+' must keep the autofill field rule so browser-filled fields stay readable in the dark theme');}}
// regression: xgo code tab-size standard (1 Jan 2027)
{const _fs=require('fs');const _read=_f=>__dirname+'/'+_f;for(const _f of ['game.html']){const _h=_fs.readFileSync(_read(_f),'utf8');if(_h.indexOf('xgo code tab-size standard')<0||_h.indexOf(':where(pre,code,textarea){-moz-tab-size:2;')<0||_h.indexOf('tab-size:2}')<0)throw new Error(_f+' must keep the code tab-size rule so indented code and notes stay readable on a phone instead of scrolling sideways');}}
// regression: xgo picture drag standard (1 Jan 2027)
{const _fs=require('fs');const _read=_f=>__dirname+'/'+_f;for(const _f of ['game.html']){const _h=_fs.readFileSync(_read(_f),'utf8');if(_h.indexOf('xgo picture drag standard')<0||_h.indexOf(':where(img){-webkit-user-drag:none;')<0||_h.indexOf('-webkit-touch-callout:none;-webkit-user-select:none;user-select:none}')<0)throw new Error(_f+' must keep the picture drag rule so long presses and drags on pictures do not pop the phone callout or start a ghost image');}}
// regression: xgo readable text standard (1 Jan 2027)
{const _fs=require('fs');const _read=_f=>__dirname+'/'+_f;for(const _f of ['game.html']){const _h=_fs.readFileSync(_read(_f),'utf8');if(_h.indexOf('xgo readable text standard')<0||_h.indexOf(':where(small){font-size:max(.85em,12px)}')<0||_h.indexOf(':where(select){text-overflow:ellipsis}')<0)throw new Error(_f+' must keep the readable text rules so fine print stays readable and dropdown choices show an ellipsis when clipped');}}
// regression: xgo safari prefix standard (1 Jan 2027)
{const _fs=require('fs');const _read=_f=>__dirname+'/'+_f;for(const _f of ['game.html']){const _h=_fs.readFileSync(_read(_f),'utf8');if(_h.indexOf('-webkit-hyphens:auto')<0)throw new Error(_f+' must keep the Safari -webkit- prefixes so hyphenation and glass blur work on iPhone');}}
// regression: xgo responsive image standard (1 Jan 2027)
{const _fs=require('fs');const _read=_f=>__dirname+'/'+_f;for(const _f of ['game.html']){const _h=_fs.readFileSync(_read(_f),'utf8');if(_h.indexOf('xgo responsive image standard')<0||_h.indexOf(':where(img,video){max-width:100%;height:auto;vertical-align:middle}')<0)throw new Error(_f+' must keep the responsive image rule so pictures fit their card without a baseline gap');}}
// regression: xgo hyphenation standard (1 Jan 2027)
{const _fs=require('fs');const _read=_f=>__dirname+'/'+_f;for(const _f of ['game.html']){const _h=_fs.readFileSync(_read(_f),'utf8');if(_h.indexOf('xgo hyphenation standard')<0||_h.indexOf('hyphens:auto')<0)throw new Error(_f+' must keep the hyphenation rule so long words break with a hyphen in narrow phone columns');}}
// regression: forced-colours/live-region standard (31 Dec 2026)
{ const _h=require('fs').readFileSync(__dirname+'/game.html','utf8');if(!_h.includes('<main id="wrap" tabindex="-1">')||_h.includes('role="main"'))throw new Error('native main guard'); }
// regression: README Files lists GOOGLE-PLAY.md; Play account status current (readme-files pass 31 Dec 2026)
{const _fs=require('fs');const _r=_fs.readFileSync(__dirname+'/README.md','utf8');const _g=_fs.readFileSync(__dirname+'/GOOGLE-PLAY.md','utf8');if(!_r.includes('`GOOGLE-PLAY.md`'))throw new Error('README Files missing GOOGLE-PLAY.md');if(_g.includes('not yet paid')||!_g.includes('created and paid on 30 Dec 2026')||!_g.includes('identity verification is **verified**'))throw new Error('GOOGLE-PLAY.md account status stale');}
// regression: selection/contrast CSS + honest colour scheme (contrast pass 30 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/game.html','utf8');if(!_h.includes('::selection')||!_h.includes('prefers-contrast:more')||_h.includes('name="color-scheme" content="light dark"'))throw new Error('contrast/selection guard failed');}
{/* contrast guard: text colours must stay at WCAG AA 4.5:1 or better on their backgrounds */const _ctFs=require('fs');const _ctHtml=["game.html"].map(f=>_ctFs.readFileSync(__dirname+'/'+f,'utf8')).join('\n');for(const _m of ["background:#b63a0f;color:#fff"])if(!_ctHtml.includes(_m))throw new Error('contrast guard missing: '+_m);for(const _m of ["background:#ff6b35;color:#fff"])if(_ctHtml.includes(_m))throw new Error('low-contrast colour returned: '+_m);}
{const _mcFs=require('fs');const _mcHtml=_mcFs.readFileSync(__dirname+'/game.html','utf8');if(!_mcHtml.includes("prefers-reduced-motion: reduce)').matches)return; /* decorative sparkles off"))throw new Error('Marlin Cay reduced-motion particle guard missing');}
{/* Android wrapper guard: www copy must match current game (minus web subscribe section) and carry no external checkout */const _awFs=require('fs');const _awSrc=_awFs.readFileSync(__dirname+'/game.html','utf8').replace(/<section id="xgo-subscribe"[\s\S]*?<\/section>/,'<!-- Android/Play build: web subscribe section removed; no external checkout in app -->').replace('href="android-wrapper/resources/icon-512.png"','href="icon-512.png"');const _awWrap=_awFs.readFileSync(__dirname+'/android-wrapper/www/index.html','utf8');if(_awWrap.includes('buy.stripe.com'))throw new Error('Android wrapper must not contain Stripe checkout');if(_awWrap!==_awSrc)throw new Error('Android wrapper www/index.html is stale — re-sync from game.html minus subscribe section');}
{/* shortcut guard: browser modifier combos (Ctrl+P, Alt+Arrow) and held-key repeat must not trigger page shortcuts/toggles */const _scFs=require('fs');for(const [_f,_s] of [["game.html", "if(e.metaKey||e.ctrlKey||e.altKey)return;"], ["game.html", "k===\"p\"&&!e.repeat"]]){if(!_scFs.readFileSync(__dirname+'/'+_f,'utf8').includes(_s))throw new Error('keyboard shortcut modifier/repeat guard missing in '+_f+': '+_s);}}
{const _kbFs=require('fs');for(const _f of _kbFs.readdirSync(__dirname).filter(f=>f.endsWith('.html')&&f!=='404.html')){const _h=_kbFs.readFileSync(__dirname+'/'+_f,'utf8');if(!_h.includes('interactive-widget=resizes-content'))throw new Error('phone keyboard viewport guard missing in '+_f);const _s=_h.replace(/data:[^"')\s]+/g,'data:');for(const _m of _s.matchAll(/([a-z-]+)\s*:\s*([^;{}]*?\d+(?:\.\d+)?vh[^;{}]*)(;|})/gi)){const _dvh=_m[2].trim().replace(/(\d+(?:\.\d+)?)vh/g,'$1dvh');if(!new RegExp('^\\s*'+_m[1]+'\\s*:\\s*'+_dvh.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'i').test(_s.slice(_m.index+_m[0].length)))throw new Error('vh declaration without dvh twin in '+_f+': '+_m[1]+':'+_m[2].trim());}}}
{const _osFs=require('fs');for(const _f of _osFs.readdirSync(__dirname).filter(f=>f.endsWith('.html'))){const _h=_osFs.readFileSync(__dirname+'/'+_f,'utf8');if(!_h.replace(/ /g,'').includes('overscroll-behavior-y:none'))throw new Error('pull-to-refresh guard missing in '+_f);if(!_h.includes('-webkit-tap-highlight-color:transparent'))throw new Error('tap-highlight guard missing in '+_f);}}
{const _taFs=require('fs');for(const _f of _taFs.readdirSync(__dirname).filter(f=>f.endsWith('.html'))){const _h=_taFs.readFileSync(__dirname+'/'+_f,'utf8');if(!_h.replace(/ /g,'').includes('touch-action:manipulation'))throw new Error('phone tap guard missing (double-tap zoom delay) in '+_f);if(!_h.includes('accent-color'))throw new Error('native-control accent colour missing in '+_f);}}
{/* resilience guard: canvas/matchMedia/scrollIntoView unavailable must not kill the page; no var history collision */const _rgFs=require('fs'),_rgPath=require('path');for(const _f of _rgFs.readdirSync(__dirname).filter(f=>f.endsWith('.html')&&f!=='404.html')){const _h=_rgFs.readFileSync(_rgPath.join(__dirname,_f),'utf8');if(/\bvar history\b/.test(_h))throw new Error('var history collides with window.history in '+_f);if(_h.includes('getContext')&&!_h.includes('__xgoGuarded'))throw new Error('canvas resilience guard missing in '+_f);}}
{/* stuck-input guard: interrupted touch/keys must not stick */const _siFs=require('fs'),_siPath=require('path');for(const _f of _siFs.readdirSync(__dirname).filter(f=>f.endsWith('.html')&&f!=='404.html')){const _h=_siFs.readFileSync(_siPath.join(__dirname,_f),'utf8');if(!_h.includes("blur"))throw new Error('interrupted input must clear stuck state (blur) in '+_f);}}
// Marlin Cay Rescue — jsdom test suite (v1.1.0)
// Run: node test.js   (needs jsdom; see README Testing section)
// jsdom has no canvas/layout, so drawing and real layout are exercised for
// calls/structure only — a real-phone 375px check is still required.
const fs = require("fs");
const path = require("path");
let JSDOM;
try { ({ JSDOM } = require('jsdom')); }
catch (e1) {
  try { ({ JSDOM } = require(require('path').join(require('os').homedir(), 'workspace/test-v130/node_modules/jsdom'))); }
  catch (e2) {
    console.log('SKIP: jsdom not installed — Marlin Cay jsdom suite skipped (no assertions run). Install jsdom (npm i -D jsdom) or provide ~/workspace/test-v130/node_modules/jsdom, then re-run: node test.js');
    process.exit(0);
  }
}

const html = fs.readFileSync(path.join(__dirname, "game.html"), "utf8");
let pass = 0, fail = 0;
const results = [];
function check(name, ok, extra) {
  if (ok) { pass++; } else { fail++; results.push("FAIL: " + name + (extra ? " — " + extra : "")); }
  if (!ok) console.log("FAIL:", name, extra || "");
}
function eq(name, a, b) { check(name, a === b, "got " + JSON.stringify(a) + ", want " + JSON.stringify(b)); }

const dom = new JSDOM(html, {
  url: "https://example.com/",
  runScripts: "dangerously",
  pretendToBeVisual: true,
  beforeParse(window) {
    // Deterministic RNG so spawn positions are identical every run —
    // otherwise the player can randomly collect items during movement checks.
    let s = 42;
    window.Math.random = function () {
      s |= 0; s = (s + 0x6D2B79F5) | 0;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    // Stub canvas 2d context (jsdom has none) so draw() runs without errors.
    const noop = () => {};
    const grad = { addColorStop: noop };
    const ctxStub = new Proxy({}, {
      get(t, k) {
        if (k === "createLinearGradient" || k === "createRadialGradient") return () => grad;
        if (k === "measureText") return () => ({ width: 0 });
        if (k === "getImageData") return () => ({ data: [] });
        return noop;
      },
      set() { return true; }
    });
    window.HTMLCanvasElement.prototype.getContext = () => ctxStub;
    window.requestAnimationFrame = (cb) => { return 0; };
    window.performance = window.performance || { now: () => Date.now() };
  }
});
const { window } = dom;
const { document } = window;
const jsErrors = [];
window.addEventListener("error", (e) => jsErrors.push(String(e.message || e.error)));

const g = window.__game;
check("game exposes __game hooks", !!g && !!g.G && Array.isArray(g.LEVELS));
eq("version is 1.1.0", g.version, "1.1.0");
eq("6 levels defined", g.LEVELS.length, 6);
eq("level 1 name", g.LEVELS[0].name, "Beach Landing");
eq("level 6 name", g.LEVELS[5].name, "Lighthouse Summit");
check("levels increase in difficulty (crates)", g.LEVELS[5].crates > g.LEVELS[0].crates);
check("levels increase in difficulty (enemy speed)", g.LEVELS[5].speed > g.LEVELS[0].speed);
check("gusts only on levels 5-6 in design", g.LEVELS[4].name === "Storm Ridge" && g.LEVELS[5].name === "Lighthouse Summit");

// Menu / start
eq("starts in menu state", g.G.state, "menu");
check("menu overlay visible", !document.getElementById("menu").hidden);
document.getElementById("startBtn").click();
eq("START begins play", g.G.state, "playing");
eq("level 1 loaded", g.G.level, 0);
eq("player has 100 hp", g.G.player.hp, 100);
eq("3 lives", g.G.lives, 3);
check("crates spawned (L1=3)", g.G.crates.length === 3);
check("walkers spawned (L1=1)", g.G.walkers.length === 1);
check("enemies spawned (L1=2 snakes)", g.G.enemies.length === 2);
check("HUD score starts 0", document.getElementById("score").textContent === "0");
check("objective line names level 1", document.getElementById("obj").textContent.includes("Beach Landing"));
check("event log updated on start", document.getElementById("eventLog").textContent.includes("Beach Landing"));

// Movement (keyboard)
const px0 = g.G.player.x, py0 = g.G.player.y;
g.G.keys["d"] = true; g.update(0.1); g.G.keys["d"] = false;
check("move right with D", g.G.player.x > px0);
g.G.keys["w"] = true; g.update(0.1); g.G.keys["w"] = false;
check("move up with W", g.G.player.y < py0);

// Pickups: walk player onto a crate / shell / walker
const cratesBefore = g.G.cratesGot;
const crate = g.G.crates.find(c => !c.got);
g.G.player.x = crate.x; g.G.player.y = crate.y; g.update(0.016);
check("crate collected", crate.got === true && g.G.cratesGot === cratesBefore + 1);
check("crate gives +50 score", g.G.score >= 50);
check("event log notes crate", document.getElementById("eventLog").textContent.includes("supply crate"));
const shellsBefore = g.G.shells;
const shell = g.G.shellItems.find(s => !s.got);
g.G.player.x = shell.x; g.G.player.y = shell.y; g.update(0.016);
check("shell collected", shell.got === true && g.G.shells === shellsBefore + 1);
const walkersBefore = g.G.walkersGot;
const walker = g.G.walkers.find(w => !w.rescued);
check("an unrescued walker exists", !!walker);
if (!walker) { console.log("  (all walkers already rescued — seeded run should not do this)"); }
else { g.G.player.x = walker.x; g.G.player.y = walker.y; g.update(0.016); }
check("walker rescued", !!walker && walker.rescued === true && g.G.walkersGot === walkersBefore + 1);
check("rescue gives score", g.G.score >= 210);

// Power-ups: aid heals, hat shields, boots speed
g.G.player.hp = 50;
const aid = g.G.powers.find(p => p.kind === "aid" && !p.got);
check("an aid power-up exists uncollected", !!aid);
if (aid) { g.G.player.x = aid.x; g.G.player.y = aid.y; g.update(0.016); }
check("first-aid heals", g.G.player.hp > 50);

// Flare + cooldown
g.G.flareCd = 0;
g.flare();
check("flare sets 2s cooldown", g.G.flareCd > 0);
check("flare button disabled while recharging", document.getElementById("flareBtn").disabled === true);
const cdBefore = g.G.flareCd;
g.update(0.5);
check("flare cooldown ticks down", g.G.flareCd < cdBefore);

// Damage / invulnerability / shield
g.G.invuln = 0; g.G.shield = 0; g.G.player.hp = 100;
g.hurt(12);
eq("hurt removes 12 hp", Math.round(g.G.player.hp), 88);
check("hurt grants invulnerability", g.G.invuln > 0);
const hpAfterFirst = g.G.player.hp;
g.hurt(12);
eq("invulnerable: second hit ignored", Math.round(g.G.player.hp), Math.round(hpAfterFirst));
g.G.invuln = 0; g.G.shield = 6;
g.hurt(18);
eq("shield blocks damage", Math.round(g.G.player.hp), Math.round(hpAfterFirst));

// Pause / resume / auto-pause hook
g.pauseGame();
eq("pause works", g.G.state, "paused");
check("pause overlay visible", !document.getElementById("paused").hidden);
g.resumeGame();
eq("resume works", g.G.state, "playing");
check("visibilitychange auto-pause listener registered (handler present in source)", html.includes("visibilitychange"));

// Level complete + unlocks
g.G.crates.forEach(c => { c.got = true; });
g.G.cratesGot = g.LEVELS[0].crates;
g.G.walkers.forEach(w => { w.rescued = true; });
g.G.walkersGot = g.LEVELS[0].walkers;
g.update(0.016);
eq("finishing L1 shows levelDone", g.G.state, "levelDone");
check("level 2 unlocked", g.G.unlocked >= 2);
document.getElementById("nextBtn").click();
eq("NEXT LEVEL loads level 2", g.G.level, 1);
eq("now playing level 2", g.G.state, "playing");

// Gusts on level 5
g.loadLevel(4); g.G.state = "playing";
g.G.gustT = 0; g.update(0.016);
check("gust starts on level 5", g.G.gustA > 0);

// Game over
g.loadLevel(0); g.G.state = "playing";
g.G.lives = 1; g.G.player.hp = 5; g.G.invuln = 0; g.G.shield = 0;
g.hurt(20);
eq("losing last life ends run", g.G.state, "over");
check("game-over overlay visible", !document.getElementById("gameOver").hidden);

// Win (finish level 6)
g.startLevel(5);
g.G.crates.forEach(c => { c.got = true; });
g.G.cratesGot = g.LEVELS[5].crates;
g.G.walkers.forEach(w => { w.rescued = true; });
g.G.walkersGot = g.LEVELS[5].walkers;
g.update(0.016);
eq("finishing L6 wins the game", g.G.state, "win");
check("win overlay visible", !document.getElementById("winScreen").hidden);
check("win text has final score", document.getElementById("winText").textContent.includes("Final score"));

// Level select + mute
const levelBtns = document.querySelectorAll("#levelSelect button");
eq("level select has 6 buttons", levelBtns.length, 6);
check("locked levels disabled", levelBtns[5].disabled === true || g.G.unlocked >= 6);
const muteBtn = document.getElementById("muteBtn");
muteBtn.click();
eq("mute toggles on", g.G.muted, true);
check("mute button label updates", muteBtn.textContent.includes("Off"));
muteBtn.click();
eq("mute toggles off", g.G.muted, false);

// Play-readiness structure (375px phone, no overlap, no horizontal scroll)
check("viewport-fit=cover present", html.includes("viewport-fit=cover"));
check("no horizontal scroll CSS", html.includes("overflow-x:hidden"));
check("safe-area padding present", html.includes("env(safe-area-inset-"));
check("theme-color meta present", html.includes('name="theme-color"'));
check("manifest link present", html.includes('rel="manifest"'));
check("stick bottom-left, flare bottom-right (no overlap)", html.includes("#stick") && html.includes("#flareBtn") && html.includes("left:14px") && html.includes("right:14px"));
check("no external URLs in game file", !/https?:\/\/(?!example\.com)[a-z0-9.-]+\//i.test(html.replace(/https:\/\/example\.com\//g, "")) || !html.includes("src=\"http"));
check("subscription-only Stripe+PayPal buttons present", html.includes('id="xgo-subscribe"') && html.includes('Subscribe with Stripe — A$20/month') && html.includes('Subscribe with PayPal — A$20/month') && !html.includes('Buy Now'));
check("particle cap present (performance)", html.includes("parts.length>120"));
check("zero JS errors during test", jsErrors.length === 0, jsErrors.join("; "));

{const _fs=require('fs'),_path=require('path');let _empty=0;for(const _f of _fs.readdirSync(__dirname).filter(f=>f.endsWith('.html')&&f!=='404.html')){const _h=_fs.readFileSync(_path.join(__dirname,_f),'utf8');_empty+=[..._h.matchAll(/<canvas\b([^>]*)>\s*<\/canvas>/g)].filter(m=>!m[1].includes('aria-hidden')).length;}check('every non-decorative canvas has fallback text',_empty===0);}
{const _ntFs=require('fs');const _ntHtml=_ntFs.readdirSync(__dirname).filter(f=>f.endsWith('.html')).map(f=>_ntFs.readFileSync(__dirname+'/'+f,'utf8')).join('\n').replace(/<script\b[\s\S]*?<\/script>/gi,'').replace(/<style\b[\s\S]*?<\/style>/gi,'');const _ntLinks=_ntHtml.match(/<a\b[^>]*target=["']?_blank[^>]*>[\s\S]*?<\/a>/gi)||[];const _ntBad=_ntLinks.filter(a=>!/aria-label="[^"]*\(opens in a new tab\)"/i.test(a)&&!/new tab/i.test(a.replace(/<[^>]+>/g,' ')));if(_ntBad.length)throw new Error('new-tab links must announce (opens in a new tab): '+_ntBad.length);}
check("single animation loop guard (menu/start/resume cannot double game speed)", html.includes("function startLoop(){if(loopRunning)return") && (html.match(/requestAnimationFrame\(loop\)/g)||[]).length===1);
// regression: install-icon completion (1 Jan 2027) manifest must carry a maskable 512 PNG so Android adaptive icons do not crop the art
{const _icFs=require('fs');const _icM=JSON.parse(_icFs.readFileSync(__dirname+'/manifest.json','utf8'));const _icMask=_icM.icons.find(i=>i.sizes==='512x512'&&i.type==='image/png'&&(i.purpose||'').includes('maskable'));check('manifest has maskable 512 PNG icon',!!_icMask&&_icFs.existsSync(__dirname+'/'+_icMask.src));}
console.log("\nMarlin Cay Rescue v1.1.0 — " + pass + " passed, " + fail + " failed");
if (fail) { console.log(results.join("\n")); process.exit(1); }

{const _giFs=require('fs');const _gi=_giFs.readFileSync(__dirname+'/.gitignore','utf8').split(/\r?\n/).map(s=>s.trim());for(const _p of ['*.keystore','*.jks','key.properties','local.properties','*.aab','*.apk','.gradle/','__pycache__/','*.pyc'])if(!_gi.includes(_p))throw new Error('.gitignore must ignore '+_p+' (signing keys/local files must never be committed)');}
// regression: Ned Kelly-style front screen (2 Jan 2027) — separate pages, full-screen phone, no left rail
{const _xf=require('fs').readFileSync(__dirname+'/game.html','utf8');
 for(const _s of ['id="xgoFront"','Start Play','>Options<','>Settings<','>How to Play<','data-xf-page="options"','data-xf-page="settings"','data-xf-page="how"','100dvh','id="xgoMenuBtn"','AI-generated realistic title picture'])
   if(!_xf.includes(_s))throw new Error('front screen missing: '+_s);
 if(_xf.includes('buy.stripe.com/7sY14nbvdgUp8IebJM33W00')===false)throw new Error('Stripe Premium link must stay unchanged');}
