/**
 * Aurora Home — single-file Cloudflare Worker customization catalog
 *
 * Serves the theme, add-on, and settings catalog at / and as JSON at
 * /api/catalog. Each item includes a focused prompt that can be copied into
 * an AI coding assistant. This Worker does not execute prompts or change a TV.
 */

const CATALOG = [
  {
    id: "deep-space",
    category: "theme",
    name: "Deep Space",
    summary: "A calm navy canvas, faint stars, and cool blue focus light.",
    tags: ["dark", "quiet", "oled"],
    prompt: `In the Aurora Home Android project, apply the Deep Space visual theme: use a near-black navy background, a restrained field of tiny stars drawn locally (no network images), cool blue selected states, and softly rounded app cards. Keep all text readable at TV distance and preserve the current app discovery, settings shortcut, and D-pad navigation. Prefer a small reusable theme palette; do not add dependencies, permissions, telemetry, or remote assets. Update app/src/main/java/org/aurorahome/launcher/HomeActivity.java and app/src/main/res/values/styles.xml as needed. Summarize the files changed and how to build it.`,
  },
  {
    id: "warm-cinema",
    category: "theme",
    name: "Warm Cinema",
    summary: "Graphite surfaces, amber highlights, and a wide cinematic feature panel.",
    tags: ["cinema", "warm", "wide"],
    prompt: `Restyle Aurora Home as Warm Cinema: use charcoal and graphite surfaces, a subtle amber focus accent, and a spacious cinematic hero panel above the app library. Use original gradients or shapes only; do not copy Apple TV artwork, icons, or layout assets. Preserve phone responsiveness, clear focus indication, contrast, and every existing launch action. Keep the change in the Android app, primarily HomeActivity.java and styles.xml, and avoid new dependencies or permissions.`,
  },
  {
    id: "coastline",
    category: "theme",
    name: "Coastline",
    summary: "Deep ocean blue with sea-glass teal and a gentle horizon motif.",
    tags: ["blue", "teal", "nature"],
    prompt: `Apply the original Coastline theme to Aurora Home: deep ocean blue background, sea-glass teal selection color, and a simple layered horizon motif made from native Android drawables or custom shapes. Keep the artwork lightweight and static, with no downloaded wallpapers. Maintain readable app labels, accessible focus states, D-pad navigation, and the current app launching behavior. Edit only the necessary Android source and resources; add no libraries or permissions.`,
  },
  {
    id: "paper-light",
    category: "theme",
    name: "Paper Light",
    summary: "A bright, low-clutter interface with ink text and crisp focus rings.",
    tags: ["light", "high contrast", "simple"],
    prompt: `Create a Paper Light theme for Aurora Home with a warm off-white background, dark ink text, simple app cards, and a strong blue focus ring. Keep contrast suitable for a TV across a room and do not rely on color alone to show focus. Respect both portrait and landscape layouts, preserve app discovery and launching, and keep the app offline without new dependencies. Update the Android theme resources and HomeActivity.java only where needed.`,
  },
  {
    id: "soft-glass",
    category: "theme",
    name: "Soft Glass",
    summary: "Translucent-looking panels and layered color, built without blur effects.",
    tags: ["glass", "color", "modern"],
    prompt: `Give Aurora Home a Soft Glass look using translucent-looking native drawable layers, subtle borders, and a restrained blue-violet background gradient. Do not use real-time blur, shaders that are expensive on low-memory TVs, or external images. Keep focus changes obvious without motion being required, and retain remote and touch navigation. Make the smallest changes needed in HomeActivity.java and styles.xml; add no dependency or permission.`,
  },
  {
    id: "app-dock",
    category: "setting",
    name: "App row layout",
    summary: "Choose a compact grid or a large, horizontal favorites row.",
    tags: ["layout", "apps", "remote"],
    prompt: `Add an Aurora Home layout preference with two choices: Compact grid and Large app row. Store the selection locally with SharedPreferences, restore it when Home opens, and keep the current layout as the default. The row must scroll with left/right remote keys and touch; the grid must keep predictable D-pad movement. Add a small, accessible choice screen reachable from the Settings tile. Avoid new dependencies, permissions, network access, and changes to app launch behavior.`,
  },
  {
    id: "focus-style",
    category: "setting",
    name: "Focus and motion",
    summary: "Tune the selected-card border, scale, and animation speed.",
    tags: ["accessibility", "focus", "motion"],
    prompt: `Add Aurora Home settings for focus style (outline or filled) and motion (standard or reduced). Persist choices locally and apply them consistently to app cards and buttons. Reduced motion must remove scale animation while keeping an immediate, high-contrast focus indicator. Keep keyboard and D-pad behavior intact, use native Android controls, and add no permissions, dependencies, analytics, or network calls.`,
  },
  {
    id: "home-labels",
    category: "setting",
    name: "Home screen details",
    summary: "Show or hide the clock, date, and welcome text independently.",
    tags: ["clock", "personalize", "simple"],
    prompt: `Add local Aurora Home preferences to show or hide the clock, date, and welcome copy independently. Provide a small settings screen reachable from the current Settings tile, persist the selections, and update the home screen when returning from settings. Keep the defaults matching the current interface, preserve screen reader labels and remote navigation, and avoid new dependencies or permissions.`,
  },
  {
    id: "favorites-folders",
    category: "addon",
    name: "Favorites and folders",
    summary: "Pin a few apps first and group the rest into named collections.",
    tags: ["organization", "apps", "offline"],
    prompt: `Plan and implement a Favorites and Folders feature for Aurora Home. First inspect the current app discovery and HomeActivity implementation. Add a local-only way to pin apps, order favorites, and group apps into named folders; handle uninstalling an app without leaving broken entries. Persist by package name, keep the full app library available, and make every action usable with a TV remote and touch. Do not assume an add-on API already exists: choose the smallest architecture that fits this repository and explain it. Add no network access, analytics, or unnecessary permissions.`,
  },
  {
    id: "ambient-scenes",
    category: "addon",
    name: "Ambient scenes",
    summary: "A quiet, locally drawn screensaver with a clock and slow scenery.",
    tags: ["screensaver", "offline", "ambient"],
    prompt: `Design an optional Ambient Scenes add-on for Aurora Home: a low-motion screensaver with a clock and original landscapes drawn locally, plus a preview and settings screen. Inspect the repo first. Keep it a separate Android module only if a clean integration point can be added without making the launcher depend on it; otherwise propose and implement the smallest safe standalone app. Explain any Android screensaver registration or permission required, avoid bundled third-party artwork and network access, and preserve a clear route back to the device's normal screen.`,
  },
  {
    id: "local-media-shelf",
    category: "addon",
    name: "Local media shelf",
    summary: "A shortcut shelf for folders or media apps the owner chooses.",
    tags: ["media", "local", "shortcuts"],
    prompt: `Add an optional Local Media Shelf idea to Aurora Home for shortcuts to user-selected media apps or folders. Inspect current project capabilities first and do not assume storage permissions or an add-on contract. Prefer launching already-installed media apps and a picker-based flow; request only the minimum Android access needed, explain it in the README, and make cancel/back behavior reliable. Do not fetch or include copyrighted media. Keep D-pad navigation and the ordinary app library working.`,
  },
  {
    id: "remote-shortcuts",
    category: "addon",
    name: "Remote shortcuts",
    summary: "Optional on-screen shortcuts for common navigation actions.",
    tags: ["remote", "navigation", "accessibility"],
    prompt: `Add optional on-screen navigation shortcuts to Aurora Home for actions the app can safely perform itself, such as opening its app library or settings. Do not intercept system remote keys, request Accessibility Service access, inject input, or claim to control TV volume and inputs without supported public APIs. Keep standard Home and Back behavior untouched, retain D-pad focus order, and explain any device-specific limitation in the README.`,
  },
];

const PAGE = String.raw`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#090d16">
<meta name="description" content="Explore original Aurora Home themes, settings, and optional add-on ideas. Copy a focused AI prompt to customize your own build.">
<title>Aurora Home · Themes and add-ons</title>
<style>
:root{color-scheme:dark;--bg:#090d16;--panel:#101827;--line:#243148;--text:#f1f5fb;--muted:#9aa9bc;--blue:#a8c8ff;--teal:#73e5dd;--purple:#b9a7ff}*{box-sizing:border-box}body{margin:0;background:radial-gradient(ellipse at 72% -20%,#243a5c 0,transparent 44%),var(--bg);color:var(--text);font:15px/1.55 Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}button,input{font:inherit}button{cursor:pointer}.wrap{max-width:1120px;margin:auto;padding:28px clamp(18px,4vw,56px) 60px}.top{display:flex;align-items:center;justify-content:space-between;gap:20px}.brand{display:flex;align-items:center;gap:11px;color:var(--text);text-decoration:none;font-size:13px;font-weight:800;letter-spacing:2px}.mark{width:35px;height:35px;display:grid;place-items:center;border:1px solid #48678d;border-radius:12px;background:linear-gradient(145deg,#243b5c,#19233a);color:var(--blue);font:21px Georgia}.pill{padding:7px 11px;border:1px solid #29384d;border-radius:99px;color:var(--muted);font-size:11px}.hero{padding:72px 0 34px}.eyebrow{margin:0 0 14px;color:var(--teal);font-size:10px;font-weight:800;letter-spacing:2px;text-transform:uppercase}h1{margin:0;font-size:clamp(36px,6vw,63px);line-height:1.02;letter-spacing:-2.6px;font-weight:600}.intro{max-width:660px;margin:20px 0 0;color:#a8b6c9;font-size:15px}.note{max-width:760px;margin-top:21px;padding:13px 15px;border-left:2px solid #739ee0;background:#101b2a;color:#aab9cb;font-size:12px}.note strong{color:var(--text)}.tools{display:flex;gap:10px;align-items:center;margin:28px 0 14px}.search{flex:1;min-width:120px;padding:12px 14px;border:1px solid var(--line);border-radius:10px;outline:none;background:#0e1623;color:var(--text)}.search:focus{border-color:#759ad0}.filters{display:flex;gap:7px;overflow:auto;padding:2px 1px 9px;scrollbar-width:thin}.filter{white-space:nowrap;padding:8px 12px;border:1px solid #27364b;border-radius:99px;background:#0e1623;color:#b6c4d6;font-size:11px}.filter[aria-pressed=true]{border-color:#5b789e;background:#1a2a40;color:#fff}.count{margin:22px 0 11px;color:#8393a9;font-size:10px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase}.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px}.card{min-width:0;overflow:hidden;border:1px solid #202e42;border-radius:13px;background:linear-gradient(155deg,#121c2b,#0d1420)}.cardtop{display:flex;align-items:flex-start;gap:13px;padding:16px 16px 12px}.swatch{width:48px;height:48px;display:grid;place-items:center;flex:none;border:1px solid #ffffff20;border-radius:12px;background:var(--swatch,linear-gradient(135deg,#243e60,#182238));color:#fff;font:20px Georgia;box-shadow:inset 0 0 18px #ffffff0d}.heading{flex:1;min-width:0}.kind{margin:0 0 3px;color:var(--teal);font-size:9px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase}.card h2{margin:0;font-size:17px;line-height:1.3}.desc{margin:7px 0 0;color:#a3b1c3;font-size:12px}.tags{display:flex;gap:5px;flex-wrap:wrap;margin-top:10px}.tag{padding:3px 7px;border:1px solid #25354a;border-radius:99px;color:#8fa2ba;font-size:9px}.promptbox{margin:0 12px 12px;padding:12px;border:1px solid #27364a;border-radius:9px;background:#0a111b}.promptlabel{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:7px;color:#9aaec6;font-size:9px;font-weight:800;letter-spacing:1.2px;text-transform:uppercase}.prompt{max-height:112px;overflow:auto;margin:0;color:#c3cfde;font-size:11px;line-height:1.55;white-space:pre-wrap;scrollbar-width:thin}.copy{margin-top:10px;padding:7px 10px;border:1px solid #395777;border-radius:7px;background:#17263a;color:#dceaff;font-size:10px;font-weight:700}.copy:hover,.copy:focus-visible{border-color:#8eb9f3;background:#203858;outline:none}.empty{grid-column:1/-1;padding:25px;border:1px dashed var(--line);border-radius:12px;color:var(--muted);text-align:center}.footer{margin-top:36px;padding-top:16px;border-top:1px solid #1d293a;color:#8191a7;font-size:11px}.footer a{color:#b7d1fa}.toast{position:fixed;right:18px;bottom:18px;max-width:calc(100vw - 36px);padding:10px 14px;border:1px solid #426a78;border-radius:9px;background:#13252b;color:#e4fffb;font-size:12px;opacity:0;transform:translateY(8px);transition:.18s;pointer-events:none}.toast.show{opacity:1;transform:translateY(0)}@media(max-width:680px){.grid{grid-template-columns:1fr}.hero{padding-top:48px}.tools{align-items:stretch;flex-direction:column}.top{align-items:flex-start}.pill{font-size:9px}.wrap{padding-top:18px}}@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto!important;transition:none!important}}
</style>
<style>
.preview{height:174px;position:relative;overflow:hidden;padding:12px 14px;border-bottom:1px solid #27364a;background:radial-gradient(ellipse at 70% 0,#34547a 0,transparent 55%),linear-gradient(135deg,#152238,#0c1320)}.preview:after{content:"";position:absolute;right:-25px;bottom:-55px;width:155px;height:100px;border-radius:50%;background:#91baff1c;filter:blur(19px);pointer-events:none}.preview-top{position:relative;z-index:1;display:flex;align-items:center;gap:6px;color:#d9e7fa;font-size:7px;font-weight:800;letter-spacing:1.15px}.preview-brand{display:grid;width:16px;height:16px;place-items:center;border:1px solid #9cc5ff55;border-radius:6px;color:#c2dcff;font:11px Georgia}.preview-time{margin-left:auto;color:#abbad0;font-size:7px;letter-spacing:.2px}.preview-scene{position:relative;height:124px}.preview-kicker{position:absolute;left:2px;top:14px;color:#b2d0f5;font-size:6px;font-weight:800;letter-spacing:1.1px}.preview-title{position:absolute;left:2px;top:25px;color:#f3f6fc;font-size:15px;font-weight:650;letter-spacing:-.4px;line-height:1.04}.preview-subtitle{position:absolute;left:3px;top:58px;color:#b6c6da;font-size:6px}.preview-tiles{position:absolute;right:1px;bottom:0;left:0;display:flex;gap:7px}.preview-app{width:42px;height:36px;display:flex;align-items:center;justify-content:center;border:1px solid #ffffff1a;border-radius:7px;background:#ffffff12}.preview-app.selected{border:1.5px solid #c0d7ff;background:#ffffff25;box-shadow:0 0 11px #92baff35}.preview-icon{width:15px;height:15px;border-radius:5px;background:linear-gradient(145deg,#81b5ed,#5d70a9)}.preview-app:nth-child(2) .preview-icon{background:linear-gradient(145deg,#6ce2d3,#338887)}.preview-app:nth-child(3) .preview-icon{background:linear-gradient(145deg,#edb974,#a46557)}.preview-app:nth-child(4) .preview-icon{background:linear-gradient(145deg,#c7a3ff,#7563ad)}.preview-app:nth-child(5) .preview-icon{background:linear-gradient(145deg,#f095a2,#a94e6c)}.preview-settings{position:relative;z-index:1;width:min(100%,335px);margin:20px auto 0;padding:10px;border:1px solid #ffffff20;border-radius:10px;background:#101a2acc;box-shadow:0 8px 30px #05080d55}.preview-setting-line{display:flex;align-items:center;gap:8px;padding:6px 5px;border-bottom:1px solid #ffffff10;color:#dce6f4;font-size:8px}.preview-setting-line:last-child{border:0}.preview-setting-dot{width:16px;height:16px;border-radius:5px;background:#6b8cad}.preview-setting-line:nth-child(2) .preview-setting-dot{background:#8b78c5}.preview-setting-line:nth-child(3) .preview-setting-dot{background:#55a89e}.preview-toggle{width:25px;height:13px;margin-left:auto;border-radius:99px;background:#6788b3}.preview-toggle:after{content:"";display:block;width:9px;height:9px;margin:2px 2px 2px auto;border-radius:50%;background:#f5f7fb}.preview-module{position:relative;z-index:1;display:flex;align-items:center;gap:8px;width:min(100%,350px);min-height:70px;margin:25px auto 0;padding:11px;border:1px solid #ffffff22;border-radius:10px;background:#101b2bcc}.preview-module-title{color:#f1f5fb;font-size:9px;font-weight:700}.preview-module-note{margin-top:3px;color:#9eafc4;font-size:6px}.preview-module-icon{width:30px;height:30px;display:grid;place-items:center;flex:none;border:1px solid #ffffff24;border-radius:8px;background:linear-gradient(145deg,#325379,#1a2940);color:#c5dcff;font:17px Georgia}.preview-minirow{display:flex;gap:4px;margin-top:8px}.preview-minirow i{width:28px;height:14px;border:1px solid #ffffff20;border-radius:4px;background:#ffffff14}.preview.deep-space{background:radial-gradient(circle at 16% 18%,#e1efff99 0 1px,transparent 1.5px),radial-gradient(circle at 53% 15%,#e1efff99 0 1px,transparent 1.5px),radial-gradient(circle at 82% 38%,#e1efff88 0 1px,transparent 1.5px),radial-gradient(ellipse at 68% 2%,#25436c 0,transparent 58%),#080d18}.preview.warm-cinema{background:radial-gradient(ellipse at 75% 0,#7a4e32 0,transparent 57%),linear-gradient(135deg,#211b1a,#0b1018)}.preview.coastline{background:linear-gradient(160deg,#102a40 0 55%,#164957 55% 69%,#20736d 69% 100%)}.preview.paper-light{background:linear-gradient(150deg,#e7e1d5,#bdc8d3)}.preview.paper-light .preview-top,.preview.paper-light .preview-kicker,.preview.paper-light .preview-title,.preview.paper-light .preview-time{color:#192333}.preview.paper-light .preview-subtitle{color:#465363}.preview.paper-light .preview-app{background:#263b5510;border-color:#24354a30}.preview.paper-light .preview-app.selected{border:2px solid #2263ba;background:#fff9}.preview.soft-glass{background:radial-gradient(ellipse at 20% 20%,#526c9f 0,transparent 50%),radial-gradient(ellipse at 90% 70%,#795291 0,transparent 47%),#111827}.preview.app-dock{background:radial-gradient(ellipse at 70% 0,#345b7b,transparent 55%),#0c1420}.preview.focus-style{background:linear-gradient(140deg,#171f33,#0b111c)}.preview.home-labels{background:linear-gradient(145deg,#1f3b5a,#121a28)}.preview.favorites-folders{background:radial-gradient(ellipse at 70% 0,#34547a 0,transparent 55%),#0c1320}.preview.ambient-scenes{background:linear-gradient(180deg,#171f3d,#303b61 53%,#cf8667 54%,#273a44 55%,#121b22)}.preview.local-media-shelf{background:radial-gradient(ellipse at 65% 5%,#315378,transparent 55%),#0a101b}.preview.remote-shortcuts{background:linear-gradient(145deg,#1a2c43,#101722)}.preview.paper-light .preview-settings{background:#f6f4f0e8;border-color:#40536d55}.preview.paper-light .preview-setting-line{color:#243044;border-color:#26384a22}.preview.paper-light .preview-module{background:#f4f2eee8;border-color:#40536d55}.preview.paper-light .preview-module-title{color:#223047}.preview.paper-light .preview-module-note{color:#4c596b}@media(max-width:680px){.preview{height:168px}}
</style>
</head>
<body>
<main class="wrap">
  <header class="top"><a class="brand" href="/" aria-label="Aurora Home customization catalog"><span class="mark" aria-hidden="true">✦</span><span>AURORA HOME</span></a><span class="pill">Community customization catalog</span></header>
  <section class="hero"><p class="eyebrow">Make home feel like yours</p><h1>Themes, add-ons<br>and little details.</h1><p class="intro">Browse original looks and optional ideas for your Android launcher. Each card includes a ready-to-copy prompt for your AI coding assistant.</p><div class="note"><strong>How it works:</strong> Copy a prompt, paste it into an AI assistant that can edit your Aurora Home repository, review its changes, then build and install your own version. This catalog never accesses or changes your TV.</div></section>
  <section aria-label="Customization catalog"><div class="tools"><input class="search" id="search" type="search" placeholder="Search themes, layout, screensaver…" aria-label="Search the catalog"></div><nav class="filters" aria-label="Filter catalog"><button class="filter" data-filter="all" aria-pressed="true">Everything</button><button class="filter" data-filter="theme" aria-pressed="false">Themes</button><button class="filter" data-filter="setting" aria-pressed="false">Settings</button><button class="filter" data-filter="addon" aria-pressed="false">Add-on ideas</button></nav><p class="count" id="count" aria-live="polite">Loading catalog…</p><div class="grid" id="grid"></div></section>
  <footer class="footer">Aurora Home is an independent open source project. Add-on ideas are prompts, not bundled apps. Review permissions and code before installing anything.</footer>
</main><div class="toast" id="toast" role="status" aria-live="polite"></div>
<script>
(()=>{
const grid=document.getElementById('grid'),search=document.getElementById('search'),count=document.getElementById('count'),toast=document.getElementById('toast');let items=[],filter='all',timer;
const labels={theme:'Theme',setting:'Setting',addon:'Add-on idea'};
const swatches={"deep-space":"linear-gradient(135deg,#101d35,#30527c)","warm-cinema":"linear-gradient(135deg,#282323,#76502f)",coastline:"linear-gradient(135deg,#122e43,#368b89)","paper-light":"linear-gradient(135deg,#f1eadb,#778da8)","soft-glass":"linear-gradient(135deg,#485d8a,#675283)"};
function element(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n}
function previewFor(item){const preview=element('div','preview '+item.id);preview.setAttribute('aria-hidden','true');const top=element('div','preview-top');top.append(element('span','preview-brand','✦'),element('span','','AURORA HOME'),element('span','preview-time','MON 9:41'));preview.append(top);if(item.category==='theme'){const scene=element('div','preview-scene');scene.append(element('span','preview-kicker','A QUIETER WAY TO WATCH'),element('span','preview-title','Settle in.\nFind your next.'),element('span','preview-subtitle','Your apps, all together.'));const tiles=element('div','preview-tiles');for(let i=0;i<5;i++){const app=element('span','preview-app'+(i===0?' selected':''));app.append(element('i','preview-icon'));tiles.append(app)}scene.append(tiles);preview.append(scene)}else if(item.category==='setting'){const panel=element('div','preview-settings');const names=item.id==='app-dock'?['Compact grid','Large app row','Keep labels']:item.id==='focus-style'?['Focus outline','Reduced motion','High contrast']:['Show clock','Show date','Welcome text'];for(let i=0;i<3;i++){const line=element('div','preview-setting-line');line.append(element('span','preview-setting-dot'),element('span','',names[i]),element('span','preview-toggle'));panel.append(line)}preview.append(panel)}else{const panel=element('div','preview-module');const icons={'favorites-folders':'★','ambient-scenes':'✧','local-media-shelf':'▣','remote-shortcuts':'⌘'};const titles={'favorites-folders':'Pinned for you','ambient-scenes':'Evening ridge','local-media-shelf':'Your media','remote-shortcuts':'Quick actions'};const notes={'favorites-folders':'Favorites  ·  Collections','ambient-scenes':'Slow scenes  ·  Local art','local-media-shelf':'Folders  ·  Installed players','remote-shortcuts':'Library  ·  Settings  ·  Home'};panel.append(element('span','preview-module-icon',icons[item.id]||'✦'));const copy=element('div','');copy.append(element('div','preview-module-title',titles[item.id]||item.name),element('div','preview-module-note',notes[item.id]||'Optional launcher card'));const row=element('div','preview-minirow');for(let i=0;i<3;i++)row.append(element('i',''));copy.append(row);panel.append(copy);preview.append(panel)}return preview}
function render(){const q=search.value.trim().toLowerCase();const visible=items.filter(x=>(filter==='all'||x.category===filter)&&(!q||[x.name,x.summary,...x.tags].join(' ').toLowerCase().includes(q)));grid.replaceChildren();count.textContent=visible.length+' '+(visible.length===1?'option':'options');if(!visible.length){grid.append(element('div','empty','No matching options. Try a shorter search.'));return}for(const item of visible){const card=element('article','card');const top=element('div','cardtop');const swatch=element('div','swatch',item.category==='theme'?'✦':item.category==='addon'?'＋':'↗');swatch.setAttribute('aria-hidden','true');if(swatches[item.id])swatch.style.setProperty('--swatch',swatches[item.id]);const heading=element('div','heading');heading.append(element('p','kind',labels[item.category]||'Option'),element('h2','',item.name),element('p','desc',item.summary));const tags=element('div','tags');for(const t of item.tags)tags.append(element('span','tag',t));heading.append(tags);top.append(swatch,heading);const box=element('section','promptbox');const label=element('div','promptlabel','Prompt for your AI coding assistant');label.append(element('span','',''));const prompt=element('p','prompt',item.prompt);prompt.setAttribute('tabindex','0');const copy=element('button','copy','Copy prompt');copy.type='button';copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(item.prompt);copy.textContent='Copied';toast.textContent='Prompt copied. Paste it into your coding assistant.';toast.classList.add('show');clearTimeout(timer);timer=setTimeout(()=>toast.classList.remove('show'),2400);setTimeout(()=>copy.textContent='Copy prompt',1500)}catch{const area=document.createElement('textarea');area.value=item.prompt;area.setAttribute('readonly','');area.style.position='fixed';area.style.opacity='0';document.body.append(area);area.select();const ok=document.execCommand('copy');area.remove();toast.textContent=ok?'Prompt copied.':'Copy was blocked; select the prompt text and copy it.';toast.classList.add('show');clearTimeout(timer);timer=setTimeout(()=>toast.classList.remove('show'),3000)}});box.append(label,prompt,copy);card.append(previewFor(item),top,box);grid.append(card)}}
document.querySelectorAll('.filter').forEach(button=>button.addEventListener('click',()=>{filter=button.dataset.filter;document.querySelectorAll('.filter').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));render()}));search.addEventListener('input',render);
fetch('/api/catalog',{headers:{accept:'application/json'}}).then(r=>{if(!r.ok)throw new Error('Catalog unavailable');return r.json()}).then(data=>{items=data.items||[];render()}).catch(()=>{count.textContent='Catalog unavailable';grid.append(element('div','empty','Could not load the customization catalog. Refresh to try again.'))});
})();
</script>
</body>
</html>`;

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "public, max-age=300",
      "x-content-type-options": "nosniff",
    },
  });
}

export default {
  async fetch(request) {
    const url = new URL(request.url);

    if (url.pathname === "/api/health") {
      if (request.method !== "GET" && request.method !== "HEAD") {
        return json({ error: "Use GET to check service health." }, 405);
      }
      const response = json({ ok: true, service: "aurora-home-customizer" });
      return request.method === "HEAD"
        ? new Response(null, { status: response.status, headers: response.headers })
        : response;
    }

    if (url.pathname === "/api/catalog") {
      if (request.method !== "GET" && request.method !== "HEAD") {
        return json({ error: "Use GET to read the catalog." }, 405);
      }
      const response = json({ items: CATALOG });
      return request.method === "HEAD"
        ? new Response(null, { status: response.status, headers: response.headers })
        : response;
    }

    if (url.pathname === "/" && (request.method === "GET" || request.method === "HEAD")) {
      return new Response(request.method === "HEAD" ? null : PAGE, {
        status: 200,
        headers: {
          "content-type": "text/html; charset=utf-8",
          "cache-control": "no-store",
          "x-content-type-options": "nosniff",
          "x-frame-options": "DENY",
          "referrer-policy": "strict-origin-when-cross-origin",
          "permissions-policy": "camera=(), microphone=(), geolocation=()",
          "content-security-policy": "default-src 'self'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; connect-src 'self'; img-src 'self' data:",
        },
      });
    }

    return json({ error: "Not found." }, 404);
  },
};
