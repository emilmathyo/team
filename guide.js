/* The short guides: a welcome after the first login and one for each app, the first time it is opened.
   Simple English for everybody. Each person sees a guide once on each phone. Settings > Guides shows them again.
   Used by index.html and stock/index.html. No names and no data here. */
(() => {
const CSS = `
#gd{position:fixed;inset:0;z-index:28;background:rgba(0,0,0,.62);display:grid;place-items:end center;font:16px/1.45 Inter,system-ui,sans-serif;animation:gdf .2s}
#gd *{box-sizing:border-box}#gd .gb{width:100%;max-width:440px;max-height:100%;overflow:auto;background:light-dark(#fff,#161616);color:light-dark(#000,#fff);border-radius:24px 24px 0 0;display:grid;animation:gdu .28s ease-out;padding-bottom:env(safe-area-inset-bottom)}
@media (min-width:520px){#gd{place-items:center;padding:20px}#gd .gb{border-radius:24px}}
#gd .ga{position:relative;height:216px;background:radial-gradient(110% 90% at 50% 0,#333,#101010 65%,#000);color:#fff;display:grid;place-items:center;overflow:hidden;color-scheme:dark}
#gd .gx{position:absolute;top:10px;right:10px;background:rgba(255,255,255,.12);color:#fff;border:0;border-radius:99px;min-height:40px;padding:0 16px;font:600 14px Inter,sans-serif;z-index:2}
#gd .gk{position:absolute;top:20px;left:20px;font:600 13px Inter,sans-serif;color:#ffb020}
#gd .gt{padding:22px 22px 6px;min-height:172px}#gd h2{font:700 22px/1.2 "Space Grotesk",Inter,sans-serif;margin:0 0 8px;outline:0}#gd p{margin:0 0 6px;color:light-dark(#444,#c8c8c8)}#gd p b{color:light-dark(#000,#fff)}
#gd .gn{display:flex;align-items:center;gap:10px;padding:10px 22px 20px}#gd .gp{flex:1;display:flex;gap:6px}#gd .gp i{width:7px;height:7px;border-radius:9px;background:light-dark(#d0d0d0,#444);transition:width .2s}#gd .gp i.on{width:22px;background:#ffb020}
#gd .gn button{min-height:48px;border-radius:12px;padding:0 20px;font:700 16px Inter,sans-serif;border:1px solid light-dark(#d0d0d0,#444);background:none;color:inherit}#gd .gn .go{background:light-dark(#000,#fff);color:light-dark(#fff,#000);border-color:transparent}
#gd button:focus-visible{outline:3px solid #ffb020;outline-offset:2px}
#gd .s{width:264px;margin-top:22px;display:grid;gap:8px;font-size:14px}#gd .c{background:#242424;border:1px solid #3d3d3d;border-radius:12px;padding:10px 12px;display:flex;align-items:center;gap:10px}#gd .c span{flex:1}#gd .c small{display:block;color:#a8a8a8;font-size:12px}
#gd .b{background:#fff;color:#000;border-radius:12px;min-height:52px;display:grid;place-items:center;font-weight:700;font-size:17px;animation:gdp 2s infinite}#gd .pl{border-radius:7px;padding:2px 9px;font-weight:700;font-size:12px;color:#fff;background:#0b6248}#gd .pl.r{background:#c62828}#gd .pl.w{background:#ffb020;color:#000}
#gd .ap{width:300px;grid-template-columns:1fr 1fr;margin-top:44px}#gd .ap .c{display:grid;justify-items:center;text-align:center;gap:0;padding:5px 4px;line-height:1.25}#gd .st{padding:7px 12px}#gd .st i{font:700 13px Inter,sans-serif;color:#ffb020;width:10px}#gd .c.st>svg{width:24px;height:24px}#gd .sy{flex:none;width:24px;text-align:center;font-size:17px;line-height:24px}#gd .c>svg{width:28px;height:28px;flex:none}#gd .big{width:118px;height:118px;margin-top:14px}#gd .roll{animation:gdr 7s linear infinite}
#gd .in{animation:gdi .4s backwards}#gd .in:nth-child(2){animation-delay:.18s}#gd .in:nth-child(3){animation-delay:.36s}#gd .in:nth-child(4){animation-delay:.54s}
#gd .ty{display:inline-block;overflow:hidden;white-space:nowrap;vertical-align:bottom;border-right:2px solid #ffb020;animation:gdt 2.4s steps(21) both}#gd .ds{display:flex;gap:16px;justify-content:center;margin-top:6px}#gd .ds i{width:18px;height:18px;border-radius:50%;border:2px solid #fff;animation:gdd .1s forwards}#gd .ds i:nth-child(1){animation-delay:.4s}#gd .ds i:nth-child(2){animation-delay:.7s}#gd .ds i:nth-child(3){animation-delay:1s}#gd .ds i:nth-child(4){animation-delay:1.3s}
#gd .ring{animation:gdg 2.2s ease-out infinite;transform-origin:60px 60px}
@keyframes gdf{from{opacity:0}}@keyframes gdu{from{translate:0 40px;opacity:0}}@keyframes gdi{from{opacity:0;translate:0 10px}}@keyframes gdr{to{rotate:360deg}}@keyframes gdt{from{width:0}to{width:158px}}@keyframes gdd{to{background:#fff}}@keyframes gdg{from{scale:.4;opacity:1}to{scale:1;opacity:0}}@keyframes gdp{0%,60%,100%{scale:1}75%{scale:.95}}
@media (prefers-reduced-motion:reduce){#gd,#gd *{animation-duration:.01s!important;animation-delay:0s!important;animation-iteration-count:1!important}}`;
const svg = (x, c = 'big') => `<svg class="${c}" viewBox="0 0 120 120" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${x}</svg>`;
const TYRE = svg('<circle cx="60" cy="60" r="52" fill="#1b1b1b" stroke="#fff" stroke-width="5"/><circle cx="60" cy="60" r="43" stroke="#555" stroke-width="4" stroke-dasharray="7 9"/><circle cx="60" cy="60" r="28" fill="#ffb020"/><circle cx="60" cy="60" r="7" fill="#1b1b1b"/><path d="M60 36v13M60 71v13M36 60h13M71 60h13" stroke="#1b1b1b" stroke-width="6"/>', 'big roll');
const PHONE = x => svg(`<rect x="32" y="8" width="56" height="104" rx="11" fill="#1b1b1b" stroke="#fff" stroke-width="4"/><path d="M54 102h12" stroke="#fff" stroke-width="3"/>${x}`);
const ICON = {
  Attendance: '<circle cx="21" cy="21" r="16" fill="#0b7a57"/><circle cx="21" cy="21" r="11.500" fill="#fff"/><path d="M21 14v7l5 3" stroke="#0b7a57" stroke-width="3"/>',
  'Stock count': '<path d="M5 15 21 6l16 9v21H5z" fill="#f4b740"/><path d="M12 21h18v15H12z" fill="#fff"/><path d="M12 26h18M12 31h18M21 26v10" stroke="#8a5a00" stroke-width="2"/>',
  Odoo: '<circle cx="21" cy="21" r="16" fill="#7a5cc0"/><circle cx="21" cy="21" r="7" fill="#fff"/>',
  Settings: '<circle cx="21" cy="21" r="10" stroke="#9aa4ad" stroke-width="7"/><path d="M21 4v6M21 32v6M4 21h6M32 21h6" stroke="#9aa4ad" stroke-width="6"/>' };
const card = (l, r = '') => `<div class="c in"><span>${l}</span>${r}</div>`, scene = (...x) => `<div class="s">${x.join('')}</div>`, pl = (t, c = '') => `<em class="pl ${c}" style="font-style:normal">${t}</em>`;
const phone = /iPhone|Android.*Mobile/.test(navigator.userAgent), icon = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;

/* The icon on the phone: only the steps of the phone and browser in the hand. One button where the browser allows it (Android). */
const UA = navigator.userAgent, IOS = /iPhone/.test(UA); let ask = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); ask = e; if (box && box.redo) box.redo(); });
addEventListener('appinstalled', () => { ask = null; });
const SH = '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3M8 7l4-4 4 4M7 11H5v10h14V11h-2"/></svg>', PLUS = '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><path d="M12 8v8M8 12h8"/></svg>', sy = x => `<b class="sy">${x}</b>`;
function how() { // [browser, [icon, words] ...]
  if (/FBAN|FBAV|Instagram|; wv\)/.test(UA) || IOS && !/Safari\//.test(UA)) return ['', [sy(IOS ? '•••' : '⋮'), 'Open the menu'], [sy('↗'), IOS ? 'Open in Safari' : 'Open in Chrome']];
  if (IOS && /CriOS/.test(UA)) return ['Chrome', [SH, 'Share, next to the address'], [PLUS, 'Add to Home Screen'], [sy('✓'), 'Add']];
  if (IOS && /FxiOS|EdgiOS|OPT\//.test(UA)) return ['your browser', [SH, 'Share'], [PLUS, 'Add to Home Screen'], [sy('✓'), 'Add']];
  if (IOS) return ['Safari', ...(Number((UA.match(/Version\/(\d+)/) || [])[1]) >= 26 ? [[sy('•••'), 'Next to the address']] : []), [SH, 'Share'], [PLUS, 'Add to Home Screen']];
  if (/SamsungBrowser/.test(UA)) return ['Samsung Internet', [sy('☰'), 'Menu, at the bottom'], [sy('+'), 'Add page to'], [PLUS, 'Home screen']];
  return [/Firefox/.test(UA) ? 'Firefox' : /EdgA|OPR/.test(UA) ? 'your browser' : 'Chrome', [sy('⋮'), 'Menu, next to the address'], [PLUS, 'Add to Home screen'], [sy('✓'), 'Install or Add']];
}
const addIcon = () => { let was = false; try { was = !!localStorage.getItem('tm_dev'); } catch (e) {} const [w, ...L] = how();
  const after = !w ? 'Then you can add it to your phone from there.' : IOS ? was ? 'You already used check in here. After this, ask for a <b>phone reset</b>.' : 'Do it <b>before</b> your first check in. Then always open the page from the new icon.' : 'Then open the page from the new icon, like an app.';
  return ask ? [scene('<button class="b" data-g="i" style="border:0;width:100%;color:#000">Add to Home screen</button>'), 'Put this page on your phone', 'Press the white button, then <b>Install</b>. ' + after]
    : [scene(...L.map(([i, t], k) => `<div class="c in st"><i>${k + 1}</i>${i}<span>${t}</span></div>`)), w ? 'Put this page on your phone' : 'Open it in your browser', (w ? `In ${w}, press these ${L.length === 2 ? 'two' : 'three'} buttons. ` : 'You opened this page inside another app. ') + after]; };

/* each step: [picture, title, text]. A step that is false is left out. */
const G = {
  home: c => ['Welcome', [
    [TYRE, 'Welcome, ' + c.name, 'This is the mathyo tyres team page. Learn how to use it in <b>1 minute</b>.'],
    [`<div class="s ap">${[['Attendance', 'Check in and out'], ['Stock count', 'Count the tyres'], ['Odoo', 'Tyres, cars, issues'], ['Settings', 'Change your PIN']].filter(a => c.apps.includes(a[0])).map(a => `<div class="c in"><svg viewBox="0 0 42 42" fill="none" stroke-linecap="round" aria-hidden="true">${ICON[a[0]]}</svg><b>${a[0]}</b><small>${a[1]}</small></div>`).join('')}</div>`, 'These are your apps', 'Press an app to open it. Press <b>Home</b> at the top to come back.'],
    [`<div style="display:grid;justify-items:center;gap:14px">${svg('<rect x="24" y="52" width="72" height="54" rx="12" fill="#ffb020"/><path d="M40 52V38a20 20 0 0 1 40 0v14" stroke="#fff" stroke-width="8"/><path d="M60 72v14" stroke="#1b1b1b" stroke-width="8"/>')}<div class="ds"><i></i><i></i><i></i><i></i></div></div>`, 'Keep your PIN secret', 'Do not give your PIN to anyone. Everything you do is saved with your name. On a shop iPad, press <b>Log out</b> when you finish.'],
    phone && !icon && addIcon,
    [svg('<circle cx="60" cy="60" r="46" fill="#0b6248"/><path d="m40 61 14 14 27-30" stroke="#fff" stroke-width="9"/>'), 'You are ready', 'Each app has its own short guide. You see it when you open the app. To see a guide again, open <b>Settings</b>.']]],
  att: c => ['Attendance', [
    [scene('<div class="b">Check in</div>', card('<b>You are checked in</b><small>08:02 – now</small>', pl('In'))), 'Check in when you arrive', 'Press <b>Check in</b> when you start work. Press <b>Check out</b> when you go home. Do it every day.'],
    [svg('<circle class="ring" cx="60" cy="60" r="56" fill="#ffb02055" stroke="#ffb020" stroke-width="2"/><path d="M60 92S34 66 34 48a26 26 0 0 1 52 0c0 18-26 44-26 44z" fill="#ffb020"/><circle cx="60" cy="48" r="10" fill="#1b1b1b"/>'), 'You must be at the shop', 'It works only at Al Quoz or DIP. When your phone asks for your location, press <b>Allow</b>. Your location is read only when you press the button.'],
    [PHONE('<circle cx="60" cy="46" r="10" fill="#ffb020"/><path d="M43 78c0-12 7-18 17-18s17 6 17 18z" fill="#ffb020"/>'), 'Use your own phone', 'Your first check in links your phone to you. Do not use the shop iPad or the phone of a friend. New phone? Ask for a <b>phone reset</b>.'],
    [scene(card('I forgot', '✓'), card('My location does not work'), card('I am at a customer')), 'Did you forget?', 'Press <b>I forgot, or it does not work</b>. Choose what happened and the time, then press <b>Send</b>. The time counts after it is approved.'],
    c.team && [scene(card('<b>Al Quoz</b><small>07:58 – now</small>', pl('In')), card('<b>DIP</b><small>08:52 – now</small>', pl('Late', 'w')), card('Request', pl('Yes'))), 'See the team', 'Press <b>Team</b> to see who is in, who is late and who did not check out. Answer the requests with <b>Yes</b> or <b>No</b>.']]],
  odoo: c => ['Odoo', [
    c.boss && [scene(card('To decide', pl('2', 'w')), card('Reported issues', pl('1', 'r'))), 'Your dashboard', 'Here you decide what is added to Odoo. You also set each reported issue to Open, In process or Fixed.'],
    c.checker && [scene(card('<b>3 tyres to check</b><small>Sent by the team</small>', pl('Pending', 'r')), '<div class="b" style="font-size:15px">Check and add all 3</div>'), 'Check new tyres', 'The team sends tyres and vehicles that are not in Odoo. Press <b>Check and add</b>. The right ones are added to Odoo. The rest waits under <b>To decide</b>.'],
    [scene(card('<b>Add a tyre</b>', '›'), card('<b>Add a vehicle</b>', '›')), 'Not in Odoo? Add it', 'You cannot find a tyre or a car in Odoo? Open <b>Add on Odoo</b> and choose a tyre or a vehicle.'],
    [scene('<div class="c"><span><small>Size and what you see on the tyre</small><span class="ty">235 35 19 roadx du71</span></span></div>', card('Or take a photo of the tyre', '📷')), 'Type what you see on the tyre', 'Write the size, the brand and the model. Then press <b>Check</b>.'],
    [scene(card('235/35R19 …', pl('In Odoo')), card('Not in Odoo', pl('Pending', 'r')), card('Which one is it?', '?')), 'The page checks it for you', 'If it is in Odoo, you see the exact name. If not, it is checked first and then added. Sometimes the page asks you <b>Which one is it?</b> Choose the right one.'],
    [scene(card('Issue #12', pl('Open', 'r')), card('Issue #12', pl('In process', 'w')), card('Issue #12', pl('Fixed'))), 'Something wrong in Odoo?', 'Open <b>Report an issue</b>. Write it in any language and add a photo. You can follow your issue until it is fixed.'],
    c.fix && [scene(card('<b>1.</b> Read what is wrong'), card('<b>2.</b> Fix it in Odoo'), card('<b>3.</b> Done, check it', '✓')), c.fix === 'To fix' ? 'Things to fix' : 'The Auditor', `Open <b>${c.fix}</b>. It shows mistakes in Odoo and how to fix them. When you finish, press <b>Done, check it</b>.`]]],
  icon: () => ['On your phone', [addIcon]],
  users: c => ['Users', [
    [scene(card('<b>Super admin</b>', 'Everything'), card('<b>Administrator</b>', 'Odoo dashboard'), card('<b>Team</b>', 'Own work')), 'Everyone in one list', 'People are in groups by level. New people are at the end, under <b>No rights yet</b>. They cannot log in.'],
    [scene(card('Can log in', '✓'), '<div class="b" style="min-height:42px">Save</div>', '<div class="c in"><span>New PIN</span><b style="letter-spacing:3px">● ● ● ●</b></div>'), 'Let someone log in', 'Press <b>Change</b>, tick <b>Can log in</b> and save. You see the new PIN <b>one time</b>. Give it only to that person.'],
    [scene(card('Stock count', '✓'), card('Odoo', '✓'), card('Auditor', '')), 'Choose their apps', 'Tick only the apps and shops they need. Everyone who can log in also gets Attendance and Settings.'],
    [scene(card('Forgot the PIN', pl('Make a new PIN')), card('New phone', pl('Reset phone', 'w')), card('Left the company', pl('Can log in: off', 'r'))), 'When something changes', 'Press <b>Change</b> next to the name. Make a new PIN, reset the phone, or untick <b>Can log in</b>. Their old work stays saved.']]],
  stock: c => ['Stock count', c.manager ? [
    [scene('<div class="b">Start count wave</div>', card('Every count starts from zero')), 'Start the count', 'Choose the shop. Press <b>Start count wave</b> when the team is ready.'],
    [scene(card('Zone A', pl('Done')), card('Zone B', pl('Counting', 'w')), card('Zone C', '')), 'Follow the zones', 'See which zones are done. Press <b>Live report</b> or <b>Dashboard</b> to see the numbers at any time.'],
    [scene(card('All zones are done', '✓'), '<div class="b" style="font-size:15px">Close count wave</div>'), 'Close the count', 'When all zones are done, press <b>Close count wave and get the report</b>. The report is sent by email.']] : [
    [scene('<div class="c in"><span><b>Zone A</b><small>Not counted yet</small></span><em class="pl" style="font-style:normal;background:#fff;color:#000">Start</em></div>', card('<b>Zone B</b><small>Not counted yet</small>')), 'Count one zone at a time', 'Press <b>Start</b> on your zone. If you see <b>No count is open</b>, please wait. The count has not started yet.'],
    [svg('<rect x="12" y="26" width="96" height="60" rx="8" fill="#ffb020"/><path d="M60 26V10M36 104V86M84 104V86" stroke="#fff" stroke-width="5"/><circle cx="60" cy="56" r="19" stroke="#1b1b1b" stroke-width="7"/><path d="m47 69 26-26" stroke="#1b1b1b" stroke-width="7"/>'), 'Put the sign on the zone', 'Use the sign <b>Counting – do not take</b>. Nobody takes tyres from this zone until you finish. Sold a tyre from it? Bill it in Odoo first, then count.'],
    [scene('<div class="c"><span><small>Size or brand</small><span class="ty">205 55 16 michelin</span></span></div>', card('205/55R16 …', '›')), 'Find the tyre', 'Type the size or the brand and press the tyre. Not there? Press <b>Tyre not in the list? Add it</b>.'],
    [scene(card('Year', '2024&nbsp; <b style="color:#ffb020">2025</b>&nbsp; 2026'), card('How many?', '−&nbsp; <b>4</b>&nbsp; +'), '<div class="b" style="min-height:42px">Save</div>'), 'Year and how many', 'Look at the year on the tyre and choose it. Set how many you see. Press <b>Save</b>.'],
    [scene('<div class="b">Zone finished</div>', card('Zone A', pl('Done'))), 'Finish the zone', 'Everything counted? Press <b>Zone finished</b>. Made a mistake? Press <b>Reopen to fix</b>. If you see <b>⚠ to check</b>, press it and look again.']]]
};

const KEY = 'tm_guide', read = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } };
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
let box = null, keys = null, back = null;
function close() { if (!box) return; removeEventListener('keydown', keys, true); box.remove(); box = null; if (back && back.isConnected) back.focus(); }
function show(id, c, end) {
  close(); if (!document.getElementById('gdc')) { const s = document.createElement('style'); s.id = 'gdc'; s.textContent = CSS; document.head.append(s); }
  const [t, all] = G[id]({ ...c, name: esc(c.name) }), L = all.filter(Boolean); let i = 0, x0 = null; back = document.activeElement;
  const done = () => { const a = read(); (a[c.name] = a[c.name] || {})[id] = 1; try { localStorage.setItem(KEY, JSON.stringify(a)); } catch (e) {} close(); if (end) end(); };
  const step = n => { if (n >= L.length) return done(); if (n < 0) return; i = n; const [p, h, b] = typeof L[i] === 'function' ? L[i]() : L[i], last = i === L.length - 1;
    box.innerHTML = `<div class="gb" role="dialog" aria-modal="true" aria-labelledby="gdh"><div class="ga"><span class="gk">${t}</span>${last ? '' : '<button class="gx" data-g="x">Skip</button>'}${p}</div><div class="gt"><h2 id="gdh" tabindex="-1">${h}</h2><p>${b}</p></div><div class="gn"><span class="gp" role="img" aria-label="Step ${i + 1} of ${L.length}">${L.map((_, k) => `<i class="${k === i ? 'on' : ''}"></i>`).join('')}</span>${i ? '<button data-g="b">Back</button>' : ''}<button class="go" data-g="n">${last ? id === 'icon' ? 'Done' : 'Start' : 'Next'}</button></div></div>`;
    box.querySelector('h2').focus({ preventScroll: true }); };
  box = document.createElement('div'); box.id = 'gd'; document.body.append(box);
  box.onclick = e => { const g = e.target.closest('button')?.dataset.g; if (g === 'i' && ask) { const a = ask; ask = null; a.prompt(); a.userChoice.then(r => { if (box) step(r.outcome === 'accepted' ? i + 1 : i); }); } if (g === 'x') done(); if (g === 'n') step(i + 1); if (g === 'b') step(i - 1); };
  box.ontouchstart = e => { x0 = e.touches[0].clientX; }; box.ontouchend = e => { if (x0 === null) return; const d = e.changedTouches[0].clientX - x0; x0 = null; if (d < -60 && i < L.length - 1) step(i + 1); if (d > 60) step(i - 1); };
  keys = e => { if (e.key === 'Escape') done(); else if (e.key === 'ArrowRight') step(i + 1); else if (e.key === 'ArrowLeft') step(i - 1); else if (e.key === 'Tab') { const B = [...box.querySelectorAll('button')], k = B.indexOf(document.activeElement); B[(k + (e.shiftKey ? -1 : 1) + B.length) % B.length].focus(); } else { if (/^\d$/.test(e.key)) e.stopPropagation(); return; } e.preventDefault(); e.stopPropagation(); };
  box.redo = () => { if (L[i] === addIcon) step(i); }; addEventListener('keydown', keys, true); step(0);
}
window.Guide = { canAdd: phone && !icon, show, close, first: (id, c) => { if (!box && !(read()[c.name] || {})[id]) show(id, c); } };
})();
