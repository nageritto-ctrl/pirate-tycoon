// Стихії Морів: Вогонь і Грім — Cloudflare Worker + Durable Object (авторитетний сервер)
// Деплой: поклади worker.js та wrangler.toml в одну папку і виконай: npx wrangler deploy

const HTML = "<!DOCTYPE html>\n<html lang=\"uk\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover\">\n<meta name=\"mobile-web-app-capable\" content=\"yes\">\n<meta name=\"apple-mobile-web-app-capable\" content=\"yes\">\n<meta name=\"theme-color\" content=\"#071524\">\n<title>Стихії Морів: Вогонь і Грім</title>\n<style>\n:root{\n  --bg-panel:rgba(7,17,30,.78);\n  --border-panel:rgba(255,255,255,.16);\n  --fire:#ff6a1a;\n  --fire-light:#ffd24c;\n  --thunder:#3bb8ff;\n  --thunder-light:#b78cff;\n  --darkness:#9b5cff;\n  --darkness-light:#ff4f9a;\n  --wind:#2ce5b5;\n  --wind-light:#d4fff0;\n  --gold:#ffe066;\n  --ok:#35d066;\n  --danger:#ff5c52;\n  --ui-op:1;\n  --lb-scale:1;\n}\n*{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none}\nhtml,body{width:100%;height:100%;overflow:hidden;background:#071524;touch-action:none;overscroll-behavior:none}\n#root{position:fixed;left:0;top:0;overflow:hidden;transform-origin:0 0;font-family:\"Plus Jakarta Sans\",\"Rubik\",system-ui,-apple-system,\"Segoe UI\",Roboto,sans-serif;color:#fff;touch-action:none}\n#gl{position:absolute;left:0;top:0;width:100%;height:100%;display:block;touch-action:none}\n#labels{position:absolute;inset:0;pointer-events:none;overflow:hidden;contain:strict}\n.lb{position:absolute;left:0;top:0;text-align:center;white-space:nowrap;font-weight:800;font-size:calc(12px * var(--lb-scale));text-shadow:0 1px 0 #000,0 2px 6px rgba(0,0,0,.85);line-height:1.25;will-change:transform}\n.lb b{display:block;font-size:calc(13px * var(--lb-scale))}\n.lb .p{color:#7dff8a;font-variant-numeric:tabular-nums}\n.lb .p.no{color:#ff8a80}\n.lb .bar{width:68px;height:7px;background:rgba(0,0,0,.78);border:1px solid rgba(255,255,255,.35);border-radius:4px;margin:2px auto 0;overflow:hidden}\n.lb .bar i{display:block;height:100%;background:linear-gradient(90deg,#ff5040,#ff9a2e)}\n.lb .mk{display:inline-block;margin-left:3px;font-size:12px}\n.float{font-size:19px;font-weight:900;font-variant-numeric:tabular-nums;text-shadow:0 2px 0 #000,0 0 8px rgba(0,0,0,.85)}\n.float.ov{font-size:25px;color:#ffe45c;text-shadow:0 2px 0 #5b1800,0 0 14px #ff6a1a}\n.emo{font-size:32px;text-shadow:none}\n\n/* ---------- HUD ---------- */\n#hud{position:absolute;inset:0;pointer-events:none;display:none}\n.panel{position:absolute;background:var(--bg-panel);border:1px solid var(--border-panel);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border-radius:14px;box-shadow:0 8px 24px rgba(0,0,0,.35)}\n#stats{left:12px;top:12px;padding:10px 14px;min-width:210px}\n.role-row{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:4px;font-size:12px;font-weight:700;color:rgba(255,255,255,.82)}\n#money{font-size:22px;font-weight:900;color:var(--gold);font-variant-numeric:tabular-nums;text-shadow:0 2px 0 rgba(120,75,0,.85);line-height:1.1}\n#rate{font-size:11px;font-weight:700;color:#8affab;font-variant-numeric:tabular-nums;margin-top:2px}\n#hp{height:13px;background:rgba(0,0,0,.65);border:1px solid rgba(255,255,255,.15);border-radius:8px;margin-top:7px;overflow:hidden;position:relative}\n#hp i{display:block;height:100%;background:linear-gradient(90deg,#25b858,#5ef08a);transition:width .14s}\n#hp span{position:absolute;inset:0;font-size:9px;font-weight:800;text-align:center;line-height:12px;font-variant-numeric:tabular-nums;text-shadow:0 1px 2px #000}\n#resBar{height:9px;background:rgba(0,0,0,.62);border:1px solid rgba(255,255,255,.12);border-radius:6px;margin-top:4px;overflow:hidden;position:relative}\n#resBar i{display:block;height:100%;background:#ff7a22;transition:width .12s}\n#resBar span{position:absolute;inset:0;font-size:7.5px;font-weight:900;text-align:center;line-height:8px;font-variant-numeric:tabular-nums;text-shadow:0 1px 2px #000}\n#partnerRow{margin-top:7px;padding-top:6px;border-top:1px solid rgba(255,255,255,.1);display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:11px;font-variant-numeric:tabular-nums;color:rgba(255,255,255,.86)}\n#ptHp{height:8px;background:rgba(0,0,0,.62);border:1px solid rgba(255,255,255,.14);border-radius:6px;margin-top:4px;overflow:hidden;position:relative;display:none}\n#ptHp i{display:block;height:100%;background:linear-gradient(90deg,#3bb8ff,#7ce8ff);transition:width .14s}\n#ptHp span{position:absolute;inset:0;font-size:7.5px;font-weight:900;text-align:center;line-height:7px;font-variant-numeric:tabular-nums;text-shadow:0 1px 2px #000}\n#relicRow{margin-top:5px;font-size:10px;color:#aee4ff;display:flex;flex-wrap:wrap;gap:6px}\n\n#topCenter{position:absolute;left:50%;top:12px;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:6px;max-width:46vw;min-width:190px}\n#goal{padding:7px 14px;font-size:12px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:relative}\n#bossBar{display:none;width:min(380px,44vw);padding:8px 12px;position:relative;pointer-events:auto;cursor:pointer;transition:width .15s,padding .15s}\n#bossBar.collapsed{width:auto;min-width:140px;padding:5px 12px;border-radius:999px}\n#bossBar.collapsed .bb-track{display:none}\n#bossBar.collapsed .bb-head{margin-bottom:0;font-size:11px}\n.bb-head{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;font-weight:900;margin-bottom:5px}\n.bb-track{position:relative;height:13px;background:rgba(0,0,0,.78);border:1px solid rgba(255,255,255,.28);border-radius:7px;overflow:hidden}\n.bb-fill{height:100%;background:linear-gradient(90deg,#c9241a,#ff6a1a,#ffd24c);transition:width .12s}\n.bb-txt{position:absolute;inset:0;text-align:center;font-size:9px;font-weight:900;line-height:12px;font-variant-numeric:tabular-nums;text-shadow:0 1px 2px #000}\n#bReb{pointer-events:auto;display:none;border:2px solid rgba(255,255,255,.65);border-radius:12px;padding:7px 16px;background:linear-gradient(135deg,#ff9800,#ff4f2a);color:#fff;font-size:12px;font-weight:900;box-shadow:0 4px 16px rgba(255,106,26,.45);cursor:pointer;white-space:nowrap}\n\n#rightTop{position:absolute;right:12px;top:12px;display:flex;align-items:flex-start;gap:8px}\n#topBtns{display:flex;flex-direction:column;gap:6px;pointer-events:auto}\n.sm{pointer-events:auto;width:40px;height:40px;border-radius:12px;border:1px solid rgba(255,255,255,.24);background:var(--bg-panel);backdrop-filter:blur(8px);color:#fff;font-size:17px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:transform .12s,background .15s}\n.sm:active{transform:scale(.92)}\n#map{width:118px;height:118px;border-radius:50%;border:2px solid rgba(255,255,255,.35);background:rgba(7,35,58,.86);box-shadow:0 8px 20px rgba(0,0,0,.4)}\n#worldMeta{position:absolute;right:12px;top:136px;padding:4px 10px;font-size:10px;font-weight:800;color:#c9ecff;white-space:nowrap}\n\n/* ---------- Кнопки керування ---------- */\n#joy{position:absolute;width:128px;height:128px;border-radius:50%;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.07);left:28px;bottom:24px;pointer-events:none;opacity:var(--ui-op);transform-origin:center}\n#knob{position:absolute;width:54px;height:54px;border-radius:50%;left:35px;top:35px;background:rgba(255,255,255,.82);box-shadow:0 4px 12px rgba(0,0,0,.5)}\n#hintBar{position:absolute;left:12px;bottom:12px;font-size:11px;font-weight:600;color:rgba(255,255,255,.72);background:rgba(7,17,30,.6);padding:5px 10px;border-radius:10px;border:1px solid rgba(255,255,255,.1);pointer-events:none}\n.rb{position:absolute;pointer-events:auto;border-radius:50%;border:2px solid rgba(255,255,255,.45);color:#fff;font-size:26px;display:flex;align-items:center;justify-content:center;flex-direction:column;box-shadow:0 5px 0 rgba(0,0,0,.45),0 8px 18px rgba(0,0,0,.35);touch-action:none;overflow:hidden;cursor:pointer;opacity:var(--ui-op);transition:transform .1s}\n.rb:active{transform:scale(.92)}\n.rb small{position:absolute;inset:0;display:none;align-items:center;justify-content:center;background:rgba(0,0,0,.72);font-size:17px;font-weight:900;font-variant-numeric:tabular-nums}\n.rb kbd{font-size:9px;font-weight:800;opacity:.85;line-height:1;font-family:inherit;margin-top:-2px}\n#bMain{right:24px;bottom:24px;width:96px;height:96px;font-size:38px;background:linear-gradient(145deg,#e54636,#b82319)}\n#bMain.ctx{background:linear-gradient(145deg,#27c75c,#118539);border-color:#9affb4}\n#bJump{right:134px;bottom:28px;width:62px;height:62px;font-size:24px;background:linear-gradient(145deg,#3398ff,#1963c2)}\n#bSk1{right:126px;bottom:106px;width:58px;height:58px;font-size:22px}\n#bSk2{right:60px;bottom:136px;width:58px;height:58px;font-size:22px}\n#bSk3{right:194px;bottom:100px;width:58px;height:58px;font-size:22px}\n.rb.locked{opacity:.38;filter:grayscale(.9)}\n#bEmo{right:208px;bottom:34px;width:46px;height:46px;font-size:20px;background:rgba(10,20,34,.82);box-shadow:0 3px 0 rgba(0,0,0,.45)}\n#emoRow{position:absolute;left:50%;bottom:20px;transform:translateX(-50%);display:none;gap:8px;pointer-events:auto;z-index:5}\n#emoRow .sm{width:46px;height:46px;font-size:22px}\n#bAct{position:absolute;pointer-events:auto;display:none;left:50%;bottom:88px;transform:translateX(-50%);border:2px solid rgba(255,255,255,.65);border-radius:14px;color:#fff;font-weight:900;font-size:14px;padding:10px 18px;background:linear-gradient(135deg,#25c75a,#128538);box-shadow:0 5px 14px rgba(0,0,0,.45);cursor:pointer;white-space:nowrap}\n\n#toast{position:absolute;left:50%;top:24%;transform:translate(-50%,-50%);font-size:21px;font-weight:900;text-align:center;text-shadow:0 2px 0 #000,0 0 14px rgba(0,0,0,.95);opacity:0;transition:opacity .25s;pointer-events:none;width:88%;max-width:680px}\n#hurt{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 95px rgba(255,30,15,.95);opacity:0;transition:opacity .2s}\n#ovFlash{position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle,rgba(255,220,90,.28),rgba(255,106,26,.14) 50%,transparent 75%);opacity:0;transition:opacity .18s}\n\n/* ---------- Налаштування (4 вкладки) ---------- */\n#settings{position:fixed;right:14px;top:14px;bottom:14px;width:min(380px,92vw);display:none;flex-direction:column;pointer-events:auto;z-index:30;padding:16px;overflow:hidden}\n.st-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px}\n.st-head h3{font-size:17px;font-weight:900;letter-spacing:.2px}\n.st-tabs{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;background:rgba(255,255,255,.06);padding:4px;border-radius:10px;margin-bottom:12px}\n.st-tab{border:0;background:transparent;color:rgba(255,255,255,.68);font-weight:800;font-size:11px;padding:7px 4px;border-radius:7px;cursor:pointer;white-space:nowrap}\n.st-tab.on{background:rgba(255,255,255,.16);color:#fff}\n.st-body{flex:1;overflow-y:auto;padding-right:4px;display:flex;flex-direction:column;gap:11px}\n.st-row{display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:12px;font-weight:700;color:rgba(255,255,255,.9)}\n.st-col{display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;color:rgba(255,255,255,.9)}\n.st-col input[type=range]{width:100%;accent-color:#3bb8ff}\n.st-seg{display:flex;gap:4px;background:rgba(255,255,255,.07);padding:3px;border-radius:9px}\n.st-seg button{flex:1;border:0;background:transparent;color:rgba(255,255,255,.72);font-size:11px;font-weight:800;padding:6px 4px;border-radius:6px;cursor:pointer;white-space:nowrap}\n.st-seg button.on{background:#1b7cc4;color:#fff}\n.st-btn{border:1px solid rgba(255,255,255,.22);background:rgba(255,255,255,.08);color:#fff;font-weight:800;font-size:12px;padding:9px 12px;border-radius:10px;cursor:pointer;text-align:center}\n.st-btn:hover{background:rgba(255,255,255,.16)}\n.st-btn.primary{background:linear-gradient(135deg,#1d87d8,#145a9e);border-color:rgba(255,255,255,.35)}\n.st-btn.danger{background:rgba(210,45,35,.28);border-color:rgba(255,100,90,.4)}\n.st-div{height:1px;background:rgba(255,255,255,.1);margin:2px 0}\n.st-val{color:#8cd4ff;font-variant-numeric:tabular-nums;font-size:11px}\n\n/* ---------- Лобі / Екран старту ---------- */\n#start{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;background:linear-gradient(180deg,rgba(6,16,30,.72),rgba(6,16,30,.38) 50%,rgba(6,16,30,.82));text-align:center;padding:18px;z-index:20}\n.kicker{font-size:12px;font-weight:700;letter-spacing:2px;color:#aee4ff;text-transform:uppercase}\n#start h1{font-size:clamp(32px,6vw,58px);font-weight:900;color:#ffe066;text-shadow:0 5px 0 #8a3d00,0 12px 28px rgba(0,0,0,.65);line-height:1.05;max-width:780px}\n.lobby-card{width:min(540px,94vw);background:rgba(7,17,30,.84);border:1px solid rgba(255,255,255,.18);backdrop-filter:blur(12px);border-radius:20px;padding:18px;display:flex;flex-direction:column;gap:12px;box-shadow:0 20px 50px rgba(0,0,0,.5)}\n.inputs{display:grid;grid-template-columns:1fr 1fr auto;gap:8px}\n.inp{font-size:15px;font-weight:700;padding:10px 12px;border-radius:11px;border:1px solid rgba(255,255,255,.22);background:rgba(0,0,0,.45);color:#fff;outline:none;user-select:text;-webkit-user-select:text;min-width:0}\n.inp:focus{border-color:#4fb8ff}\n.roles{display:grid;grid-template-columns:1fr 1fr;gap:8px}\n.role-card{border:2px solid rgba(255,255,255,.16);background:rgba(255,255,255,.04);border-radius:13px;padding:9px 10px;cursor:pointer;text-align:left;color:#fff;transition:border-color .14s,background .14s}\n.role-card:hover{background:rgba(255,255,255,.09)}\n.role-card .rc-title{font-size:14px;font-weight:900;display:flex;align-items:center;gap:6px;margin-bottom:2px}\n.role-card .rc-desc{font-size:10px;color:rgba(255,255,255,.76);line-height:1.3}\n.role-card.fire.on{border-color:#ff7b24;background:rgba(255,106,26,.22);box-shadow:0 0 16px rgba(255,106,26,.26)}\n.role-card.thunder.on{border-color:#48c8ff;background:rgba(59,184,255,.22);box-shadow:0 0 16px rgba(59,184,255,.26)}\n.role-card.darkness.on{border-color:#b06cff;background:rgba(155,92,255,.24);box-shadow:0 0 16px rgba(155,92,255,.28)}\n.role-card.wind.on{border-color:#38f5b0;background:rgba(44,229,181,.2);box-shadow:0 0 16px rgba(44,229,181,.26)}\n.lobby-actions{display:flex;gap:10px;align-items:center}\n#play{flex:1;font-size:19px;font-weight:900;color:#fff;background:linear-gradient(135deg,#2dd462,#138f3c);border:1px solid rgba(255,255,255,.35);border-radius:13px;padding:12px 24px;box-shadow:0 5px 0 #0a5422;cursor:pointer}\n#play:active{transform:translateY(3px);box-shadow:0 2px 0 #0a5422}\n#btnCf{padding:12px 14px;border-radius:13px;border:1px solid rgba(255,255,255,.24);background:rgba(255,255,255,.08);color:#fff;font-weight:800;font-size:13px;cursor:pointer;white-space:nowrap}\n#err{color:#ff9a90;font-weight:800;font-size:13px;min-height:1.1em}\n.sub-help{font-size:11px;color:rgba(255,255,255,.72);line-height:1.45;max-width:640px}\n\n/* ---------- Модалка експорту Cloudflare ---------- */\n#cfModal{position:fixed;inset:0;background:rgba(4,10,18,.72);display:none;align-items:center;justify-content:center;z-index:40;padding:16px}\n.cf-box{width:min(460px,94vw);padding:20px;display:flex;flex-direction:column;gap:12px;text-align:left;position:relative}\n.cf-box h3{font-size:18px;font-weight:900}\n.cf-box p{font-size:12px;color:rgba(255,255,255,.78);line-height:1.5}\n.cf-links{display:flex;flex-direction:column;gap:8px}\n.cf-links a{display:flex;align-items:center;justify-content:space-between;text-decoration:none;color:#fff;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.18);padding:10px 14px;border-radius:10px;font-weight:800;font-size:13px}\n.cf-links a:hover{background:rgba(59,184,255,.22)}\n\n@media (max-width:640px){\n  .inputs{grid-template-columns:1fr 1fr}\n  .inputs button{grid-column:span 2}\n  #hintBar{display:none}\n  #stats{min-width:170px;padding:7px 10px}\n  #money{font-size:18px}\n  #map{width:92px;height:92px}\n  #worldMeta{top:110px;font-size:9px}\n  #bSk3{right:192px;bottom:92px;width:50px;height:50px}\n}\n@media (max-height:480px){\n  #start{gap:6px;padding:8px}\n  #start h1{font-size:28px}\n  .lobby-card{padding:12px;gap:8px}\n  .sub-help{display:none}\n}\n@media (prefers-reduced-motion:reduce){#bMain.ctx{animation:none}}\n</style>\n</head>\n<body>\n<div id=\"root\">\n  <canvas id=\"gl\"></canvas>\n  <div id=\"labels\"></div>\n  <div id=\"hurt\"></div>\n  <div id=\"ovFlash\"></div>\n\n  <div id=\"hud\">\n    <div class=\"panel\" id=\"stats\">\n      <div class=\"role-row\">\n        <span id=\"myRoleLabel\">🔥 Вогонь</span>\n        <span id=\"synBadge\">⚛ x1.0</span>\n      </div>\n      <div id=\"money\">0</div>\n      <div id=\"rate\">+0 / сек</div>\n      <div id=\"hp\"><i></i><span>200 / 200</span></div>\n      <div id=\"resBar\"><i></i><span>Жар 0%</span></div>\n      <div id=\"partnerRow\">\n        <span id=\"ptName\">Соло-режим</span>\n        <span id=\"ptMoney\"></span>\n      </div>\n      <div id=\"ptHp\"><i></i><span>200 / 200</span></div>\n      <div id=\"relicRow\"></div>\n    </div>\n\n    <div id=\"topCenter\">\n      <div class=\"panel\" id=\"goal\">Завантаження...</div>\n      <div class=\"panel\" id=\"bossBar\" title=\"Натисни, щоб згорнути або розгорнути\">\n        <div class=\"bb-head\">\n          <span id=\"bbName\">Бос</span>\n          <span id=\"bbMeta\">Фаза 1 ▾</span>\n        </div>\n        <div class=\"bb-track\">\n          <div class=\"bb-fill\" id=\"bbFill\" style=\"width:100%\"></div>\n          <div class=\"bb-txt\" id=\"bbTxt\">0 / 0</div>\n        </div>\n      </div>\n      <button id=\"bReb\">👑 ПЕРЕРОДИТИСЯ → СВІТ II</button>\n    </div>\n\n    <div id=\"rightTop\">\n      <div id=\"topBtns\">\n        <button class=\"sm\" id=\"bSettings\" title=\"Налаштування\">⚙</button>\n        <button class=\"sm\" id=\"bHome\" title=\"На базу\">🏠</button>\n        <button class=\"sm\" id=\"bRoleSwap\" title=\"Змінити стихію\">🔄</button>\n      </div>\n      <canvas id=\"map\" width=\"236\" height=\"236\"></canvas>\n    </div>\n    <div class=\"panel\" id=\"worldMeta\">Солоні Моря</div>\n\n    <div id=\"joy\"><div id=\"knob\"></div></div>\n    <div id=\"hintBar\">WASD — рух · Миша — камера · Пробіл — стрибок · F — удар · Q/R/T — скіли · E — дія · 1–5 — емоції</div>\n\n    <button class=\"rb\" id=\"bMain\">👊</button>\n    <button class=\"rb\" id=\"bJump\">⬆</button>\n    <button class=\"rb\" id=\"bSk1\">🔥<kbd>Q</kbd><small></small></button>\n    <button class=\"rb\" id=\"bSk2\">☄<kbd>R</kbd><small></small></button>\n    <button class=\"rb\" id=\"bSk3\">☀<kbd>T</kbd><small></small></button>\n    <button class=\"rb\" id=\"bEmo\">😀</button>\n    <div id=\"emoRow\"></div>\n    <button id=\"bAct\"></button>\n    <div id=\"toast\"></div>\n  </div>\n\n  <!-- Налаштування -->\n  <div class=\"panel\" id=\"settings\">\n    <div class=\"st-head\">\n      <h3>Налаштування</h3>\n      <button class=\"sm\" id=\"stClose\" style=\"width:32px;height:32px;font-size:14px\">✕</button>\n    </div>\n    <div class=\"st-tabs\">\n      <button class=\"st-tab on\" data-tab=\"gfx\">Графіка</button>\n      <button class=\"st-tab\" data-tab=\"snd\">Звук</button>\n      <button class=\"st-tab\" data-tab=\"ctl\">Керування</button>\n      <button class=\"st-tab\" data-tab=\"gam\">Гра</button>\n    </div>\n    <div class=\"st-body\" id=\"stBody\"></div>\n  </div>\n\n  <!-- Лобі старту -->\n  <div id=\"start\">\n    <div class=\"kicker\">Хардкорний 3D-кооп · 4 стихії · 1–2 гравці</div>\n    <h1>СТИХІЇ МОРІВ v2</h1>\n    <div class=\"lobby-card\">\n      <div class=\"inputs\">\n        <input id=\"nick\" class=\"inp\" maxlength=\"14\" autocomplete=\"off\" placeholder=\"Твоє ім'я\">\n        <input id=\"code\" class=\"inp\" maxlength=\"10\" autocomplete=\"off\" placeholder=\"Код кімнати\">\n        <button id=\"rnd\" class=\"st-btn\" type=\"button\">🎲 Код</button>\n      </div>\n      <div class=\"roles\">\n        <button class=\"role-card fire on\" data-role=\"fire\" type=\"button\">\n          <div class=\"rc-title\">🔥 Вогонь</div>\n          <div class=\"rc-desc\">Жар (+урон, але Опік на 100%) · Скидання [R] і Супернова [T]</div>\n        </button>\n        <button class=\"role-card thunder\" data-role=\"thunder\" type=\"button\">\n          <div class=\"rc-title\">⚡ Грім</div>\n          <div class=\"rc-desc\">Заряд у русі · Ривок [Q], Громовідвід [R], Екзекуція [T]</div>\n        </button>\n        <button class=\"role-card darkness\" data-role=\"darkness\" type=\"button\">\n          <div class=\"rc-title\">🌑 Темрява</div>\n          <div class=\"rc-desc\">Зв’язок душ [Q], Парирування [R], Чорна діра [T]</div>\n        </button>\n        <button class=\"role-card wind\" data-role=\"wind\" type=\"button\">\n          <div class=\"rc-title\">🌪 Вітер</div>\n          <div class=\"rc-desc\">Бумеранг [Q], Підкид [R] над хвилями, Небесний Вихор [T]</div>\n        </button>\n      </div>\n      <div class=\"lobby-actions\">\n        <button id=\"play\" type=\"button\">▶ У БІЙ</button>\n        <button id=\"btnCf\" type=\"button\">☁ Cloudflare</button>\n      </div>\n      <div id=\"err\"></div>\n    </div>\n    <div class=\"sub-help\">Соло — без бота: тільки ти, твоя стихія і повний дохід одного крила.<br>Удвох — кожен обирає унікальну стихію (без дублів) для 6 міжстихійних комбо!</div>\n  </div>\n\n  <!-- Модалка Cloudflare -->\n  <div id=\"cfModal\">\n    <div class=\"panel cf-box\">\n      <h3>Файли для Cloudflare Worker</h3>\n      <p>Завантаж ці файли — вони містять ту саму гру та серверний Durable Object (<code>Room</code>) із повною синхронізацією HP босів, гаманців, островів і двох світів. Поклади їх у папку та виконай <code>npx wrangler deploy</code>.</p>\n      <div class=\"cf-links\">\n        <a href=\"/cloudflare/worker.js\" download=\"worker.js\"><span>worker.js (гра + Durable Object)</span><span>⬇</span></a>\n        <a href=\"/cloudflare/wrangler.toml\" download=\"wrangler.toml\"><span>wrangler.toml (конфіг Cloudflare)</span><span>⬇</span></a>\n        <a href=\"/cloudflare/index.html\" download=\"index.html\"><span>index.html (окрема веб-копія)</span><span>⬇</span></a>\n      </div>\n      <button class=\"st-btn primary\" id=\"cfClose\" type=\"button\">Закрити</button>\n    </div>\n  </div>\n</div>\n\n<script>\n'use strict';\n// Спільні декларативні дані v2.0 для клієнта, Express-сервера і Cloudflare Worker.\n// Жодних залежностей від браузера чи Node.js.\n\nconst SCHEMA_VERSION = 2;\n\nconst ROLES = {\n  fire: {\n    id: 'fire',\n    name: 'Вогонь',\n    short: 'Вогонь',\n    icon: '🔥',\n    color: '#ff5d1a',\n    accent: '#ffd24c',\n    resName: 'Жар',\n    resCol: '#ff7a22',\n    desc: 'Високий ризик: атаки розігрівають Жар (+урон), але на 100% — Опік. Скидай клапаном [R]!'\n  },\n  thunder: {\n    id: 'thunder',\n    name: 'Грім',\n    short: 'Грім',\n    icon: '⚡',\n    color: '#34b6ff',\n    accent: '#b78cff',\n    resName: 'Заряд',\n    resCol: '#4fd8ff',\n    desc: 'Накопичуй Напругу в русі й став Громовідвід [R], щоб страчувати Провідні цілі [T].'\n  },\n  darkness: {\n    id: 'darkness',\n    name: 'Темрява',\n    short: 'Темрява',\n    icon: '🌑',\n    color: '#9b5cff',\n    accent: '#ff4f9a',\n    resName: 'Тінь',\n    resCol: '#c084ff',\n    desc: 'Пакт крові й таймінгу: прив’язка [Q], вікно парирування [R] і чорна діра [T], що їсть снаряди.'\n  },\n  wind: {\n    id: 'wind',\n    name: 'Вітер',\n    short: 'Вітер',\n    icon: '🌪',\n    color: '#2ce5b5',\n    accent: '#d4fff0',\n    resName: 'Імпульс',\n    resCol: '#38f5b0',\n    desc: 'Постійний рух живить Імпульс: бумеранг [Q], підкид від хвиль [R] і смерч [T].'\n  }\n};\n\nconst ROLE_ORDER = ['fire', 'thunder', 'darkness', 'wind'];\n\n// 6 унікальних міжстихійних реакцій для будь-якої пари гравців\nconst REACTIONS = {\n  'fire+thunder': { name: 'ПЕРЕВАНТАЖЕННЯ!', col: '#ffe066', dmgK: 2.35, rad: 12, stun: 0.7 },\n  'fire+wind':    { name: 'ПОПЕЛЯСТИЙ СМЕРЧ!', col: '#ff9642', dmgK: 2.1, rad: 15, pull: true },\n  'darkness+fire':{ name: 'ЗАТЕМНЕННЯ!', col: '#ff4fa3', dmgK: 2.6, rad: 11, heal: 0.12 },\n  'darkness+thunder': { name: 'ШТОРМ ПОРОЖНЕЧІ!', col: '#b78cff', dmgK: 2.4, rad: 14, stun: 0.9 },\n  'thunder+wind': { name: 'ІОНІЗОВАНИЙ ВИХОР!', col: '#6df0ff', dmgK: 2.15, rad: 16, pull: true },\n  'darkness+wind':{ name: 'КРИК БЕЗОДНІ!', col: '#7ef5d8', dmgK: 2.45, rad: 14, stun: 0.6 }\n};\n\nfunction getReaction(r1, r2) {\n  if (!r1 || !r2 || r1 === r2) return null;\n  const k = [r1, r2].sort().join('+');\n  return REACTIONS[k] || null;\n}\n\n// Знерфлена броня: максимум ~28% зниження шкоди, щоб кожен телеграф боса залишався небезпечним!\nconst RELICS = {\n  // Світ I\n  crab_armor:   { id: 'crab_armor',   world: 1, type: 'armor', name: 'Панцир Рифу', icon: '🛡', hp: 85,  dr: 0.06, spd: 0,    col: '#e85a3c', desc: '+85 HP · -6% шкоди' },\n  coco_forge:   { id: 'coco_forge',   world: 1, type: 'armor', name: 'Попелястий Амулет', icon: '🔥', hp: 60,  dr: 0.03, spd: 0.04, col: '#ff8a2a', desc: '+60 HP · -3% шк. · +4% шв.' },\n  ice_blade:    { id: 'ice_blade',    world: 1, type: 'sword', name: 'Крижаний Спис', icon: '🗡', dmgK: 1.4, col: '#6df0ff', desc: 'Шкода x1.4' },\n  ash_skill2:   { id: 'ash_skill2',   world: 1, type: 'skill', slot: 2, name: 'Іскра Майстра', icon: '✨', desc: 'Відкриває 2-ге уміння [R]' },\n  rune_armor:   { id: 'rune_armor',   world: 1, type: 'armor', name: 'Рунний Каркас', icon: '🛡', hp: 140, dr: 0.08, spd: 0.06, col: '#9b8aff', desc: '+140 HP · -8% шк. · +6% шв.' },\n  tide_sword:   { id: 'tide_sword',   world: 1, type: 'sword', name: 'Лезо Маяка', icon: '⚔', dmgK: 1.75, col: '#35d0ff', desc: 'Шкода x1.75' },\n  storm_ult:    { id: 'storm_ult',    world: 1, type: 'skill', slot: 3, name: 'Серце Шторму', icon: '💫', desc: 'Відкриває ульту [T]' },\n  abyss_blade:  { id: 'abyss_blade',  world: 1, type: 'sword', name: 'Печатка Безодні', icon: '⚔', dmgK: 2.25, col: '#f05cff', desc: 'Шкода x2.25 · Брама у Світ II' },\n\n  // Світ II (Експедиція Нефритової Безодні — реліквії й руни без конвеєрів)\n  seal_lotus:   { id: 'seal_lotus',   world: 2, type: 'seal',  name: 'Печатка Лотоса', icon: '🪷', hp: 110, dr: 0.04, col: '#38f5b0', desc: 'Печатка I · +110 HP' },\n  jade_armor:   { id: 'jade_armor',   world: 2, type: 'armor', name: 'Шкура Тигра', icon: '🛡', hp: 180, dr: 0.08, spd: 0.06, col: '#2ee59d', desc: '+180 HP · -8% шк.' },\n  crystal_sigil:{ id: 'crystal_sigil',world: 2, type: 'seal',  name: 'Кристальна Печатка', icon: '💎', dmgK: 1.55, col: '#6cf8ff', desc: 'Печатка II · Шкода x1.55' },\n  obs_armor:    { id: 'obs_armor',    world: 2, type: 'armor', name: 'Панцир Обсидіану', icon: '🛡', hp: 260, dr: 0.1,  spd: 0.05, col: '#ff8a2a', desc: '+260 HP · -10% шк.' },\n  seal_pagoda:  { id: 'seal_pagoda',  world: 2, type: 'seal',  name: 'Печатка Пагоди', icon: '⛩', dmgK: 1.9, col: '#ff7b4a', desc: 'Печатка III · Шкода x1.9' },\n  astral_oath:  { id: 'astral_oath',  world: 2, type: 'seal',  name: 'Астральний Обіт', icon: '🌟', hp: 190, dmgK: 1.65, col: '#ffe169', desc: 'Печатка IV · Ключ до Трону' },\n  dragon_crown: { id: 'dragon_crown', world: 2, type: 'sword', name: 'Корона Левіафана', icon: '👑', dmgK: 2.8, col: '#ff52d9', desc: 'Шкода x2.8 · Вознесіння' }\n};\n\n// Не-клонні, механічно глибокі навички для всіх 4 стихій!\nconst ABILITIES = {\n  fire: {\n    1: { key: 'Q', icon: '🔥', name: 'Клеймо Вуглини', cd: 3.4, dmg: 120, range: 40, rad: 8,  kind: 'ember_brand', col: '#ff5d1a', heat: 24 },\n    2: { key: 'R', icon: '♨',  name: 'Клапан Попелу',  cd: 6.2, dmg: 220, range: 22, rad: 15, kind: 'ash_vent',    col: '#ff962a', heat: -100 },\n    3: { key: 'T', icon: '☀',  name: 'Серце Супернової', cd: 14, dmg: 190, range: 18, rad: 16, kind: 'supernova',  col: '#ffd24c', heat: 35 }\n  },\n  thunder: {\n    1: { key: 'Q', icon: '⚡', name: 'Грозовий Ривок',  cd: 3.8, dmg: 155, range: 32, rad: 7,  kind: 'volt_dash',   col: '#4fd8ff', charge: -15 },\n    2: { key: 'R', icon: '🗼', name: 'Громовідвід',     cd: 8.5, dmg: 135, range: 28, rad: 14, kind: 'rod_deploy',  col: '#ffe954', charge: -25 },\n    3: { key: 'T', icon: '🌩', name: 'Екзекуція Шторму', cd: 13.5, dmg: 520, range: 52, rad: 18, kind: 'execute',   col: '#b78cff', charge: -40 }\n  },\n  darkness: {\n    1: { key: 'Q', icon: '🌑', name: 'Зв’язок Душ',     cd: 4.0, dmg: 130, range: 36, rad: 8,  kind: 'soul_tether', col: '#b06cff', umbra: 20 },\n    2: { key: 'R', icon: '🛡', name: 'Тіньова Завіса',  cd: 7.2, dmg: 380, range: 18, rad: 14, kind: 'umbral_veil', col: '#ff4f9a', umbra: -20 },\n    3: { key: 'T', icon: '🕳', name: 'Розлом Безодні',  cd: 14.5, dmg: 340, range: 44, rad: 17, kind: 'void_rift',  col: '#7e3aff', umbra: -45 }\n  },\n  wind: {\n    1: { key: 'Q', icon: '🪃', name: 'Серп Шквалу',     cd: 3.2, dmg: 135, range: 42, rad: 6,  kind: 'boomerang',   col: '#38f5b0', gale: 15 },\n    2: { key: 'R', icon: '🦅', name: 'Око Бурі',        cd: 6.8, dmg: 260, range: 20, rad: 14, kind: 'updraft',     col: '#d4fff0', gale: -20 },\n    3: { key: 'T', icon: '🌪', name: 'Небесний Вихор',  cd: 13.0, dmg: 165, range: 46, rad: 15, kind: 'tornado',    col: '#2ce5b5', gale: -35 }\n  }\n};\n\n// Острівні унікальні архетипи ворогів та БЕЗПОДІБНІ боси (нуль спільних атак!)\nconst ENEMY_TYPES = {\n  // ---- Світ I: унікальні вороги кожного острова ----\n  shield_corsair: { name: 'Щитоносець', hp: 185, dmg: 22, sp: 8.8, sc: 1.05, rew: 420, shieldFront: true, atk: ['bash'], look: { skin: '#d89b72', shirt: '#6a2626', pants: '#272a33', band: '#b9c2cc', shield: '#7f8c9a', sword: '#cbd5e1', arch: 'shield' } },\n  harpooner:      { name: 'Гарпунник',  hp: 130, dmg: 24, sp: 8.4, sc: 0.98, rew: 480, range: 24, atk: ['harpoon'], look: { skin: '#c48660', shirt: '#215463', pants: '#1b262c', band: '#ffd24c', spear: '#7dd3fc', arch: 'lean' } },\n\n  shell_skitter:  { name: 'Панцирник',  hp: 170, dmg: 26, sp: 12.2, sc: 0.9, rew: 560, atk: ['skitter_rush'], look: { skin: '#ff6b4a', shirt: '#b83227', pants: '#5e1714', shell: '#e85a3c', arch: 'crab' } },\n  bubbler:        { name: 'Бульбашник', hp: 145, dmg: 22, sp: 7.8, sc: 1.0, rew: 600, range: 22, atk: ['bubble_zone'], look: { skin: '#6df0ff', shirt: '#17607d', pants: '#0f394a', aura: '#2de0ff', glow: true, arch: 'orb' } },\n  crab_spawn:     { name: 'Панцирне Маля', hp: 95, dmg: 24, sp: 13.5, sc: 0.62, rew: 120, kamikaze: true, atk: ['pop'], look: { skin: '#ff7b4a', shirt: '#d9382a', pants: '#6e1912', shell: '#ff9642', arch: 'crab' } },\n\n  torch_bearer:   { name: 'Смолоскипник', hp: 195, dmg: 28, sp: 10.2, sc: 1.0, rew: 680, atk: ['fire_trail'], look: { skin: '#cf8c62', shirt: '#7c2d12', pants: '#292524', band: '#ff7a22', club: true, glow: true, aura: '#ff6a1a', arch: 'brute' } },\n  slinger:        { name: 'Пращник',    hp: 140, dmg: 30, sp: 8.6, sc: 0.95, rew: 650, range: 26, atk: ['lob_rock'], look: { skin: '#d6a47a', shirt: '#4d7c0f', pants: '#292524', band: '#fde047', arch: 'lean' } },\n\n  ice_lancer:     { name: 'Крижаний Списник', hp: 260, dmg: 34, sp: 11.4, sc: 1.08, rew: 920, atk: ['ice_lunge'], look: { skin: '#d7f4ff', shirt: '#1e5b8c', pants: '#13314c', spear: '#7ce8ff', aura: '#6df0ff', glow: true, arch: 'knight' } },\n  frost_oracle:   { name: 'Морозний Віщун', hp: 210, dmg: 28, sp: 7.4, sc: 1.05, rew: 980, range: 25, atk: ['frost_dome'], look: { skin: '#b3e5ff', shirt: '#2b3e73', pants: '#162040', hat: '#1a2c54', aura: '#7ce8ff', glow: true, arch: 'mage' } },\n\n  lava_beetle:    { name: 'Лавовий Жук', hp: 240, dmg: 38, sp: 11.8, sc: 0.95, rew: 1100, explodeDeath: true, atk: ['ember_bite'], look: { skin: '#2a1614', shirt: '#c92a1a', pants: '#1a0c0a', shell: '#ff6a1a', aura: '#ffae2a', glow: true, arch: 'crab' } },\n  furnace_guard:  { name: 'Охоронець Горна', hp: 480, dmg: 40, sp: 8.2, sc: 1.38, rew: 1500, shieldFront: true, atk: ['slag_slam'], look: { skin: '#3b2420', shirt: '#8f2618', pants: '#211412', shield: '#ff6a1a', club: true, aura: '#ff6a1a', glow: true, arch: 'brute' } },\n\n  rune_warden:    { name: 'Рунний Вартовий', hp: 360, dmg: 42, sp: 8.5, sc: 1.18, rew: 1650, range: 26, atk: ['rune_beam'], look: { skin: '#8d96a8', shirt: '#475569', pants: '#1e293b', aura: '#4ff3ff', glow: true, arch: 'golem' } },\n  sculptor:       { name: 'Скульптор',  hp: 310, dmg: 34, sp: 7.8, sc: 1.12, rew: 1700, range: 24, atk: ['pillar_drop'], look: { skin: '#64748b', shirt: '#334155', pants: '#0f172a', hat: '#1e293b', aura: '#ffe14a', glow: true, arch: 'mage' } },\n\n  beacon_phantom: { name: 'Маяковий Фантом', hp: 340, dmg: 48, sp: 12.6, sc: 1.05, rew: 2100, atk: ['blink_backstab'], look: { skin: '#a5b4fc', shirt: '#1e1b4b', pants: '#0f172a', cape: '#60a5fa', sword: '#7ce8ff', glow: true, arch: 'wraith' } },\n  netter:         { name: 'Сітяр',      hp: 320, dmg: 34, sp: 9.0, sc: 1.05, rew: 1950, range: 23, atk: ['snare_net'], look: { skin: '#94a3b8', shirt: '#134e4a', pants: '#0c2e2c', aura: '#38f5b0', arch: 'lean' } },\n\n  spark_catcher:  { name: 'Іскровий Ловець', hp: 440, dmg: 52, sp: 12.0, sc: 1.1, rew: 2600, atk: ['arc_hop'], look: { skin: '#c4b5fd', shirt: '#312e81', pants: '#1e1b4b', spear: '#ffe954', aura: '#48c8ff', glow: true, arch: 'knight' } },\n  aether_pylon:   { name: 'Провідник Ефіру', hp: 520, dmg: 26, sp: 0, sc: 1.15, rew: 400, stationary: true, atk: ['pylon_pulse'], look: { skin: '#48c8ff', shirt: '#1e1b4b', pants: '#0f172a', aura: '#ffe954', glow: true, arch: 'pylon' } },\n\n  silent_sentinel:{ name: 'Безмовний Страж', hp: 900, dmg: 64, sp: 10.2, sc: 1.45, rew: 4200, shieldFront: true, atk: ['sentinel_sweep'], look: { skin: '#1e1b2e', shirt: '#4c1d95', pants: '#09070f', cape: '#c084ff', sword: '#f05cff', aura: '#c084ff', glow: true, arch: 'knight' } },\n\n  // ---- Світ I: Боси (ЖОДНИХ спільних атак!) ----\n  crab: {\n    name: 'Адмірал Крабобород', title: 'Володар Рифу', icon: '🦀',\n    hp: 19000, dmg: 58, sp: 11.2, sc: 2.6, rew: 75000, boss: true, summon: [0.65, 0.32], summonType: 'crab_spawn',\n    atk: ['claw_cross', 'shell_drift', 'foam_geyser'],\n    look: { skin: '#e85a3c', shirt: '#1d2e6b', pants: '#151c3d', beard: '#f4f4f4', hat: '#14141c', claw: true, patch: true, cape: '#c92a2a', aura: '#ff6b4a', shell: '#c92a2a', arch: 'crab_boss' }\n  },\n  golem: {\n    name: 'Кам’яний Голем', title: 'Охоронець Храму', icon: '🗿',\n    hp: 36000, dmg: 76, sp: 8.8, sc: 2.9, rew: 210000, boss: true, summon: [],\n    atk: ['tectonic_rift', 'stone_cage', 'megaton_arc'],\n    look: { skin: '#64748b', shirt: '#475569', pants: '#1e293b', band: '#4ff3ff', club: true, glow: true, aura: '#4ff3ff', arch: 'golem_boss' }\n  },\n  stormlord: {\n    name: 'Володар Шторму', title: 'Цитадель Бурі', icon: '⛈',\n    hp: 58000, dmg: 92, sp: 11.8, sc: 2.65, rew: 580000, boss: true, summon: [0.7, 0.35], summonType: 'aether_pylon',\n    atk: ['polar_corridor', 'judgment_tri', 'storm_waltz'],\n    look: { skin: '#89a8ff', shirt: '#2b2066', pants: '#17113b', hat: '#14112e', sword: '#ffe954', cape: '#48c8ff', glow: true, aura: '#48c8ff', arch: 'storm_boss' }\n  },\n  // Фінальний Двостадійний Гіга-Бос Світу I\n  titan_blade: {\n    name: 'Вартовий Затемнення', title: 'Гіга-Бос · Стадія I', icon: '🗡',\n    hp: 64000, dmg: 108, sp: 11.2, sc: 3.1, rew: 800000, boss: true, stage: 1, nextStage: 'abyss_archon', summon: [],\n    atk: ['greatsword_cleave', 'arena_bisect', 'stance_parry'],\n    look: { skin: '#1f1c2e', shirt: '#3b0764', pants: '#0c0a17', hat: '#11101d', sword: '#ff4f9a', cape: '#9b5cff', glow: true, aura: '#ff4f9a', arch: 'titan_boss' }\n  },\n  abyss_archon: {\n    name: 'Архонт Безодні', title: 'Гіга-Бос · Стадія II', icon: '👁',\n    hp: 110000, dmg: 132, sp: 12.2, sc: 3.4, rew: 2600000, boss: true, stage: 2, summon: [],\n    atk: ['inferno_cross', 'starfall_barrage', 'gravity_well', 'void_frenzy'],\n    look: { skin: '#0f0a1a', shirt: '#581c87', pants: '#050308', tent: true, sword: '#ffe169', cape: '#f05cff', glow: true, aura: '#f05cff', arch: 'archon_boss' }\n  },\n\n  // ---- Світ II: Експедиція (повністю нові вороги й боси) ----\n  lotus_spore:      { name: 'Споровик Лотоса', hp: 620, dmg: 54, sp: 9.8, sc: 1.0, rew: 950, explodeDeath: true, atk: ['spore_puff'], look: { skin: '#a8f7e4', shirt: '#0f766e', pants: '#0a3a37', aura: '#38f5b0', glow: true, arch: 'orb' } },\n  jade_stalker:     { name: 'Слідопит Нефриту', hp: 780, dmg: 64, sp: 13.0, sc: 1.12, rew: 1250, atk: ['blade_flurry'], look: { skin: '#d8f5ea', shirt: '#115e59', pants: '#082f2d', spear: '#2ee59d', aura: '#38f5b0', glow: true, arch: 'wraith' } },\n  crystal_devourer: { name: 'Кристальний Пожирач', hp: 960, dmg: 68, sp: 9.2, sc: 1.28, rew: 1500, splitDeath: true, atk: ['crystal_spit'], look: { skin: '#67e8f9', shirt: '#155e75', pants: '#083344', shell: '#22d3ee', aura: '#a5f3fc', glow: true, arch: 'golem' } },\n  paper_golem:      { name: 'Паперовий Голем', hp: 420, dmg: 58, sp: 11.4, sc: 1.0, rew: 500, atk: ['talisman_seal'], look: { skin: '#fef3c7', shirt: '#d97706', pants: '#78350f', aura: '#ff5d1a', glow: true, arch: 'mage' } },\n  astral_monk:      { name: 'Астральний Монах', hp: 1180, dmg: 78, sp: 11.6, sc: 1.2, rew: 2100, range: 22, atk: ['astral_orb'], look: { skin: '#fef08a', shirt: '#713f12', pants: '#271a0b', cape: '#ffe169', aura: '#ffe169', glow: true, arch: 'mage' } },\n  dragon_guard:     { name: 'Варта Трону', hp: 1650, dmg: 92, sp: 10.6, sc: 1.48, rew: 2900, shieldFront: true, atk: ['jade_cleave'], look: { skin: '#134e4a', shirt: '#0d9488', pants: '#042f2e', shield: '#ffe169', sword: '#38f5b0', aura: '#ffe169', glow: true, arch: 'knight' } },\n\n  // Світ II: Боси\n  tiger: {\n    name: 'Нефритовий Тигр', title: 'Мисливець Скелі', icon: '🐯',\n    hp: 98000, dmg: 122, sp: 13.4, sc: 2.7, rew: 12000, boss: true, summon: [],\n    atk: ['pounce_triad', 'blade_trail', 'scent_hunt'],\n    look: { skin: '#38f5b0', shirt: '#0e4a44', pants: '#092d29', beard: '#e8fff5', claw: true, cape: '#ffd24c', glow: true, aura: '#38f5b0', arch: 'tiger_boss' }\n  },\n  keeper: {\n    name: 'Хранитель Печатки', title: 'Обсидіанова Пагода', icon: '👹',\n    hp: 155000, dmg: 148, sp: 10.8, sc: 2.95, rew: 24000, boss: true, summon: [0.64, 0.3], summonType: 'paper_golem',\n    atk: ['mirror_clones', 'shrinking_ring', 'reverse_pull'],\n    look: { skin: '#382a3b', shirt: '#9c261c', pants: '#1f1821', hat: '#1a1216', club: true, cape: '#ff8a2a', glow: true, aura: '#ff6a1a', arch: 'keeper_boss' }\n  },\n  // Фінальний Двостадійний Гіга-Бос Світу II\n  jade_shogun: {\n    name: 'Шьогун Нефриту', title: 'Гіга-Бос · Стадія I', icon: '⚔',\n    hp: 185000, dmg: 168, sp: 12.6, sc: 3.15, rew: 35000, boss: true, stage: 1, nextStage: 'celestial_leviathan', summon: [],\n    atk: ['iaijutsu_dash', 'bamboo_tempest', 'crimson_seal'],\n    look: { skin: '#0f2926', shirt: '#115e59', pants: '#061c1a', hat: '#ffe169', sword: '#38f5b0', cape: '#ff4f4f', glow: true, aura: '#38f5b0', arch: 'shogun_boss' }\n  },\n  celestial_leviathan: {\n    name: 'Небесний Левіафан', title: 'Гіга-Бос · Стадія II', icon: '🐉',\n    hp: 295000, dmg: 205, sp: 12.8, sc: 3.55, rew: 90000, boss: true, stage: 2, summon: [],\n    atk: ['sky_maelstrom', 'prism_beams', 'rift_collapse', 'celestial_rain'],\n    look: { skin: '#16d6a0', shirt: '#0f3d3e', pants: '#061f20', tent: true, sword: '#ffe169', cape: '#ff52d9', glow: true, aura: '#ffe169', arch: 'leviathan_boss' }\n  }\n};\n\n// Генератор крила домашньої бази Світу I під конкретну стихію (одна у соло, дві у коопі!)\nfunction makeElementWing(role, sideSign) {\n  const R = ROLES[role];\n  const dir = -sideSign; // left wing moves right (+1), right wing moves left (-1)\n  const xs = [50, 40, 30, 20].map(v => v * sideSign);\n  const upXs = [34, 24].map(v => v * sideSign);\n  const pref = role + '_';\n  const droppers = [\n    { id: pref + 'd1', x: xs[0], z: 34, val: 14, col: R.color, el: role, name: `${R.name}: Витік I`, price: 0, req: [] },\n    { id: pref + 'd2', x: xs[1], z: 34, val: 34, col: R.accent, el: role, name: `${R.name}: Реактор II`, price: 150, req: [pref + 'd1'] },\n    { id: pref + 'd3', x: xs[2], z: 34, val: 88, col: R.color, el: role, name: `${R.name}: Конденсатор III`, price: 1150, req: [pref + 'up1'] },\n    { id: pref + 'can', x: xs[3], z: 34, val: 260, col: '#242936', el: role, cannon: true, name: `${R.name}: Гармата IV`, price: 7200, req: [pref + 'd3'] }\n  ];\n  const upg = [\n    { id: pref + 'up1', x: upXs[0], z: 26, k: 2, col: R.accent, name: `${R.name}: Підсилювач x2`, price: 480, req: [pref + 'd2'] },\n    { id: pref + 'up2', x: upXs[1], z: 26, k: 2.5, col: R.color, name: `${R.name}: Призма x2.5`, price: 14500, req: [pref + 'can'] }\n  ];\n  const items = [];\n  droppers.forEach((d, idx) => {\n    items.push({ id: d.id, side: role, name: d.name, icon: R.icon, price: d.price, req: d.req, btn: [d.x, 17], kind: idx === 0 ? 'belt_' + sideSign : 'dropper', d, wing: sideSign });\n  });\n  upg.forEach(u => {\n    items.push({ id: u.id, side: role, name: u.name, icon: '💎', price: u.price, req: u.req, btn: [u.x, 17], kind: 'arch', u, wing: sideSign });\n  });\n  items.push({\n    id: pref + 'auto', side: role, name: `${R.name}: Авто-збір`, icon: '📦',\n    price: 22000, req: [pref + 'up2'], btn: [11 * sideSign, 10], kind: 'auto_' + sideSign, wing: sideSign\n  });\n  items.push({\n    id: 'shrine_' + role, side: role, name: `Вівтар: ${R.name} (+22% шк.)`, icon: R.icon,\n    price: 8800, req: ['ship'], btn: [20 * sideSign, -24], kind: 'shrine', wing: sideSign\n  });\n  const belt = {\n    key: role, gate: pref + 'd1', auto: pref + 'auto', wallet: role, dir, sideSign,\n    z: 26, startX: 50 * sideSign, end: 11 * sideSign, cx: 7 * sideSign, cz: 19, hx: 7 * sideSign, hz: 26, dt: 1.3,\n    droppers, upg\n  };\n  return { items, belt };\n}\n\nfunction buildHomeWings(activeRoles) {\n  // activeRoles: array of 1 or 2 roles, e.g. ['darkness'] or ['fire', 'wind']\n  const list = activeRoles && activeRoles.length ? activeRoles : ['fire'];\n  const items = [];\n  const belts = [];\n  if (list.length === 1) {\n    // Соло-режим: тільки крило твоєї стихії (по центру ліворуч без пустої половини!)\n    const w = makeElementWing(list[0], -1);\n    items.push(...w.items);\n    belts.push(w.belt);\n  } else {\n    const wL = makeElementWing(list[0], -1);\n    const wR = makeElementWing(list[1], 1);\n    items.push(...wL.items, ...wR.items);\n    belts.push(wL.belt, wR.belt);\n  }\n  return { items, belts };\n}\n\nfunction buildWorlds() {\n  // ================= СВІТ I: СОЛОНІ МОРЯ =================\n  const w1Items = [\n    { id: 'walls',   side: 'both', name: 'Стихійний Частокіл', icon: '🧱', price: 280,   req: [], btn: [0, 2], kind: 'walls' },\n    { id: 'sword',   side: 'both', name: 'Кузня Клинків',      icon: '⚔',  price: 1200,  req: ['walls'], btn: [-14, -4], kind: 'sword' },\n    { id: 'ship',    side: 'both', name: 'Причал і Корабель',  icon: '⛵', price: 2600,  req: ['sword'], btn: [0, -45], kind: 'ship' },\n    { id: 'synergy', side: 'both', name: 'Ядро Синергії (x1.5)', icon: '⚛', price: 4800,  req: ['ship'], btn: [0, 14], kind: 'synergy', synK: 1.5 },\n    { id: 'tavern',  side: 'both', name: 'Таверна Моря (+60/с)', icon: '🏮', price: 8200, req: ['synergy'], btn: [-30, -10], inc: 60, kind: 'tavern' },\n    { id: 'tower',   side: 'both', name: 'Стихійний Маяк (+280/с)', icon: '🗼', price: 26000, req: ['tavern'], btn: [30, -10], inc: 280, kind: 'tower' },\n    { id: 'fort',    side: 'both', name: 'Фортеця Стихії (x1.4)', icon: '🏰', price: 78000, req: ['tower'], btn: [0, -32], kind: 'fort' }\n  ];\n\n  const w1Islands = [\n    { idx: 0, x: 0,    z: 0,    r: 68, h: 0, grass: '#3a9b47', sand: '#dfc07a', accent: '#ff6a1a', name: 'База Стихії', desc: 'Домашній острів', prop: 'home' },\n    { idx: 1, x: -135, z: -120, r: 34, h: 0, grass: '#6e7648', sand: '#cdb37c', accent: '#8e2f2f', name: 'Бухта Скелета', rule: 'fog_lantern', ruleTxt: 'Туманна засідка: щитоносці блокують спереду', prop: 'bandit',\n      cap: { stars: 1, waves: [{ shield_corsair: 2, harpooner: 1 }, { shield_corsair: 2, harpooner: 2 }] } },\n    { idx: 2, x: -95,  z: -245, r: 42, h: 0, grass: '#d2b47c', sand: '#e3c78a', accent: '#ff6b4a', name: 'Риф Крабоборода', reward: 'crab_armor', bossType: 'crab', rule: 'tide_flood', ruleTxt: 'Приплив: край арени завдає шкоди під час хвилі', prop: 'crab',\n      cap: { stars: 2, waves: [{ shell_skitter: 3, bubbler: 2 }, { crab: 1, shell_skitter: 2 }] } },\n    { idx: 3, x: 145,  z: -125, r: 36, h: 0, grass: '#479448', sand: '#e4cc88', accent: '#ff8a2a', name: 'Кокосова Затока', reward: 'coco_forge', rule: 'totem_shield', ruleTxt: 'Жар: тотеми вулкана періодично підпалюють землю', prop: 'palm',\n      cap: { stars: 1, waves: [{ torch_bearer: 2, slinger: 2 }, { torch_bearer: 3, slinger: 2 }] } },\n    { idx: 4, x: 180,  z: -270, r: 38, h: 0, grass: '#c6e6f5', sand: '#9fd0ec', accent: '#48c8ff', name: 'Крижаний Клик', reward: 'ice_blade', rule: 'ice_slide', ruleTxt: 'Ожеледиця: підвищена інерція руху!', prop: 'ice',\n      cap: { stars: 2, waves: [{ ice_lancer: 3, frost_oracle: 1 }, { ice_lancer: 3, frost_oracle: 2 }] } },\n    { idx: 5, x: 50,   z: -335, r: 38, h: 0, grass: '#3a2b28', sand: '#5a3a30', accent: '#ff5d1a', name: 'Попелястий Острів', reward: 'ash_skill2', rule: 'ash_cover', ruleTxt: 'Попелясті бурі: ховайся біля центральних колон', prop: 'ash',\n      cap: { stars: 2, waves: [{ lava_beetle: 3, furnace_guard: 1 }, { lava_beetle: 4, furnace_guard: 2 }] } },\n    { idx: 6, x: -205, z: -380, r: 46, h: 0, grass: '#6e7688', sand: '#98a1b5', accent: '#4ff3ff', name: 'Храм Скель', reward: 'rune_armor', bossType: 'golem', rule: 'resonance_crystals', ruleTxt: 'Рунні кристали підсилюють боса — руйнуй їх!', prop: 'temple',\n      cap: { stars: 3, waves: [{ rune_warden: 2, sculptor: 2 }, { golem: 1, rune_warden: 1 }] } },\n    { idx: 7, x: 255,  z: -410, r: 40, h: 0, grass: '#2d545a', sand: '#6f9ea3', accent: '#35d0ff', name: 'Затонулий Маяк', reward: 'tide_sword', rule: 'lighthouse_beam', ruleTxt: 'Промінь маяка обертається та обпалює цілі', prop: 'lighthouse',\n      cap: { stars: 3, waves: [{ beacon_phantom: 3, netter: 2 }, { beacon_phantom: 3, netter: 2 }] } },\n    { idx: 8, x: 25,   z: -475, r: 46, h: 0, grass: '#2f2957', sand: '#564785', accent: '#ffe954', name: 'Цитадель Бурі', reward: 'storm_ult', bossType: 'stormlord', rule: 'storm_pillars', ruleTxt: 'Грозові стовпи посилюють шторм — бий Провідники', prop: 'storm',\n      cap: { stars: 4, waves: [{ spark_catcher: 3, aether_pylon: 1 }, { stormlord: 1, spark_catcher: 1 }] } },\n    { idx: 9, x: 25,   z: -625, r: 58, h: 0, grass: '#1e162e', sand: '#3b2447', accent: '#f05cff', name: 'Трон Безодні', reward: 'abyss_blade', bossType: 'titan_blade', gigaBoss: true, rule: 'giga_arena', ruleTxt: 'ДВОСТАДІЙНИЙ ГІГА-БОС: Титан → Архонт Безодні!', prop: 'abyss',\n      cap: { stars: 5, waves: [{ silent_sentinel: 2 }, { titan_blade: 1 }] } }\n  ];\n\n  // ================= СВІТ II: ЕКСПЕДИЦІЯ НЕФРИТОВОЇ БЕЗОДНІ (без конвеєрів!) =================\n  const w2Items = [\n    { id: 'w2_ship',    side: 'both', name: 'Нефритовий Барк', icon: '⛵', price: 250,  req: [], btn: [0, -45], kind: 'ship' },\n    { id: 'w2_sword',   side: 'both', name: 'Кузня Рун',       icon: '⚔',  price: 450,  req: [], btn: [-16, -6], kind: 'sword' },\n    { id: 'w2_rune_hp', side: 'both', name: 'Руна Життя (+140 HP)', icon: '❤', price: 900, req: ['w2_sword'], btn: [16, -6], kind: 'rune', bonusHp: 140 },\n    { id: 'w2_rune_dm', side: 'both', name: 'Руна Клинка (+30% шк.)', icon: '🗡', price: 1600, req: ['w2_rune_hp'], btn: [-16, 12], kind: 'rune', bonusDmgK: 1.3 },\n    { id: 'w2_rune_sp', side: 'both', name: 'Руна Вітру (+14% шв.)', icon: '🌪', price: 2400, req: ['w2_rune_dm'], btn: [16, 12], kind: 'rune', bonusSpd: 0.14 },\n    { id: 'w2_rune_dr', side: 'both', name: 'Руна Панцира (-7% шк.)', icon: '🛡', price: 3800, req: ['w2_rune_sp'], btn: [0, 22], kind: 'rune', bonusDr: 0.07 },\n    { id: 'w2_altar',   side: 'both', name: 'Алтар Вознесіння (+1000 шк. осколки)', icon: '⛩', price: 7500, req: ['w2_rune_dr'], btn: [0, -20], kind: 'altar', bonusDmgK: 1.45 }\n  ];\n\n  const w2Islands = [\n    { idx: 0, x: 0,    z: 0,    r: 64, h: 0, grass: '#155c50', sand: '#86d6bd', accent: '#38f5b0', name: 'Пристань Світанку', desc: 'Табір Експедиції (Осколки й Руни)', prop: 'home' },\n    { idx: 1, x: -135, z: -155, r: 38, h: 0, grass: '#1b6e5f', sand: '#9ee8d3', accent: '#6cf8ff', name: 'Сад Мертвого Лотоса', reward: 'seal_lotus', rule: 'totem_shield', ruleTxt: 'Випробування Печатки I: отруйні спори', prop: 'lotus',\n      cap: { stars: 2, waves: [{ lotus_spore: 3, jade_stalker: 2 }, { lotus_spore: 3, jade_stalker: 3 }] } },\n    { idx: 2, x: 145,  z: -165, r: 46, h: 0, grass: '#114d43', sand: '#5eead4', accent: '#2ee59d', name: 'Скеля Нефритового Тигра', reward: 'jade_armor', bossType: 'tiger', rule: 'ice_slide', ruleTxt: 'Слизький нефрит — читай Стрибкову Тріаду!', prop: 'tiger',\n      cap: { stars: 3, waves: [{ jade_stalker: 3 }, { tiger: 1 }] } },\n    { idx: 3, x: -155, z: -325, r: 40, h: 0, grass: '#1c4f5f', sand: '#67e8f9', accent: '#67e8f9', name: 'Кришталева Розщелина', reward: 'crystal_sigil', rule: 'tide_flood', ruleTxt: 'Випробування Печатки II: пожирачі діляться!', prop: 'crystal',\n      cap: { stars: 3, waves: [{ crystal_devourer: 3 }, { crystal_devourer: 3, astral_monk: 2 }] } },\n    { idx: 4, x: 165,  z: -335, r: 48, h: 0, grass: '#2c1e2e', sand: '#6e4c5e', accent: '#ff8a2a', name: 'Обсидіанова Пагода', reward: 'obs_armor', bossType: 'keeper', rule: 'ash_cover', ruleTxt: 'Печатка III: знаходь справжнього Хранителя!', prop: 'pagoda',\n      cap: { stars: 4, waves: [{ astral_monk: 2, paper_golem: 2 }, { keeper: 1 }] } },\n    { idx: 5, x: 0,    z: -465, r: 44, h: 0, grass: '#1c3b4c', sand: '#ffe169', accent: '#ffe169', name: 'Острів Зоряної Черепахи', reward: 'astral_oath', rule: 'storm_pillars', ruleTxt: 'Печатка IV: Астральний Обіт відкриває Трон', prop: 'turtle',\n      cap: { stars: 4, waves: [{ dragon_guard: 2, astral_monk: 2 }, { dragon_guard: 3, astral_monk: 2 }] } },\n    { idx: 6, x: 0,    z: -625, r: 60, h: 0, grass: '#0d2626', sand: '#38f5b0', accent: '#ff52d9', name: 'Драконячий Трон', reward: 'dragon_crown', bossType: 'jade_shogun', gigaBoss: true, rule: 'giga_arena', ruleTxt: 'ДВОСТАДІЙНИЙ ГІГА-БОС: Шьогун → Левіафан!', prop: 'dragon',\n      cap: { stars: 5, waves: [{ dragon_guard: 2 }, { jade_shogun: 1 }] } }\n  ];\n\n  return {\n    1: {\n      id: 1, name: 'Солоні Моря', prefix: '', currency: '💰', currencyName: 'Монети',\n      mode: 'hybrid', // Свій активний крило-дропер + унікальні острівні випробування\n      items: w1Items,\n      islands: w1Islands,\n      homeSpawns: { fire: { x: -16, z: 0 }, thunder: { x: 16, z: 0 }, darkness: { x: -8, z: -8 }, wind: { x: 8, z: -8 } },\n      shipSpawns: { fire: { x: -16, z: -80 }, thunder: { x: 16, z: -80 }, darkness: { x: -16, z: -80 }, wind: { x: 16, z: -80 } },\n      bounds: { minX: -360, maxX: 380, minZ: -740, maxZ: 140 },\n      campSpawns: [\n        { isl: 1, type: 'shield_corsair', dx: -10, dz: 6 },\n        { isl: 1, type: 'harpooner', dx: 12, dz: -6 },\n        { isl: 2, type: 'shell_skitter', dx: -12, dz: 4 },\n        { isl: 2, type: 'bubbler', dx: 14, dz: -4 },\n        { isl: 3, type: 'torch_bearer', dx: -8, dz: 10 },\n        { isl: 3, type: 'slinger', dx: 12, dz: -8 },\n        { isl: 4, type: 'ice_lancer', dx: -10, dz: -4 },\n        { isl: 4, type: 'frost_oracle', dx: 10, dz: 8 },\n        { isl: 5, type: 'lava_beetle', dx: -10, dz: 6 },\n        { isl: 5, type: 'furnace_guard', dx: 10, dz: -4 },\n        { isl: 6, type: 'rune_warden', dx: -12, dz: 4 },\n        { isl: 7, type: 'beacon_phantom', dx: 10, dz: -6 },\n        { isl: 8, type: 'spark_catcher', dx: -10, dz: 8 }\n      ],\n      palette: {\n        skyZenith: [0.11, 0.44, 0.88], dayFog: [0.64, 0.84, 0.97], dayTint: [1.0, 0.98, 0.95],\n        sunsetFog: [0.92, 0.56, 0.36], sunsetTint: [1.0, 0.76, 0.56],\n        nightFog: [0.03, 0.06, 0.14], nightTint: [0.44, 0.54, 0.86],\n        waterDeep: [0.02, 0.19, 0.42], waterShallow: [0.09, 0.58, 0.72], waterFoam: [0.92, 0.97, 1.0],\n        aurora: 0.0\n      },\n      rebirthGate: { item: 'fort', relic: 'abyss_blade', label: 'Переродитися → Експедиція (Світ II)' }\n    },\n    2: {\n      id: 2, name: 'Експедиція Нефриту', prefix: 'w2_', currency: '🔮', currencyName: 'Осколки',\n      mode: 'expedition', // БЕЗ конвеєрів і дроперів — печатки, руни й боївки!\n      items: w2Items,\n      islands: w2Islands,\n      homeSpawns: { fire: { x: -12, z: 0 }, thunder: { x: 12, z: 0 }, darkness: { x: -6, z: -8 }, wind: { x: 6, z: -8 } },\n      shipSpawns: { fire: { x: -16, z: -78 }, thunder: { x: 16, z: -78 }, darkness: { x: -16, z: -78 }, wind: { x: 16, z: -78 } },\n      bounds: { minX: -320, maxX: 320, minZ: -740, maxZ: 140 },\n      campSpawns: [\n        { isl: 1, type: 'lotus_spore', dx: -10, dz: 6 },\n        { isl: 1, type: 'jade_stalker', dx: 12, dz: -4 },\n        { isl: 2, type: 'jade_stalker', dx: -10, dz: 8 },\n        { isl: 3, type: 'crystal_devourer', dx: 0, dz: 8 },\n        { isl: 4, type: 'astral_monk', dx: -10, dz: -6 },\n        { isl: 5, type: 'dragon_guard', dx: 10, dz: 4 }\n      ],\n      palette: {\n        skyZenith: [0.05, 0.30, 0.34], dayFog: [0.46, 0.80, 0.76], dayTint: [0.9, 1.0, 0.96],\n        sunsetFog: [0.80, 0.45, 0.56], sunsetTint: [1.0, 0.74, 0.82],\n        nightFog: [0.02, 0.08, 0.11], nightTint: [0.36, 0.84, 0.76],\n        waterDeep: [0.01, 0.24, 0.27], waterShallow: [0.10, 0.68, 0.58], waterFoam: [0.76, 1.0, 0.94],\n        aurora: 1.0\n      },\n      rebirthGate: { item: 'w2_altar', relic: 'dragon_crown', label: 'Вознесіння → Новий Цикл (Світ I)' }\n    }\n  };\n}\n\nconst WORLDS = buildWorlds();\n\nconst $=id=>document.getElementById(id);\nconst root=$('root'), cv=$('gl');\nconst touchDev=('ontouchstart' in window)||navigator.maxTouchPoints>0;\n\n/* ---------- гнучкі налаштування ---------- */\nconst DEF_SET={\n  preset:0,        // 0 авто, 1 економія, 2 висока, 3 ультра\n  resScale:100,    // 55..100\n  shadows:2,       // 0 вимк, 1 низькі, 2 високі\n  waterQ:2,        // 0 проста, 1 хвилі, 2 повна + піна\n  partPct:100,     // 25..100\n  fogDist:100,     // 60..140 (% від бази)\n  fpsCap:0,        // 0 макс, 60, 30\n  clouds:1,\n  timeMode:0,      // 0 авто, 1 день, 2 захід, 3 ніч\n  volMaster:80,\n  volSfx:90,\n  volMusic:55,\n  muted:0,\n  autoFight:1,\n  autoCast:1,\n  camSens:100,\n  camDist:24,\n  invertY:0,\n  joySize:100,\n  uiOp:95,\n  dmgNums:1,\n  lbScale:100,\n  shake:100,\n  reducedMotion:0,\n  partnerArrow:1\n};\nlet SET={...DEF_SET};\ntry{Object.assign(SET,JSON.parse(localStorage.getItem('el_tycoon_set_v2'))||{})}catch(e){}\nconst saveSet=()=>{try{localStorage.setItem('el_tycoon_set_v2',JSON.stringify(SET))}catch(e){}};\n\n/* ---------- екран та адаптивна орієнтація ---------- */\nlet W=1,H=1,rotated=false,autoRS=1;\nconst maxDpr=Math.min(devicePixelRatio||1,touchDev?1.75:2);\nfunction layout(){\n  const iw=innerWidth, ih=innerHeight;\n  rotated = touchDev && ih>iw && iw<520;\n  W=rotated?ih:iw; H=rotated?iw:ih;\n  root.style.width=W+'px'; root.style.height=H+'px';\n  root.style.transform=rotated?'rotate(90deg) translateY(-100%)':'none';\n  const scale=(SET.resScale/100)*(SET.preset===0?autoRS:1);\n  const dpr=Math.max(0.5,maxDpr*scale);\n  cv.width=Math.max(2,Math.round(W*dpr));\n  cv.height=Math.max(2,Math.round(H*dpr));\n  document.documentElement.style.setProperty('--ui-op',String(SET.uiOp/100));\n  document.documentElement.style.setProperty('--lb-scale',String(SET.lbScale/100));\n  const j=$('joy');\n  j.style.transform=`scale(${SET.joySize/100})`;\n}\naddEventListener('resize',layout);\naddEventListener('orientationchange',()=>setTimeout(layout,220));\nlayout();\nfunction toLocal(e){ return rotated?[e.clientY, innerWidth-e.clientX]:[e.clientX,e.clientY]; }\n\n/* ---------- матрична математика ---------- */\nconst M={\n  id(){return new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])},\n  mul(a,b){const o=new Float32Array(16);\n    for(let c=0;c<4;c++)for(let r=0;r<4;r++)\n      o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];\n    return o},\n  persp(f,as,n,fa){const t=1/Math.tan(f/2),o=new Float32Array(16);\n    o[0]=t/as;o[5]=t;o[10]=(fa+n)/(n-fa);o[11]=-1;o[14]=2*fa*n/(n-fa);return o},\n  ortho(s,n,f){const o=new Float32Array(16);\n    o[0]=1/s;o[5]=1/s;o[10]=-2/(f-n);o[14]=-(f+n)/(f-n);o[15]=1;return o},\n  look(e,c){let zx=e[0]-c[0],zy=e[1]-c[1],zz=e[2]-c[2];\n    let l=Math.hypot(zx,zy,zz)||1;zx/=l;zy/=l;zz/=l;\n    let xx=zz,xy=0,xz=-zx;l=Math.hypot(xx,xz)||1;xx/=l;xz/=l;\n    const yx=zy*xz-zz*xy,yy=zz*xx-zx*xz,yz=zx*xy-zy*xx;\n    return new Float32Array([xx,yx,zx,0,xy,yy,zy,0,xz,yz,zz,0,\n      -(xx*e[0]+xy*e[1]+xz*e[2]),-(yx*e[0]+yy*e[1]+yz*e[2]),-(zx*e[0]+zy*e[1]+zz*e[2]),1])}\n};\nconst IDENT=M.id();\nconst FPL=new Float32Array(24);\nfunction setFrustum(m){\n  const rows=[[3,0,1],[3,0,-1],[3,1,1],[3,1,-1],[3,2,1],[3,2,-1]];\n  for(let i=0;i<6;i++){\n    const [a,b,s]=rows[i];let o=i*4,x=m[a]+s*m[b],y=m[4+a]+s*m[4+b],z=m[8+a]+s*m[8+b],w=m[12+a]+s*m[12+b];\n    const l=Math.hypot(x,y,z)||1;FPL[o]=x/l;FPL[o+1]=y/l;FPL[o+2]=z/l;FPL[o+3]=w/l;\n  }\n}\nfunction inView(x,y,z,r){\n  for(let i=0;i<24;i+=4)if(FPL[i]*x+FPL[i+1]*y+FPL[i+2]*z+FPL[i+3]<-r)return false;\n  return true;\n}\n\n/* ---------- WebGL2 ---------- */\nconst gl=cv.getContext('webgl2',{antialias:!touchDev,alpha:false,powerPreference:'high-performance'});\nif(!gl){$('err').textContent='Браузер не підтримує WebGL2. Відкрий у Chrome / Safari.';throw new Error('no webgl2')}\ncv.addEventListener('webglcontextlost',e=>{e.preventDefault()});\ncv.addEventListener('webglcontextrestored',()=>location.reload());\n\nconst SH=touchDev?1024:2048;\nfunction prog(vs,fs,def=''){\n  const p=gl.createProgram();\n  for(const [t,s] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){\n    const sh=gl.createShader(t);gl.shaderSource(sh,'#version 300 es\\n'+def+'precision highp float;\\n'+s);gl.compileShader(sh);\n    if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(sh));\n    gl.attachShader(p,sh);\n  }\n  gl.linkProgram(p);\n  if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));\n  return p;\n}\n\n// 1. Небесний купол із градієнтом, сонцем/місяцем, зорями та полярним сяйвом (Світ II)\nconst pSky=prog(`\nlayout(location=0) in vec2 aP;\nout vec2 vUV;\nvoid main(){vUV=aP;gl_Position=vec4(aP,0.9999,1.);}`,`\nin vec2 vUV;\nuniform vec3 uZen,uHor,uSunDir;\nuniform float uDay,uT,uAur;\nuniform float uAspect;\nuniform vec3 uFwd,uRight,uUp;\nout vec4 o;\nfloat hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}\nvoid main(){\n  vec3 dir=normalize(uFwd+vUV.x*uAspect*0.62*uRight+vUV.y*0.62*uUp);\n  float h=clamp(dir.y,0.,1.);\n  vec3 col=mix(uHor,uZen,pow(h,0.58));\n  float sd=max(dot(dir,uSunDir),0.);\n  // Сонце або місяць\n  col+=vec3(1.0,0.92,0.72)*pow(sd,22.)*0.42*uDay;\n  col+=vec3(1.0,0.97,0.85)*smoothstep(0.9965,0.9985,sd)*1.1*uDay;\n  vec3 moonDir=normalize(-uSunDir*vec3(1.,-1.,1.));\n  float md=max(dot(dir,moonDir),0.);\n  col+=vec3(0.68,0.82,1.0)*smoothstep(0.997,0.9988,md)*(1.-uDay)*0.95;\n  // Зорі вночі\n  if(uDay<0.65 && dir.y>0.04){\n    vec2 g=floor(dir.xz/(dir.y+0.15)*34.);\n    float s=hash(g);\n    if(s>0.972){\n      float tw=0.55+0.45*sin(uT*3.2+s*90.);\n      col+=vec3(0.85,0.94,1.0)*tw*(0.65-uDay)*1.4;\n    }\n  }\n  // Нефритове полярне сяйво у Світі II\n  if(uAur>0.5 && dir.y>0.08){\n    float wave=sin(dir.x*6.+uT*0.45+sin(dir.z*4.-uT*0.25)*1.4);\n    float band=smoothstep(0.18,0.48,dir.y)*smoothstep(0.92,0.42,dir.y)*smoothstep(0.25,0.95,wave);\n    vec3 aCol=mix(vec3(0.12,0.95,0.68),vec3(0.95,0.82,0.35),sin(dir.x*2.5+uT*0.2)*0.5+0.5);\n    col+=aCol*band*(0.35+0.35*(1.-uDay));\n  }\n  o=vec4(col,1.);\n}`);\n\n// 2. Основний шейдер з гемісферним освітленням, rim light, PCF-тінями та рухомою стрічкою конвеєру\nconst pMain=prog(`\nlayout(location=0) in vec3 aP; layout(location=1) in vec3 aN; layout(location=2) in vec3 aC; layout(location=3) in float aM;\nuniform mat4 uVP,uL;\nout vec3 vP,vN,vC; out float vM; out vec4 vS;\nvoid main(){vP=aP;vN=aN;vC=aC;vM=aM;vS=uL*vec4(aP+aN*.12,1.);gl_Position=uVP*vec4(aP,1.);}`,`\nprecision highp sampler2DShadow;\nin vec3 vP,vN,vC; in float vM; in vec4 vS;\nuniform sampler2DShadow uSh;\nuniform vec3 uSun,uEye,uFog,uTint;\nuniform float uT,uSunK,uShOn,uFogNear,uFogFar;\nout vec4 o;\nvoid main(){\n  vec3 n=normalize(vN), c=vC, V=normalize(uEye-vP);\n  // mt=1: текстурований верх острова (шипи + легкий шум)\n  if(vM>.5&&vM<1.5&&n.y>.85){\n    vec2 f=fract(vP.xz/1.8)-.5; float d=length(f);\n    c*=mix(1.,1.12,1.-smoothstep(.24,.30,d));\n    c*=1.-.14*smoothstep(.22,.28,d)*(1.-smoothstep(.30,.36,d));\n    float gr=sin(vP.x*0.35)*sin(vP.z*0.35)*0.04;\n    c+=gr;\n  }\n  // mt=4: легка кам'яна / металева фактура\n  if(vM>3.5&&vM<4.5){\n    float s=0.94+0.08*sin(vP.y*2.4+vP.x*0.7);\n    c*=s;\n  }\n  // mt=5: анімовані шеврони конвеєру\n  if(vM>4.5&&vM<5.5){\n    float dir=vP.x<0.?1.:-1.;\n    float p=fract((vP.x*dir)*0.32-uT*1.65+abs(vP.z-26.)*0.18);\n    c*=mix(0.75,1.28,smoothstep(0.42,0.58,p)*smoothstep(0.85,0.68,p));\n  }\n  float sh=1.;\n  if(uShOn>.5){\n    vec3 s=vS.xyz/vS.w*.5+.5;\n    if(s.x>0.&&s.x<1.&&s.y>0.&&s.y<1.&&s.z<1.){\n#ifdef HQ\n      float t=1./SHN; sh=0.;\n      sh+=texture(uSh,vec3(s.xy+vec2(-t,-t),s.z));\n      sh+=texture(uSh,vec3(s.xy+vec2( t,-t),s.z));\n      sh+=texture(uSh,vec3(s.xy+vec2(-t, t),s.z));\n      sh+=texture(uSh,vec3(s.xy+vec2( t, t),s.z));\n      sh*=.25;\n#else\n      sh=texture(uSh,s);\n#endif\n    }\n  }\n  float diff=max(dot(n,uSun),0.)*sh;\n  vec3 hemi=mix(vec3(.28,.31,.38),vec3(.62,.68,.78),n.y*.5+.5);\n  float rim=pow(1.-max(dot(n,V),0.),3.2)*0.22*(0.35+0.65*uSunK);\n  vec3 H=normalize(uSun+V);\n  float spec=pow(max(dot(n,H),0.),28.)*sh*0.18*uSunK*(vM>3.5?1.6:0.7);\n  vec3 col=c*(hemi+diff*vec3(.78,.72,.58)*uSunK)*uTint + vec3(rim)*uTint + vec3(spec);\n  if(vM>2.5&&vM<3.5) col=c*(0.85+0.25*uSunK)*uTint; // хмари\n  else if(vM>1.5&&vM<2.5) col=c*(1.18+0.22*sin(uT*4.5+vP.x*0.2)); // світіння\n  float fg=smoothstep(uFogNear,uFogFar,length(vP-uEye));\n  o=vec4(mix(col,uFog,fg),1.);\n}`,(touchDev?'':'#define HQ\\n')+'#define SHN '+SH+'.\\n');\n\nconst pSh=prog(`\nlayout(location=0) in vec3 aP; uniform mat4 uL;\nvoid main(){gl_Position=uL*vec4(aP,1.);}`,`\nout vec4 o; void main(){o=vec4(1.);}`);\n\n// 3. Вода: багатохвильові нормалі, відблиски сонця, глибина та ПІНА біля островів\nconst pWater=prog(`\nlayout(location=0) in vec3 aP;\nuniform mat4 uVP; uniform float uT,uWQ; uniform vec2 uOff;\nout vec3 vP;\nvoid main(){\n  vec3 p=aP; p.xz+=uOff;\n  if(uWQ>0.5){\n    p.y=-1.45+sin(p.x*.10+uT*1.25)*.34+sin(p.z*.15+uT*1.65)*.27+sin((p.x+p.z)*.07+uT*.9)*.18;\n  }else{\n    p.y=-1.45;\n  }\n  vP=p;gl_Position=uVP*vec4(p,1.);}`,`\nin vec3 vP;\nuniform vec3 uEye,uFog,uTint,uSun,uDeep,uShal,uFoam;\nuniform float uT,uWQ,uFogNear,uFogFar,uSunK;\nuniform vec4 uIsl[10];\nout vec4 o;\nvoid main(){\n  float w=sin(vP.x*.10+uT*1.25)*.34+sin(vP.z*.15+uT*1.65)*.27;\n  vec3 c=mix(uDeep,uShal,clamp(w*.85+.5,0.,1.));\n  if(uWQ>0.5){\n    vec3 N=normalize(vec3(\n      -cos(vP.x*.10+uT*1.25)*.08,\n      1.,\n      -cos(vP.z*.15+uT*1.65)*.08\n    ));\n    vec3 V=normalize(uEye-vP);\n    float fres=pow(1.-max(dot(N,V),0.),3.0);\n    c=mix(c,mix(uFog,uShal*1.35,0.4),fres*0.42);\n    float glint=pow(max(dot(reflect(-uSun,N),V),0.),42.)*uSunK;\n    c+=vec3(1.,0.95,0.82)*glint*0.65;\n    float k=sin(vP.x*.6+sin(vP.z*.28+uT)*1.8)*sin(vP.z*.7+uT*1.4);\n    c+=smoothstep(.92,1.,k)*.22*uSunK;\n  }\n  // Піна біля берегів островів\n  if(uWQ>1.5){\n    float shore=1e4;\n    for(int i=0;i<10;i++){\n      if(uIsl[i].z<=0.)continue;\n      float d=length(vP.xz-uIsl[i].xy)-uIsl[i].z;\n      shore=min(shore,d);\n    }\n    if(shore<9.){\n      float f1=smoothstep(6.5,0.2,shore);\n      float ring=smoothstep(0.6,0.92,sin(shore*1.35-uT*2.8)*0.5+0.5)*f1;\n      float edge=smoothstep(1.8,-0.5,shore);\n      c=mix(c,uShal*1.28,f1*0.45);\n      c=mix(c,uFoam,clamp(edge*0.65+ring*0.42,0.,0.88));\n    }\n  }\n  c*=uTint;\n  float fg=smoothstep(uFogNear,uFogFar,length(vP-uEye));\n  o=vec4(mix(c,uFog,fg),1.);\n}`);\n\nconst U=(p,n)=>gl.getUniformLocation(p,n);\nconst uSk={Zen:U(pSky,'uZen'),Hor:U(pSky,'uHor'),SunDir:U(pSky,'uSunDir'),Day:U(pSky,'uDay'),T:U(pSky,'uT'),Aur:U(pSky,'uAur'),Aspect:U(pSky,'uAspect'),Fwd:U(pSky,'uFwd'),Right:U(pSky,'uRight'),Up:U(pSky,'uUp')};\nconst uM={VP:U(pMain,'uVP'),L:U(pMain,'uL'),Sh:U(pMain,'uSh'),Sun:U(pMain,'uSun'),Eye:U(pMain,'uEye'),Fog:U(pMain,'uFog'),T:U(pMain,'uT'),Tint:U(pMain,'uTint'),SunK:U(pMain,'uSunK'),ShOn:U(pMain,'uShOn'),FogN:U(pMain,'uFogNear'),FogF:U(pMain,'uFogFar')};\nconst uS={L:U(pSh,'uL')};\nconst uW={VP:U(pWater,'uVP'),T:U(pWater,'uT'),Off:U(pWater,'uOff'),Eye:U(pWater,'uEye'),Fog:U(pWater,'uFog'),Tint:U(pWater,'uTint'),Sun:U(pWater,'uSun'),Deep:U(pWater,'uDeep'),Shal:U(pWater,'uShal'),Foam:U(pWater,'uFoam'),WQ:U(pWater,'uWQ'),FogN:U(pWater,'uFogNear'),FogF:U(pWater,'uFogFar'),SunK:U(pWater,'uSunK'),Isl:U(pWater,'uIsl')};\n\nconst SUN=(()=>{const v=[.48,1,.36],l=Math.hypot(...v);return v.map(x=>x/l)})();\nconst shTex=gl.createTexture();\ngl.bindTexture(gl.TEXTURE_2D,shTex);\ngl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,SH,SH);\ngl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);\ngl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);\ngl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);\ngl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);\ngl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE);\nconst shFb=gl.createFramebuffer();\ngl.bindFramebuffer(gl.FRAMEBUFFER,shFb);\ngl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,shTex,0);\ngl.bindFramebuffer(gl.FRAMEBUFFER,null);\n\n// Fullscreen triangle/quad для неба\nconst skyVao=gl.createVertexArray();\ngl.bindVertexArray(skyVao);\ngl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());\ngl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);\ngl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);\ngl.bindVertexArray(null);\n\n/* ---------- конструктор геометрії ---------- */\nconst colCache={};\nfunction rgb(h){if(!h||h[0]!=='#')return [1,1,1];if(colCache[h])return colCache[h];const n=parseInt(h.slice(1),16);return colCache[h]=[(n>>16)/255,(n>>8&255)/255,(n&255)/255]}\nclass Builder{\n  constructor(maxVerts){this.a=new Float32Array(maxVerts*10);this.i=0;this.m=M.id();this.pool=[];this.sp=0;this.over=false}\n  reset(){this.i=0;this.m.set(IDENT);this.sp=0;this.over=false}\n  push(){let s=this.pool[this.sp];if(!s)s=this.pool[this.sp]=new Float32Array(16);s.set(this.m);this.sp++}\n  pop(){this.sp--;this.m.set(this.pool[this.sp])}\n  t(x,y,z){const m=this.m;m[12]+=m[0]*x+m[4]*y+m[8]*z;m[13]+=m[1]*x+m[5]*y+m[9]*z;m[14]+=m[2]*x+m[6]*y+m[10]*z}\n  ry(a){const c=Math.cos(a),s=Math.sin(a),m=this.m;for(let k=0;k<3;k++){const x=m[k],z=m[8+k];m[k]=x*c-z*s;m[8+k]=x*s+z*c}}\n  rx(a){const c=Math.cos(a),s=Math.sin(a),m=this.m;for(let k=0;k<3;k++){const y=m[4+k],z=m[8+k];m[4+k]=y*c+z*s;m[8+k]=-y*s+z*c}}\n  rz(a){const c=Math.cos(a),s=Math.sin(a),m=this.m;for(let k=0;k<3;k++){const x=m[k],y=m[4+k];m[k]=x*c+y*s;m[4+k]=-x*s+y*c}}\n  s(k){const m=this.m;for(let j=0;j<11;j++)if(j%4!==3)m[j]*=k}\n  v(x,y,z,nx,ny,nz,c,mt){\n    if(this.i+10>this.a.length){this.over=true;return}\n    const m=this.m,a=this.a;let i=this.i;\n    a[i++]=m[0]*x+m[4]*y+m[8]*z+m[12];a[i++]=m[1]*x+m[5]*y+m[9]*z+m[13];a[i++]=m[2]*x+m[6]*y+m[10]*z+m[14];\n    let X=m[0]*nx+m[4]*ny+m[8]*nz,Y=m[1]*nx+m[5]*ny+m[9]*nz,Z=m[2]*nx+m[6]*ny+m[10]*nz;const l=Math.hypot(X,Y,Z)||1;\n    a[i++]=X/l;a[i++]=Y/l;a[i++]=Z/l;a[i++]=c[0];a[i++]=c[1];a[i++]=c[2];a[i++]=mt;this.i=i;\n  }\n  box(x,y,z,w,h,d,col,mt=0){\n    const c=rgb(col),a=x-w/2,b=x+w/2,e=y-h/2,f=y+h/2,g=z-d/2,k=z+d/2;\n    const q=(p,n)=>{for(const j of[0,1,2,0,2,3])this.v(p[j][0],p[j][1],p[j][2],n[0],n[1],n[2],c,mt)};\n    q([[a,e,k],[b,e,k],[b,f,k],[a,f,k]],[0,0,1]);\n    q([[b,e,g],[a,e,g],[a,f,g],[b,f,g]],[0,0,-1]);\n    q([[b,e,k],[b,e,g],[b,f,g],[b,f,k]],[1,0,0]);\n    q([[a,e,g],[a,e,k],[a,f,k],[a,f,g]],[-1,0,0]);\n    q([[a,f,k],[b,f,k],[b,f,g],[a,f,g]],[0,1,0]);\n    q([[a,e,g],[b,e,g],[b,e,k],[a,e,k]],[0,-1,0]);\n  }\n  cyl(x,y,z,r,h,col,seg=12,mt=0,rt=null){\n    const c=rgb(col);if(rt===null)rt=r;const y0=y-h/2,y1=y+h/2,sl=(r-rt)/Math.max(h,.001);\n    for(let j=0;j<seg;j++){\n      const A=j/seg*6.2832,B_=(j+1)/seg*6.2832,ca=Math.cos(A),sa=Math.sin(A),cb=Math.cos(B_),sb=Math.sin(B_);\n      this.v(x+ca*r,y0,z+sa*r,ca,sl,sa,c,mt);this.v(x+cb*rt,y1,z+sb*rt,cb,sl,sb,c,mt);this.v(x+cb*r,y0,z+sb*r,cb,sl,sb,c,mt);\n      this.v(x+ca*r,y0,z+sa*r,ca,sl,sa,c,mt);this.v(x+ca*rt,y1,z+sa*rt,ca,sl,sa,c,mt);this.v(x+cb*rt,y1,z+sb*rt,cb,sl,sb,c,mt);\n      if(rt>0){this.v(x,y1,z,0,1,0,c,mt);this.v(x+cb*rt,y1,z+sb*rt,0,1,0,c,mt);this.v(x+ca*rt,y1,z+sa*rt,0,1,0,c,mt);}\n    }\n  }\n}\nclass Mesh{\n  constructor(dynCap=0){\n    this.vao=gl.createVertexArray();this.buf=gl.createBuffer();this.n=0;this.cx=0;this.cz=0;this.r=1e9;\n    gl.bindVertexArray(this.vao);gl.bindBuffer(gl.ARRAY_BUFFER,this.buf);\n    if(dynCap>0)gl.bufferData(gl.ARRAY_BUFFER,dynCap*40,gl.DYNAMIC_DRAW);\n    [[0,3,0],[1,3,12],[2,3,24],[3,1,36]].forEach(([l,s,o])=>{gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,s,gl.FLOAT,false,40,o)});\n    gl.bindVertexArray(null);\n  }\n  set(B,cx,cz,r){this.n=B.i/10;this.cx=cx;this.cz=cz;this.r=r;gl.bindBuffer(gl.ARRAY_BUFFER,this.buf);gl.bufferData(gl.ARRAY_BUFFER,B.a.subarray(0,B.i),gl.STATIC_DRAW)}\n  upload(B){this.n=B.i/10;if(!B.i)return;gl.bindBuffer(gl.ARRAY_BUFFER,this.buf);gl.bufferSubData(gl.ARRAY_BUFFER,0,B.a,0,B.i)}\n  draw(){if(!this.n)return;gl.bindVertexArray(this.vao);gl.drawArrays(gl.TRIANGLES,0,this.n)}\n}\nconst SB=new Builder(150000);\nconst DB=new Builder(180000), DM=new Mesh(180000);\nconst cloudM=new Mesh();\nconst water={vao:gl.createVertexArray(),n:0,S:14.2};\n(()=>{const N=86,S=water.S,pos=new Float32Array((N+1)*(N+1)*3),idx=new Uint16Array(N*N*6);\n  let p=0;for(let i=0;i<=N;i++)for(let j=0;j<=N;j++){pos[p++]=(i-N/2)*S;pos[p++]=0;pos[p++]=(j-N/2)*S}\n  let q=0;for(let i=0;i<N;i++)for(let j=0;j<N;j++){const a=i*(N+1)+j,b=a+1,c=a+N+1,d=c+1;idx[q++]=a;idx[q++]=b;idx[q++]=c;idx[q++]=c;idx[q++]=b;idx[q++]=d}\n  water.n=idx.length;\n  gl.bindVertexArray(water.vao);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());\n  gl.bufferData(gl.ARRAY_BUFFER,pos,gl.STATIC_DRAW);\n  gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,0,0);\n  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,idx,gl.STATIC_DRAW);\n  gl.bindVertexArray(null);\n})();\n\n/* ---------- звук з гнучкою гучністю ---------- */\nlet AC=null,musicT=0,musicI=0;\nfunction tone(f,dur,type='square',vol=.06,slide=0,delay=0,kind='sfx'){\n  if(!AC||SET.muted)return;\n  const gMul=(SET.volMaster/100)*((kind==='music'?SET.volMusic:SET.volSfx)/100);\n  if(gMul<=0.005)return;\n  const t=AC.currentTime+delay,o=AC.createOscillator(),g=AC.createGain();\n  o.type=type;o.frequency.setValueAtTime(Math.max(40,f),t);\n  if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(30,f+slide),t+dur);\n  g.gain.setValueAtTime(vol*gMul,t);g.gain.exponentialRampToValueAtTime(.0008,t+dur);\n  o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur);\n}\nconst SFX={\n  coin(){tone(880,.09,'square',.045);tone(1320,.16,'triangle',.05,0,.06)},\n  buy(){[523,659,784,1047].forEach((f,i)=>tone(f,.16,'triangle',.085,0,i*.065))},\n  swing(){tone(310,.12,'sawtooth',.03,-210)},\n  hit(){tone(165,.11,'square',.055,-95)},\n  hurt(){tone(220,.22,'sawtooth',.075,-150)},\n  fire(){tone(420,.42,'sawtooth',.065,-340);tone(180,.3,'triangle',.05,-90,.05)},\n  bolt(){tone(1480,.36,'sawtooth',.07,-1200);tone(95,.5,'square',.065,-45,.06)},\n  overload(){[220,440,660,1180].forEach((f,i)=>tone(f,.32,'sawtooth',.07,-f*.4,i*.04))},\n  jump(){tone(330,.15,'triangle',.05,280)},\n  no(){tone(145,.18,'square',.045)},\n  emo(){tone(640,.1,'triangle',.05,220)},\n  treasure(){[784,988,1175,1568].forEach((f,i)=>tone(f,.22,'triangle',.08,0,i*.07))}\n};\nconst MEL1=[0,0,7,5,3,0,-2,0,3,5,7,10,7,5,3,-2, 0,3,7,12,10,7,5,7,3,2,0,-2,-5,-2,0,0];\nconst MEL2=[0,2,5,7,10,7,5,2, 0,5,7,12,10,7,5,0, 2,5,9,12,10,9,5,2, 0,2,5,7,5,2,0,0];\nfunction music(dt){\n  if(!AC||SET.muted||!started)return;\n  musicT-=dt;if(musicT>0)return;musicT=.35;\n  const mel=worldId===2?MEL2:MEL1;\n  const n=mel[musicI%mel.length];\n  const base=worldId===2?330:294;\n  tone(base*Math.pow(2,n/12),.28,'triangle',.024,0,0,'music');\n  if(musicI%4===0)tone((musicI%16<8?82.4:73.4)*2,.9,'sine',.038,0,0,'music');\n  musicI++;\n}\n\n/* ---------- стан клієнта v2.0 (авторитетні дані з сервера) ---------- */\nlet worldId=1,rebirth=0,myId='',myRole='fire',myName='Мандрівник'+(100+Math.random()*900|0),myCode='';\nlet started=false;\nlet OWNED=new Set(),CAP=new Set(),RELICS_ON=new Set();\nlet meta={mode:'hybrid',activeRoles:['fire'],takenRoles:{},synergy:1,maxHp:200,dr:0,spd:1,canRebirth:false,incomeRate:{fire:0,thunder:0,darkness:0,wind:0,shared:0}};\nlet wallets={fire:0,thunder:0,darkness:0,wind:0},chests={};\nlet homeItems=[],homeBelts=[];\nlet serverPlayers=[],serverEnemies=[],serverDrops=[],serverShots=[],serverBombs=[],serverRings=[],serverSpikes=[],serverBeams=[],serverProjs=[];\nlet serverZones=[],serverLines=[],serverCages=[],serverRods=[],serverRifts=[],serverTornadoes=[],serverBoomerangs=[],serverTethers=[];\nlet serverCap=null,serverTre=null,serverGigaT=0;\nconst interpP=new Map(),interpE=new Map();\n\n// Локальний прогноз руху (з інерцією для льоду/нефриту)\nconst P={x:-16,y:0,z:0,vx:0,vz:0,vy:0,yaw:Math.PI,hp:200,walk:0,amp:0,atk:0,ground:true,ship:false,sx:-16,sz:-80,syaw:Math.PI,sp:0};\nlet T=0,camYaw=0,camPitch=.46,camDist=SET.camDist,atkHeld=false,ctxTxt='',shakeT=0,shakeMag=0;\nlet parts=[],floats=[],localBolts=[],localBeams=[],localShocks=[],dropIn=null;\nlet mapDirty=true,meshDirty=true,islandMeshes=[],colSets=new Map(),grid=new Map(),CS=null;\nlet lastHomeKey='';\n\nconst WDATA=()=>WORLDS[worldId]||WORLDS[1];\nconst ACTIVE_ITEMS=()=>homeItems.length?homeItems:WDATA().items;\nconst ACTIVE_BELTS=()=>homeBelts;\nconst fmt=n=>{n=Math.floor(n||0);return n>=1e9?(n/1e9).toFixed(2)+'B':n>=1e6?(n/1e6).toFixed(2)+'M':n>=1e4?(n/1e3).toFixed(1)+'K':String(n)};\nconst esc=s=>String(s).replace(/[&<>\"']/g,c=>'&#'+c.charCodeAt(0)+';');\nconst setT=(el,v)=>{if(el&&el._v!==v){el._v=v;el.textContent=v}};\nconst setH=(el,v)=>{if(el&&el._v!==v){el._v=v;el.innerHTML=v}};\nconst setD=(el,v)=>{if(el&&el._d!==v){el._d=v;el.style.display=v}};\n\nfunction syncHomeLayout(){\n  const W=WDATA();\n  if(W.mode==='hybrid'){\n    const roles=(meta.activeRoles&&meta.activeRoles.length)?meta.activeRoles:[myRole];\n    const wing=buildHomeWings(roles);\n    homeItems=[...W.items,...wing.items];\n    homeBelts=wing.belts;\n    lastHomeKey=`${worldId}:${roles.join(',')}`;\n  }else{\n    homeItems=[...W.items];\n    homeBelts=[];\n    lastHomeKey=`${worldId}:exp`;\n  }\n}\n\ntry{myName=localStorage.getItem('el_name')||myName;myCode=localStorage.getItem('el_code')||'';myRole=localStorage.getItem('el_role')||'fire'}catch(e){}\nif(!ROLE_ORDER.includes(myRole))myRole='fire';\n$('nick').value=myName;$('code').value=myCode;\nfunction selectLobbyRole(r){\n  myRole=ROLE_ORDER.includes(r)?r:'fire';\n  try{localStorage.setItem('el_role',myRole)}catch(e){}\n  document.querySelectorAll('.role-card').forEach(el=>el.classList.toggle('on',el.dataset.role===myRole));\n}\nselectLobbyRole(myRole);\ndocument.querySelectorAll('.role-card').forEach(el=>el.onclick=()=>selectLobbyRole(el.dataset.role));\n$('rnd').onclick=()=>{$('code').value=String(1000+Math.random()*9000|0)};\n\n/* ---------- колайдери ---------- */\nfunction solid(x,z,w,d,top){if(CS)CS.push({x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2,top})}\nfunction block(B,x,z,w,h,d,col,y=0,mt=4){B.box(x,y+h/2,z,w,h,d,col,mt);solid(x,z,w,d,y+h)}\nconst CELL=24,NOCOL=[],gk=(i,j)=>(i+512)*1024+(j+512);\nfunction gridRebuild(){\n  grid.clear();\n  for(const list of colSets.values())for(const c of list){\n    const a=Math.floor((c.x0-.6)/CELL),b=Math.floor((c.x1+.6)/CELL),e=Math.floor((c.z0-.6)/CELL),f=Math.floor((c.z1+.6)/CELL);\n    for(let i=a;i<=b;i++)for(let j=e;j<=f;j++){const k=gk(i,j);let l=grid.get(k);if(!l)grid.set(k,l=[]);l.push(c)}\n  }\n}\nconst colAt=(x,z)=>grid.get(gk(Math.floor(x/CELL),Math.floor(z/CELL)))||NOCOL;\n\n/* ---------- побудова 3D-світу (Світ I & Світ II) ---------- */\nconst rng=s=>()=>(s=s*16807%2147483647)/2147483647;\n\nfunction palm(B,x,z,h,R,isJade){\n  B.push();B.t(x,0,z);B.ry(R()*6.283);\n  if(isJade){\n    // Бамбукове дерево\n    for(let s=0;s<6;s++){B.cyl(0,s*h/6+h/12,0,.55,.8*h/6+0.3,s%2?'#44a846':'#62c95d',7,0);B.cyl(0,(s+1)*h/6,0,.64,.2,'#d4e89c',7,0)}\n    for(let l=0;l<5;l++){B.push();B.t(0,h,0);B.ry(l*1.25);B.rz(-.4);B.box(1.9,0,0,3.8,.22,1.1,'#39bd68');B.pop()}\n  }else{\n    let px=0;for(let s=0;s<5;s++){B.box(px,h/10+s*h/5,0,1.0,h/5+.22,1.0,s%2?'#8c5829':'#754820');px+=s*.14}\n    for(let l=0;l<6;l++){B.push();B.t(px,h,0);B.ry(l*1.047);B.rz(-.35);B.box(2.7,0,0,5.4,.28,1.65,l%2?'#2d9e32':'#45c440');B.pop()}\n    B.box(px,h-.7,.6,.95,.95,.95,'#5b3716');\n  }\n  B.pop();solid(x,z,1.3,1.3,h);\n}\n\nfunction house(B,x,z,w,h,d,wall,roof,isPagoda=false){\n  block(B,x,z,w,h,d,wall,0,4);\n  if(isPagoda){\n    B.box(x,h+.7,z,w+4.2,.9,d+4.2,roof,4);\n    B.box(x,h+3.2,z,w*.72,4.2,d*.72,wall,4);\n    B.box(x,h+5.5,z,w*.72+3.6,.9,d*.72+3.6,roof,4);\n    B.cyl(x,h+7.5,z,1.2,3,'#ffd24c',8,2,0);\n  }else{\n    for(let k=0;k<5;k++)B.box(x,h+.5+k,z,w+2.2-k*w/5,1,d+1.8,roof);\n  }\n  B.box(x,2.2,z+d/2+.12,2.6,4.4,.35,'#4a2b12');\n  B.box(x-w/2+2.3,h*.6,z+d/2+.12,2,2,.3,'#ffe58a',2);\n  B.box(x+w/2-2.3,h*.6,z+d/2+.12,2,2,.3,'#ffe58a',2);\n}\n\nfunction drawDropper(B,d,isW2){\n  const x=d.x, z=d.z, el=d.el||'fire', R=ROLES[el]||ROLES.fire;\n  const baseCol=isW2?'#1c3f3d':(el==='darkness'?'#24193d':el==='wind'?'#153d38':el==='thunder'?'#22334d':'#3e2c2a');\n  const glow=R.color;\n  block(B,x,z,4.2,5.6,4.2,baseCol,0,4);\n  B.box(x,5.9,z+(z>26?-2.4:2.4),2.4,.9,5.4,'#383e47',4);\n  if(d.cannon){\n    B.box(x,6.6,z,3.6,1.6,3.6,baseCol,4);\n    B.push();B.t(x,7.6,z);B.rx(z>26?-1.25:1.25);\n    B.cyl(0,2.2,0,1.15,5.2,'#202a3b',12,4);\n    B.cyl(0,4.7,0,1.4,.7,glow,12,2);\n    B.pop();\n  }else if(el==='fire'){\n    B.cyl(x,7.8,z-0.8,2.1,4.2,d.col,10,4,1.6);\n    B.cyl(x,10.2,z-0.8,1.5,1.2,'#ffd24c',10,2,0.5);\n  }else if(el==='darkness'){\n    B.cyl(x,7.8,z-0.8,1.8,4.6,'#1a102e',8,4,0.8);\n    B.box(x,10.6,z-0.8,2.0,2.0,2.0,'#ff4f9a',2);\n  }else if(el==='wind'){\n    B.cyl(x,7.5,z-0.8,1.5,4.2,'#0f4d43',10,4);\n    B.cyl(x,9.6,z-0.8,2.6,.45,'#38f5b0',10,2);\n    B.cyl(x,10.9,z-0.8,1.2,1.4,'#d4fff0',8,2,0.2);\n  }else{\n    B.cyl(x,7.5,z-0.8,1.4,4.4,'#2b384d',10,4);\n    for(const y of [6.5,7.8,9.1])B.cyl(x,y,z-0.8,2.1,.45,glow,12,2);\n    B.cyl(x,10.4,z-0.8,1.2,1.6,'#e8f8ff',10,2,0.2);\n  }\n}\n\nfunction drawArch(B,u,role){\n  const Z=u.z||26, col=role==='darkness'?'#2d1b4a':role==='wind'?'#154a42':role==='thunder'?'#263b4f':'#4b2e26';\n  block(B,u.x,Z+3.2,1.6,6.4,1.4,col,0,4);\n  block(B,u.x,Z-3.2,1.6,6.4,1.4,col,0,4);\n  B.box(u.x,6.6,Z,2.0,1.4,8.0,'#373e48',4);\n  B.box(u.x,5.7,Z,1.2,.45,5.2,u.col,2);\n  B.box(u.x,7.8,Z,1.2,1.2,1.2,u.col,2);\n}\n\nfunction drawBelt(B,startX,endX,z,col,chestX,chestZ,accent){\n  const len=Math.abs(endX-startX)+6;\n  const mid=(startX+endX)/2;\n  block(B,mid,z,len,1.3,5.2,'#262b33',0,4);\n  B.box(mid,1.36,z,len-0.8,.12,4.1,accent,5);\n  for(const s of [-2.4,2.4])B.box(mid,1.6,z+s,len,.45,.35,col,2);\n  block(B,chestX,z,7.2,5.4,6.6,col,0,4);\n  B.box(chestX,5.9,z,7.8,1.1,7.2,'#30231b',4);\n  B.box(chestX,3.6,z-3.35,2.2,2.2,.3,'#ffe46b',2);\n}\n\nfunction buildHomeMesh(B,I){\n  const W=WDATA(), isW2=worldId===2;\n  B.cyl(0,-3.5,0,I.r,6.4,I.sand,48,0);\n  B.cyl(0,-2.8,0,I.r-6,5.8,I.grass||'#3a9b47',48,1);\n  if(isW2){\n    // Світ II: Табір Експедиції (без конвеєрів — вівтарі, руни, пагода!)\n    B.cyl(0,0.12,-10,22,0.28,'#1b5c50',28,4);\n    B.cyl(0,0.24,-10,16,0.22,'#38f5b0',28,2);\n    B.box(0,0.1,-38,14,0.24,42,'#8fd4c0',4);\n    for(let i=0;i<6;i++){\n      const a=i/6*6.283;\n      const px=Math.cos(a)*28, pz=Math.sin(a)*28-6;\n      B.cyl(px,3.2,pz,1.5,6.4,'#194740',8,4);\n      B.box(px,7.2,pz,1.2,1.6,1.2,i%2?'#38f5b0':'#ffe169',2);\n    }\n  }else{\n    // Світ I: Динамічні крила (1 у соло, 2 у коопі!)\n    const roles=(meta.activeRoles&&meta.activeRoles.length)?meta.activeRoles:[myRole];\n    const rL=ROLES[roles[0]]||ROLES.fire;\n    B.box(-34,0.08,16,44,0.22,42,'#2f2b36',1);\n    B.box(-34,0.12,35,42,0.26,2.5,rL.color,2);\n    if(roles.length>=2){\n      const rR=ROLES[roles[1]]||ROLES.thunder;\n      B.box(34,0.08,16,44,0.22,42,'#263042',1);\n      B.box(34,0.12,35,42,0.26,2.5,rR.color,2);\n    }else{\n      // Соло: затишна тренувальна зона на правій половині замість порожнього крила\n      B.cyl(30,0.12,18,12,0.26,'#3f4b52',20,4);\n      B.box(30,3.2,18,1.8,6.2,1.8,'#8c6239',4);\n      B.box(30,4.5,18,5.2,0.9,0.9,'#8c6239',4);\n    }\n    B.box(0,0.1,-8,14,0.24,78,'#6c7685',4);\n  }\n  const R=rng(worldId*97+7);\n  for(const a of [.3,.72,1.15,2.05,2.52,2.95,3.62,5.15,5.68]){\n    palm(B,Math.cos(a)*(I.r-4.5),Math.sin(a)*(I.r-4.5),9.5+R()*4,R,isW2);\n  }\n  const items=ACTIVE_ITEMS();\n  for(const it of items){\n    if(it.isl!==undefined||!OWNED.has(it.id))continue;\n    if(dropIn&&dropIn.id===it.id)continue;\n    drawHomeItem(B,it,isW2);\n  }\n}\n\nfunction drawHomeItem(B,it,isW2){\n  const R=ROLES[it.side]||ROLES.fire;\n  if(it.kind==='belt_-1'){\n    drawBelt(B,-50,-11,26,R.color,-7,26,R.accent);\n    drawDropper(B,it.d,isW2);\n  }else if(it.kind==='belt_1'){\n    drawBelt(B,50,11,26,R.color,7,26,R.accent);\n    drawDropper(B,it.d,isW2);\n  }else if(it.kind==='dropper'){\n    drawDropper(B,it.d,isW2);\n  }else if(it.kind==='arch'){\n    drawArch(B,it.u,it.side);\n  }else if(it.kind==='auto_-1'||it.kind==='auto_1'){\n    const x=it.wing===-1?-11:11;\n    block(B,x,10,3.2,4.2,3.2,'#cbd5e1',0,4);\n    B.box(x,7.6,10,.55,6.5,.55,'#374151',4);\n    B.box(x,11.2,10,2.2,2.2,2.2,R.color,2);\n  }else if(it.kind==='shrine'){\n    const sx=it.wing===-1?-20:20;\n    block(B,sx,-24,6,2.2,6,'#202b40',0,4);\n    B.cyl(sx,4.2,-24,1.8,4.2,'#263b5c',10,4);\n    B.cyl(sx,8.2,-24,1.7,4.2,R.color,8,2,0);\n  }else if(it.kind==='synergy'){\n    block(B,0,14,10,2.2,10,'#26303d',0,4);\n    B.cyl(0,7,14,1.2,10,'#cbd5e1',10,4);\n    B.cyl(0,10.5,14,4.2,0.85,'#ff6a1a',14,2);\n    B.cyl(0,12.5,14,4.2,0.85,'#3bb8ff',14,2);\n    B.cyl(0,14.5,14,2.0,3.0,'#ffe46b',10,2,0.4);\n  }else if(it.kind==='walls'){\n    for(let a=0;a<6.283;a+=.11){\n      if(Math.abs(a-4.712)<.24)continue;\n      const x=Math.cos(a)*61.5,z=Math.sin(a)*61.5,h=4.0+((a*40|0)%3)*.5;\n      B.cyl(x,h/2,z,.85,h,'#424f63',6,4);\n      B.cyl(x,h+.7,z,.85,1.4,x<0?'#ff7a22':'#3bb8ff',6,2,0);\n      solid(x,z,2.2,2.2,h+2);\n    }\n  }else if(it.kind==='sword'){\n    block(B,-16,-6,8,1.2,3.5,'#4b5563',0,4);\n    B.box(-19.5,3.2,-6,.6,6.4,.6,'#4b2e19');B.box(-12.5,3.2,-6,.6,6.4,.6,'#4b2e19');B.box(-16,6.2,-6,7.6,.6,.6,'#4b2e19');\n    B.box(-17.8,3.6,-6,.35,3.8,.18,'#ff6a1a',2);B.box(-16,3.8,-6,.38,4.2,.18,'#9b5cff',2);B.box(-14.2,3.6,-6,.35,3.8,.18,'#2ce5b5',2);\n  }else if(it.kind==='tavern'){\n    house(B,-30,-10,14,7.5,11,'#d9a45b','#a3261d',false);\n  }else if(it.kind==='ship'){\n    B.box(0,-.15,-74,16,.8,28,isW2?'#6c5840':'#a9743d',4);\n    for(let z=-62;z>-88;z-=7)for(const x of[-7.8,0,7.8])B.cyl(x,-1.2,z,.55,5,'#5e381a',8);\n  }else if(it.kind==='tower'){\n    for(let k=0;k<6;k++)B.cyl(30,2.5+k*4.5,-10,4.5-k*.35,4.5,k%2?'#d6352b':'#f7f3ea',12,4,4.1-k*.35);\n    solid(30,-10,8,8,28);\n    B.cyl(30,30,-10,3.4,4,'#fff27a',10,2);B.cyl(30,34,-10,4.2,4,'#1f3a6d',10,0,0);\n  }else if(it.kind==='fort'){\n    for(const [x,z,c] of[[-36,-32,'#ff6a1a'],[36,-32,'#3bb8ff'],[-42,2,'#9b5cff'],[42,2,'#2ce5b5']]){\n      B.cyl(x,7.5,z,4.2,15,'#7f8c9a',10,4);solid(x,z,7.5,7.5,15);\n      B.cyl(x,15.8,z,5.2,1.6,'#525e6b',10,4);\n      B.cyl(x,20.2,z,5.2,7.2,c,10,0,0);\n    }\n  }else if(it.kind==='rune'){\n    B.cyl(it.btn[0],2.6,it.btn[1],1.4,5.2,'#194740',6,4);\n    B.box(it.btn[0],6.2,it.btn[1],1.8,2.2,1.8,'#38f5b0',2);\n  }else if(it.kind==='altar'){\n    house(B,0,-20,16,8,12,'#174a44','#ffe169',true);\n    B.cyl(0,17,-20,2.2,4.5,'#ff52d9',10,2,0);\n  }\n}\n\nfunction buildNeutralMesh(B,I){\n  const R=rng(200+worldId*100+I.idx*37);\n  B.cyl(I.x,-3.5,I.z,I.r,6.4,I.sand,40);\n  B.cyl(I.x,-2.8,I.z,I.r-6,5.8,I.grass||'#557744',40,1);\n  const ring=(n,rad,fn)=>{for(let q=0;q<n;q++){const a=2.7+q/n*4.1,d=I.r-rad-R()*5;fn(I.x+Math.cos(a)*d,I.z+Math.sin(a)*d,q)}};\n  const p=I.prop||'';\n\n  if(p==='bandit'){\n    for(const [dx,dz] of[[-16,-16],[16,-16]])house(B,I.x+dx,I.z+dz,9,5.5,8,'#a37c4d','#4d5b2a');\n    for(const [dx,dz] of[[6,4],[-10,10]])block(B,I.x+dx,I.z+dz,3,3,3,'#8e6539');\n  }else if(p==='crab'){\n    ring(8,8,(x,z)=>{const h=7+R()*11;B.push();B.t(x,0,z);B.ry(R()*3);B.box(0,h/2,0,7,h,6,'#6e5f56',4);B.pop();solid(x,z,6,6,h)});\n    block(B,I.x,I.z-28,14,3,9,'#4b3d52',0,4);\n    B.box(I.x,7.5,I.z-31,8,10,2.4,'#a32028',4);\n  }else if(p==='palm'){\n    for(let q=0;q<10;q++){const a=2.75+R()*3.95;palm(B,I.x+Math.cos(a)*(I.r-6-R()*8),I.z+Math.sin(a)*(I.r-6-R()*8),10+R()*4,R,false)}\n    house(B,I.x+18,I.z-20,10,6,8,'#e0b070','#d9531e');\n  }else if(p==='ice'){\n    ring(10,8,(x,z,q)=>{const h=8+R()*8;B.cyl(x,h/2,z,2.4,h,q%2?'#8fdcff':'#c6f0ff',5,2,0);solid(x,z,2.5,2.5,h)});\n  }else if(p==='ash'){\n    B.cyl(I.x,12,I.z-30,15,24,'#423537',12,4,5);B.cyl(I.x,24.4,I.z-30,4.8,1.2,'#ff6a10',12,2);\n    ring(6,8,(x,z)=>{B.box(x,3.5,z,2.8,7,2.8,'#2c2224',4);solid(x,z,2.8,2.8,7)});\n  }else if(p==='temple'){\n    ring(6,10,(x,z)=>{block(B,x,z,4,13,4,'#60706c',0,4);B.box(x,8,z+2.2,1.2,4,.3,'#4ff3ff',2)});\n    for(const s of[-1,1])block(B,I.x+s*14,I.z-28,4,18,4,'#4c5c58',0,4);\n    B.box(I.x,19,I.z-28,32,3,5,'#4c5c58',4);B.box(I.x,19,I.z-25,8,1.8,.5,'#4ff3ff',2);\n  }else if(p==='lighthouse'){\n    for(let k=0;k<5;k++)B.cyl(I.x,2.5+k*4.5,I.z-26,4.5-k*.38,4.5,k%2?'#4f6e6e':'#dce8e6',10,4,4.1-k*.38);\n    B.cyl(I.x,25,I.z-26,3.2,3.4,'#35d0ff',10,2);\n  }else if(p==='storm'){\n    ring(8,9,(x,z)=>{block(B,x,z,3,15,3,'#2d2a4d',0,4);B.cyl(x,17,z,1.7,3.8,'#ffe954',6,2,0)});\n    B.cyl(I.x,13,I.z-30,4.5,22,'#1c1836',8,4);B.box(I.x,26,I.z-30,3.8,3.8,3.8,'#48c8ff',2);\n  }else if(p==='abyss'){\n    ring(10,8,(x,z,q)=>{const h=9+R()*11;B.cyl(x,h/2,z,2,h,q%2?'#f05cff':'#9b5cff',5,2,0);solid(x,z,2.4,2.4,h)});\n    for(const s of[-1,1])block(B,I.x+s*18,I.z-38,5,24,5,'#24193d',0,4);\n    B.box(I.x,25,I.z-38,42,4,6,'#24193d',4);B.box(I.x,25,I.z-34.8,8,2.6,.5,'#ff4f9a',2);\n  }else if(p==='lotus'){\n    for(let q=0;q<8;q++){const a=R()*6.283,d=14+R()*18;B.cyl(I.x+Math.cos(a)*d,.15,I.z+Math.sin(a)*d,2.8,.3,'#2ea86a',8);B.cyl(I.x+Math.cos(a)*d,.9,I.z+Math.sin(a)*d,1.2,1.2,'#ff8ad4',6,2,0)}\n    house(B,I.x,I.z-22,12,6.5,9,'#e8f5ee','#d93b52',true);\n  }else if(p==='tiger'){\n    ring(8,9,(x,z)=>{B.cyl(x,4.5,z,2.8,9,'#185c4a',6,4,1);B.box(x,9.5,z,1.6,1.8,1.6,'#38f5b0',2);solid(x,z,2.8,2.8,9)});\n    for(const s of[-1,1])block(B,I.x+s*14,I.z-30,3.8,17,3.8,'#b8292f',0,4);\n    B.box(I.x,18,I.z-30,34,2.6,3.8,'#b8292f',4);\n  }else if(p==='crystal'){\n    ring(10,9,(x,z,q)=>{B.cyl(x,6,z,2.4,12,q%2?'#6cf8ff':'#38f5b0',6,2,0.4);solid(x,z,2.5,2.5,12)});\n  }else if(p==='pagoda'){\n    house(B,I.x,I.z-30,14,8.5,12,'#2d2230','#ff6a1a',true);\n    ring(6,9,(x,z)=>{B.cyl(x,4,z,1.8,8,'#261b29',8,4);B.cyl(x,9,z,1.4,2.6,'#ff6a1a',6,2,0)});\n  }else if(p==='turtle'){\n    B.cyl(I.x,4,I.z-28,11,8,'#3d549c',10,4,5.5);B.cyl(I.x,11,I.z-28,4.2,5.5,'#ffe169',10,2);\n  }else if(p==='dragon'){\n    for(const s of[-1,1]){block(B,I.x+s*20,I.z-38,5,26,5,'#143d39',0,4);B.cyl(I.x+s*20,28,I.z-38,2.8,4,'#ffe169',8,2,0)}\n    B.box(I.x,26,I.z-38,44,4,6,'#b8292f',4);B.box(I.x,28,I.z-38,9,3,3,'#ff52d9',2);\n    ring(10,9,(x,z,q)=>{B.cyl(x,5,z,2,10,q%2?'#38f5b0':'#ff52d9',6,2,0);solid(x,z,2.4,2.4,10)});\n  }\n\n  // Прапор захоплення + індикатор правила острова\n  if(I.cap){\n    const mine=CAP.has(I.idx);\n    B.cyl(I.x,.16,I.z-8,4.4,.32,'#9aa3ad',16,4);\n    block(B,I.x,I.z-8,.9,20,.9,'#4a2b12');\n    B.box(I.x+4,16.5,I.z-8,7,4.5,.3,mine?'#35d066':'#1b1b20',0);\n    B.box(I.x+4,16.5,I.z-8,mine?7.1:2.6,mine?1.4:2.6,.4,mine?'#ffe066':I.accent,2);\n  }\n}\n\nfunction buildClouds(){\n  const B=SB,R=rng(999+worldId*41);B.reset();\n  const c1=worldId===2?'#e8fff5':'#ffffff', c2=worldId===2?'#c7f2e3':'#e8f4ff';\n  for(let k=0;k<36;k++){\n    const x=(R()-.4)*1600,z=(R()-.7)*1250,y=84+R()*46,w=26+R()*44;\n    B.box(x,y,z,w,6.5,w*.55,c1,3);\n    B.box(x+w*.18,y+5.2,z,w*.58,6,w*.38,c2,3);\n  }\n  cloudM.set(B,0,0,1e9);\n}\n\nconst islUniformData=new Float32Array(40);\nfunction rebuildWorld(){\n  syncHomeLayout();\n  const W=WDATA();\n  islandMeshes=[];colSets.clear();\n  for(let i=0;i<W.islands.length;i++){\n    const I=W.islands[i];\n    const m=new Mesh();\n    SB.reset();CS=[];colSets.set('i'+i,CS);\n    if(i===0)buildHomeMesh(SB,I);\n    else buildNeutralMesh(SB,I);\n    m.set(SB,I.x,I.z,I.r+44);\n    islandMeshes.push(m);\n    if(i<10){islUniformData[i*4]=I.x;islUniformData[i*4+1]=I.z;islUniformData[i*4+2]=I.r;islUniformData[i*4+3]=0}\n  }\n  for(let i=W.islands.length;i<10;i++)islUniformData[i*4+2]=0;\n  buildClouds();\n  gridRebuild();\n  meshDirty=false;\n  mapDirty=true;\n  setT($('worldMeta'),`${W.name}${W.mode==='expedition'?' · Експедиція':''}${rebirth>0?' · x'+Math.pow(1.9,rebirth).toFixed(1):''}`);\n}\n\n/* ---------- оновлені 3D-моделі: 4 повні стихійні обладунки + унікальні силуети ворогів/босів ---------- */\nfunction drawEnemyModel(B,L,walk,amp,arm,breath){\n  const arch=L.arch||'';\n  if(arch==='crab'||arch==='crab_boss'){\n    const big=arch==='crab_boss';\n    B.box(0,2.2,0,big?4.4:3.2,big?2.0:1.4,big?3.6:2.6,L.shell||L.shirt,4);\n    B.box(0,3.2,0,big?3.6:2.4,big?.9:.5,big?2.8:2.0,L.aura||'#ff6b4a',2);\n    for(const s of[-1,1]){\n      for(let j=0;j<3;j++){\n        B.push();B.t(s*(big?2.3:1.7),1.4,(j-1)*(big?1.1:.8));B.rz(s*(0.7+Math.sin(walk+j)*amp*0.25));\n        B.box(0,-0.8,0,0.45,1.8,0.45,L.shirt,4);B.pop();\n      }\n      // Великі клешні\n      B.push();B.t(s*(big?2.6:1.9),2.6,big?1.6:1.1);B.rx(arm*0.7);\n      B.box(0,0,1.0,big?1.3:.7,big?1.0:.6,big?2.0:1.2,L.shell||'#ff5d1a',4);\n      B.box(s*0.3,0,2.0,big?0.8:.4,big?0.9:.5,big?1.0:.6,L.aura||'#ffd24c',2);\n      B.pop();\n    }\n    B.box(-0.9,3.9,1.4,0.45,0.45,0.4,'#fff',2);B.box(0.9,3.9,1.4,0.45,0.45,0.4,'#fff',2);\n    if(big&&L.hat)B.box(0,4.6,0,3.4,0.7,2.4,L.hat,4);\n    return;\n  }\n  if(arch==='pylon'){\n    B.cyl(0,2.5,0,1.2,5.0,'#1e1b4b',8,4,0.7);\n    B.cyl(0,5.5,0,1.8,0.6,L.aura||'#ffe954',8,2);\n    B.push();B.t(0,7.2+Math.sin(breath*3)*0.4,0);B.ry(breath*2);\n    B.box(0,0,0,1.4,1.4,1.4,'#48c8ff',2);B.pop();\n    return;\n  }\n  if(arch==='orb'){\n    B.push();B.t(0,2.8+Math.sin(breath*3)*0.5,0);B.ry(breath);\n    B.box(0,0,0,2.2,2.2,2.2,L.shirt,4);\n    B.box(0,0,0,1.3,2.8,1.3,L.aura||'#2de0ff',2);\n    B.pop();\n    return;\n  }\n  if(arch==='leviathan_boss'){\n    // Гіга-Бос II: Небесний Левіафан (зміїно-драконячий силует!)\n    B.cyl(0,4.2,0,2.6,6.8,L.skin,10,4,1.5);\n    B.box(0,7.8,1.2,3.4,2.8,3.8,L.shirt,4);\n    B.box(0,8.2,3.2,1.6,1.2,1.2,L.aura||'#ffe169',2);\n    for(const s of[-1,1]){\n      B.push();B.t(s*2.8,5.8,0);B.rz(s*(0.55+Math.sin(breath*2)*0.2));\n      B.box(s*1.6,0,0,3.8,0.4,2.6,L.cape||'#ff52d9',2);B.pop();\n    }\n    for(let j=0;j<5;j++){\n      B.push();B.t(Math.sin(breath*2.5+j*0.8)*1.1,2.5-j*0.15,-2.2-j*1.6);\n      const w=2.2-j*0.3;B.box(0,0,0,w,w,1.8,j%2?'#38f5b0':'#ffe169',j%2?2:0);B.pop();\n    }\n    return;\n  }\n  // Усі гуманоїдні вороги і боси (із кастомними щитами/мечами/аурами)\n  drawBody(B,L,walk,amp,arm,breath);\n  if(L.shield){\n    B.push();B.t(1.6,3.1,0.9);B.box(0,0,0,1.6,2.8,0.35,L.shield,4);B.box(0,0,0.2,0.7,1.4,0.12,'#ffe46b',2);B.pop();\n  }\n  if(L.spear){\n    B.push();B.t(-1.6,3.4,1.2);B.rx(arm*0.5);B.box(0,0,0,0.26,0.26,5.2,'#4b2e19',4);B.box(0,0,2.8,0.55,0.55,1.2,L.spear,2);B.pop();\n  }\n}\n\nfunction drawBody(B,L,walk,amp,arm,breath=0){\n  const sw=Math.sin(walk)*amp;\n  const by=Math.sin(breath)*0.08;\n  const ar=L.armorTier||0, role=L.armorRole||'fire';\n  const aCol=L.armor||'#6b7280', aTrim=L.armorTrim||'#ff6a1a', aBase=L.armorBase||'#2b1414';\n\n  // Ноги + поножі + чоботи\n  for(const s of[-1,1]){\n    B.push();B.t(s*.5,2,0);B.rx(sw*s);\n    B.box(0,-.8,0,.95,1.6,1,ar>0?aBase:L.pants,4);\n    if(ar>0){\n      B.box(0,-.75,.06,1.08,1.45,1.12,aBase,4);\n      B.box(0,-.25,.58,.68,.55,.22,aCol,2);\n      B.box(0,-1.78,.14,1.16,.48,1.42,aCol,4);\n      B.box(0,-1.6,.82,.72,.22,.22,aTrim,2);\n    }else{\n      B.box(0,-1.8,.12,1,.4,1.25,'#231710',4);\n    }\n    B.pop();\n  }\n\n  // Торс\n  B.box(0,3+by,0,2.05,2.0,1.05,ar>0?aBase:L.shirt,4);\n  B.box(0,2.12+by,0,2.1,.34,1.1,ar>0?aBase:'#4a2f16',4);\n  B.box(0,2.12+by,.58,.52,.42,.12,ar>0?aTrim:'#f2c11d',2);\n\n  // Повні стихійні обладунки (4 УНІКАЛЬНІ силуети!)\n  if(ar>0){\n    B.box(0,3.15+by,0,2.34,1.65,1.34,aCol,4);\n    B.box(0,3.88+by,0,2.1,.34,1.38,aTrim,2);\n    if(role==='fire'){\n      B.push();B.t(0,3.25+by,.72);B.rz(.785);B.box(0,0,0,.62,.62,.2,aTrim,2);B.pop();\n      if(ar>=2)for(const s of[-1,1]){B.push();B.t(s*1.1,4.0+by,-.8);B.rz(s*-.42);B.box(0,1.0,0,.36,2.1,.22,aTrim,2);B.pop()}\n    }else if(role==='thunder'){\n      B.box(0,3.25+by,.72,.68,.68,.2,aTrim,2);\n      if(ar>=2)for(const s of[-1,1]){B.push();B.t(s*1.25,4.3+by+Math.sin(breath*2+s)*.2,-.85);B.box(0,0,0,.3,1.5,.3,aBase,4);B.box(0,.85,0,.44,.44,.44,aTrim,2);B.pop()}\n    }else if(role==='darkness'){\n      // Темрява: шипи Безодні + ромб-серце\n      B.push();B.t(0,3.25+by,.75);B.rz(.785);B.box(0,0,0,.55,.55,.22,'#ff4f9a',2);B.pop();\n      if(ar>=2)for(const s of[-1,1]){B.push();B.t(s*1.3,4.2+by,-.7);B.rz(s*-.65);B.box(0,1.2,0,.32,2.4,.28,'#ff4f9a',2);B.pop()}\n    }else{\n      // Вітер: парні легкі крила-стрічки за спиною\n      B.box(0,3.25+by,.72,.58,.58,.18,'#d4fff0',2);\n      for(const s of[-1,1]){B.push();B.t(s*1.2,3.9+by,-.78);B.ry(s*.45);B.rz(s*-.35);B.box(s*.8,0,0,1.8,0.65,0.16,aTrim,2);B.pop()}\n    }\n    for(const s of[-1,1]){\n      B.push();B.t(s*.88,2.08+by,.12);B.rz(s*.22);\n      B.box(0,-.38,0,.85,.88,1.18,aCol,4);\n      B.box(0,-.75,.04,.88,.14,1.22,aTrim,2);\n      B.pop();\n    }\n  }\n\n  if(L.cape){\n    B.push();B.t(0,3.85+by,-.58);B.rx(0.18+Math.sin(walk)*amp*0.35);\n    B.box(0,-1.45,0,ar>0?2.3:2.1,ar>0?3.2:2.9,.22,L.cape,ar>=2?2:0);B.pop();\n  }\n\n  // Руки + наплічники\n  for(const s of[-1,1]){\n    B.push();B.t(s*1.48,3.8+by,0);B.rx(s<0?arm:-sw);\n    B.box(0,-.35,0,.94,.95,1.02,ar>0?aBase:L.shirt,4);\n    if(ar>0){\n      B.box(s*.18,.28,0,1.42,.72,1.42,aCol,4);\n      B.box(s*.45,.56,0,1.05,.24,1.22,aTrim,2);\n      B.box(0,-1.35,0,1.06,1.12,1.08,aCol,4);\n      B.box(0,-1.72,.08,1.12,.38,1.14,aBase,4);\n    }else B.box(0,-1.35,0,.88,1.1,.95,L.skin);\n    if(s<0&&L.club){B.box(0,-2,1.9,.5,.5,3.4,'#6b4220',4);B.box(0,-2,3.7,1.4,1.4,1.8,L.glow?'#4ff3ff':'#4a2b12',L.glow?2:4)}\n    if(s<0&&L.sword){\n      B.box(0,-2,.78,.32,.32,.85,'#40210a');\n      B.box(0,-2,1.28,1.15,.36,.24,'#f2c11d',2);\n      B.box(0,-1.95,3.25,.24,.62,4.1,L.sword,2);\n    }\n    B.pop();\n  }\n\n  // Голова / Повний шолом\n  if(ar>0){\n    B.box(0,4.72+by,0,1.58,1.5,1.56,aCol,4);\n    B.box(0,4.78+by,.76,1.24,.46,.16,'#090d14',0);\n    B.box(0,4.78+by,.84,1.08,.18,.1,aTrim,2);\n    if(role==='fire'){\n      B.box(0,5.6+by,0,.38,.55,1.72,aTrim,2);\n      for(const s of[-1,1]){B.push();B.t(s*.82,5.38+by,.12);B.rz(s*-.45);B.box(0,.52,0,.28,1.0,.32,aTrim,2);B.pop()}\n    }else if(role==='thunder'){\n      B.box(0,5.6+by,.5,.42,.68,.2,aTrim,2);\n      for(const s of[-1,1]){B.push();B.t(s*.95,5.15+by,-.12);B.rz(s*-.3);B.box(0,.42,-.2,.18,.95,.95,aTrim,2);B.pop()}\n    }else if(role==='darkness'){\n      // Корона тіней\n      for(let i=-1;i<=1;i++)B.box(i*.52,5.75+by,0,.28,i===0?1.1:.72,.28,'#ff4f9a',2);\n    }else{\n      // Легкий крилатий шолом Вітру\n      B.box(0,5.58+by,-.2,.32,.48,1.9,'#d4fff0',2);\n      for(const s of[-1,1])B.box(s*.95,5.25+by,-.2,.18,.6,1.1,'#38f5b0',2);\n    }\n  }else{\n    B.box(0,4.68+by,0,1.38,1.32,1.32,L.skin);\n    B.box(-.3,4.9+by,.68,.24,.32,.08,'#141414');\n    B.box(.3,4.9+by,.68,.24,.32,.08,'#141414');\n    if(L.hat){B.box(0,5.58+by,0,2.8,.52,1.65,L.hat,4);B.box(0,6.1+by,0,1.65,.72,1.35,L.hat,4)}\n    else if(L.band)B.box(0,5.48+by,0,1.48,.44,1.42,L.band,2);\n  }\n\n  if(L.tent)for(let k=0;k<4;k++){\n    B.push();B.t((k-1.5)*.78,3.4+by,-.52);\n    for(let j=0;j<4;j++){\n      B.rx(.42-j*.1+Math.sin(T*2.5+k+j*.8)*.24);\n      const w=.88-j*.14;B.box(0,0,-.55,w,w,1.1,j%2?L.aura||'#d65cff':'#4a1475',j%2?2:0);B.t(0,0,-1.0);\n    }\n    B.pop();\n  }\n}\n\nfunction getHeroLook(role){\n  const R=ROLES[role]||ROLES.fire;\n  let swordCol;\n  if(OWNED.has(WDATA().prefix+'sword')){\n    swordCol=R.color;\n    if(RELICS_ON.has('dragon_crown'))swordCol='#ff52d9';\n    else if(RELICS_ON.has('abyss_blade'))swordCol='#f05cff';\n    else if(RELICS_ON.has('tide_sword'))swordCol='#35d0ff';\n    else if(RELICS_ON.has('ice_blade'))swordCol='#6df0ff';\n  }\n  let armorTier=0;\n  if(RELICS_ON.has('obs_armor'))armorTier=3;\n  else if(RELICS_ON.has('jade_armor')||RELICS_ON.has('rune_armor'))armorTier=2;\n  else if(RELICS_ON.has('crab_armor')||RELICS_ON.has('coco_forge'))armorTier=1;\n\n  const pal={\n    fire:     {col:'#9e2318',base:'#261110',trim:'#ff962a'},\n    thunder:  {col:'#28559e',base:'#111c33',trim:'#48c8ff'},\n    darkness: {col:'#421a70',base:'#11091f',trim:'#ff4f9a'},\n    wind:     {col:'#156b5e',base:'#092622',trim:'#38f5b0'}\n  }[role]||{col:'#9e2318',base:'#261110',trim:'#ff962a'};\n\n  return {\n    skin:'#f1c27d', shirt:R.color, pants:'#1e293b', band:R.accent, cape:R.color,\n    sword:swordCol,\n    armor:armorTier>0?pal.col:null,\n    armorBase:armorTier>0?pal.base:null,\n    armorTrim:armorTier>0?pal.trim:null,\n    armorTier, armorRole:role\n  };\n}\n\nfunction drawShip(B,t,x,z,yaw,role,rider){\n  const R=ROLES[role]||ROLES.fire, accent=R.color;\n  B.push();B.t(x,-0.95+Math.sin(t*1.8)*.32,z);B.ry(yaw);B.rz(Math.sin(t*1.4)*.04);\n  B.box(0,1,0,7.2,3.4,16.5,'#6b3b16',4);B.box(0,1.2,9.6,5.2,3,3.2,'#6b3b16',4);\n  B.box(0,2.85,0,6.6,.4,16,'#c89254',4);\n  for(const s of[-1,1])B.box(s*3.55,3.5,0,.55,1.4,16.5,accent,2);\n  B.box(0,4.6,-6.5,7,3.4,4.2,'#8f5222',4);B.box(0,6.45,-6.5,7.5,.4,4.7,accent,2);\n  B.box(0,11.2,1.5,.75,17.5,.75,'#4a2b12');\n  const b=Math.sin(t*2.4)*.28;\n  B.box(0,13.2,2.3+b,11.6,7.8,.35,'#fff7e6');B.box(0,13.2,2.58+b,11.6,1.8,.2,accent,2);\n  B.box(0,18.4,1.6,7.8,4.2,.35,'#fff7e6');\n  B.box(0,3.6,13.4,.9,.9,4.2,'#f2c11d',2);\n  if(rider){B.push();B.t(0,3.0,-1.8);B.s(.96);drawBody(B,getHeroLook(role),0,0,0,t*2.5);B.pop()}\n  B.pop();\n}\n\n/* ---------- оптимізовані частинки (жорсткий бюджет проти лагів!) ---------- */\nfunction maxParts(){return Math.max(60,Math.round((SET.preset===1?90:SET.preset===3?220:160)*(SET.partPct/100)))}\nfunction burst(x,y,z,n,cols,sp=13,size=.6){\n  const cap=maxParts(), count=Math.max(1,Math.min(28,Math.round(n*(SET.partPct/100))));\n  for(let k=0;k<count&&parts.length<cap;k++){\n    const a=Math.random()*6.283,u=0.25+Math.random()*0.75;\n    parts.push({x,y,z,vx:Math.cos(a)*sp*u,vz:Math.sin(a)*sp*u,vy:4+Math.random()*sp*1.05,life:.38+Math.random()*.5,s:size*(.55+Math.random()*.7),c:cols[k%cols.length]});\n  }\n}\nfunction floatText(x,y,z,txt,col,ov=false){\n  if(!SET.dmgNums && !ov)return;\n  floats.push({x,y,z,txt,col,ov,t:0,id:'f'+(Math.random()*1e9|0)});\n}\nfunction addShake(amount){\n  const k=(SET.shake/100)*(SET.reducedMotion?0:1);\n  if(k>0.01){shakeMag=Math.max(shakeMag,amount*k);shakeT=Math.max(shakeT,.24)}\n}\nlet toastT=0;\nfunction toast(t,col='#fff'){const e=$('toast');e.textContent=t;e.style.color=col;e.style.opacity=1;toastT=2.6}\n\n/* ---------- WebSocket мультиплеєр ---------- */\nconst Net={ws:null,state:0,id:localStorage.getItem('el_cid')||Math.random().toString(36).slice(2,12),room:'',timer:0,want:false,first:null};\ntry{localStorage.setItem('el_cid',Net.id)}catch(e){}\nconst netSend=o=>{const w=Net.ws;if(w&&w.readyState===1)w.send(JSON.stringify(o))};\n\nfunction netOpen(code){\n  netClose();\n  Net.room=code;Net.want=true;\n  return new Promise(res=>{\n    Net.first=res;\n    setTimeout(()=>{if(Net.first===res){Net.first=null;res('timeout')}},4500);\n    netConnect();\n  });\n}\nfunction netConnect(){\n  if(!Net.want)return;\n  const proto=location.protocol==='https:'?'wss://':'ws://';\n  const url=`${proto}${location.host}/ws?id=${encodeURIComponent(Net.id)}&room=${encodeURIComponent(Net.room)}&role=${encodeURIComponent(myRole)}&name=${encodeURIComponent(myName)}`;\n  let ws;\n  try{ws=new WebSocket(url)}catch(e){return netRetry()}\n  Net.ws=ws;\n  ws.onmessage=e=>{try{onNet(JSON.parse(e.data))}catch(_){}};\n  ws.onclose=()=>{if(Net.ws!==ws)return;Net.ws=null;Net.state=0;netRetry()};\n  ws.onerror=()=>{};\n}\nfunction netRetry(){if(!Net.want)return;clearTimeout(Net.timer);Net.timer=setTimeout(netConnect,1500)}\nfunction netClose(){Net.want=false;clearTimeout(Net.timer);if(Net.ws){const w=Net.ws;Net.ws=null;w.onclose=null;try{w.close()}catch(_){}}Net.state=0}\n\nfunction applyMeta(m){\n  if(!m)return;\n  const prevWorld=worldId;\n  const prevRoles=(meta.activeRoles||[]).join(',');\n  meta=m;\n  worldId=m.worldId||1;\n  rebirth=m.rebirth||0;\n  const nextRoles=(m.activeRoles||[]).join(',');\n  const prevOwned=OWNED.size, prevCap=CAP.size;\n  OWNED=new Set(m.owned||[]);\n  CAP=new Set(m.captured||[]);\n  RELICS_ON=new Set(m.relics||[]);\n  if(prevWorld!==worldId||prevOwned!==OWNED.size||prevCap!==CAP.size||prevRoles!==nextRoles){meshDirty=true}\n  updateSkillButtons();\n}\n\nfunction onNet(m){\n  if(m.t==='w'){\n    Net.state=2;\n    myId=m.id;\n    myRole=m.role;\n    applyMeta(m.meta);\n    if(meshDirty)rebuildWorld();\n    const sp=(WDATA().homeSpawns&&WDATA().homeSpawns[myRole])||{x:-16,z:0};\n    const sh=(WDATA().shipSpawns&&WDATA().shipSpawns[myRole])||{x:-16,z:-80};\n    P.x=sp.x;P.z=sp.z;P.y=0;P.vx=0;P.vz=0;P.ship=false;P.sx=sh.x;P.sz=sh.z;P.syaw=Math.PI;\n    if(Net.first){const f=Net.first;Net.first=null;f('ok')}\n  }else if(m.t==='full'){\n    Net.want=false;\n    if(Net.first){const f=Net.first;Net.first=null;f('full')}\n  }else if(m.t==='toast'){\n    toast(m.txt,m.col||'#fff');\n  }else if(m.t==='u'){\n    if(m.w && !Array.isArray(m.w)) wallets=m.w;\n    chests=m.ch||chests;\n    serverPlayers=m.p||[];\n    serverEnemies=m.e||[];\n    serverDrops=m.d||[];\n    serverShots=m.sh||[];\n    serverBombs=m.bm||[];\n    serverRings=m.rg||[];\n    serverSpikes=m.sp||[];\n    serverBeams=m.bb||[];\n    serverZones=m.zn||[];\n    serverLines=m.ln||[];\n    serverCages=m.cg||[];\n    serverProjs=m.pr||[];\n    serverRods=m.rd||[];\n    serverRifts=m.rf||[];\n    serverTornadoes=m.tn||[];\n    serverBoomerangs=m.bm2||[];\n    serverTethers=m.th||[];\n    serverCap=m.cap||null;\n    serverGigaT=m.gigaT||0;\n    serverTre=m.tre||null;\n    if(m.meta)applyMeta(m.meta);\n    if(Array.isArray(m.ev))for(const ev of m.ev)onEvent(ev);\n    const me=serverPlayers.find(p=>p[0]===myId);\n    if(me){P.hp=me[7];}\n  }\n}\n\nfunction onEvent(ev){\n  if(ev.to && ev.to!==myId)return;\n  const rCol=r=>(ROLES[r]&&ROLES[r].color)||'#ffe066';\n  if(ev.k==='toast'){toast(ev.txt,ev.col||'#fff')}\n  else if(ev.k==='no'){toast(ev.txt,'#ff8a80');SFX.no()}\n  else if(ev.k==='buy'){\n    SFX.buy();\n    dropIn={id:ev.id,isl:ev.isl,t:0};\n    burst(ev.x,2,ev.z,24,['#35d066','#ffe066',rCol(ev.role)],16,.7);\n    addShake(0.32);\n    meshDirty=true;\n  }else if(ev.k==='collect'){\n    SFX.coin();\n    burst(ev.x,1.5,ev.z,14,['#ffe066','#fff3a0'],12,.5);\n    floatText(ev.x,6,ev.z,'+'+fmt(ev.v)+' '+(WDATA().currency||'💰'),'#ffe066');\n  }else if(ev.k==='swing'){\n    SFX.swing();\n  }else if(ev.k==='hit'){\n    SFX.hit();\n    const c=ev.ov?'#ffe45c':rCol(ev.role);\n    floatText(ev.x,ev.y,ev.z,(ev.ov?'⚛ ':'-')+fmt(ev.dmg),c,!!ev.ov);\n    burst(ev.x,ev.y-2,ev.z,ev.ov?14:5,[c,'#ffffff'],ev.ov?14:8,.4);\n  }else if(ev.k==='reaction'||ev.k==='overload'){\n    SFX.overload();\n    const col=ev.col||'#ffe45c';\n    localShocks.push({x:ev.x,z:ev.z,r:1,maxR:ev.r||14,t:0,col});\n    burst(ev.x,ev.y||3,ev.z,28,[col,'#ffffff'],20,.7);\n    floatText(ev.x,(ev.y||3)+6,ev.z,ev.name||'РЕАКЦІЯ!',col,true);\n    addShake(0.65);\n    $('ovFlash').style.opacity=0.85;setTimeout(()=>$('ovFlash').style.opacity=0,160);\n  }else if(ev.k==='parry'){\n    SFX.overload();\n    localShocks.push({x:ev.x,z:ev.z,r:1,maxR:15,t:0,col:ev.col||'#ff4f9a'});\n    burst(ev.x,ev.y||3,ev.z,24,[ev.col||'#ff4f9a','#ffffff'],18,.6);\n    floatText(ev.x,(ev.y||3)+5,ev.z,'ПАРИРУВАННЯ!',ev.col||'#ff4f9a',true);\n    addShake(0.5);\n  }else if(ev.k==='block'){\n    SFX.no();\n    burst(ev.x,ev.y||4,ev.z,14,['#ff4f9a','#cbd5e1'],12,.45);\n    floatText(ev.x,(ev.y||4)+4,ev.z,'ВІДБИТО!','#ff4f9a',true);\n  }else if(ev.k==='hurt'){\n    if(ev.role===myRole){\n      SFX.hurt();addShake(0.45);\n      $('hurt').style.opacity=.85;setTimeout(()=>$('hurt').style.opacity=0,180);\n    }\n  }else if(ev.k==='cast'){\n    if(ev.role==='fire')SFX.fire();else SFX.bolt();\n    localShocks.push({x:ev.x,z:ev.z,r:0.5,maxR:8,t:0,col:rCol(ev.role)});\n  }else if(ev.k==='bolt'){\n    localBolts.push({x:ev.x,z:ev.z,t:0.42,col:ev.col||'#ffe954',big:!!ev.big});\n    burst(ev.x,2,ev.z,ev.big?20:10,[ev.col||'#ffe954','#ffffff'],16,.5);\n    if(ev.big)addShake(0.45);\n  }else if(ev.k==='beam'){\n    localBeams.push({x:ev.x,z:ev.z,a:ev.a,len:ev.len,t:0.5,col:ev.col||'#ffd24c'});\n    addShake(0.45);\n  }else if(ev.k==='boom'){\n    burst(ev.x,ev.y||1.5,ev.z,ev.big?36:22,[ev.col||'#ff6a1a','#ffb020','#fff'],ev.big?22:15,.72);\n    localShocks.push({x:ev.x,z:ev.z,r:1,maxR:ev.r||8,t:0,col:ev.col||'#ff6a1a'});\n    if(ev.big)addShake(0.7);\n  }else if(ev.k==='shock'){\n    localShocks.push({x:ev.x,z:ev.z,r:1,maxR:ev.r||12,t:0,col:ev.col||'#ffe14a'});\n    addShake(0.48);\n  }else if(ev.k==='spike'){\n    burst(ev.x,1,ev.z,14,[ev.col||'#d65cff','#ffffff'],13,.6);\n  }else if(ev.k==='kill'){\n    SFX.coin();\n    burst(ev.x,3,ev.z,ev.boss?64:18,['#ffe066','#ff6a1a','#3bb8ff','#fff'],ev.boss?26:14,.8);\n    if(ev.boss)addShake(0.9);\n  }else if(ev.k==='giga_phase'){\n    SFX.overload();\n    localShocks.push({x:ev.x,z:ev.z,r:1,maxR:38,t:0,col:'#ff52d9'});\n    burst(ev.x,6,ev.z,70,['#ff52d9','#9b5cff','#ffe169','#ffffff'],28,.95);\n    addShake(1.1);\n    $('ovFlash').style.opacity=1;setTimeout(()=>$('ovFlash').style.opacity=0,280);\n  }else if(ev.k==='boss_phase'){\n    SFX.overload();\n    localShocks.push({x:ev.x,z:ev.z,r:1,maxR:28,t:0,col:'#ff4f4f'});\n    addShake(0.85);\n  }else if(ev.k==='capture'){\n    SFX.buy();\n    for(let k=0;k<4;k++)burst(ev.x+(Math.random()-.5)*36,14,ev.z+(Math.random()-.5)*36,20,['#ffe066','#35d066','#ff6a1a','#3bb8ff'],20,.85);\n    meshDirty=true;\n  }else if(ev.k==='tre_claim'){\n    SFX.treasure();\n    burst(ev.x,2,ev.z,36,['#6df0ff','#ffe066','#fff'],20,.7);\n  }else if(ev.k==='rebirth'){\n    SFX.buy();addShake(1.0);\n    meshDirty=true;\n  }else if(ev.k==='reset'){\n    SFX.no();\n    interpP.clear();interpE.clear();\n    serverDrops=[];serverShots=[];serverBombs=[];serverRings=[];serverSpikes=[];serverBeams=[];\n    serverZones=[];serverLines=[];serverCages=[];serverProjs=[];\n    serverRods=[];serverRifts=[];serverTornadoes=[];serverBoomerangs=[];serverTethers=[];\n    meshDirty=true;mapDirty=true;\n  }\n}\n\n/* ---------- керування ---------- */\nconst keys={};let joyId=null,joyX=0,joyY=0,joyC=[0,0],camId=null,camP=[0,0],pinch={},pinchD=0;\nconst joyEl=$('joy'),knob=$('knob');\ncv.addEventListener('pointerdown',e=>{\n  if(!started)return;\n  try{cv.setPointerCapture(e.pointerId)}catch(_){}\n  const [x,y]=toLocal(e);\n  if(e.pointerType==='touch'&&x<W*.42&&joyId===null){\n    joyId=e.pointerId;joyC=[Math.max(72,x),Math.min(H-72,y)];\n    joyEl.style.left=(joyC[0]-64)+'px';joyEl.style.bottom=(H-joyC[1]-64)+'px';\n  }else{\n    pinch[e.pointerId]=[x,y];\n    if(camId===null){camId=e.pointerId;camP=[x,y]}\n    const k=Object.values(pinch);if(k.length===2)pinchD=Math.hypot(k[0][0]-k[1][0],k[0][1]-k[1][1]);\n  }\n});\ncv.addEventListener('pointermove',e=>{\n  const [x,y]=toLocal(e);\n  if(e.pointerId===joyId){\n    let dx=x-joyC[0],dy=y-joyC[1];const l=Math.hypot(dx,dy),m=52;\n    if(l>m){dx*=m/l;dy*=m/l}\n    joyX=dx/m;joyY=dy/m;knob.style.transform=`translate(${dx}px,${dy}px)`;\n    return;\n  }\n  if(!(e.pointerId in pinch))return;\n  pinch[e.pointerId]=[x,y];\n  const k=Object.values(pinch);\n  const sens=0.0062*(SET.camSens/100);\n  if(k.length>=2){\n    const d=Math.hypot(k[0][0]-k[1][0],k[0][1]-k[1][1]);\n    if(pinchD>0)camDist=Math.min(54,Math.max(11,camDist*pinchD/Math.max(d,1)));\n    pinchD=d;\n  }else if(e.pointerId===camId){\n    camYaw-=(x-camP[0])*sens;\n    const dy=(y-camP[1])*sens*(SET.invertY?-1:1);\n    camPitch=Math.min(1.32,Math.max(.12,camPitch+dy));\n    camP=[x,y];\n  }\n});\nfunction pUp(e){\n  if(e.pointerId===joyId){joyId=null;joyX=joyY=0;knob.style.transform='';joyEl.style.left='28px';joyEl.style.bottom='24px'}\n  delete pinch[e.pointerId];pinchD=0;\n  if(e.pointerId===camId){const ids=Object.keys(pinch);camId=ids.length?+ids[0]:null;if(camId!==null)camP=pinch[camId].slice()}\n}\ncv.addEventListener('pointerup',pUp);cv.addEventListener('pointercancel',pUp);\ncv.addEventListener('wheel',e=>{camDist=Math.min(54,Math.max(11,camDist+e.deltaY*.022))},{passive:true});\n\naddEventListener('keydown',e=>{\n  if(e.target.tagName==='INPUT')return;\n  keys[e.code]=true;\n  if(!started||e.repeat)return;\n  if(e.code==='Space'){e.preventDefault();jump()}\n  if(e.code==='KeyQ')castSkill(1);\n  if(e.code==='KeyR')castSkill(2);\n  if(e.code==='KeyT')castSkill(3);\n  if(e.code==='KeyE')doAct();\n  if(e.code==='Escape')toggleSettings();\n  if(/^Digit[1-5]$/.test(e.code))netSend({t:'a',k:'emo',id:+e.code[5]});\n});\naddEventListener('keyup',e=>keys[e.code]=false);\naddEventListener('blur',()=>{for(const k in keys)keys[k]=false;atkHeld=false});\n\nconst press=(id,fn)=>$(id).addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();fn()});\npress('bJump',jump);\npress('bSk1',()=>castSkill(1));\npress('bSk2',()=>castSkill(2));\npress('bSk3',()=>castSkill(3));\npress('bMain',()=>{if(ctxTxt){doAct();return}atkHeld=true;doAttack()});\nfor(const ev of['pointerup','pointercancel','pointerleave'])$('bMain').addEventListener(ev,()=>atkHeld=false);\n$('bAct').onclick=doAct;\n$('bHome').onclick=()=>netSend({t:'a',k:'home'});\nfunction cycleNextFreeRole(){\n  const taken=meta.takenRoles||{};\n  const i0=ROLE_ORDER.indexOf(myRole);\n  for(let k=1;k<ROLE_ORDER.length;k++){\n    const r=ROLE_ORDER[(i0+k)%ROLE_ORDER.length];\n    if(!taken[r]||taken[r]===myId){netSend({t:'a',k:'role',role:r});return}\n  }\n  toast('Інші стихії зараз зайняті','#ff8a80');\n}\n$('bRoleSwap').onclick=cycleNextFreeRole;\n$('bReb').onclick=()=>{if(meta.canRebirth)netSend({t:'a',k:'rebirth'})};\nconst EMO=['','👋','😂','😡','💰','❤'];\nEMO.forEach((s,i)=>{if(!i)return;const b=document.createElement('button');b.className='sm';b.textContent=s;\n  b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();netSend({t:'a',k:'emo',id:i});SFX.emo();$('emoRow').style.display='none'});$('emoRow').appendChild(b)});\npress('bEmo',()=>{const r=$('emoRow');r.style.display=r.style.display==='flex'?'none':'flex'});\n\n/* ---------- дії ---------- */\nfunction jump(){if(!P.ship&&P.ground){P.vy=28;P.ground=false;SFX.jump()}}\nfunction doAttack(){if(!P.ship&&started)netSend({t:'a',k:'atk'})}\nfunction castSkill(slot){if(!P.ship&&started)netSend({t:'a',k:'sk',slot})}\nfunction nearIsland(){\n  const isls=WDATA().islands;\n  for(let i=0;i<isls.length;i++){const I=isls[i];if((P.sx-I.x)**2+(P.sz-I.z)**2<(I.r+21)**2)return I}\n  return null;\n}\nfunction capHere(){\n  if(serverCap||P.ship)return null;\n  const isls=WDATA().islands;\n  for(let i=0;i<isls.length;i++){\n    const I=isls[i];\n    if(I.cap&&!CAP.has(I.idx)&&(P.x-I.x)**2+(P.z-(I.z-8))**2<16*16)return I;\n  }\n  return null;\n}\nfunction doAct(){\n  if(!started)return;\n  if(P.ship){\n    const I=nearIsland();if(!I)return;\n    const a=Math.atan2(P.sz-I.z,P.sx-I.x);\n    P.ship=false;P.vx=0;P.vz=0;\n    P.x=I.x+Math.cos(a)*(I.r-6);P.z=I.z+Math.sin(a)*(I.r-6);\n    if(I.idx===0&&Math.abs(P.sx)<30&&P.sz<-56){\n      const sp=(WDATA().homeSpawns&&WDATA().homeSpawns[myRole])||{x:0,z:-72};\n      P.x=sp.x*0.35;P.z=-72;\n    }\n    P.y=1;P.vy=0;P.sp=0;toast('🏝 '+I.name,'#aee4ff');\n    return;\n  }\n  const ci=capHere();\n  if(ci){netSend({t:'a',k:'cap',isl:ci.idx});return}\n  if(OWNED.has(WDATA().prefix+'ship')&&(P.x-P.sx)**2+(P.z-P.sz)**2<21*21){\n    P.ship=true;P.vx=0;P.vz=0;camYaw=P.syaw+Math.PI;toast('⛵ Повний вперед!','#aee4ff');\n  }\n}\nfunction hasSkill(slot){\n  if(slot===1||WDATA().mode==='expedition')return true;\n  for(const rid of RELICS_ON){const r=RELICS[rid];if(r&&r.type==='skill'&&r.slot===slot)return true}\n  return false;\n}\nfunction updateSkillButtons(){\n  const abs=ABILITIES[myRole]||ABILITIES.fire;\n  const grad={\n    fire:'linear-gradient(145deg,#ff7b24,#b82c10)',\n    thunder:'linear-gradient(145deg,#3bb8ff,#4b32a8)',\n    darkness:'linear-gradient(145deg,#9b5cff,#3b0764)',\n    wind:'linear-gradient(145deg,#2ce5b5,#0f766e)'\n  }[myRole]||'linear-gradient(145deg,#ff7b24,#b82c10)';\n  for(let i=1;i<=3;i++){\n    const b=$('bSk'+i), ab=abs[i], un=hasSkill(i);\n    b.classList.toggle('locked',!un);\n    b.style.background=grad;\n    b.firstChild.textContent=ab.icon;\n    b.querySelector('kbd').textContent=ab.key;\n    b.title=ab.name+(un?'':' (захопи острів)');\n  }\n}\n\n/* ---------- меню гнучких налаштувань (4 вкладки) ---------- */\nlet activeTab='gfx';\nfunction toggleSettings(force){\n  const el=$('settings');\n  const open=force!==undefined?force:(el.style.display!=='flex');\n  el.style.display=open?'flex':'none';\n  if(open)renderSettingsTab();\n}\n$('bSettings').onclick=()=>toggleSettings();\n$('stClose').onclick=()=>toggleSettings(false);\ndocument.querySelectorAll('.st-tab').forEach(btn=>{\n  btn.onclick=()=>{\n    activeTab=btn.dataset.tab;\n    document.querySelectorAll('.st-tab').forEach(b=>b.classList.toggle('on',b===btn));\n    renderSettingsTab();\n  };\n});\n\nfunction sliderRow(label,val,min,max,step,unit,onChange){\n  const d=document.createElement('div');d.className='st-col';\n  d.innerHTML=`<div class=\"st-row\"><span>${label}</span><span class=\"st-val\">${val}${unit}</span></div><input type=\"range\" min=\"${min}\" max=\"${max}\" step=\"${step}\" value=\"${val}\">`;\n  const inp=d.querySelector('input'), vEl=d.querySelector('.st-val');\n  inp.oninput=()=>{vEl.textContent=inp.value+unit;onChange(+inp.value)};\n  return d;\n}\nfunction segRow(label,opts,cur,onPick){\n  const d=document.createElement('div');d.className='st-col';\n  const lbl=document.createElement('div');lbl.textContent=label;d.appendChild(lbl);\n  const seg=document.createElement('div');seg.className='st-seg';\n  opts.forEach(([txt,val])=>{\n    const b=document.createElement('button');b.textContent=txt;if(cur===val)b.className='on';\n    b.onclick=()=>{onPick(val);seg.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b))};\n    seg.appendChild(b);\n  });\n  d.appendChild(seg);return d;\n}\nfunction toggleBtn(label,on,onToggle){\n  const b=document.createElement('button');b.className='st-btn'+(on?' primary':'');\n  b.textContent=`${label}: ${on?'Так':'Ні'}`;\n  b.onclick=()=>{const nv=!on;on=nv;b.className='st-btn'+(nv?' primary':'');b.textContent=`${label}: ${nv?'Так':'Ні'}`;onToggle(nv)};\n  return b;\n}\n\nfunction renderSettingsTab(){\n  const body=$('stBody');body.innerHTML='';\n  if(activeTab==='gfx'){\n    body.appendChild(segRow('Пресет якості',[['Авто',0],['Екон.',1],['Висока',2],['Ультра',3]],SET.preset,v=>{\n      SET.preset=v;\n      if(v===1){SET.resScale=70;SET.shadows=0;SET.waterQ=0;SET.partPct=40;SET.fpsCap=30}\n      else if(v===2){SET.resScale=90;SET.shadows=2;SET.waterQ=2;SET.partPct=90;SET.fpsCap=60}\n      else if(v===3){SET.resScale=100;SET.shadows=2;SET.waterQ=2;SET.partPct=100;SET.fpsCap=0}\n      saveSet();layout();renderSettingsTab();\n    }));\n    body.appendChild(sliderRow('Роздільність рендеру',SET.resScale,55,100,5,'%',v=>{SET.resScale=v;saveSet();layout()}));\n    body.appendChild(segRow('Тіні',[['Вимк',0],['Базові',1],['М\\'які',2]],SET.shadows,v=>{SET.shadows=v;saveSet()}));\n    body.appendChild(segRow('Якість води',[['Проста',0],['Хвилі',1],['Піна + відбл.',2]],SET.waterQ,v=>{SET.waterQ=v;saveSet()}));\n    body.appendChild(sliderRow('Щільність ефектів (VFX)',SET.partPct,25,100,5,'%',v=>{SET.partPct=v;saveSet()}));\n    body.appendChild(sliderRow('Дальність видимості / туман',SET.fogDist,60,145,5,'%',v=>{SET.fogDist=v;saveSet()}));\n    body.appendChild(segRow('Обмеження FPS',[['30',30],['60',60],['Без ліміту',0]],SET.fpsCap,v=>{SET.fpsCap=v;saveSet()}));\n    body.appendChild(segRow('Час доби',[['Авто',0],['День',1],['Захід',2],['Ніч',3]],SET.timeMode,v=>{SET.timeMode=v;saveSet()}));\n    body.appendChild(toggleBtn('Хмари на небі',!!SET.clouds,v=>{SET.clouds=v?1:0;saveSet()}));\n  }else if(activeTab==='snd'){\n    body.appendChild(toggleBtn('Вимкнути весь звук',!!SET.muted,v=>{SET.muted=v?1:0;saveSet()}));\n    body.appendChild(sliderRow('Загальна гучність',SET.volMaster,0,100,5,'%',v=>{SET.volMaster=v;saveSet()}));\n    body.appendChild(sliderRow('Гучність ефектів (SFX)',SET.volSfx,0,100,5,'%',v=>{SET.volSfx=v;saveSet()}));\n    body.appendChild(sliderRow('Гучність музики',SET.volMusic,0,100,5,'%',v=>{SET.volMusic=v;saveSet()}));\n  }else if(activeTab==='ctl'){\n    body.appendChild(toggleBtn('Авто-атака поруч із ворогом',!!SET.autoFight,v=>{SET.autoFight=v?1:0;saveSet()}));\n    body.appendChild(toggleBtn('Авто-закляття у бою',!!SET.autoCast,v=>{SET.autoCast=v?1:0;saveSet()}));\n    body.appendChild(sliderRow('Чутливість камери',SET.camSens,40,180,5,'%',v=>{SET.camSens=v;saveSet()}));\n    body.appendChild(sliderRow('Базова відстань камери',SET.camDist,13,44,1,' м',v=>{SET.camDist=v;camDist=v;saveSet()}));\n    body.appendChild(toggleBtn('Інверсія камери Y',!!SET.invertY,v=>{SET.invertY=v?1:0;saveSet()}));\n    body.appendChild(sliderRow('Розмір джойстика',SET.joySize,75,135,5,'%',v=>{SET.joySize=v;saveSet();layout()}));\n    body.appendChild(sliderRow('Прозорість кнопок',SET.uiOp,40,100,5,'%',v=>{SET.uiOp=v;saveSet();layout()}));\n    const fsBtn=document.createElement('button');fsBtn.className='st-btn';fsBtn.textContent='⛶ Повний екран';\n    fsBtn.onclick=()=>{try{if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen()}catch(_){}};\n    body.appendChild(fsBtn);\n  }else{\n    body.appendChild(toggleBtn('Цифри шкоди',!!SET.dmgNums,v=>{SET.dmgNums=v?1:0;saveSet()}));\n    body.appendChild(toggleBtn('Стрілка до цілі / напарника',!!SET.partnerArrow,v=>{SET.partnerArrow=v?1:0;saveSet()}));\n    body.appendChild(sliderRow('Масштаб підписів',SET.lbScale,75,130,5,'%',v=>{SET.lbScale=v;saveSet();layout()}));\n    body.appendChild(sliderRow('Трясіння камери',SET.shake,0,150,10,'%',v=>{SET.shake=v;saveSet()}));\n    body.appendChild(toggleBtn('Зменшення руху (комфорт)',!!SET.reducedMotion,v=>{SET.reducedMotion=v?1:0;saveSet()}));\n    const dv=document.createElement('div');dv.className='st-div';body.appendChild(dv);\n    const rm=document.createElement('div');rm.className='st-row';\n    rm.innerHTML=`<span>Кімната: <b>${esc(myCode||'загальна')}</b></span><span>Стихія: <b>${ROLES[myRole].icon} ${ROLES[myRole].name}</b></span>`;\n    body.appendChild(rm);\n    const sw=segRow('Змінити стихію',ROLE_ORDER.map(r=>[ROLES[r].icon+' '+ROLES[r].short,r]),myRole,r=>{\n      if(r!==myRole)netSend({t:'a',k:'role',role:r});\n    });\n    body.appendChild(sw);\n    const cf=document.createElement('button');cf.className='st-btn';cf.textContent='☁ Завантажити файли Cloudflare Worker';\n    cf.onclick=()=>{toggleSettings(false);$('cfModal').style.display='flex'};\n    body.appendChild(cf);\n    const rstProg=document.createElement('button');rstProg.className='st-btn danger';rstProg.textContent='🗑 Скинути прогрес (з початку)';\n    let armT=0;\n    rstProg.onclick=()=>{\n      if(!rstProg._arm){\n        rstProg._arm=true;\n        rstProg.textContent='⚠️ Підтвердити скидання всього прогресу?';\n        armT=setTimeout(()=>{rstProg._arm=false;rstProg.textContent='🗑 Скинути прогрес (з початку)'},4000);\n        return;\n      }\n      clearTimeout(armT);rstProg._arm=false;\n      rstProg.textContent='🗑 Скинути прогрес (з початку)';\n      netSend({t:'a',k:'reset'});\n      toggleSettings(false);\n    };\n    body.appendChild(rstProg);\n    const rst=document.createElement('button');rst.className='st-btn';rst.textContent='Скинути налаштування';\n    rst.onclick=()=>{SET={...DEF_SET};saveSet();layout();renderSettingsTab();toast('Налаштування скинуто','#aee4ff')};\n    body.appendChild(rst);\n  }\n}\n\n$('btnCf').onclick=()=>{$('cfModal').style.display='flex'};\n$('cfClose').onclick=()=>{$('cfModal').style.display='none'};\n\n/* ---------- старт ---------- */\n$('play').onclick=async()=>{\n  if($('play')._busy)return;$('play')._busy=true;\n  myName=($('nick').value||'').trim().slice(0,14)||myName;\n  myCode=($('code').value||'').trim().toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,10);\n  $('code').value=myCode;\n  try{localStorage.setItem('el_name',myName);localStorage.setItem('el_code',myCode)}catch(_){}\n  try{AC=new (window.AudioContext||window.webkitAudioContext)();AC.resume()}catch(_){}\n  $('err').textContent='';$('play').textContent='⏳ Підключення...';\n  const r=await netOpen(myCode);\n  if(r==='full'){\n    $('err').textContent='⛔ У цій кімнаті вже є 2 гравці (максимум 2). Введи інший код.';\n    $('play').textContent='▶ ГРАТИ';$('play')._busy=false;return;\n  }\n  if(r!=='ok'){\n    $('err').textContent='⚠ Не вдалося підключитися до сервера. Перевір з\\'єднання.';\n    $('play').textContent='▶ ГРАТИ';$('play')._busy=false;return;\n  }\n  $('start').style.display='none';\n  $('hud').style.display='block';\n  started=true;$('play')._busy=false;\n  updateSkillButtons();\n  toast(`${ROLES[myRole].icon} Твоя стихія: ${ROLES[myRole].name}!`,ROLES[myRole].color);\n};\n\n/* ---------- фізика клієнта (локомоція + відправка на сервер) ---------- */\nfunction groundAt(x,z,y){\n  let g=-99;\n  for(const I of WDATA().islands){\n    const d2=(x-I.x)**2+(z-I.z)**2;\n    if(d2<I.r*I.r){const d=Math.sqrt(d2);g=Math.max(g,d<I.r-6?0:-.4)}\n  }\n  if(OWNED.has(WDATA().prefix+'ship')&&Math.abs(x)<8.2&&z<-56&&z>-90)g=Math.max(g,.25);\n  if(g<-90)return g;\n  for(const c of colAt(x,z))if(x>c.x0&&x<c.x1&&z>c.z0&&z<c.z1&&c.top<=y+.8)g=Math.max(g,c.top);\n  return g;\n}\nfunction canStand(x,z,y){\n  if(groundAt(x,z,y)<-90)return false;\n  for(const c of colAt(x,z))if(x>c.x0-.55&&x<c.x1+.55&&z>c.z0-.55&&z<c.z1+.55&&c.top>y+.8)return false;\n  return true;\n}\n\nlet sendT=0,buyCooldown=0,collectCooldown=0,autoT=0,treCooldown=0,wakeT=0;\nfunction onIceIsland(x,z){\n  const isls=WDATA().islands;\n  for(let i=0;i<isls.length;i++){\n    const I=isls[i];\n    if(I.rule==='ice_slide'&&(x-I.x)**2+(z-I.z)**2<I.r*I.r)return true;\n  }\n  return false;\n}\nfunction update(dt,t){\n  if(meshDirty)rebuildWorld();\n  let ix=joyX,iy=joyY;\n  if(keys.KeyA||keys.ArrowLeft)ix-=1;if(keys.KeyD||keys.ArrowRight)ix+=1;\n  if(keys.KeyW||keys.ArrowUp)iy-=1;if(keys.KeyS||keys.ArrowDown)iy+=1;\n  const il=Math.hypot(ix,iy);if(il>1){ix/=il;iy/=il}\n  const fx=-Math.sin(camYaw),fz=-Math.cos(camYaw);\n  const mx=-fz*ix-fx*iy,mz=fx*ix-fz*iy,mag=Math.hypot(mx,mz);\n\n  if(P.ship){\n    if(mag>.1){\n      const want=Math.atan2(mx,mz);let d=want-P.syaw;d=Math.atan2(Math.sin(d),Math.cos(d));\n      P.syaw+=d*Math.min(1,dt*3.2);P.sp+=(50*mag-P.sp)*Math.min(1,dt*2.0);\n    }else P.sp*=Math.pow(.22,dt);\n    let nx=P.sx+Math.sin(P.syaw)*P.sp*dt,nz=P.sz+Math.cos(P.syaw)*P.sp*dt;\n    for(const I of WDATA().islands){\n      const dx=nx-I.x,dz=nz-I.z,m=I.r+10;\n      if(dx*dx+dz*dz<m*m){const d=Math.sqrt(dx*dx+dz*dz)||1;nx=I.x+dx/d*m;nz=I.z+dz/d*m}\n    }\n    const B=WDATA().bounds;\n    P.sx=Math.max(B.minX,Math.min(B.maxX,nx));P.sz=Math.max(B.minZ,Math.min(B.maxZ,nz));\n    P.x=P.sx;P.z=P.sz;P.y=3.2;\n    wakeT-=dt;\n    if(P.sp>14&&wakeT<=0){wakeT=0.16;burst(P.sx-Math.sin(P.syaw)*10,-1,P.sz-Math.cos(P.syaw)*10,2,['#ffffff','#c9f2ff'],5,.65)}\n  }else{\n    const sp=20*(meta.spd||1);\n    const ice=onIceIsland(P.x,P.z);\n    if(ice){\n      const tvx=mag>.08?mx*sp*1.12:0, tvz=mag>.08?mz*sp*1.12:0;\n      const grip=mag>.08?2.6:1.35;\n      P.vx+=(tvx-P.vx)*Math.min(1,dt*grip);\n      P.vz+=(tvz-P.vz)*Math.min(1,dt*grip);\n      if(mag>.08){\n        let turn=Math.atan2(mx,mz)-P.yaw;turn=Math.atan2(Math.sin(turn),Math.cos(turn));\n        P.yaw+=turn*Math.min(1,dt*14);\n        P.walk+=dt*11.5*mag;P.amp=Math.min(.85,P.amp+dt*6);\n      }else P.amp=Math.max(0,P.amp-dt*5);\n      const nx=P.x+P.vx*dt,nz=P.z+P.vz*dt;\n      if(canStand(nx,P.z,P.y))P.x=nx;else P.vx=0;\n      if(canStand(P.x,nz,P.y))P.z=nz;else P.vz=0;\n    }else if(mag>.08){\n      let turn=Math.atan2(mx,mz)-P.yaw;turn=Math.atan2(Math.sin(turn),Math.cos(turn));\n      P.yaw+=turn*Math.min(1,dt*16);\n      P.vx=mx*sp;P.vz=mz*sp;\n      const nx=P.x+P.vx*dt,nz=P.z+P.vz*dt;\n      if(canStand(nx,P.z,P.y))P.x=nx;\n      if(canStand(P.x,nz,P.y))P.z=nz;\n      P.walk+=dt*11.5*mag;P.amp=Math.min(.85,P.amp+dt*6);\n    }else{P.vx*=0.6;P.vz*=0.6;P.amp=Math.max(0,P.amp-dt*6)}\n    P.vy-=75*dt;P.y+=P.vy*dt;\n    const g=groundAt(P.x,P.z,P.y);\n    if(P.y<=g){P.y=g;P.vy=0;P.ground=true}else P.ground=P.y-g<.18;\n    if(P.y<-22)netSend({t:'a',k:'home'});\n  }\n\n  // Авто-бій (відправляє реальні запити на сервер!)\n  if(atkHeld||keys.KeyF){autoT-=dt;if(autoT<=0){autoT=.24;doAttack()}}\n  else if(SET.autoFight&&!P.ship){\n    autoT-=dt;\n    if(autoT<=0){\n      autoT=.22;\n      let nd=1e9,cnt=0;\n      for(const e of serverEnemies){const d=Math.hypot(e[3]-P.x,e[4]-P.z);if(d<nd)nd=d;if(d<34)cnt++}\n      if(nd<8.2)doAttack();\n      else if(SET.autoCast&&nd<36){\n        const me=serverPlayers.find(p=>p[0]===myId);\n        const cds=me?me[15]:[0,0,0];\n        if(hasSkill(3)&&cds[2]<=0&&cnt>=2)castSkill(3);\n        else if(hasSkill(2)&&cds[1]<=0)castSkill(2);\n        else if(cds[0]<=0)castSkill(1);\n      }\n    }\n  }\n\n  // Перевірка плит покупок (динамічний список ACTIVE_ITEMS)\n  buyCooldown-=dt;\n  if(!P.ship&&buyCooldown<=0){\n    const items=ACTIVE_ITEMS();\n    for(const it of items){\n      if(OWNED.has(it.id))continue;\n      if(it.isl!==undefined&&!CAP.has(it.isl))continue;\n      if(!it.req.every(r=>OWNED.has(r)))continue;\n      if((P.x-it.btn[0])**2+(P.z-it.btn[1])**2<3.1*3.1&&P.y<2.5){\n        buyCooldown=.65;\n        netSend({t:'a',k:'buy',id:it.id});\n        break;\n      }\n    }\n  }\n\n  // Перевірка плит збору золота зі скринь (тільки Світ I)\n  collectCooldown-=dt;\n  if(!P.ship&&collectCooldown<=0){\n    const belts=ACTIVE_BELTS();\n    for(const b of belts){\n      if(!OWNED.has(b.gate))continue;\n      if((chests[b.key]||0)<1)continue;\n      if((P.x-b.cx)**2+(P.z-b.cz)**2<4.2*4.2){\n        collectCooldown=.45;\n        netSend({t:'a',k:'collect',key:b.key});\n        break;\n      }\n    }\n  }\n\n  // Скарб\n  treCooldown-=dt;\n  if(serverTre&&!P.ship&&treCooldown<=0&&(P.x-serverTre[0])**2+(P.z-serverTre[1])**2<4.6*4.6){\n    treCooldown=.6;netSend({t:'a',k:'tre'});\n  }\n\n  // Відправка руху на сервер ~15 Гц\n  sendT-=dt;\n  if(sendT<=0&&Net.state===2){\n    sendT=.066;\n    const q=v=>Math.round(v*10)/10;\n    netSend({t:'m',x:q(P.x),y:q(P.y),z:q(P.z),a:Math.round((P.ship?P.syaw:P.yaw)*100)/100,sh:P.ship?1:0,sx:q(P.sx),sz:q(P.sz),sa:Math.round(P.syaw*100)/100,amp:Math.round(P.amp*100)/100,wk:Math.round(P.walk*10)/10,aw:document.hidden?1:0});\n  }\n\n  if(dropIn){dropIn.t+=dt;if(dropIn.t>=.75){dropIn=null;meshDirty=true}}\n\n  // Частинки й локальні VFX\n  for(let k=parts.length-1;k>=0;k--){\n    const p=parts[k];p.life-=dt;if(p.life<=0){parts[k]=parts[parts.length-1];parts.pop();continue}\n    p.vy-=38*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;\n  }\n  for(let k=localBolts.length-1;k>=0;k--){localBolts[k].t-=dt;if(localBolts[k].t<=0)localBolts.splice(k,1)}\n  for(let k=localBeams.length-1;k>=0;k--){localBeams[k].t-=dt;if(localBeams[k].t<=0)localBeams.splice(k,1)}\n  for(let k=localShocks.length-1;k>=0;k--){const s=localShocks[k];s.t+=dt;s.r=s.maxR*Math.min(1,s.t/.45);if(s.t>.45)localShocks.splice(k,1)}\n  for(let k=floats.length-1;k>=0;k--){floats[k].t+=dt;if(floats[k].t>1.25)floats.splice(k,1)}\n  if(shakeT>0){shakeT-=dt;if(shakeT<=0)shakeMag=0}\n  if(toastT>0){toastT-=dt;if(toastT<=0)$('toast').style.opacity=0}\n  music(dt);\n}\n\n/* ---------- малювання динамічної сцени ---------- */\nfunction drawPad(B,x,z,c1,t,side){\n  const col=(ROLES[side]&&ROLES[side].color)||'#ffe066';\n  B.cyl(x,.14,z,3.1,.26,'#e8eef5',14,4);\n  B.cyl(x,.32,z,2.55,.36,c1,14,2);\n  B.push();B.t(x,2.8+Math.sin(t*2.8+x)*.45,z);B.ry(t*2.0);\n  B.box(0,0,0,1.0,1.0,1.0,col,2);\n  B.pop();\n}\nfunction ringDots(B,x,z,r,col,n=16){n=Math.min(18,Math.max(8,n));for(let k=0;k<n;k++){const a=k/n*6.283;B.box(x+Math.cos(a)*r,.28,z+Math.sin(a)*r,.85,.32,.85,col,2)}}\nfunction lineDots(B,x,z,a,len,col,step=3.4){for(let q=2.5;q<len;q+=step)B.box(x+Math.sin(a)*q,.28,z+Math.cos(a)*q,.75,.3,.75,col,2)}\nfunction drawArrow(B,x,y,z,yaw,col,t){\n  B.push();B.t(x,y+Math.sin(t*4)*.4,z);B.ry(yaw);B.t(0,0,6.8);\n  B.box(0,0,-1.6,1.25,.8,4.2,col,2);\n  for(const s of[-1,1]){B.push();B.t(0,0,.8);B.ry(s*2.5);B.box(0,0,1.25,1.25,.8,3.2,col,2);B.pop()}\n  B.pop();\n}\n\nfunction scene(t,dt){\n  T=t;DB.reset();\n  const W=WDATA(), myW=wallets[myRole]||0;\n  const items=ACTIVE_ITEMS(), belts=ACTIVE_BELTS();\n\n  // Плити покупок\n  for(const it of items){\n    if(OWNED.has(it.id))continue;\n    if(it.isl!==undefined&&!CAP.has(it.isl))continue;\n    if(!it.req.every(r=>OWNED.has(r)))continue;\n    if((it.btn[0]-P.x)**2+(it.btn[1]-P.z)**2>240**2)continue;\n    drawPad(DB,it.btn[0],it.btn[1],myW>=it.price?'#25d95b':'#e2463c',t,it.side);\n  }\n\n  // Плити збору золота зі скринь + гора монет (тільки Світ I)\n  for(const b of belts){\n    if(!OWNED.has(b.gate))continue;\n    if((b.cx-P.x)**2+(b.cz-P.z)**2>240**2)continue;\n    const col=(ROLES[b.wallet]&&ROLES[b.wallet].color)||'#ffd21f';\n    DB.cyl(b.cx,.14,b.cz,3.9,.26,'#5c4308',16,4);\n    DB.cyl(b.cx,.32,b.cz,3.3,.36,col,16,2);\n    const v=chests[b.key]||0;\n    const n=Math.min(10,Math.ceil(Math.log2(1+v/20)));\n    for(let k=0;k<n;k++)DB.box(b.hx-1.6+(k%3)*1.6,6.8+Math.floor(k/3)*.72,b.hz-1.1+(k%2)*1.8,1.35,.68,1.05,'#ffe066',2);\n  }\n\n  // Анімація падіння щойно збудованого предмета\n  if(dropIn){\n    const it=items.find(q=>q.id===dropIn.id);\n    if(it){\n      const k=1-Math.min(1,dropIn.t/.75);\n      const bounce=Math.abs(Math.sin(k*Math.PI*2))*k*12;\n      CS=null;DB.push();DB.t(0,k*k*48+bounce,0);\n      if(it.isl===undefined)drawHomeItem(DB,it,worldId===2);\n      DB.pop();\n    }\n  }\n\n  // Синхронізовані куби/кристали на конвеєрі\n  for(const d of serverDrops){\n    const [,el,x,y,z,n]=d;\n    if((x-P.x)**2+(z-P.z)**2>220**2)continue;\n    const sz=1.05+Math.min(n,3)*0.22;\n    const col=n>=2?'#ffe45c':((ROLES[el]&&ROLES[el].color)||'#ff6a1a');\n    DB.push();DB.t(x,y,z);DB.ry(t*2.4+d[0]);DB.box(0,0,0,sz,sz,sz,col,2);DB.pop();\n  }\n\n  // Кораблі та гравці\n  const hasShip=OWNED.has(W.prefix+'ship');\n  if(hasShip)drawShip(DB,t,P.sx,P.sz,P.syaw,myRole,P.ship);\n  if(!P.ship){\n    const me=serverPlayers.find(p=>p[0]===myId);\n    const atk=me&&me[9];\n    const rState=me?me[20]:'';\n    DB.push();DB.t(P.x,P.y,P.z);DB.ry(P.yaw);DB.s(.96);\n    const arm=atk?-2.7+Math.sin(t*28)*.4:-Math.sin(P.walk)*-P.amp;\n    drawBody(DB,getHeroLook(myRole),P.walk,P.ground?P.amp:.5,arm,t*2.8);\n    DB.pop();\n    if(rState==='ПАРИРУВАННЯ')ringDots(DB,P.x,P.z,4.8,'#ff4f9a',10);\n    else if(rState==='ОПІК!')ringDots(DB,P.x,P.z,3.6,'#ff3b26',8);\n    else if(rState==='СУПЕРНОВА')ringDots(DB,P.x,P.z,7.2,'#ffd24c',12);\n  }\n\n  // Живий напарник (без бота!)\n  for(const p of serverPlayers){\n    const [id,role,,x,y,z,yaw,hp,riding,atk,sx,sz,sa,,,,amp,wk]=p;\n    if(id===myId)continue;\n    let o=interpP.get(id);\n    if(!o){o={x,y,z,yaw};interpP.set(id,o)}\n    const k=Math.min(1,dt*12);\n    o.x+=(x-o.x)*k;o.y+=(y-o.y)*k;o.z+=(z-o.z)*k;\n    let da=yaw-o.yaw;da=Math.atan2(Math.sin(da),Math.cos(da));o.yaw+=da*k;\n    if(hasShip&&!riding)drawShip(DB,t,sx,sz,sa,role,false);\n    if(hp<=0)continue;\n    if(riding)drawShip(DB,t,o.x,o.z,o.yaw,role,true);\n    else{\n      DB.push();DB.t(o.x,o.y,o.z);DB.ry(o.yaw);DB.s(.96);\n      drawBody(DB,getHeroLook(role),wk,amp,atk?-2.6:-Math.sin(wk)*-amp,t*2.8+1);\n      DB.pop();\n    }\n  }\n\n  // Вороги, боси з унікальними силуетами, телеграфи та мітки 4 стихій\n  for(const e of serverEnemies){\n    const [uid,type,,x,z,yaw,hp,max,wk,wind,wmax,atk,ax,az,dash,flash,stateFlag,,mark,,boss,leapY=0,ltx=0,ltz=0]=e;\n    if((x-P.x)**2+(z-P.z)**2>260**2)continue;\n    let o=interpE.get(uid);\n    if(!o){o={x,z,yaw,ly:leapY};interpE.set(uid,o)}\n    const k=Math.min(1,dt*14);\n    o.x+=(x-o.x)*k;o.z+=(z-o.z)*k;o.ly+=(leapY-o.ly)*k;\n    let da=yaw-o.yaw;da=Math.atan2(Math.sin(da),Math.cos(da));o.yaw+=da*k;\n    const T0=ENEMY_TYPES[type]||ENEMY_TYPES.shield_corsair;\n    const sc=T0.sc||1;\n    const stagger=stateFlag===1, parry=stateFlag===2;\n    DB.push();DB.t(o.x,(o.ly||0)+(stagger?Math.sin(t*30)*0.3:0),o.z);DB.ry(o.yaw);DB.s(sc*.96);\n    if(stagger)DB.rz(Math.sin(t*18)*0.18);\n    if(o.ly>1)DB.rx(Math.sin(t*8)*0.22);\n    const L=flash?{...T0.look,shirt:'#ff3b26',skin:'#ff9a90'}:T0.look;\n    drawEnemyModel(DB,L,wk,wk?.75:0,wind>0?-2.7*(1-wind/Math.max(wmax,.1)):dash?-1.7:0,t*2.5+uid);\n    DB.pop();\n    if(parry)ringDots(DB,o.x,o.z,sc*3.1,'#ff4f9a',12);\n    if(leapY>0.5&&(ltx||ltz)){ringDots(DB,ltx,ltz,12.5,'#ff2a1a',16);ringDots(DB,ltx,ltz,4+Math.sin(t*14)*2,'#ffe45c',10)}\n    if(mark>0){\n      const mr=ROLE_ORDER[mark-1];\n      ringDots(DB,o.x,o.z,sc*2.6,(ROLES[mr]&&ROLES[mr].color)||'#ffe066',10);\n    }\n    if(wind>0){\n      const a=Math.atan2(ax-o.x,az-o.z), R='#ff2a1a';\n      if(atk==='bash'||atk==='ember_bite'||atk==='blade_flurry'||atk==='jade_cleave'||atk==='sentinel_sweep')ringDots(DB,o.x,o.z,3.6+sc*2.1,R,12);\n      else if(atk==='skitter_rush'||atk==='ice_lunge'||atk==='arc_hop'||atk==='shell_drift')lineDots(DB,o.x,o.z,a,24,R,3.6);\n      else if(atk==='harpoon'||atk==='lob_rock'||atk==='rune_beam'||atk==='crystal_spit'||atk==='talisman_seal'||atk==='astral_orb')lineDots(DB,o.x,o.z,a,26,R,4);\n      else if(atk==='claw_cross')for(const off of[-0.52,0.52])lineDots(DB,o.x,o.z,a+off,24,'#ff6b4a',3.8);\n      else if(atk==='tectonic_rift')for(let j=-1;j<=1;j++)lineDots(DB,o.x,o.z,a+j*.42,32,'#4ff3ff',4);\n      else if(atk==='greatsword_cleave'||atk==='iaijutsu_dash')lineDots(DB,o.x,o.z,a,32,atk==='iaijutsu_dash'?'#38f5b0':'#ff4f9a',3.8);\n      else if(atk==='arena_bisect')for(let j=0;j<4;j++)lineDots(DB,o.x,o.z,a+j*Math.PI/2,38,'#9b5cff',4.5);\n      else if(atk==='bamboo_tempest')for(let j=0;j<6;j++)lineDots(DB,o.x,o.z,a+j*Math.PI/3,28,'#2ee59d',4.5);\n      else if(atk==='blade_trail')for(let j=-1;j<=1;j++)lineDots(DB,o.x,o.z,a+j*.28,30,'#38f5b0',4);\n      else if(atk==='scent_hunt')for(let j=-2;j<=2;j++)lineDots(DB,o.x,o.z,a+j*.25,22,'#2ee59d',4);\n      else if(atk==='storm_waltz')for(let j=0;j<3;j++)lineDots(DB,o.x,o.z,a+j*2.094,32,'#48c8ff',4.5);\n      else if(atk==='inferno_cross'||atk==='prism_beams')for(let j=0;j<4;j++)lineDots(DB,o.x,o.z,a+j*Math.PI/2,36,atk==='prism_beams'?'#ffe169':'#f05cff',4.5);\n      else if(atk==='polar_corridor')ringDots(DB,o.x,o.z,14,'#ffe954',14);\n      else if(atk==='judgment_tri'||atk==='pylon_pulse')ringDots(DB,o.x,o.z,11,'#ffe954',14);\n      else if(atk==='gravity_well'||atk==='reverse_pull')ringDots(DB,o.x,o.z,22,'#9b5cff',16);\n      else if(atk==='stone_cage'||atk==='shrinking_ring'||atk==='rift_collapse')ringDots(DB,ax,az,10.5,'#94a3b8',14);\n      else if(atk==='pounce_triad')ringDots(DB,ax,az,10.5,'#38f5b0',14);\n      else if(atk==='stance_parry')ringDots(DB,o.x,o.z,sc*3.1,'#ff4f9a',12);\n      else if(atk==='foam_geyser'||atk==='bubble_zone'||atk==='frost_dome'||atk==='slag_slam'||atk==='megaton_arc'||atk==='crimson_seal')ringDots(DB,ax,az,7.5,'#ff9f1a',12);\n    }\n  }\n\n  // Червоні кола захоплення\n  for(const I of W.islands){\n    if(I.cap&&!CAP.has(I.idx)&&(!serverCap||serverCap[0]!==I.idx)){\n      if((I.x-P.x)**2+(I.z-P.z)**2<240**2)ringDots(DB,I.x,I.z-8,9.2,I.accent||'#ff2a1a',16);\n    }\n  }\n\n  // Ворожі снаряди, бомби, кільця, шипи/гейзери, зони, лінії, клітки, промені\n  for(const s of serverShots){DB.push();DB.t(s[0],s[1],s[2]);DB.ry(t*9);DB.box(0,0,0,s[4],s[4],s[4],s[3],2);DB.pop()}\n  for(const b of serverBombs){\n    const [sx,sz,tx,tz,k,rad,boulder]=b;\n    const x=sx+(tx-sx)*k,z=sz+(tz-sz)*k,y=boulder?(34*(1-k)):(2+Math.sin(k*Math.PI)*13);\n    DB.box(x,y,z,boulder?2.8:1.6,boulder?2.8:1.6,boulder?2.8:1.6,boulder?'#6d7480':'#1c1c22',4);\n    ringDots(DB,tx,tz,rad,boulder?'#ff6a1a':'#ff9f1a',12);\n  }\n  for(const r of serverRings){\n    const col=r[3]||'#ffe14a';\n    const n=Math.min(28,10+r[2]*.7|0);\n    for(let j=0;j<n;j++){const a=j/n*6.283;DB.box(r[0]+Math.cos(a)*r[2],.8,r[1]+Math.sin(a)*r[2],1.4,1.6,1.4,col,2)}\n  }\n  for(const q of serverSpikes){\n    const [x,z,qt,col,isGeyser]=q;\n    if(qt<0){\n      ringDots(DB,x,z,isGeyser?5.2:4.5,col,12);\n    }else if(isGeyser){\n      const h=Math.sin(Math.min(1,qt/1.05)*Math.PI);\n      for(let j=0;j<6;j++){\n        const sw=t*12+j*.9, r=1.0+j*.18;\n        DB.box(x+Math.cos(sw)*r,(j*3.4+1.5)*h,z+Math.sin(sw)*r,2.5-j*.16,3.4*h+.2,2.5-j*.16,j%2?col:'#e0fcff',2);\n      }\n    }else{\n      const h=Math.sin(Math.min(1,qt/.85)*Math.PI);\n      for(let j=0;j<4;j++)DB.box(x,(j*2.4+1)*h,z,2.1-j*.3,2.5*h+.15,2.1-j*.3,j%2?col:'#2a1d3d',2);\n    }\n  }\n  for(const z of serverZones){\n    const [zx,zz,zr,zt,zcol,isPull]=z;\n    if(zt<0){\n      ringDots(DB,zx,zz,zr,zcol,isPull?16:12);\n      if(isPull)ringDots(DB,zx,zz,Math.max(1.5,zr*(1+zt/1.15)),'#ffffff',10);\n    }else{\n      ringDots(DB,zx,zz,zr,'#ffffff',12);\n      DB.cyl(zx,1.0,zz,zr*0.82,1.6,zcol,14,2);\n    }\n  }\n  for(const ln of serverLines){\n    const [lx,lz,la,llen,lw,lt,lcol]=ln;\n    if(lt<0){\n      lineDots(DB,lx,lz,la,llen,lcol,4.0);\n    }else{\n      const steps=8;\n      for(let j=1;j<=steps;j++){\n        const d=j*llen/steps;\n        DB.push();DB.t(lx+Math.sin(la)*d,1.6,lz+Math.cos(la)*d);DB.ry(la);\n        DB.box(0,0,0,lw*0.75,2.4,llen/steps+0.6,j%2?lcol:'#ffffff',2);DB.pop();\n      }\n    }\n  }\n  for(const cg of serverCages){\n    const [cx,cz,cr,ct,ccol]=cg;\n    if(ct<0){\n      ringDots(DB,cx,cz,cr,ccol,16);\n      ringDots(DB,cx,cz,Math.max(2,cr-4),'#38f5b0',12);\n    }else{\n      const n=18;\n      for(let j=0;j<n;j++){const a=j/n*6.283;DB.box(cx+Math.cos(a)*cr,2.2,cz+Math.sin(a)*cr,2.2,4.4,2.2,ccol,2)}\n    }\n  }\n  for(const bm of serverBeams){\n    const [bx,bz,ba,bt,len,col,arms=4]=bm;\n    for(let arm=0;arm<arms;arm++){\n      const ang=ba+arm*(Math.PI*2/arms);\n      if(bt<0){\n        lineDots(DB,bx,bz,ang,len,col,4.2);\n      }else{\n        const steps=9;\n        for(let j=1;j<=steps;j++){\n          const d=j*len/steps, w=j%2?2.3:1.65;\n          DB.box(bx+Math.sin(ang)*d,2.4,bz+Math.cos(ang)*d,w,w,len/steps+.9,j%2?col:'#ffffff',2);\n        }\n      }\n    }\n  }\n\n  // Гравцеві снаряди та конструкти 4 стихій (Громовідвід, Розлом, Смерч, Бумеранг, Зв'язок Душ)\n  for(const pr of serverProjs){\n    const [kind,x,y,z,rad]=pr;\n    if(kind==='fireball'){\n      DB.push();DB.t(x,y,z);DB.ry(t*10);DB.box(0,0,0,2.2,2.2,2.2,'#ff6a1a',2);DB.box(0,0,0,1.2,1.2,1.2,'#ffe45c',2);DB.pop();\n    }else if(kind==='dark_orb'){\n      DB.push();DB.t(x,y,z);DB.ry(t*11);DB.box(0,0,0,2.4,2.4,2.4,'#9b5cff',2);DB.box(0,0,0,1.1,1.1,1.1,'#ff4f9a',2);DB.pop();\n    }else if(kind==='meteor'){\n      DB.push();DB.t(x,y,z);DB.ry(t*8);DB.box(0,0,0,4.2,4.2,4.2,'#ff3d1a',2);DB.pop();\n      ringDots(DB,x,z,rad,'#ff3d1a',12);\n    }else if(kind==='orb'){\n      DB.push();DB.t(x,y,z);DB.ry(t*12);DB.box(0,0,0,2.4,2.4,2.4,'#48c8ff',2);DB.pop();\n    }\n  }\n  for(const rd of serverRods){\n    DB.cyl(rd[0],4.5,rd[1],0.7,9,'#34b6ff',6,4);\n    DB.box(rd[0],9.8,rd[1],1.8,1.8,1.8,'#ffe954',2);\n    ringDots(DB,rd[0],rd[1],12,'#ffe954',10);\n  }\n  for(const rf of serverRifts){\n    DB.cyl(rf[0],0.6,rf[1],rf[2]*0.32,1.0,'#1a0730',12,2);\n    ringDots(DB,rf[0],rf[1],rf[2],'#9b5cff',14);\n  }\n  for(const tn of serverTornadoes){\n    for(let j=0;j<5;j++){\n      const r=1.4+j*0.95, a=t*10+j*1.2;\n      DB.cyl(tn[0]+Math.cos(a)*0.8,j*2.8+1.5,tn[1]+Math.sin(a)*0.8,r,1.6,j%2?'#38f5b0':'#d4fff0',8,2);\n    }\n  }\n  for(const bm2 of serverBoomerangs){\n    DB.push();DB.t(bm2[0],2.6,bm2[1]);DB.ry(t*22);\n    DB.box(0,0,0,4.2,0.45,0.9,'#38f5b0',2);DB.box(0,0,0,0.9,0.45,4.2,'#d4fff0',2);DB.pop();\n  }\n  for(const th of serverTethers){\n    const [x1,y1,z1,x2,z2]=th;\n    for(let j=1;j<=5;j++){\n      const k=j/6;\n      DB.box(x1+(x2-x1)*k,y1+(2.5-y1)*k,z1+(z2-z1)*k,0.65,0.65,0.65,j%2?'#9b5cff':'#ff4f9a',2);\n    }\n  }\n\n  // Локальні VFX: блискавки, промінь, ударні хвилі\n  for(const b of localBolts){\n    let x=b.x,z=b.z;\n    for(let y=0;y<58;y+=8){\n      const w=b.big?1.5:0.95;\n      DB.box(x,y+4,z,w,8.6,w,b.col,2);\n      x+=Math.sin(y*3.1+t*36)*1.4;z+=Math.cos(y*2.4+t*29)*1.4;\n    }\n  }\n  for(const bm of localBeams){\n    const steps=10;\n    for(let i=0;i<steps;i++){\n      const d=i*bm.len/steps;\n      DB.box(bm.x+Math.sin(bm.a)*d,3,bm.z+Math.cos(bm.a)*d,3.1,3.1,bm.len/steps+.8,bm.col,2);\n    }\n  }\n  for(const sh of localShocks){\n    const n=Math.min(20,8+sh.r*.8|0);\n    for(let j=0;j<n;j++){const a=j/n*6.283;DB.box(sh.x+Math.cos(a)*sh.r,.45,sh.z+Math.sin(a)*sh.r,1.1,.55,1.1,sh.col,2)}\n  }\n\n  // Скарб\n  if(serverTre){\n    const [tx,tz]=serverTre;\n    DB.box(tx,36,tz,1.7,72,1.7,'#6df0ff',2);\n    DB.box(tx,1,tz,2.8,2,1.8,'#8b4a12',4);DB.box(tx,2.2,tz,3.1,.5,2.1,'#ffe066',2);\n    DB.push();DB.t(tx,5+Math.sin(t*2.6)*.6,tz);DB.ry(t*2.2);DB.rx(.6);DB.box(0,0,0,1.6,1.6,1.6,'#6df0ff',2);DB.pop();\n  }\n\n  // Стрілка-навігатор над головою\n  if(started&&SET.partnerArrow&&GI.ok&&!serverCap){\n    const dx=GI.x-P.x,dz=GI.z-P.z;\n    if(dx*dx+dz*dz>14*14)drawArrow(DB,P.x,P.ship?18:P.y+10.5,P.z,Math.atan2(dx,dz),(ROLES[myRole]&&ROLES[myRole].accent)||'#ffd24c',t);\n  }\n\n  // Частинки\n  for(const p of parts){const s=p.s*Math.min(1,p.life*2.4);DB.box(p.x,p.y,p.z,s,s,s,p.c,2)}\n  DM.upload(DB);\n}\n\n/* ---------- підписи (DOM pool) ---------- */\nconst lbPool=new Map(),lbEl=$('labels');let lbFrame=0;\nfunction labels(VP){\n  lbFrame++;\n  const put=(key,x,y,z,html,cls,op=1,maxD=95)=>{\n    if((x-P.x)**2+(z-P.z)**2>maxD*maxD)return;\n    const w=VP[3]*x+VP[7]*y+VP[11]*z+VP[15];if(w<1)return;\n    const sx=((VP[0]*x+VP[4]*y+VP[8]*z+VP[12])/w*.5+.5)*W,sy=(.5-(VP[1]*x+VP[5]*y+VP[9]*z+VP[13])/w*.5)*H;\n    if(sx<-160||sx>W+160||sy<-90||sy>H+90)return;\n    let o=lbPool.get(key);\n    if(!o){o={e:document.createElement('div'),h:'',c:null,o:-1,k:'',hid:false,last:0};lbEl.appendChild(o.e);lbPool.set(key,o)}\n    if(o.h!==html){o.e.innerHTML=html;o.h=html}\n    if(o.c!==cls){o.e.className='lb '+(cls||'');o.c=cls}\n    if(o.o!==op){o.e.style.opacity=op;o.o=op}\n    const k=(sx|0)+'|'+(sy|0);\n    if(o.k!==k){o.k=k;o.e.style.transform=`translate(${sx|0}px,${sy|0}px) translate(-50%,-100%)`}\n    if(o.hid){o.e.style.display='';o.hid=false}\n    o.last=lbFrame;\n  };\n  if(started){\n    const W=WDATA(), cur=W.currency||'💰', myW=wallets[myRole]||0;\n    const items=ACTIVE_ITEMS(), belts=ACTIVE_BELTS();\n    for(const it of items){\n      if(OWNED.has(it.id))continue;\n      if(it.isl!==undefined&&!CAP.has(it.isl))continue;\n      if(!it.req.every(r=>OWNED.has(r)))continue;\n      put(it.id,it.btn[0],4.8,it.btn[1],`<b>${it.icon||'⭐'} ${it.name}</b><span class=\"p${myW>=it.price?'':' no'}\">${it.price?cur+' '+fmt(it.price):'БЕЗКОШТОВНО'}</span>`,'',1,80);\n    }\n    for(const b of belts)if(OWNED.has(b.gate)){\n      const rName=(ROLES[b.wallet]&&ROLES[b.wallet].name)||'СПІЛЬНА';\n      put('c'+b.key,b.cx,4.8,b.cz,b.auto&&OWNED.has(b.auto)?`<b>📦 Авто-збір</b>`:`<b>СКРИНЯ: ${rName.toUpperCase()}</b><span class=\"p\">${cur} ${fmt(chests[b.key]||0)}</span>`,'',1,95);\n    }\n    for(const I of W.islands){\n      if((P.x-I.x)**2+(P.z-I.z)**2<I.r*I.r)continue;\n      const sub=I.idx===0?(W.mode==='expedition'?'Табір Експедиції':'Домашня база'):CAP.has(I.idx)?'🚩 захоплено':I.bossType?'👑 Бос':I.cap?`${'★'.repeat(I.cap.stars)} · хвилі`:'фарм';\n      put('i'+I.idx,I.x,44,I.z,`<b>${I.name}</b>${sub}`,'',1,780);\n    }\n    for(const I of W.islands){\n      if(I.cap&&!CAP.has(I.idx)&&!serverCap){\n        const rel=I.reward&&RELICS[I.reward]?RELICS[I.reward]:null;\n        put('fg'+I.idx,I.x,23,I.z-8,`<b>⚔ Захопити: ${I.name}</b>${rel?rel.icon+' '+rel.name:''}`,'',1,85);\n      }\n    }\n    for(const p of serverPlayers){\n      const [id,role,name,x,y,z,,hp,riding,,,,,,,,,,isAway]=p;\n      if(id===myId)continue;\n      const R=ROLES[role]||ROLES.fire;\n      const py=riding?24:10.0;\n      const pTag=isAway?' (АФК)':'';\n      const mh=meta.maxHp||200;\n      const hpBar=`<div class=\"bar\"><i style=\"width:${Math.max(0,Math.min(100,hp/mh*100)).toFixed(0)}%;background:${R.color}\"></i></div>`;\n      put('p'+id,x,py,z,`<b>${R.icon} ${esc(name)}${pTag}</b>${hpBar}`,'',1,220);\n    }\n    for(const e of serverEnemies){\n      const [uid,type,,x,z,,hp,max,,,,,,,,,,,,mark,,boss]=e;\n      if(boss)continue;\n      const T0=ENEMY_TYPES[type]||ENEMY_TYPES.shield_corsair;\n      const mr=mark>0?ROLES[ROLE_ORDER[mark-1]]:null;\n      const mk=mr?`<span class=\"mk\">${mr.icon}</span>`:'';\n      put('e'+uid,x,6.2*(T0.sc||1)+1,z,`${T0.name}${mk}<div class=\"bar\"><i style=\"width:${Math.max(0,hp/max*100).toFixed(0)}%\"></i></div>`,'',1,75);\n    }\n    if(serverTre)put('tre',serverTre[0],9,serverTre[1],`<b>💎 Скарб</b><span class=\"p\">${Math.round(Math.hypot(serverTre[0]-P.x,serverTre[1]-P.z))} м</span>`,'',1,800);\n    for(const f of floats)put(f.id,f.x,f.y+f.t*4.2,f.z,f.txt,'float'+(f.ov?' ov':''),Math.min(1,(1.25-f.t)*2.3),320);\n  }\n  for(const [k,o] of lbPool)if(o.last!==lbFrame){\n    if(!o.hid){o.e.style.display='none';o.hid=true}\n    if(lbFrame-o.last>200){o.e.remove();lbPool.delete(k)}\n  }\n}\n\n/* ---------- мінікарта ---------- */\nconst mapC=$('map').getContext('2d'),mapBg=document.createElement('canvas');mapBg.width=mapBg.height=236;\nconst MS=.215,MCX=50,MCZ=-310,MX=x=>118+(x-MCX)*MS,MZ=z=>118+(z-MCZ)*MS;\nfunction drawMapBg(){\n  const g=mapBg.getContext('2d');g.clearRect(0,0,236,236);\n  g.font='bold 14px system-ui';g.textAlign='center';g.textBaseline='middle';\n  for(const I of WDATA().islands){\n    g.beginPath();g.arc(MX(I.x),MZ(I.z),Math.max(10,I.r*MS),0,7);\n    g.fillStyle=I.idx===0?(worldId===2?'#1b7a68':'#ff7b24'):CAP.has(I.idx)?'#35c759':I.bossType?'#d9384a':I.accent||'#3a7ca5';\n    g.fill();g.lineWidth=2.5;g.strokeStyle=I.sand||'#fff';g.stroke();\n    g.fillStyle='#fff';g.fillText(I.idx===0?'🏠':CAP.has(I.idx)?'🚩':I.bossType?'👑':'⚔',MX(I.x),MZ(I.z));\n  }\n}\nlet mapT=0;\nfunction minimap(dt){\n  mapT-=dt;if(mapT>0)return;mapT=.1;\n  if(mapDirty){mapDirty=false;drawMapBg()}\n  const g=mapC;g.clearRect(0,0,236,236);g.drawImage(mapBg,0,0);\n  for(const p of serverPlayers){\n    if(p[0]===myId)continue;\n    g.beginPath();g.arc(MX(p[3]),MZ(p[5]),5.5,0,7);g.fillStyle=(ROLES[p[1]]&&ROLES[p[1]].color)||'#3bb8ff';g.fill();g.lineWidth=2;g.strokeStyle='#000';g.stroke();\n  }\n  if(serverTre){g.font='bold 18px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillText('💎',MX(serverTre[0]),MZ(serverTre[1]))}\n  g.save();g.translate(MX(P.x),MZ(P.z));g.rotate(Math.PI-(P.ship?P.syaw:P.yaw));\n  g.beginPath();g.moveTo(0,-10);g.lineTo(7,8);g.lineTo(0,3.5);g.lineTo(-7,8);g.closePath();\n  g.fillStyle='#fff';g.strokeStyle='#000';g.lineWidth=2;g.fill();g.stroke();g.restore();\n}\n\n/* ---------- HUD (кешований контекст ~10 Гц — без лагів біля кораблів і островів!) ---------- */\nconst GI={txt:'',x:0,z:0,ok:false};\nlet hudT=0,ctxT=0,lastCtxKey='';\nfunction computeGoal(){\n  GI.ok=false;\n  const W=WDATA(), cur=W.currency||'💰';\n  if(serverGigaT>0){\n    GI.txt=`☠ ФІНАЛЬНИЙ ГІГА-БОС: СТАДІЯ II через ${serverGigaT.toFixed(1)} с!`;\n    return;\n  }\n  if(serverCap){\n    const I=W.islands[serverCap[0]];\n    GI.txt=serverCap[2]>0?`🌊 ${I.name}: хвиля ${serverCap[1]+1}/${I.cap.waves.length} через ${Math.ceil(serverCap[2])} с`:`🌊 ${I.name}: хвиля ${serverCap[1]+1}/${I.cap.waves.length}`;\n    return;\n  }\n  if(serverTre){\n    const d=Math.round(Math.hypot(serverTre[0]-P.x,serverTre[1]-P.z));\n    if(d<180){GI.txt=`💎 Скарб поруч — ${d} м`;GI.x=serverTre[0];GI.z=serverTre[1];GI.ok=true;return}\n  }\n  const items=ACTIVE_ITEMS();\n  if(W.mode==='expedition'){\n    const nextIsl=W.islands.find(I=>I.cap&&!CAP.has(I.idx));\n    if(nextIsl){GI.txt=`🪷 Печатка: ${nextIsl.name} (${CAP.size}/${W.islands.filter(i=>i.cap).length})`;GI.x=nextIsl.x;GI.z=nextIsl.z-8;GI.ok=true;return}\n    const av=items.filter(it=>!OWNED.has(it.id)&&(it.isl===undefined||CAP.has(it.isl))&&it.req.every(r=>OWNED.has(r)));\n    if(av.length){GI.txt=`🔮 Руна: ${av[0].name} — ${cur} ${fmt(av[0].price)}`;GI.x=av[0].btn[0];GI.z=av[0].btn[1];GI.ok=true;return}\n    GI.txt=meta.canRebirth?'👑 Доступне Вознесіння!':'🏆 Експедицію завершено!';\n    return;\n  }\n  const av=items.filter(it=>!OWNED.has(it.id)&&(it.isl===undefined||CAP.has(it.isl))&&it.req.every(r=>OWNED.has(r)));\n  const mine=av.filter(it=>it.side===myRole||it.side==='both').sort((a,b)=>a.price-b.price);\n  const pick=mine[0]||av[0];\n  if(pick){GI.txt=`🎯 ${pick.name} — ${pick.price?cur+' '+fmt(pick.price):'безкоштовно'}`;GI.x=pick.btn[0];GI.z=pick.btn[1];GI.ok=true;return}\n  const nextIsl=W.islands.find(I=>I.cap&&!CAP.has(I.idx));\n  if(nextIsl&&OWNED.has(W.prefix+'ship')){GI.txt=`⚔ Захопити: ${nextIsl.name}`;GI.x=nextIsl.x;GI.z=nextIsl.z-8;GI.ok=true;return}\n  GI.txt=meta.canRebirth?'👑 Доступне Переродження!':'🏆 Усе збудовано й захоплено!';\n}\n\nfunction updateHud(dt){\n  const W=WDATA(), R=ROLES[myRole]||ROLES.fire, cur=W.currency||'💰';\n  setT($('myRoleLabel'),`${R.icon} ${R.name}`);\n  setT($('synBadge'),W.mode==='expedition'?`🪷 ${CAP.size}/${W.islands.filter(i=>i.cap).length}`:`⚛ x${(meta.synergy||1).toFixed(2)}`);\n  setT($('money'),cur+' '+fmt(wallets[myRole]||0));\n  const myRate=((meta.incomeRate&&meta.incomeRate[myRole])||0)+((meta.incomeRate&&meta.incomeRate.shared)||0);\n  setT($('rate'),W.mode==='expedition'?'Експедиція · бої і печатки':`+${fmt(myRate)} / сек`);\n\n  const mh=meta.maxHp||200;\n  const hw=Math.max(0,Math.min(100,P.hp/mh*100)).toFixed(0)+'%';\n  $('hp').firstElementChild.style.width=hw;\n  const drPct=Math.round((meta.dr||0)*100);\n  setT($('hp').lastElementChild,`❤ ${Math.ceil(P.hp)} / ${mh}${drPct?` · 🛡-${drPct}%`:''}`);\n\n  // Унікальна шкала ресурсу стихії (Жар / Заряд / Тінь / Імпульс)\n  const me=serverPlayers.find(p=>p[0]===myId);\n  const resVal=me?(me[19]||0):0, resState=me?(me[20]||''):'';\n  const rb=$('resBar');\n  if(rb){\n    rb.firstElementChild.style.width=Math.max(0,Math.min(100,resVal))+'%';\n    rb.firstElementChild.style.background=resState==='ОПІК!'?'#ff3b26':resState==='ПАРИРУВАННЯ'?'#ff4f9a':R.resCol;\n    setT(rb.lastElementChild,`${R.resName}: ${resVal}%${resState?' · '+resState:''}`);\n  }\n\n  // Напарник (ТІЛЬКИ живий гравець — без бота в соло!)\n  const partner=serverPlayers.find(p=>p[0]!==myId);\n  if(partner){\n    const pR=ROLES[partner[1]]||ROLES.thunder;\n    const pTag=partner[18]?' (АФК)':'';\n    setT($('ptName'),`${pR.icon} ${partner[2]}${pTag}`);\n    setT($('ptMoney'),cur+' '+fmt(wallets[partner[1]]||0));\n    const ptHpEl=$('ptHp');\n    setD(ptHpEl,'block');\n    const php=partner[7]||0;\n    ptHpEl.firstElementChild.style.width=Math.max(0,Math.min(100,php/mh*100)).toFixed(0)+'%';\n    ptHpEl.firstElementChild.style.background=pR.color;\n    setT(ptHpEl.lastElementChild,`❤ ${Math.ceil(php)} / ${mh}`);\n  }else{\n    setT($('ptName'),'👤 Соло · 2-й слот вільний');\n    setT($('ptMoney'),'');\n    setD($('ptHp'),'none');\n  }\n  setT($('relicRow'),`${W.mode==='expedition'?'Печаток / Рун':'Реліквій'}: ${RELICS_ON.size} · Островів: ${CAP.size}/${W.islands.filter(i=>i.cap).length}`);\n\n  // Згортуваний бос-бар (клік/тап перемикає .collapsed!)\n  const bb=$('bossBar');\n  const boss=serverEnemies.find(e=>e[20]===1&&(e[3]-P.x)**2+(e[4]-P.z)**2<115*115);\n  if(serverGigaT>0){\n    setD(bb,'block');\n    setT($('bbName'),`☠ ПРОБУДЖЕННЯ СТАДІЇ II... ${serverGigaT.toFixed(1)}с`);\n    setT($('bbMeta'),'');\n    $('bbFill').style.width='100%';\n    setT($('bbTxt'),'');\n  }else if(boss){\n    const T0=ENEMY_TYPES[boss[1]]||{};\n    const pct=Math.max(0,boss[6]/boss[7]*100).toFixed(0);\n    setD(bb,'block');\n    if(bb.classList.contains('collapsed')){\n      setT($('bbName'),`${T0.icon||'👑'} ${T0.name||'Бос'} · ${pct}% ▾`);\n    }else{\n      setT($('bbName'),`${T0.icon||'👑'} ${T0.name||'Бос'} ▴`);\n      const mr=boss[18]>0?ROLES[ROLE_ORDER[boss[18]-1]]:null;\n      const tr=boss[19]>0?ROLES[ROLE_ORDER[boss[19]-1]]:null;\n      const mk=mr?` · ${mr.icon} Мітка`:'';\n      const tg=tr?` · Ціль: ${tr.icon}`:'';\n      const pr=boss[16]===2?' · ⚠ ПАРИРУЄ':'';\n      setT($('bbMeta'),`Фаза ${boss[17]+1}${mk}${tg}${pr}`);\n      $('bbFill').style.width=pct+'%';\n      setT($('bbTxt'),`${fmt(boss[6])} / ${fmt(boss[7])}`);\n    }\n  }else setD(bb,'none');\n\n  hudT-=dt;\n  if(hudT<=0){hudT=.25;computeGoal();setT($('goal'),GI.txt)}\n\n  // Кулдауни 3 скілів\n  const cds=me?me[15]:[0,0,0];\n  for(let i=1;i<=3;i++){\n    const b=$('bSk'+i), sm=b.querySelector('small');\n    const c=cds[i-1]||0;\n    setD(sm,c>0.05?'flex':'none');\n    if(c>0.05)setT(sm,String(Math.ceil(c)));\n  }\n\n  // Тротлінг перевірок близькості корабля / острова / захоплення (10 Гц + кеш стану)\n  ctxT-=dt;\n  if(ctxT<=0){\n    ctxT=0.1;\n    let txt='',icon='';\n    const hasSword=OWNED.has(W.prefix+'sword');\n    if(P.ship){const I=nearIsland();if(I){txt='🏝 Зійти: '+I.name;icon='🏝'}}\n    else if(capHere()){txt='⚔ Почати захоплення';icon='🚩'}\n    else if(OWNED.has(W.prefix+'ship')&&(P.x-P.sx)**2+(P.z-P.sz)**2<21*21){txt='⛵ Сісти в корабель';icon='⛵'}\n    const key=txt+'|'+icon+'|'+P.ship+'|'+hasSword+'|'+(meta.canRebirth?1:0)+'|'+worldId;\n    if(key!==lastCtxKey){\n      lastCtxKey=key;\n      ctxTxt=txt;\n      setD($('bAct'),txt?'block':'none');setT($('bAct'),txt);\n      setT($('bMain'),txt?icon:hasSword?'⚔':'👊');\n      $('bMain').classList.toggle('ctx',!!txt);\n      setD($('bJump'),P.ship?'none':'flex');\n      setD($('bReb'),meta.canRebirth?'block':'none');\n      setT($('bReb'),worldId===1?'👑 ПЕРЕРОДИТИСЯ → СВІТ II':'👑 ВОЗНЕСІННЯ → СВІТ I');\n    }\n  }\n  minimap(dt);\n}\n\n/* ---------- рендер кадру ---------- */\nconst FOG=[.64,.85,.98],TINT=[1,1,1],ZEN=[.14,.48,.92],HOR=[.68,.88,.99];\nlet dayK=1;\nfunction updateDayNight(t){\n  const pal=WDATA().palette;\n  if(SET.timeMode===1)dayK=1;\n  else if(SET.timeMode===2)dayK=0.45;\n  else if(SET.timeMode===3)dayK=0.05;\n  else{const ph=Math.sin(t*.02+0.9);dayK=Math.min(1,Math.max(0,.5+ph*.75))}\n  for(let i=0;i<3;i++){\n    if(dayK>=0.5){\n      const k=(dayK-0.5)*2;\n      FOG[i]=pal.sunsetFog[i]+(pal.dayFog[i]-pal.sunsetFog[i])*k;\n      TINT[i]=pal.sunsetTint[i]+(pal.dayTint[i]-pal.sunsetTint[i])*k;\n    }else{\n      const k=dayK*2;\n      FOG[i]=pal.nightFog[i]+(pal.sunsetFog[i]-pal.nightFog[i])*k;\n      TINT[i]=pal.nightTint[i]+(pal.sunsetTint[i]-pal.nightTint[i])*k;\n    }\n    ZEN[i]=pal.skyZenith[i]*(0.16+0.84*dayK);\n    HOR[i]=FOG[i];\n  }\n}\n\nlet fAcc=0,fN=0,fT=performance.now()+2500,last=performance.now();\nfunction adapt(fps){\n  if(SET.preset!==0)return;\n  if(fps<38&&autoRS>0.62){autoRS=Math.max(0.6,autoRS-0.1);layout()}\n  else if(fps>56&&autoRS<1){autoRS=Math.min(1,autoRS+0.06);layout()}\n}\n\nfunction frame(now){\n  requestAnimationFrame(frame);\n  if(SET.fpsCap>0 && now-last<(1000/SET.fpsCap)-2)return;\n  const raw=Math.min(.25,(now-last)/1000),dt=Math.min(.05,raw);last=now;\n  const t=now/1000;\n  if(started&&!document.hidden){fAcc+=raw;fN++;if(now-fT>2200){adapt(fN/fAcc);fAcc=0;fN=0;fT=now}}\n  if(started)update(dt,t);else camYaw+=dt*.14;\n  updateDayNight(t);\n  scene(t,dt);\n\n  const shOff=shakeMag>0?[(Math.random()-.5)*shakeMag,(Math.random()-.5)*shakeMag]:[0,0];\n  const fy=(P.ship?6.5:P.y+4.8)+shOff[1];\n  const dist=P.ship?camDist*1.85:camDist;\n  const cx=started?P.x:0,cz=started?P.z:0;\n  const eye=[cx+Math.sin(camYaw)*Math.cos(camPitch)*dist+shOff[0],Math.max(1.2,fy+Math.sin(camPitch)*dist),cz+Math.cos(camYaw)*Math.cos(camPitch)*dist];\n  const view=M.look(eye,[cx,fy,cz]);\n  const VP=M.mul(M.persp(1.02,W/H,.5,1800),view);\n  setFrustum(VP);\n\n  // Напрямні вектори камери для неба\n  const fwd=[-view[2],-view[6],-view[10]], rgt=[view[0],view[4],view[8]], upv=[view[1],view[5],view[9]];\n\n  const SR=touchDev?65:82;\n  const q=164/SH*2,lx=Math.round(cx/q)*q,lz=Math.round(cz/q)*q;\n  const L=M.mul(M.ortho(SR,10,270),M.look([lx+SUN[0]*135,SUN[1]*135,lz+SUN[2]*135],[lx,0,lz]));\n  const fogNear=140*(SET.fogDist/100), fogFar=560*(SET.fogDist/100);\n\n  gl.enable(gl.DEPTH_TEST);\n  if(SET.shadows>0){\n    gl.bindFramebuffer(gl.FRAMEBUFFER,shFb);\n    gl.viewport(0,0,SH,SH);gl.clear(gl.DEPTH_BUFFER_BIT);\n    gl.useProgram(pSh);gl.uniformMatrix4fv(uS.L,false,L);\n    for(const m of islandMeshes){const R=m.r+SR+80;if((m.cx-cx)**2+(m.cz-cz)**2<R*R)m.draw()}\n    DM.draw();\n    gl.bindFramebuffer(gl.FRAMEBUFFER,null);\n  }\n\n  gl.viewport(0,0,cv.width,cv.height);\n  gl.clearColor(FOG[0],FOG[1],FOG[2],1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);\n\n  // Небесний купол\n  gl.depthMask(false);\n  gl.useProgram(pSky);\n  gl.uniform3fv(uSk.Zen,ZEN);gl.uniform3fv(uSk.Hor,HOR);gl.uniform3fv(uSk.SunDir,SUN);\n  gl.uniform1f(uSk.Day,dayK);gl.uniform1f(uSk.T,t);gl.uniform1f(uSk.Aur,WDATA().palette.aurora||0);\n  gl.uniform1f(uSk.Aspect,W/H);gl.uniform3fv(uSk.Fwd,fwd);gl.uniform3fv(uSk.Right,rgt);gl.uniform3fv(uSk.Up,upv);\n  gl.bindVertexArray(skyVao);gl.drawArrays(gl.TRIANGLES,0,3);\n  gl.depthMask(true);\n\n  // Основна геометрія\n  gl.useProgram(pMain);\n  gl.uniformMatrix4fv(uM.VP,false,VP);gl.uniformMatrix4fv(uM.L,false,L);\n  gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,shTex);gl.uniform1i(uM.Sh,0);\n  gl.uniform3fv(uM.Sun,SUN);gl.uniform3fv(uM.Eye,eye);gl.uniform3fv(uM.Fog,FOG);gl.uniform3fv(uM.Tint,TINT);\n  gl.uniform1f(uM.T,t);gl.uniform1f(uM.SunK,dayK);gl.uniform1f(uM.ShOn,SET.shadows>0?1:0);\n  gl.uniform1f(uM.FogN,fogNear);gl.uniform1f(uM.FogF,fogFar);\n  for(const m of islandMeshes)if(inView(m.cx,14,m.cz,m.r+20))m.draw();\n  DM.draw();\n  if(SET.clouds)cloudM.draw();\n\n  // Вода з піною навколо островів\n  const pal=WDATA().palette;\n  gl.useProgram(pWater);\n  gl.uniformMatrix4fv(uW.VP,false,VP);gl.uniform1f(uW.T,t);gl.uniform1f(uW.WQ,SET.waterQ);\n  gl.uniform2f(uW.Off,Math.round(cx/water.S)*water.S,Math.round(cz/water.S)*water.S);\n  gl.uniform3fv(uW.Eye,eye);gl.uniform3fv(uW.Fog,FOG);gl.uniform3fv(uW.Tint,TINT);gl.uniform3fv(uW.Sun,SUN);\n  gl.uniform3fv(uW.Deep,pal.waterDeep);gl.uniform3fv(uW.Shal,pal.waterShallow);gl.uniform3fv(uW.Foam,pal.waterFoam);\n  gl.uniform1f(uW.FogN,fogNear);gl.uniform1f(uW.FogF,fogFar);gl.uniform1f(uW.SunK,dayK);\n  gl.uniform4fv(uW.Isl,islUniformData);\n  gl.bindVertexArray(water.vao);gl.drawElements(gl.TRIANGLES,water.n,gl.UNSIGNED_SHORT,0);\n\n  labels(VP);\n  if(started)updateHud(dt);\n}\n\n// Згортування бос-бара кліком/тапом під час бою\n$('bossBar').addEventListener('click',()=>{$('bossBar').classList.toggle('collapsed')});\n// Початкова сцена для фону лобі\nOWNED=new Set(['fire_d1']);\nmeta.activeRoles=['fire','thunder'];\nsyncHomeLayout();\nrebuildWorld();\nupdateSkillButtons();\ndocument.addEventListener('visibilitychange',()=>{\n  if(Net.state===2)netSend({t:'a',k:'away',v:document.hidden?1:0});\n});\nwindow.addEventListener('pagehide',()=>{\n  if(Net.state===2)netSend({t:'a',k:'away',v:1});\n});\nrequestAnimationFrame(frame);\n</script>\n</body>\n</html>\n";

// Спільні декларативні дані v2.0 для клієнта, Express-сервера і Cloudflare Worker.
// Жодних залежностей від браузера чи Node.js.

const SCHEMA_VERSION = 2;

const ROLES = {
  fire: {
    id: 'fire',
    name: 'Вогонь',
    short: 'Вогонь',
    icon: '🔥',
    color: '#ff5d1a',
    accent: '#ffd24c',
    resName: 'Жар',
    resCol: '#ff7a22',
    desc: 'Високий ризик: атаки розігрівають Жар (+урон), але на 100% — Опік. Скидай клапаном [R]!'
  },
  thunder: {
    id: 'thunder',
    name: 'Грім',
    short: 'Грім',
    icon: '⚡',
    color: '#34b6ff',
    accent: '#b78cff',
    resName: 'Заряд',
    resCol: '#4fd8ff',
    desc: 'Накопичуй Напругу в русі й став Громовідвід [R], щоб страчувати Провідні цілі [T].'
  },
  darkness: {
    id: 'darkness',
    name: 'Темрява',
    short: 'Темрява',
    icon: '🌑',
    color: '#9b5cff',
    accent: '#ff4f9a',
    resName: 'Тінь',
    resCol: '#c084ff',
    desc: 'Пакт крові й таймінгу: прив’язка [Q], вікно парирування [R] і чорна діра [T], що їсть снаряди.'
  },
  wind: {
    id: 'wind',
    name: 'Вітер',
    short: 'Вітер',
    icon: '🌪',
    color: '#2ce5b5',
    accent: '#d4fff0',
    resName: 'Імпульс',
    resCol: '#38f5b0',
    desc: 'Постійний рух живить Імпульс: бумеранг [Q], підкид від хвиль [R] і смерч [T].'
  }
};

const ROLE_ORDER = ['fire', 'thunder', 'darkness', 'wind'];

// 6 унікальних міжстихійних реакцій для будь-якої пари гравців
const REACTIONS = {
  'fire+thunder': { name: 'ПЕРЕВАНТАЖЕННЯ!', col: '#ffe066', dmgK: 2.35, rad: 12, stun: 0.7 },
  'fire+wind':    { name: 'ПОПЕЛЯСТИЙ СМЕРЧ!', col: '#ff9642', dmgK: 2.1, rad: 15, pull: true },
  'darkness+fire':{ name: 'ЗАТЕМНЕННЯ!', col: '#ff4fa3', dmgK: 2.6, rad: 11, heal: 0.12 },
  'darkness+thunder': { name: 'ШТОРМ ПОРОЖНЕЧІ!', col: '#b78cff', dmgK: 2.4, rad: 14, stun: 0.9 },
  'thunder+wind': { name: 'ІОНІЗОВАНИЙ ВИХОР!', col: '#6df0ff', dmgK: 2.15, rad: 16, pull: true },
  'darkness+wind':{ name: 'КРИК БЕЗОДНІ!', col: '#7ef5d8', dmgK: 2.45, rad: 14, stun: 0.6 }
};

function getReaction(r1, r2) {
  if (!r1 || !r2 || r1 === r2) return null;
  const k = [r1, r2].sort().join('+');
  return REACTIONS[k] || null;
}

// Знерфлена броня: максимум ~28% зниження шкоди, щоб кожен телеграф боса залишався небезпечним!
const RELICS = {
  // Світ I
  crab_armor:   { id: 'crab_armor',   world: 1, type: 'armor', name: 'Панцир Рифу', icon: '🛡', hp: 85,  dr: 0.06, spd: 0,    col: '#e85a3c', desc: '+85 HP · -6% шкоди' },
  coco_forge:   { id: 'coco_forge',   world: 1, type: 'armor', name: 'Попелястий Амулет', icon: '🔥', hp: 60,  dr: 0.03, spd: 0.04, col: '#ff8a2a', desc: '+60 HP · -3% шк. · +4% шв.' },
  ice_blade:    { id: 'ice_blade',    world: 1, type: 'sword', name: 'Крижаний Спис', icon: '🗡', dmgK: 1.4, col: '#6df0ff', desc: 'Шкода x1.4' },
  ash_skill2:   { id: 'ash_skill2',   world: 1, type: 'skill', slot: 2, name: 'Іскра Майстра', icon: '✨', desc: 'Відкриває 2-ге уміння [R]' },
  rune_armor:   { id: 'rune_armor',   world: 1, type: 'armor', name: 'Рунний Каркас', icon: '🛡', hp: 140, dr: 0.08, spd: 0.06, col: '#9b8aff', desc: '+140 HP · -8% шк. · +6% шв.' },
  tide_sword:   { id: 'tide_sword',   world: 1, type: 'sword', name: 'Лезо Маяка', icon: '⚔', dmgK: 1.75, col: '#35d0ff', desc: 'Шкода x1.75' },
  storm_ult:    { id: 'storm_ult',    world: 1, type: 'skill', slot: 3, name: 'Серце Шторму', icon: '💫', desc: 'Відкриває ульту [T]' },
  abyss_blade:  { id: 'abyss_blade',  world: 1, type: 'sword', name: 'Печатка Безодні', icon: '⚔', dmgK: 2.25, col: '#f05cff', desc: 'Шкода x2.25 · Брама у Світ II' },

  // Світ II (Експедиція Нефритової Безодні — реліквії й руни без конвеєрів)
  seal_lotus:   { id: 'seal_lotus',   world: 2, type: 'seal',  name: 'Печатка Лотоса', icon: '🪷', hp: 110, dr: 0.04, col: '#38f5b0', desc: 'Печатка I · +110 HP' },
  jade_armor:   { id: 'jade_armor',   world: 2, type: 'armor', name: 'Шкура Тигра', icon: '🛡', hp: 180, dr: 0.08, spd: 0.06, col: '#2ee59d', desc: '+180 HP · -8% шк.' },
  crystal_sigil:{ id: 'crystal_sigil',world: 2, type: 'seal',  name: 'Кристальна Печатка', icon: '💎', dmgK: 1.55, col: '#6cf8ff', desc: 'Печатка II · Шкода x1.55' },
  obs_armor:    { id: 'obs_armor',    world: 2, type: 'armor', name: 'Панцир Обсидіану', icon: '🛡', hp: 260, dr: 0.1,  spd: 0.05, col: '#ff8a2a', desc: '+260 HP · -10% шк.' },
  seal_pagoda:  { id: 'seal_pagoda',  world: 2, type: 'seal',  name: 'Печатка Пагоди', icon: '⛩', dmgK: 1.9, col: '#ff7b4a', desc: 'Печатка III · Шкода x1.9' },
  astral_oath:  { id: 'astral_oath',  world: 2, type: 'seal',  name: 'Астральний Обіт', icon: '🌟', hp: 190, dmgK: 1.65, col: '#ffe169', desc: 'Печатка IV · Ключ до Трону' },
  dragon_crown: { id: 'dragon_crown', world: 2, type: 'sword', name: 'Корона Левіафана', icon: '👑', dmgK: 2.8, col: '#ff52d9', desc: 'Шкода x2.8 · Вознесіння' }
};

// Не-клонні, механічно глибокі навички для всіх 4 стихій!
const ABILITIES = {
  fire: {
    1: { key: 'Q', icon: '🔥', name: 'Клеймо Вуглини', cd: 3.4, dmg: 120, range: 40, rad: 8,  kind: 'ember_brand', col: '#ff5d1a', heat: 24 },
    2: { key: 'R', icon: '♨',  name: 'Клапан Попелу',  cd: 6.2, dmg: 220, range: 22, rad: 15, kind: 'ash_vent',    col: '#ff962a', heat: -100 },
    3: { key: 'T', icon: '☀',  name: 'Серце Супернової', cd: 14, dmg: 190, range: 18, rad: 16, kind: 'supernova',  col: '#ffd24c', heat: 35 }
  },
  thunder: {
    1: { key: 'Q', icon: '⚡', name: 'Грозовий Ривок',  cd: 3.8, dmg: 155, range: 32, rad: 7,  kind: 'volt_dash',   col: '#4fd8ff', charge: -15 },
    2: { key: 'R', icon: '🗼', name: 'Громовідвід',     cd: 8.5, dmg: 135, range: 28, rad: 14, kind: 'rod_deploy',  col: '#ffe954', charge: -25 },
    3: { key: 'T', icon: '🌩', name: 'Екзекуція Шторму', cd: 13.5, dmg: 520, range: 52, rad: 18, kind: 'execute',   col: '#b78cff', charge: -40 }
  },
  darkness: {
    1: { key: 'Q', icon: '🌑', name: 'Зв’язок Душ',     cd: 4.0, dmg: 130, range: 36, rad: 8,  kind: 'soul_tether', col: '#b06cff', umbra: 20 },
    2: { key: 'R', icon: '🛡', name: 'Тіньова Завіса',  cd: 7.2, dmg: 380, range: 18, rad: 14, kind: 'umbral_veil', col: '#ff4f9a', umbra: -20 },
    3: { key: 'T', icon: '🕳', name: 'Розлом Безодні',  cd: 14.5, dmg: 340, range: 44, rad: 17, kind: 'void_rift',  col: '#7e3aff', umbra: -45 }
  },
  wind: {
    1: { key: 'Q', icon: '🪃', name: 'Серп Шквалу',     cd: 3.2, dmg: 135, range: 42, rad: 6,  kind: 'boomerang',   col: '#38f5b0', gale: 15 },
    2: { key: 'R', icon: '🦅', name: 'Око Бурі',        cd: 6.8, dmg: 260, range: 20, rad: 14, kind: 'updraft',     col: '#d4fff0', gale: -20 },
    3: { key: 'T', icon: '🌪', name: 'Небесний Вихор',  cd: 13.0, dmg: 165, range: 46, rad: 15, kind: 'tornado',    col: '#2ce5b5', gale: -35 }
  }
};

// Острівні унікальні архетипи ворогів та БЕЗПОДІБНІ боси (нуль спільних атак!)
const ENEMY_TYPES = {
  // ---- Світ I: унікальні вороги кожного острова ----
  shield_corsair: { name: 'Щитоносець', hp: 185, dmg: 22, sp: 8.8, sc: 1.05, rew: 420, shieldFront: true, atk: ['bash'], look: { skin: '#d89b72', shirt: '#6a2626', pants: '#272a33', band: '#b9c2cc', shield: '#7f8c9a', sword: '#cbd5e1', arch: 'shield' } },
  harpooner:      { name: 'Гарпунник',  hp: 130, dmg: 24, sp: 8.4, sc: 0.98, rew: 480, range: 24, atk: ['harpoon'], look: { skin: '#c48660', shirt: '#215463', pants: '#1b262c', band: '#ffd24c', spear: '#7dd3fc', arch: 'lean' } },

  shell_skitter:  { name: 'Панцирник',  hp: 170, dmg: 26, sp: 12.2, sc: 0.9, rew: 560, atk: ['skitter_rush'], look: { skin: '#ff6b4a', shirt: '#b83227', pants: '#5e1714', shell: '#e85a3c', arch: 'crab' } },
  bubbler:        { name: 'Бульбашник', hp: 145, dmg: 22, sp: 7.8, sc: 1.0, rew: 600, range: 22, atk: ['bubble_zone'], look: { skin: '#6df0ff', shirt: '#17607d', pants: '#0f394a', aura: '#2de0ff', glow: true, arch: 'orb' } },
  crab_spawn:     { name: 'Панцирне Маля', hp: 95, dmg: 24, sp: 13.5, sc: 0.62, rew: 120, kamikaze: true, atk: ['pop'], look: { skin: '#ff7b4a', shirt: '#d9382a', pants: '#6e1912', shell: '#ff9642', arch: 'crab' } },

  torch_bearer:   { name: 'Смолоскипник', hp: 195, dmg: 28, sp: 10.2, sc: 1.0, rew: 680, atk: ['fire_trail'], look: { skin: '#cf8c62', shirt: '#7c2d12', pants: '#292524', band: '#ff7a22', club: true, glow: true, aura: '#ff6a1a', arch: 'brute' } },
  slinger:        { name: 'Пращник',    hp: 140, dmg: 30, sp: 8.6, sc: 0.95, rew: 650, range: 26, atk: ['lob_rock'], look: { skin: '#d6a47a', shirt: '#4d7c0f', pants: '#292524', band: '#fde047', arch: 'lean' } },

  ice_lancer:     { name: 'Крижаний Списник', hp: 260, dmg: 34, sp: 11.4, sc: 1.08, rew: 920, atk: ['ice_lunge'], look: { skin: '#d7f4ff', shirt: '#1e5b8c', pants: '#13314c', spear: '#7ce8ff', aura: '#6df0ff', glow: true, arch: 'knight' } },
  frost_oracle:   { name: 'Морозний Віщун', hp: 210, dmg: 28, sp: 7.4, sc: 1.05, rew: 980, range: 25, atk: ['frost_dome'], look: { skin: '#b3e5ff', shirt: '#2b3e73', pants: '#162040', hat: '#1a2c54', aura: '#7ce8ff', glow: true, arch: 'mage' } },

  lava_beetle:    { name: 'Лавовий Жук', hp: 240, dmg: 38, sp: 11.8, sc: 0.95, rew: 1100, explodeDeath: true, atk: ['ember_bite'], look: { skin: '#2a1614', shirt: '#c92a1a', pants: '#1a0c0a', shell: '#ff6a1a', aura: '#ffae2a', glow: true, arch: 'crab' } },
  furnace_guard:  { name: 'Охоронець Горна', hp: 480, dmg: 40, sp: 8.2, sc: 1.38, rew: 1500, shieldFront: true, atk: ['slag_slam'], look: { skin: '#3b2420', shirt: '#8f2618', pants: '#211412', shield: '#ff6a1a', club: true, aura: '#ff6a1a', glow: true, arch: 'brute' } },

  rune_warden:    { name: 'Рунний Вартовий', hp: 360, dmg: 42, sp: 8.5, sc: 1.18, rew: 1650, range: 26, atk: ['rune_beam'], look: { skin: '#8d96a8', shirt: '#475569', pants: '#1e293b', aura: '#4ff3ff', glow: true, arch: 'golem' } },
  sculptor:       { name: 'Скульптор',  hp: 310, dmg: 34, sp: 7.8, sc: 1.12, rew: 1700, range: 24, atk: ['pillar_drop'], look: { skin: '#64748b', shirt: '#334155', pants: '#0f172a', hat: '#1e293b', aura: '#ffe14a', glow: true, arch: 'mage' } },

  beacon_phantom: { name: 'Маяковий Фантом', hp: 340, dmg: 48, sp: 12.6, sc: 1.05, rew: 2100, atk: ['blink_backstab'], look: { skin: '#a5b4fc', shirt: '#1e1b4b', pants: '#0f172a', cape: '#60a5fa', sword: '#7ce8ff', glow: true, arch: 'wraith' } },
  netter:         { name: 'Сітяр',      hp: 320, dmg: 34, sp: 9.0, sc: 1.05, rew: 1950, range: 23, atk: ['snare_net'], look: { skin: '#94a3b8', shirt: '#134e4a', pants: '#0c2e2c', aura: '#38f5b0', arch: 'lean' } },

  spark_catcher:  { name: 'Іскровий Ловець', hp: 440, dmg: 52, sp: 12.0, sc: 1.1, rew: 2600, atk: ['arc_hop'], look: { skin: '#c4b5fd', shirt: '#312e81', pants: '#1e1b4b', spear: '#ffe954', aura: '#48c8ff', glow: true, arch: 'knight' } },
  aether_pylon:   { name: 'Провідник Ефіру', hp: 520, dmg: 26, sp: 0, sc: 1.15, rew: 400, stationary: true, atk: ['pylon_pulse'], look: { skin: '#48c8ff', shirt: '#1e1b4b', pants: '#0f172a', aura: '#ffe954', glow: true, arch: 'pylon' } },

  silent_sentinel:{ name: 'Безмовний Страж', hp: 900, dmg: 64, sp: 10.2, sc: 1.45, rew: 4200, shieldFront: true, atk: ['sentinel_sweep'], look: { skin: '#1e1b2e', shirt: '#4c1d95', pants: '#09070f', cape: '#c084ff', sword: '#f05cff', aura: '#c084ff', glow: true, arch: 'knight' } },

  // ---- Світ I: Боси (ЖОДНИХ спільних атак!) ----
  crab: {
    name: 'Адмірал Крабобород', title: 'Володар Рифу', icon: '🦀',
    hp: 19000, dmg: 58, sp: 11.2, sc: 2.6, rew: 75000, boss: true, summon: [0.65, 0.32], summonType: 'crab_spawn',
    atk: ['claw_cross', 'shell_drift', 'foam_geyser'],
    look: { skin: '#e85a3c', shirt: '#1d2e6b', pants: '#151c3d', beard: '#f4f4f4', hat: '#14141c', claw: true, patch: true, cape: '#c92a2a', aura: '#ff6b4a', shell: '#c92a2a', arch: 'crab_boss' }
  },
  golem: {
    name: 'Кам’яний Голем', title: 'Охоронець Храму', icon: '🗿',
    hp: 36000, dmg: 76, sp: 8.8, sc: 2.9, rew: 210000, boss: true, summon: [],
    atk: ['tectonic_rift', 'stone_cage', 'megaton_arc'],
    look: { skin: '#64748b', shirt: '#475569', pants: '#1e293b', band: '#4ff3ff', club: true, glow: true, aura: '#4ff3ff', arch: 'golem_boss' }
  },
  stormlord: {
    name: 'Володар Шторму', title: 'Цитадель Бурі', icon: '⛈',
    hp: 58000, dmg: 92, sp: 11.8, sc: 2.65, rew: 580000, boss: true, summon: [0.7, 0.35], summonType: 'aether_pylon',
    atk: ['polar_corridor', 'judgment_tri', 'storm_waltz'],
    look: { skin: '#89a8ff', shirt: '#2b2066', pants: '#17113b', hat: '#14112e', sword: '#ffe954', cape: '#48c8ff', glow: true, aura: '#48c8ff', arch: 'storm_boss' }
  },
  // Фінальний Двостадійний Гіга-Бос Світу I
  titan_blade: {
    name: 'Вартовий Затемнення', title: 'Гіга-Бос · Стадія I', icon: '🗡',
    hp: 64000, dmg: 108, sp: 11.2, sc: 3.1, rew: 800000, boss: true, stage: 1, nextStage: 'abyss_archon', summon: [],
    atk: ['greatsword_cleave', 'arena_bisect', 'stance_parry'],
    look: { skin: '#1f1c2e', shirt: '#3b0764', pants: '#0c0a17', hat: '#11101d', sword: '#ff4f9a', cape: '#9b5cff', glow: true, aura: '#ff4f9a', arch: 'titan_boss' }
  },
  abyss_archon: {
    name: 'Архонт Безодні', title: 'Гіга-Бос · Стадія II', icon: '👁',
    hp: 110000, dmg: 132, sp: 12.2, sc: 3.4, rew: 2600000, boss: true, stage: 2, summon: [],
    atk: ['inferno_cross', 'starfall_barrage', 'gravity_well', 'void_frenzy'],
    look: { skin: '#0f0a1a', shirt: '#581c87', pants: '#050308', tent: true, sword: '#ffe169', cape: '#f05cff', glow: true, aura: '#f05cff', arch: 'archon_boss' }
  },

  // ---- Світ II: Експедиція (повністю нові вороги й боси) ----
  lotus_spore:      { name: 'Споровик Лотоса', hp: 620, dmg: 54, sp: 9.8, sc: 1.0, rew: 950, explodeDeath: true, atk: ['spore_puff'], look: { skin: '#a8f7e4', shirt: '#0f766e', pants: '#0a3a37', aura: '#38f5b0', glow: true, arch: 'orb' } },
  jade_stalker:     { name: 'Слідопит Нефриту', hp: 780, dmg: 64, sp: 13.0, sc: 1.12, rew: 1250, atk: ['blade_flurry'], look: { skin: '#d8f5ea', shirt: '#115e59', pants: '#082f2d', spear: '#2ee59d', aura: '#38f5b0', glow: true, arch: 'wraith' } },
  crystal_devourer: { name: 'Кристальний Пожирач', hp: 960, dmg: 68, sp: 9.2, sc: 1.28, rew: 1500, splitDeath: true, atk: ['crystal_spit'], look: { skin: '#67e8f9', shirt: '#155e75', pants: '#083344', shell: '#22d3ee', aura: '#a5f3fc', glow: true, arch: 'golem' } },
  paper_golem:      { name: 'Паперовий Голем', hp: 420, dmg: 58, sp: 11.4, sc: 1.0, rew: 500, atk: ['talisman_seal'], look: { skin: '#fef3c7', shirt: '#d97706', pants: '#78350f', aura: '#ff5d1a', glow: true, arch: 'mage' } },
  astral_monk:      { name: 'Астральний Монах', hp: 1180, dmg: 78, sp: 11.6, sc: 1.2, rew: 2100, range: 22, atk: ['astral_orb'], look: { skin: '#fef08a', shirt: '#713f12', pants: '#271a0b', cape: '#ffe169', aura: '#ffe169', glow: true, arch: 'mage' } },
  dragon_guard:     { name: 'Варта Трону', hp: 1650, dmg: 92, sp: 10.6, sc: 1.48, rew: 2900, shieldFront: true, atk: ['jade_cleave'], look: { skin: '#134e4a', shirt: '#0d9488', pants: '#042f2e', shield: '#ffe169', sword: '#38f5b0', aura: '#ffe169', glow: true, arch: 'knight' } },

  // Світ II: Боси
  tiger: {
    name: 'Нефритовий Тигр', title: 'Мисливець Скелі', icon: '🐯',
    hp: 98000, dmg: 122, sp: 13.4, sc: 2.7, rew: 12000, boss: true, summon: [],
    atk: ['pounce_triad', 'blade_trail', 'scent_hunt'],
    look: { skin: '#38f5b0', shirt: '#0e4a44', pants: '#092d29', beard: '#e8fff5', claw: true, cape: '#ffd24c', glow: true, aura: '#38f5b0', arch: 'tiger_boss' }
  },
  keeper: {
    name: 'Хранитель Печатки', title: 'Обсидіанова Пагода', icon: '👹',
    hp: 155000, dmg: 148, sp: 10.8, sc: 2.95, rew: 24000, boss: true, summon: [0.64, 0.3], summonType: 'paper_golem',
    atk: ['mirror_clones', 'shrinking_ring', 'reverse_pull'],
    look: { skin: '#382a3b', shirt: '#9c261c', pants: '#1f1821', hat: '#1a1216', club: true, cape: '#ff8a2a', glow: true, aura: '#ff6a1a', arch: 'keeper_boss' }
  },
  // Фінальний Двостадійний Гіга-Бос Світу II
  jade_shogun: {
    name: 'Шьогун Нефриту', title: 'Гіга-Бос · Стадія I', icon: '⚔',
    hp: 185000, dmg: 168, sp: 12.6, sc: 3.15, rew: 35000, boss: true, stage: 1, nextStage: 'celestial_leviathan', summon: [],
    atk: ['iaijutsu_dash', 'bamboo_tempest', 'crimson_seal'],
    look: { skin: '#0f2926', shirt: '#115e59', pants: '#061c1a', hat: '#ffe169', sword: '#38f5b0', cape: '#ff4f4f', glow: true, aura: '#38f5b0', arch: 'shogun_boss' }
  },
  celestial_leviathan: {
    name: 'Небесний Левіафан', title: 'Гіга-Бос · Стадія II', icon: '🐉',
    hp: 295000, dmg: 205, sp: 12.8, sc: 3.55, rew: 90000, boss: true, stage: 2, summon: [],
    atk: ['sky_maelstrom', 'prism_beams', 'rift_collapse', 'celestial_rain'],
    look: { skin: '#16d6a0', shirt: '#0f3d3e', pants: '#061f20', tent: true, sword: '#ffe169', cape: '#ff52d9', glow: true, aura: '#ffe169', arch: 'leviathan_boss' }
  }
};

// Генератор крила домашньої бази Світу I під конкретну стихію (одна у соло, дві у коопі!)
function makeElementWing(role, sideSign) {
  const R = ROLES[role];
  const dir = -sideSign; // left wing moves right (+1), right wing moves left (-1)
  const xs = [50, 40, 30, 20].map(v => v * sideSign);
  const upXs = [34, 24].map(v => v * sideSign);
  const pref = role + '_';
  const droppers = [
    { id: pref + 'd1', x: xs[0], z: 34, val: 14, col: R.color, el: role, name: `${R.name}: Витік I`, price: 0, req: [] },
    { id: pref + 'd2', x: xs[1], z: 34, val: 34, col: R.accent, el: role, name: `${R.name}: Реактор II`, price: 150, req: [pref + 'd1'] },
    { id: pref + 'd3', x: xs[2], z: 34, val: 88, col: R.color, el: role, name: `${R.name}: Конденсатор III`, price: 1150, req: [pref + 'up1'] },
    { id: pref + 'can', x: xs[3], z: 34, val: 260, col: '#242936', el: role, cannon: true, name: `${R.name}: Гармата IV`, price: 7200, req: [pref + 'd3'] }
  ];
  const upg = [
    { id: pref + 'up1', x: upXs[0], z: 26, k: 2, col: R.accent, name: `${R.name}: Підсилювач x2`, price: 480, req: [pref + 'd2'] },
    { id: pref + 'up2', x: upXs[1], z: 26, k: 2.5, col: R.color, name: `${R.name}: Призма x2.5`, price: 14500, req: [pref + 'can'] }
  ];
  const items = [];
  droppers.forEach((d, idx) => {
    items.push({ id: d.id, side: role, name: d.name, icon: R.icon, price: d.price, req: d.req, btn: [d.x, 17], kind: idx === 0 ? 'belt_' + sideSign : 'dropper', d, wing: sideSign });
  });
  upg.forEach(u => {
    items.push({ id: u.id, side: role, name: u.name, icon: '💎', price: u.price, req: u.req, btn: [u.x, 17], kind: 'arch', u, wing: sideSign });
  });
  items.push({
    id: pref + 'auto', side: role, name: `${R.name}: Авто-збір`, icon: '📦',
    price: 22000, req: [pref + 'up2'], btn: [11 * sideSign, 10], kind: 'auto_' + sideSign, wing: sideSign
  });
  items.push({
    id: 'shrine_' + role, side: role, name: `Вівтар: ${R.name} (+22% шк.)`, icon: R.icon,
    price: 8800, req: ['ship'], btn: [20 * sideSign, -24], kind: 'shrine', wing: sideSign
  });
  const belt = {
    key: role, gate: pref + 'd1', auto: pref + 'auto', wallet: role, dir, sideSign,
    z: 26, startX: 50 * sideSign, end: 11 * sideSign, cx: 7 * sideSign, cz: 19, hx: 7 * sideSign, hz: 26, dt: 1.3,
    droppers, upg
  };
  return { items, belt };
}

function buildHomeWings(activeRoles) {
  // activeRoles: array of 1 or 2 roles, e.g. ['darkness'] or ['fire', 'wind']
  const list = activeRoles && activeRoles.length ? activeRoles : ['fire'];
  const items = [];
  const belts = [];
  if (list.length === 1) {
    // Соло-режим: тільки крило твоєї стихії (по центру ліворуч без пустої половини!)
    const w = makeElementWing(list[0], -1);
    items.push(...w.items);
    belts.push(w.belt);
  } else {
    const wL = makeElementWing(list[0], -1);
    const wR = makeElementWing(list[1], 1);
    items.push(...wL.items, ...wR.items);
    belts.push(wL.belt, wR.belt);
  }
  return { items, belts };
}

function buildWorlds() {
  // ================= СВІТ I: СОЛОНІ МОРЯ =================
  const w1Items = [
    { id: 'walls',   side: 'both', name: 'Стихійний Частокіл', icon: '🧱', price: 280,   req: [], btn: [0, 2], kind: 'walls' },
    { id: 'sword',   side: 'both', name: 'Кузня Клинків',      icon: '⚔',  price: 1200,  req: ['walls'], btn: [-14, -4], kind: 'sword' },
    { id: 'ship',    side: 'both', name: 'Причал і Корабель',  icon: '⛵', price: 2600,  req: ['sword'], btn: [0, -45], kind: 'ship' },
    { id: 'synergy', side: 'both', name: 'Ядро Синергії (x1.5)', icon: '⚛', price: 4800,  req: ['ship'], btn: [0, 14], kind: 'synergy', synK: 1.5 },
    { id: 'tavern',  side: 'both', name: 'Таверна Моря (+60/с)', icon: '🏮', price: 8200, req: ['synergy'], btn: [-30, -10], inc: 60, kind: 'tavern' },
    { id: 'tower',   side: 'both', name: 'Стихійний Маяк (+280/с)', icon: '🗼', price: 26000, req: ['tavern'], btn: [30, -10], inc: 280, kind: 'tower' },
    { id: 'fort',    side: 'both', name: 'Фортеця Стихії (x1.4)', icon: '🏰', price: 78000, req: ['tower'], btn: [0, -32], kind: 'fort' }
  ];

  const w1Islands = [
    { idx: 0, x: 0,    z: 0,    r: 68, h: 0, grass: '#3a9b47', sand: '#dfc07a', accent: '#ff6a1a', name: 'База Стихії', desc: 'Домашній острів', prop: 'home' },
    { idx: 1, x: -135, z: -120, r: 34, h: 0, grass: '#6e7648', sand: '#cdb37c', accent: '#8e2f2f', name: 'Бухта Скелета', rule: 'fog_lantern', ruleTxt: 'Туманна засідка: щитоносці блокують спереду', prop: 'bandit',
      cap: { stars: 1, waves: [{ shield_corsair: 2, harpooner: 1 }, { shield_corsair: 2, harpooner: 2 }] } },
    { idx: 2, x: -95,  z: -245, r: 42, h: 0, grass: '#d2b47c', sand: '#e3c78a', accent: '#ff6b4a', name: 'Риф Крабоборода', reward: 'crab_armor', bossType: 'crab', rule: 'tide_flood', ruleTxt: 'Приплив: край арени завдає шкоди під час хвилі', prop: 'crab',
      cap: { stars: 2, waves: [{ shell_skitter: 3, bubbler: 2 }, { crab: 1, shell_skitter: 2 }] } },
    { idx: 3, x: 145,  z: -125, r: 36, h: 0, grass: '#479448', sand: '#e4cc88', accent: '#ff8a2a', name: 'Кокосова Затока', reward: 'coco_forge', rule: 'totem_shield', ruleTxt: 'Жар: тотеми вулкана періодично підпалюють землю', prop: 'palm',
      cap: { stars: 1, waves: [{ torch_bearer: 2, slinger: 2 }, { torch_bearer: 3, slinger: 2 }] } },
    { idx: 4, x: 180,  z: -270, r: 38, h: 0, grass: '#c6e6f5', sand: '#9fd0ec', accent: '#48c8ff', name: 'Крижаний Клик', reward: 'ice_blade', rule: 'ice_slide', ruleTxt: 'Ожеледиця: підвищена інерція руху!', prop: 'ice',
      cap: { stars: 2, waves: [{ ice_lancer: 3, frost_oracle: 1 }, { ice_lancer: 3, frost_oracle: 2 }] } },
    { idx: 5, x: 50,   z: -335, r: 38, h: 0, grass: '#3a2b28', sand: '#5a3a30', accent: '#ff5d1a', name: 'Попелястий Острів', reward: 'ash_skill2', rule: 'ash_cover', ruleTxt: 'Попелясті бурі: ховайся біля центральних колон', prop: 'ash',
      cap: { stars: 2, waves: [{ lava_beetle: 3, furnace_guard: 1 }, { lava_beetle: 4, furnace_guard: 2 }] } },
    { idx: 6, x: -205, z: -380, r: 46, h: 0, grass: '#6e7688', sand: '#98a1b5', accent: '#4ff3ff', name: 'Храм Скель', reward: 'rune_armor', bossType: 'golem', rule: 'resonance_crystals', ruleTxt: 'Рунні кристали підсилюють боса — руйнуй їх!', prop: 'temple',
      cap: { stars: 3, waves: [{ rune_warden: 2, sculptor: 2 }, { golem: 1, rune_warden: 1 }] } },
    { idx: 7, x: 255,  z: -410, r: 40, h: 0, grass: '#2d545a', sand: '#6f9ea3', accent: '#35d0ff', name: 'Затонулий Маяк', reward: 'tide_sword', rule: 'lighthouse_beam', ruleTxt: 'Промінь маяка обертається та обпалює цілі', prop: 'lighthouse',
      cap: { stars: 3, waves: [{ beacon_phantom: 3, netter: 2 }, { beacon_phantom: 3, netter: 2 }] } },
    { idx: 8, x: 25,   z: -475, r: 46, h: 0, grass: '#2f2957', sand: '#564785', accent: '#ffe954', name: 'Цитадель Бурі', reward: 'storm_ult', bossType: 'stormlord', rule: 'storm_pillars', ruleTxt: 'Грозові стовпи посилюють шторм — бий Провідники', prop: 'storm',
      cap: { stars: 4, waves: [{ spark_catcher: 3, aether_pylon: 1 }, { stormlord: 1, spark_catcher: 1 }] } },
    { idx: 9, x: 25,   z: -625, r: 58, h: 0, grass: '#1e162e', sand: '#3b2447', accent: '#f05cff', name: 'Трон Безодні', reward: 'abyss_blade', bossType: 'titan_blade', gigaBoss: true, rule: 'giga_arena', ruleTxt: 'ДВОСТАДІЙНИЙ ГІГА-БОС: Титан → Архонт Безодні!', prop: 'abyss',
      cap: { stars: 5, waves: [{ silent_sentinel: 2 }, { titan_blade: 1 }] } }
  ];

  // ================= СВІТ II: ЕКСПЕДИЦІЯ НЕФРИТОВОЇ БЕЗОДНІ (без конвеєрів!) =================
  const w2Items = [
    { id: 'w2_ship',    side: 'both', name: 'Нефритовий Барк', icon: '⛵', price: 250,  req: [], btn: [0, -45], kind: 'ship' },
    { id: 'w2_sword',   side: 'both', name: 'Кузня Рун',       icon: '⚔',  price: 450,  req: [], btn: [-16, -6], kind: 'sword' },
    { id: 'w2_rune_hp', side: 'both', name: 'Руна Життя (+140 HP)', icon: '❤', price: 900, req: ['w2_sword'], btn: [16, -6], kind: 'rune', bonusHp: 140 },
    { id: 'w2_rune_dm', side: 'both', name: 'Руна Клинка (+30% шк.)', icon: '🗡', price: 1600, req: ['w2_rune_hp'], btn: [-16, 12], kind: 'rune', bonusDmgK: 1.3 },
    { id: 'w2_rune_sp', side: 'both', name: 'Руна Вітру (+14% шв.)', icon: '🌪', price: 2400, req: ['w2_rune_dm'], btn: [16, 12], kind: 'rune', bonusSpd: 0.14 },
    { id: 'w2_rune_dr', side: 'both', name: 'Руна Панцира (-7% шк.)', icon: '🛡', price: 3800, req: ['w2_rune_sp'], btn: [0, 22], kind: 'rune', bonusDr: 0.07 },
    { id: 'w2_altar',   side: 'both', name: 'Алтар Вознесіння (+1000 шк. осколки)', icon: '⛩', price: 7500, req: ['w2_rune_dr'], btn: [0, -20], kind: 'altar', bonusDmgK: 1.45 }
  ];

  const w2Islands = [
    { idx: 0, x: 0,    z: 0,    r: 64, h: 0, grass: '#155c50', sand: '#86d6bd', accent: '#38f5b0', name: 'Пристань Світанку', desc: 'Табір Експедиції (Осколки й Руни)', prop: 'home' },
    { idx: 1, x: -135, z: -155, r: 38, h: 0, grass: '#1b6e5f', sand: '#9ee8d3', accent: '#6cf8ff', name: 'Сад Мертвого Лотоса', reward: 'seal_lotus', rule: 'totem_shield', ruleTxt: 'Випробування Печатки I: отруйні спори', prop: 'lotus',
      cap: { stars: 2, waves: [{ lotus_spore: 3, jade_stalker: 2 }, { lotus_spore: 3, jade_stalker: 3 }] } },
    { idx: 2, x: 145,  z: -165, r: 46, h: 0, grass: '#114d43', sand: '#5eead4', accent: '#2ee59d', name: 'Скеля Нефритового Тигра', reward: 'jade_armor', bossType: 'tiger', rule: 'ice_slide', ruleTxt: 'Слизький нефрит — читай Стрибкову Тріаду!', prop: 'tiger',
      cap: { stars: 3, waves: [{ jade_stalker: 3 }, { tiger: 1 }] } },
    { idx: 3, x: -155, z: -325, r: 40, h: 0, grass: '#1c4f5f', sand: '#67e8f9', accent: '#67e8f9', name: 'Кришталева Розщелина', reward: 'crystal_sigil', rule: 'tide_flood', ruleTxt: 'Випробування Печатки II: пожирачі діляться!', prop: 'crystal',
      cap: { stars: 3, waves: [{ crystal_devourer: 3 }, { crystal_devourer: 3, astral_monk: 2 }] } },
    { idx: 4, x: 165,  z: -335, r: 48, h: 0, grass: '#2c1e2e', sand: '#6e4c5e', accent: '#ff8a2a', name: 'Обсидіанова Пагода', reward: 'obs_armor', bossType: 'keeper', rule: 'ash_cover', ruleTxt: 'Печатка III: знаходь справжнього Хранителя!', prop: 'pagoda',
      cap: { stars: 4, waves: [{ astral_monk: 2, paper_golem: 2 }, { keeper: 1 }] } },
    { idx: 5, x: 0,    z: -465, r: 44, h: 0, grass: '#1c3b4c', sand: '#ffe169', accent: '#ffe169', name: 'Острів Зоряної Черепахи', reward: 'astral_oath', rule: 'storm_pillars', ruleTxt: 'Печатка IV: Астральний Обіт відкриває Трон', prop: 'turtle',
      cap: { stars: 4, waves: [{ dragon_guard: 2, astral_monk: 2 }, { dragon_guard: 3, astral_monk: 2 }] } },
    { idx: 6, x: 0,    z: -625, r: 60, h: 0, grass: '#0d2626', sand: '#38f5b0', accent: '#ff52d9', name: 'Драконячий Трон', reward: 'dragon_crown', bossType: 'jade_shogun', gigaBoss: true, rule: 'giga_arena', ruleTxt: 'ДВОСТАДІЙНИЙ ГІГА-БОС: Шьогун → Левіафан!', prop: 'dragon',
      cap: { stars: 5, waves: [{ dragon_guard: 2 }, { jade_shogun: 1 }] } }
  ];

  return {
    1: {
      id: 1, name: 'Солоні Моря', prefix: '', currency: '💰', currencyName: 'Монети',
      mode: 'hybrid', // Свій активний крило-дропер + унікальні острівні випробування
      items: w1Items,
      islands: w1Islands,
      homeSpawns: { fire: { x: -16, z: 0 }, thunder: { x: 16, z: 0 }, darkness: { x: -8, z: -8 }, wind: { x: 8, z: -8 } },
      shipSpawns: { fire: { x: -16, z: -80 }, thunder: { x: 16, z: -80 }, darkness: { x: -16, z: -80 }, wind: { x: 16, z: -80 } },
      bounds: { minX: -360, maxX: 380, minZ: -740, maxZ: 140 },
      campSpawns: [
        { isl: 1, type: 'shield_corsair', dx: -10, dz: 6 },
        { isl: 1, type: 'harpooner', dx: 12, dz: -6 },
        { isl: 2, type: 'shell_skitter', dx: -12, dz: 4 },
        { isl: 2, type: 'bubbler', dx: 14, dz: -4 },
        { isl: 3, type: 'torch_bearer', dx: -8, dz: 10 },
        { isl: 3, type: 'slinger', dx: 12, dz: -8 },
        { isl: 4, type: 'ice_lancer', dx: -10, dz: -4 },
        { isl: 4, type: 'frost_oracle', dx: 10, dz: 8 },
        { isl: 5, type: 'lava_beetle', dx: -10, dz: 6 },
        { isl: 5, type: 'furnace_guard', dx: 10, dz: -4 },
        { isl: 6, type: 'rune_warden', dx: -12, dz: 4 },
        { isl: 7, type: 'beacon_phantom', dx: 10, dz: -6 },
        { isl: 8, type: 'spark_catcher', dx: -10, dz: 8 }
      ],
      palette: {
        skyZenith: [0.11, 0.44, 0.88], dayFog: [0.64, 0.84, 0.97], dayTint: [1.0, 0.98, 0.95],
        sunsetFog: [0.92, 0.56, 0.36], sunsetTint: [1.0, 0.76, 0.56],
        nightFog: [0.03, 0.06, 0.14], nightTint: [0.44, 0.54, 0.86],
        waterDeep: [0.02, 0.19, 0.42], waterShallow: [0.09, 0.58, 0.72], waterFoam: [0.92, 0.97, 1.0],
        aurora: 0.0
      },
      rebirthGate: { item: 'fort', relic: 'abyss_blade', label: 'Переродитися → Експедиція (Світ II)' }
    },
    2: {
      id: 2, name: 'Експедиція Нефриту', prefix: 'w2_', currency: '🔮', currencyName: 'Осколки',
      mode: 'expedition', // БЕЗ конвеєрів і дроперів — печатки, руни й боївки!
      items: w2Items,
      islands: w2Islands,
      homeSpawns: { fire: { x: -12, z: 0 }, thunder: { x: 12, z: 0 }, darkness: { x: -6, z: -8 }, wind: { x: 6, z: -8 } },
      shipSpawns: { fire: { x: -16, z: -78 }, thunder: { x: 16, z: -78 }, darkness: { x: -16, z: -78 }, wind: { x: 16, z: -78 } },
      bounds: { minX: -320, maxX: 320, minZ: -740, maxZ: 140 },
      campSpawns: [
        { isl: 1, type: 'lotus_spore', dx: -10, dz: 6 },
        { isl: 1, type: 'jade_stalker', dx: 12, dz: -4 },
        { isl: 2, type: 'jade_stalker', dx: -10, dz: 8 },
        { isl: 3, type: 'crystal_devourer', dx: 0, dz: 8 },
        { isl: 4, type: 'astral_monk', dx: -10, dz: -6 },
        { isl: 5, type: 'dragon_guard', dx: 10, dz: 4 }
      ],
      palette: {
        skyZenith: [0.05, 0.30, 0.34], dayFog: [0.46, 0.80, 0.76], dayTint: [0.9, 1.0, 0.96],
        sunsetFog: [0.80, 0.45, 0.56], sunsetTint: [1.0, 0.74, 0.82],
        nightFog: [0.02, 0.08, 0.11], nightTint: [0.36, 0.84, 0.76],
        waterDeep: [0.01, 0.24, 0.27], waterShallow: [0.10, 0.68, 0.58], waterFoam: [0.76, 1.0, 0.94],
        aurora: 1.0
      },
      rebirthGate: { item: 'w2_altar', relic: 'dragon_crown', label: 'Вознесіння → Новий Цикл (Світ I)' }
    }
  };
}

const WORLDS = buildWorlds();

// Авторитетний серверний рушій кімнати v2.0 (Node Express+WS і Cloudflare Durable Object).
const MAX_DROPS = 72;
const MAX_EVENTS = 56;
const MAX_SHOTS = 90;

const r1 = v => Math.round(v * 10) / 10;
const r2 = v => Math.round(v * 100) / 100;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const angDiff = (a, b) => { let d = a - b; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2; return d; };

class RoomEngine {
  /**
   * @param {string} [roomCode]
   * @param {((msg: any) => void) | null} [onBroadcast]
   * @param {((saved: any) => void) | null} [onPersist]
   */
  constructor(roomCode = '', onBroadcast = null, onPersist = null) {
    this.roomCode = roomCode;
    this.onBroadcast = onBroadcast;
    this.onPersist = onPersist;

    this.worldId = 1;
    this.rebirth = 0;
    this.owned = new Set();
    this.captured = new Set();
    this.relics = new Set();
    this.wallets = { fire: 0, thunder: 0, darkness: 0, wind: 0 };
    this.chests = {};
    this.activeRoles = ['fire'];

    // Динамічні домашні предмети та конвеєри (Світ I = 1 крило в соло / 2 в коопі; Світ II = 0 конвеєрів)
    this.homeItems = [];
    this.homeBelts = [];

    // 1–2 живі гравці, кожен обирає 1 із 4 унікальних стихій (БЕЗ AI-бота!)
    this.clients = new Map();
    this.roles = { fire: null, thunder: null, darkness: null, wind: null };

    // Стан симуляції
    this.uid = 1;
    this.enemies = [];
    this.drops = [];
    this.spawnT = {};
    this.shots = [];
    this.bombs = [];
    this.rings = [];
    this.spikes = [];
    this.beams = [];
    this.zones = [];   // телеграфовані зони (круг/кільце/гейзер/буря)
    this.lines = [];   // телеграфовані лінії/розрізи/коридори
    this.cages = [];   // кам'яні/ефірні клітки босів
    this.pendingRings = [];
    this.spirals = [];

    // Гравецькі конструкції (не-клонні скіли)
    this.projectiles = [];
    this.rods = [];       // Громовідводи (Thunder R)
    this.rifts = [];      // Розломи Безодні (Darkness T)
    this.tornadoes = [];  // Небесні Вихори (Wind T)
    this.boomerangs = []; // Серпи Шквалу (Wind Q)
    this.tethers = [];    // Зв'язки Душ (Darkness Q)

    this.cap = null;
    this.hazardT = 0;
    this.gigaTransition = null;
    this.tre = null;
    this.treT = 22;
    this.incomeT = 0;
    this.events = [];
    this.time = 0;
    this.saveT = 0;
    this.dirtyMeta = false;
    this.started = false;

    this.initWorld(1, false);
  }

  get world() {
    return WORLDS[this.worldId] || WORLDS[1];
  }

  getActiveRolesForLayout() {
    const connected = [...this.clients.values()].map(c => c.role);
    if (connected.length > 0) return connected.slice(0, 2);
    if (this.activeRoles && this.activeRoles.length > 0) return this.activeRoles.slice(0, 2);
    return ['fire'];
  }

  rebuildHomeLayout() {
    const W = this.world;
    if (W.mode === 'hybrid') {
      const roles = this.getActiveRolesForLayout();
      this.activeRoles = [...roles];
      const wing = buildHomeWings(roles);
      this.homeItems = [...W.items, ...wing.items];
      this.homeBelts = wing.belts;
      for (const it of this.homeItems) {
        if (it.price === 0 && it.req.length === 0) this.owned.add(it.id);
      }
      // Видаляємо неактивні скрині, залишаємо активні
      for (const b of this.homeBelts) {
        if (typeof this.chests[b.key] !== 'number') this.chests[b.key] = 0;
      }
    } else {
      // Світ II: Експедиція — ЖОДНИХ дроперів і конвеєрів!
      const connected = [...this.clients.values()].map(c => c.role);
      if (connected.length) this.activeRoles = [...connected.slice(0, 2)];
      this.homeItems = [...W.items];
      this.homeBelts = [];
      this.drops = [];
      for (const it of this.homeItems) {
        if (it.price === 0 && it.req.length === 0) this.owned.add(it.id);
      }
    }
    this.dirtyMeta = true;
  }

  initWorld(worldId, keepRebirth = true) {
    this.worldId = WORLDS[worldId] ? worldId : 1;
    if (!keepRebirth) this.rebirth = 0;
    this.owned.clear();
    this.captured.clear();
    this.relics.clear();
    this.wallets = { fire: 0, thunder: 0, darkness: 0, wind: 0 };
    this.chests = {};
    this.drops = [];
    this.spawnT = {};
    this.clearHazards();
    this.clearConstructs();
    this.cap = null;
    this.hazardT = 0;
    this.gigaTransition = null;
    this.tre = null;
    this.treT = 20;

    this.rebuildHomeLayout();
    this.enemies = [];
    this.spawnCampEnemies();

    for (const c of this.clients.values()) this.sendPlayerHome(c);
    this.dirtyMeta = true;
  }

  clearHazards() {
    this.shots = [];
    this.bombs = [];
    this.rings = [];
    this.spikes = [];
    this.beams = [];
    this.zones = [];
    this.lines = [];
    this.cages = [];
    this.pendingRings = [];
    this.spirals = [];
  }

  clearConstructs() {
    this.projectiles = [];
    this.rods = [];
    this.rifts = [];
    this.tornadoes = [];
    this.boomerangs = [];
    this.tethers = [];
  }

  spawnCampEnemies() {
    const W = this.world;
    for (const sp of W.campSpawns) {
      const I = W.islands[sp.isl];
      if (!I) continue;
      this.mkEnemy(sp.type, sp.isl, I.x + sp.dx, I.z + sp.dz, { resp: 14, scale: this.enemyScale(sp.isl, false) });
    }
  }

  ascensionMult() {
    return Math.pow(1.9, this.rebirth);
  }

  worldIncomeMult() {
    const W = this.world;
    let m = this.ascensionMult();
    if (this.owned.has(W.prefix + 'fort')) m *= 1.4;
    if (this.clients.size === 1) m *= 1.65; // Збалансований повний дохід для соло-крила
    return m;
  }

  synergyMult() {
    if (this.world.mode !== 'hybrid') return 1;
    if (!this.owned.has('synergy')) return 1;
    const roles = this.activeRoles;
    let tierSum = 0;
    for (const r of roles) {
      if (this.owned.has(r + '_d1')) tierSum++;
      if (this.owned.has(r + '_d2')) tierSum++;
      if (this.owned.has(r + '_d3')) tierSum++;
      if (this.owned.has(r + '_can')) tierSum++;
    }
    return 1.5 + tierSum * 0.08;
  }

  maxHp() {
    let hp = 200;
    for (const rid of this.relics) {
      const r = RELICS[rid];
      if (r && r.hp) hp += r.hp;
    }
    for (const it of this.homeItems) {
      if (it.bonusHp && this.owned.has(it.id)) hp += it.bonusHp;
    }
    return Math.round(hp);
  }

  damageReduction() {
    let dr = 0;
    for (const rid of this.relics) {
      const r = RELICS[rid];
      if (r && r.dr) dr += r.dr;
    }
    for (const it of this.homeItems) {
      if (it.bonusDr && this.owned.has(it.id)) dr += it.bonusDr;
    }
    return Math.min(0.28, dr); // Жорсткий ліміт броні 28%!
  }

  speedMult(p = null) {
    let s = 1;
    for (const rid of this.relics) {
      const r = RELICS[rid];
      if (r && r.spd) s += r.spd;
    }
    for (const it of this.homeItems) {
      if (it.bonusSpd && this.owned.has(it.id)) s += it.bonusSpd;
    }
    if (p) {
      if (p.role === 'thunder' && p.res >= 60) s += 0.14;
      if (p.role === 'wind' && p.res >= 50) s += 0.18;
      if (p.slowT > 0) s *= 0.58;
    }
    return s;
  }

  dmgMult(role, p = null) {
    let k = 1;
    if (this.worldId === 2) k *= 2.55;
    k *= Math.pow(1.38, this.rebirth);
    for (const rid of this.relics) {
      const r = RELICS[rid];
      if (r && r.dmgK) k *= r.dmgK;
    }
    for (const it of this.homeItems) {
      if (it.bonusDmgK && this.owned.has(it.id)) k *= it.bonusDmgK;
    }
    if (this.worldId === 1 && this.owned.has('shrine_' + role)) k *= 1.22;
    if (p) {
      if (role === 'fire') k *= 1 + (p.res / 100) * 0.45;
      if (role === 'wind') k *= 1 + (p.res / 100) * 0.25;
      if (role === 'darkness' && p.overheatT > 0) k *= 1.15;
    }
    return k;
  }

  enemyScale(islIdx, isBoss) {
    const base = Math.pow(1.52, this.rebirth);
    return isBoss ? base : base * (1 + islIdx * 0.045);
  }

  hasSkill(slot) {
    if (slot === 1) return true;
    if (this.worldId === 2) return true; // У Світі II Експедиції відкрито повний бойовий арсенал!
    for (const rid of this.relics) {
      const r = RELICS[rid];
      if (r && r.type === 'skill' && r.slot === slot) return true;
    }
    return false;
  }

  canRebirth() {
    const g = this.world.rebirthGate;
    return this.owned.has(g.item) && this.relics.has(g.relic);
  }

  itemVisible(it) {
    if (this.owned.has(it.id)) return false;
    if (it.isl !== undefined && !this.captured.has(it.isl)) return false;
    return it.req.every(r => this.owned.has(r));
  }

  pushEvent(ev) {
    if (this.events.length < MAX_EVENTS) this.events.push(ev);
  }

  // ---------- серіалізація / автоматичне скидання старих збережень ----------
  serialize() {
    return {
      schemaVersion: SCHEMA_VERSION,
      worldId: this.worldId,
      rebirth: this.rebirth,
      activeRoles: [...this.activeRoles],
      owned: [...this.owned],
      captured: [...this.captured],
      relics: [...this.relics],
      wallets: { ...this.wallets },
      chests: { ...this.chests }
    };
  }

  loadSaved(data) {
    // Автоматичне скидання старих v1-збережень під нову систему v2.0
    if (!data || typeof data !== 'object' || data.schemaVersion !== SCHEMA_VERSION) {
      this.initWorld(1, false);
      if (this.onPersist) this.onPersist(this.serialize());
      return;
    }
    this.worldId = (data.worldId === 1 || data.worldId === 2) ? data.worldId : 1;
    this.rebirth = (typeof data.rebirth === 'number' && data.rebirth >= 0) ? Math.floor(data.rebirth) : 0;
    this.activeRoles = Array.isArray(data.activeRoles) && data.activeRoles.length
      ? data.activeRoles.filter(r => ROLE_ORDER.includes(r)).slice(0, 2)
      : ['fire'];
    this.owned = new Set(Array.isArray(data.owned) ? data.owned : []);
    this.captured = new Set(Array.isArray(data.captured) ? data.captured : []);
    this.relics = new Set(Array.isArray(data.relics) ? data.relics : []);
    for (const r of ROLE_ORDER) {
      this.wallets[r] = Math.max(0, Number(data.wallets?.[r]) || 0);
    }
    this.chests = (data.chests && typeof data.chests === 'object') ? { ...data.chests } : {};
    this.rebuildHomeLayout();
    this.enemies = [];
    this.spawnCampEnemies();
  }

  // ---------- 1–2 гравці, вибір 1 із 4 унікальних стихій ----------
  assignRole(preferred) {
    if (this.clients.size >= 2) return null;
    if (ROLE_ORDER.includes(preferred) && !this.roles[preferred]) return preferred;
    for (const r of ROLE_ORDER) {
      if (!this.roles[r]) return r;
    }
    return null;
  }

  addClient(id, name, preferredRole, sendFn) {
    const existing = this.clients.get(id);
    if (existing) {
      existing.send = sendFn;
      existing.last = Date.now();
      existing.away = false;
      if (name) existing.name = name.replace(/[<>&"'`]/g, '').slice(0, 14);
      existing.send(JSON.stringify(this.makeWelcome(existing)));
      this.dirtyMeta = true;
      return { ok: true, role: existing.role };
    }

    const role = this.assignRole(preferredRole);
    if (!role) return { ok: false, reason: 'full' };

    const sp = this.world.homeSpawns[role] || { x: 0, z: 0 };
    const sh = this.world.shipSpawns[role] || { x: 0, z: -80 };
    const c = {
      id,
      role,
      name: (name || ROLES[role].name).replace(/[<>&"'`]/g, '').slice(0, 14),
      x: sp.x, y: 0, z: sp.z, yaw: Math.PI,
      prevX: sp.x, prevZ: sp.z,
      hp: this.maxHp(),
      ship: false, sx: sh.x, sz: sh.z, syaw: Math.PI,
      atk: 0, atkCd: 0, cd: [0, 0, 0], inv: 0, combat: 0,
      walk: 0, amp: 0, emoteV: 0, last: Date.now(), away: false,
      // Унікальні стихійні ресурси та стани
      res: role === 'darkness' ? 40 : 0,
      resState: '',
      overheatT: 0,
      veilT: 0,
      airT: 0,
      supernovaT: 0,
      superTick: 0,
      slowT: 0,
      dashT: 0, dashVX: 0, dashVZ: 0, dashDmg: 0, dashHit: null,
      send: sendFn
    };
    this.clients.set(id, c);
    this.roles[role] = id;
    this.started = true;
    this.rebuildHomeLayout();

    c.send(JSON.stringify(this.makeWelcome(c)));
    this.pushEvent({ k: 'toast', txt: `${ROLES[role].icon} ${c.name} увійшов (${ROLES[role].name})`, col: ROLES[role].color });
    this.dirtyMeta = true;
    return { ok: true, role };
  }

  removeClient(id) {
    const c = this.clients.get(id);
    if (!c) return;
    this.clients.delete(id);
    if (this.roles[c.role] === id) this.roles[c.role] = null;
    if (this.clients.size > 0) this.rebuildHomeLayout();
    this.dirtyMeta = true;
    if (this.clients.size === 0) {
      this.cap = null;
      this.gigaTransition = null;
      if (this.onPersist) this.onPersist(this.serialize());
    }
  }

  switchRole(client, wantRole) {
    if (!ROLE_ORDER.includes(wantRole)) return;
    if (client.role === wantRole) return;
    if (this.roles[wantRole]) {
      client.send(JSON.stringify({ t: 'toast', txt: 'Цю стихію вже обрав напарник!', col: '#ff8a80' }));
      return;
    }
    const oldRole = client.role;
    this.roles[oldRole] = null;
    client.role = wantRole;
    client.res = wantRole === 'darkness' ? 40 : 0;
    client.resState = '';
    client.overheatT = 0; client.veilT = 0; client.airT = 0; client.supernovaT = 0;
    this.roles[wantRole] = client.id;
    this.rebuildHomeLayout();
    this.dirtyMeta = true;
    this.pushEvent({ k: 'toast', txt: `${client.name} змінив стихію на ${ROLES[wantRole].icon} ${ROLES[wantRole].name}`, col: ROLES[wantRole].color });
    for (const cl of this.clients.values()) cl.send(JSON.stringify(this.makeWelcome(cl)));
  }

  sendPlayerHome(p) {
    const sp = this.world.homeSpawns[p.role] || { x: 0, z: 0 };
    const sh = this.world.shipSpawns[p.role] || { x: 0, z: -80 };
    p.x = sp.x; p.y = 0; p.z = sp.z; p.yaw = Math.PI;
    p.prevX = sp.x; p.prevZ = sp.z;
    p.ship = false; p.sx = sh.x; p.sz = sh.z; p.syaw = Math.PI;
    p.hp = this.maxHp(); p.inv = 1.0; p.combat = 0;
    p.overheatT = 0; p.veilT = 0; p.airT = 0; p.supernovaT = 0; p.dashT = 0; p.slowT = 0;
  }

  makeWelcome(client) {
    return {
      t: 'w',
      id: client.id,
      role: client.role,
      room: this.roomCode,
      worldId: this.worldId,
      rebirth: this.rebirth,
      meta: this.makeMeta()
    };
  }

  makeMeta() {
    const rates = {};
    for (const r of ROLE_ORDER) rates[r] = Math.round(this.calcBeltRate(r));
    const taken = {};
    for (const r of ROLE_ORDER) if (this.roles[r]) taken[r] = this.roles[r];
    return {
      schemaVersion: SCHEMA_VERSION,
      worldId: this.worldId,
      mode: this.world.mode,
      rebirth: this.rebirth,
      activeRoles: [...this.activeRoles],
      takenRoles: taken,
      owned: [...this.owned],
      captured: [...this.captured],
      relics: [...this.relics],
      synergy: r2(this.synergyMult()),
      maxHp: this.maxHp(),
      dr: r2(this.damageReduction()),
      spd: r2(this.speedMult()),
      canRebirth: this.canRebirth(),
      incomeRate: { ...rates, shared: Math.round(this.calcSharedRate()) }
    };
  }

  calcBeltRate(walletKey) {
    if (this.world.mode !== 'hybrid') return 0;
    let total = 0;
    for (const b of this.homeBelts) {
      if (!this.owned.has(b.gate)) continue;
      if (b.wallet !== walletKey) continue;
      let k = 1;
      for (const u of b.upg) if (this.owned.has(u.id)) k *= u.k;
      let sum = 0;
      for (const d of b.droppers) if (this.owned.has(d.id)) sum += d.val * k / b.dt;
      total += sum * this.worldIncomeMult() * this.synergyMult();
    }
    return total;
  }

  calcSharedRate() {
    let inc = 0;
    for (const it of this.homeItems) if (it.inc && this.owned.has(it.id)) inc += it.inc;
    return inc * this.worldIncomeMult() * this.synergyMult() * (this.clients.size === 1 ? 1 : 0.6);
  }

  // ---------- вхідні дії ----------
  handleMessage(clientId, msg) {
    const c = this.clients.get(clientId);
    if (!c || !msg || typeof msg !== 'object') return;
    c.last = Date.now();

    if (msg.t === 'm') {
      const B = this.world.bounds;
      if (c.dashT <= 0) {
        if (typeof msg.x === 'number' && isFinite(msg.x)) c.x = clamp(msg.x, B.minX - 60, B.maxX + 60);
        if (typeof msg.z === 'number' && isFinite(msg.z)) c.z = clamp(msg.z, B.minZ - 60, B.maxZ + 60);
      }
      if (c.airT <= 0 && typeof msg.y === 'number' && isFinite(msg.y)) c.y = clamp(msg.y, -5, 45);
      if (typeof msg.a === 'number' && isFinite(msg.a)) c.yaw = msg.a;
      if (typeof msg.amp === 'number' && isFinite(msg.amp)) c.amp = clamp(msg.amp, 0, 1);
      if (typeof msg.wk === 'number' && isFinite(msg.wk)) c.walk = msg.wk;
      c.ship = !!msg.sh && this.owned.has(this.world.prefix + 'ship');
      if (typeof msg.sx === 'number' && isFinite(msg.sx)) c.sx = clamp(msg.sx, B.minX - 60, B.maxX + 60);
      if (typeof msg.sz === 'number' && isFinite(msg.sz)) c.sz = clamp(msg.sz, B.minZ - 60, B.maxZ + 60);
      if (typeof msg.sa === 'number' && isFinite(msg.sa)) c.syaw = msg.sa;
      if (typeof msg.n === 'string' && msg.n.trim()) c.name = msg.n.replace(/[<>&"'`]/g, '').slice(0, 14);
      if (msg.e !== undefined) c.emoteV = (msg.e | 0);
      if (msg.aw !== undefined) c.away = !!msg.aw;
      return;
    }

    if (msg.t === 'a') {
      const k = msg.k;
      if (k === 'role') this.switchRole(c, String(msg.role || ''));
      else if (k === 'atk') this.playerAttack(c);
      else if (k === 'sk') this.playerCast(c, msg.slot | 0);
      else if (k === 'buy') this.tryBuy(c, String(msg.id || ''));
      else if (k === 'collect') this.tryCollect(c, String(msg.key || ''));
      else if (k === 'cap') this.tryStartCap(c, msg.isl | 0);
      else if (k === 'home') { this.sendPlayerHome(c); this.pushEvent({ k: 'toast', to: c.id, txt: '🏠 Ти на базі', col: '#aee4ff' }); }
      else if (k === 'rebirth') this.tryRebirth(c);
      else if (k === 'reset') this.tryReset(c);
      else if (k === 'away') c.away = !!msg.v;
      else if (k === 'tre') this.tryClaimTreasure(c);
      else if (k === 'emo') { c.emoteV = ((c.emoteV >> 3) + 1) * 8 + (msg.id & 7); }
    }
  }

  tryBuy(c, itemId) {
    const it = this.homeItems.find(q => q.id === itemId);
    if (!it || !this.itemVisible(it)) return;
    if ((this.wallets[c.role] || 0) < it.price) {
      const cur = this.world.currencyName.toLowerCase();
      this.pushEvent({ k: 'no', to: c.id, txt: `Не вистачає ${Math.ceil(it.price - (this.wallets[c.role] || 0))} (${cur})` });
      return;
    }
    this.wallets[c.role] -= it.price;
    this.owned.add(it.id);
    this.dirtyMeta = true;
    const x = it.btn[0], z = it.btn[1];
    this.pushEvent({ k: 'buy', id: it.id, isl: it.isl ?? 0, x, z, name: it.name, by: c.name, role: c.role });
    this.pushEvent({ k: 'toast', txt: `${ROLES[c.role].icon} ${c.name}: ${it.name}`, col: '#7dff8a' });
    if (this.onPersist) this.onPersist(this.serialize());
  }

  tryCollect(c, beltKey) {
    const v = Math.floor(this.chests[beltKey] || 0);
    if (v < 1) return;
    const b = this.homeBelts.find(q => q.key === beltKey);
    if (!b) return;
    this.wallets[b.wallet] = (this.wallets[b.wallet] || 0) + v;
    this.chests[beltKey] = 0;
    this.pushEvent({ k: 'collect', x: b.cx, z: b.cz, v, role: b.wallet });
  }

  tryStartCap(c, islIdx) {
    if (this.cap || this.gigaTransition) return;
    const isl = this.world.islands[islIdx];
    if (!isl || !isl.cap || this.captured.has(islIdx)) return;
    if (Math.hypot(c.x - isl.x, c.z - (isl.z - 8)) > 20) return;
    this.cap = { islIdx, wave: 0, t: 2.6 };
    this.hazardT = 3.2;
    this.pushEvent({ k: 'cap_start', isl: islIdx, name: isl.name, rule: isl.ruleTxt || '' });
    this.pushEvent({ k: 'toast', txt: `⚔ «${isl.name}»! ${isl.ruleTxt || ''}`, col: '#ff967a' });
  }

  tryRebirth(c) {
    if (!this.canRebirth()) return;
    const nextWorld = this.worldId === 1 ? 2 : 1;
    this.rebirth++;
    this.initWorld(nextWorld, true);
    this.pushEvent({ k: 'rebirth', worldId: nextWorld, rebirth: this.rebirth, by: c.name });
    this.pushEvent({
      k: 'toast',
      txt: `👑 ${this.worldId === 2 ? 'ЕКСПЕДИЦІЯ ВІДКРИТА!' : 'ВОЗНЕСІННЯ!'} ${this.world.name} (x${r2(this.ascensionMult())})`,
      col: '#ffe066'
    });
    for (const cl of this.clients.values()) cl.send(JSON.stringify(this.makeWelcome(cl)));
    if (this.onPersist) this.onPersist(this.serialize());
  }

  tryReset(c) {
    const now = Date.now();
    if (this._lastReset && now - this._lastReset < 2000) return;
    this._lastReset = now;
    this.initWorld(1, false);
    this.pushEvent({ k: 'reset', by: c.name });
    this.pushEvent({ k: 'toast', txt: `🗑 ${c.name} скинув прогрес кімнати.`, col: '#ffb74d' });
    for (const cl of this.clients.values()) cl.send(JSON.stringify(this.makeWelcome(cl)));
    if (this.onPersist) this.onPersist(this.serialize());
  }

  tryClaimTreasure(c) {
    if (!this.tre || c.ship) return;
    if (Math.hypot(c.x - this.tre.x, c.z - this.tre.z) > 6.8) return;
    let v;
    if (this.world.mode === 'expedition') {
      v = Math.round(450 * this.ascensionMult());
    } else {
      const rate = this.homeBelts.reduce((s, b) => s + this.calcBeltRate(b.wallet), 0) + this.calcSharedRate();
      const hasShip = this.owned.has('ship');
      v = Math.round(Math.max(850, rate * (hasShip ? 95 : 50)));
    }
    this.grantAllWallets(v);
    this.pushEvent({ k: 'tre_claim', x: this.tre.x, z: this.tre.z, v, by: c.name });
    this.pushEvent({ k: 'toast', txt: `💎 ${c.name} знайшов скарб! +${v} ${this.world.currency}`, col: '#6df0ff' });
    this.tre = null;
    this.treT = 55 + Math.random() * 35;
  }

  grantAllWallets(amount, killerRole = null) {
    if (this.clients.size <= 1) {
      const sole = [...this.clients.values()][0];
      const r = killerRole || sole?.role || this.activeRoles[0] || 'fire';
      this.wallets[r] = (this.wallets[r] || 0) + amount;
      return;
    }
    for (const cl of this.clients.values()) {
      const share = killerRole ? Math.round(amount * (cl.role === killerRole ? 0.72 : 0.45)) : Math.round(amount * 0.6);
      this.wallets[cl.role] = (this.wallets[cl.role] || 0) + share;
    }
  }

  // ---------- бойова система: 4 стихії + не-клонні ресурси ----------
  allActors() {
    return [...this.clients.values()];
  }

  addRes(p, delta) {
    const prev = p.res;
    p.res = clamp(p.res + delta, 0, 100);
    if (p.role === 'fire' && p.res >= 100 && prev < 100 && p.overheatT <= 0) {
      p.overheatT = 3.5;
      this.pushEvent({ k: 'toast', to: p.id, txt: '🔥 ОПІК! Натисни [R] Клапан Попелу!', col: '#ff6a1a' });
    }
  }

  playerAttack(p) {
    if (p.ship || p.atkCd > 0 || p.hp <= 0) return;
    p.atkCd = 0.38;
    p.atk = 0.28;
    const hasSword = this.owned.has(this.world.prefix + 'sword');
    const baseDmg = (hasSword ? 66 : 26) * this.dmgMult(p.role, p);

    let best = null, bd = 1e9;
    for (const e of this.enemies) {
      if (e.dead || e.gone) continue;
      const d = Math.hypot(e.x - p.x, e.z - p.z) - e.sc * 1.6;
      if (d < 7.6 && d < bd) { bd = d; best = e; }
    }
    this.pushEvent({ k: 'swing', role: p.role, x: p.x, y: p.y, z: p.z, a: p.yaw, sword: hasSword });
    if (!best) return;
    p.yaw = Math.atan2(best.x - p.x, best.z - p.z);

    let hits = 0;
    for (const e of this.enemies) {
      if (e.dead || e.gone) continue;
      const d = Math.hypot(e.x - p.x, e.z - p.z) - e.sc * 1.6;
      if (e === best || (hits < 3 && d < 7.4)) {
        hits++;
        // Фронтальний щит: обхід з флангу або скілами!
        let mult = 1;
        if (e.T.shieldFront) {
          const toPlayer = Math.atan2(p.x - e.x, p.z - e.z);
          if (Math.abs(angDiff(toPlayer, e.yaw)) < 0.9) {
            mult = 0.45;
            this.pushEvent({ k: 'block', x: e.x, y: 3.6 * e.sc, z: e.z });
          }
        }
        this.damageEnemy(e, baseDmg * mult, p.role, p.id, false, false, p);
      }
    }
    if (hits > 0) {
      if (p.role === 'fire') this.addRes(p, 10);
      else if (p.role === 'darkness') this.addRes(p, 8);
      else if (p.role === 'thunder') this.addRes(p, 6);
    }
  }

  playerCast(p, slot) {
    if (p.ship || p.hp <= 0 || slot < 1 || slot > 3) return;
    if (!this.hasSkill(slot)) return;
    const ab = ABILITIES[p.role]?.[slot];
    if (!ab || p.cd[slot - 1] > 0) return;

    p.cd[slot - 1] = ab.cd;
    p.atk = 0.4;

    let best = null, bd = ab.range;
    for (const e of this.enemies) {
      if (e.dead || e.gone) continue;
      const d = Math.hypot(e.x - p.x, e.z - p.z);
      if (d < bd) { bd = d; best = e; }
    }
    const tx = best ? best.x : p.x + Math.sin(p.yaw) * Math.min(22, ab.range * 0.65);
    const tz = best ? best.z : p.z + Math.cos(p.yaw) * Math.min(22, ab.range * 0.65);
    const ang = Math.atan2(tx - p.x, tz - p.z);
    p.yaw = ang;

    const dmg = ab.dmg * this.dmgMult(p.role, p);
    this.pushEvent({ k: 'cast', role: p.role, slot, kind: ab.kind, x: p.x, y: p.y + 3, z: p.z, tx, tz, a: ang, col: ab.col });

    // ---------- 1. ВОГОНЬ (Жар -> Опік / Клапан / Супернова) ----------
    if (ab.kind === 'ember_brand') {
      this.addRes(p, ab.heat || 24);
      this.projectiles.push({
        kind: 'fireball', role: 'fire', owner: p.id, x: p.x, y: p.y + 2.8, z: p.z,
        vx: Math.sin(ang) * 56, vz: Math.cos(ang) * 56, life: 1.25, rad: ab.rad, dmg, brand: true
      });
    } else if (ab.kind === 'ash_vent') {
      const heatSpent = p.res;
      p.res = 0;
      p.overheatT = 0;
      const ventBonus = 1 + (heatSpent / 100) * 1.65;
      const rad = ab.rad + (heatSpent / 100) * 6;
      this.pushEvent({ k: 'boom', x: p.x, y: 1.5, z: p.z, r: rad, col: heatSpent >= 70 ? '#ffd24c' : '#ff6a1a', big: heatSpent >= 70 ? 1 : 0 });
      this.pushEvent({ k: 'shock', x: p.x, z: p.z, r: rad, col: '#ff962a' });
      for (const e of this.enemies) {
        if (e.dead || e.gone) continue;
        if (Math.hypot(e.x - p.x, e.z - p.z) < rad + e.sc * 1.6) {
          this.damageEnemy(e, dmg * ventBonus * (e.branded > 0 ? 1.45 : 1), 'fire', p.id, false, false, p);
          e.branded = 0;
        }
      }
      if (heatSpent >= 80) this.pushEvent({ k: 'toast', to: p.id, txt: `♨ ІДЕАЛЬНИЙ СКИД ЖАРУ (${Math.round(heatSpent)}%)!`, col: '#ffd24c' });
    } else if (ab.kind === 'supernova') {
      this.addRes(p, ab.heat || 35);
      p.supernovaT = 4.6;
      p.superTick = 0.05;
      this.pushEvent({ k: 'shock', x: p.x, z: p.z, r: ab.rad, col: '#ffd24c' });

    // ---------- 2. ГРІМ (Заряд -> Ривок / Громовідвід / Екзекуція) ----------
    } else if (ab.kind === 'volt_dash') {
      this.addRes(p, ab.charge || -15);
      p.dashT = 0.24;
      p.dashVX = Math.sin(ang) * 92;
      p.dashVZ = Math.cos(ang) * 92;
      p.dashDmg = dmg * (1 + (p.res >= 50 ? 0.3 : 0));
      p.dashHit = new Set();
      p.inv = Math.max(p.inv, 0.32);
    } else if (ab.kind === 'rod_deploy') {
      this.addRes(p, ab.charge || -25);
      if (this.rods.length >= 2) this.rods.shift();
      this.rods.push({ owner: p.id, x: tx, z: tz, life: 8.5, tick: 0.1, rad: ab.rad, dmg });
      this.pushEvent({ k: 'bolt', x: tx, z: tz, col: '#ffe954', big: 1 });
    } else if (ab.kind === 'execute') {
      const chargeBonus = 1 + (p.res / 100) * 0.55;
      this.addRes(p, ab.charge || -40);
      const targets = new Set();
      for (const e of this.enemies) {
        if (e.dead || e.gone) continue;
        const nearMain = Math.hypot(e.x - tx, e.z - tz) < ab.rad + e.sc;
        const nearRod = this.rods.some(r => Math.hypot(e.x - r.x, e.z - r.z) < r.rad + 4);
        if (nearMain || nearRod) targets.add(e);
      }
      for (const r of this.rods) {
        this.pushEvent({ k: 'bolt', x: r.x, z: r.z, col: '#b78cff', big: 1 });
      }
      if (!targets.size) this.pushEvent({ k: 'bolt', x: tx, z: tz, col: '#b78cff', big: 1 });
      for (const e of targets) {
        const execK = (e.marks.thunder > 0 || e.conductive > 0) ? 1.85 : 1;
        this.pushEvent({ k: 'bolt', x: e.x, z: e.z, col: execK > 1 ? '#ffe954' : '#b78cff', big: 1 });
        this.damageEnemy(e, dmg * chargeBonus * execK, 'thunder', p.id, false, false, p);
        e.conductive = 0;
      }
      this.pushEvent({ k: 'shock', x: tx, z: tz, r: ab.rad, col: '#b78cff' });

    // ---------- 3. ТЕМРЯВА (Тінь -> Прив'язка / Парирування / Розлом) ----------
    } else if (ab.kind === 'soul_tether') {
      this.addRes(p, ab.umbra || 20);
      if (best) {
        this.tethers = this.tethers.filter(t => t.owner !== p.id);
        this.tethers.push({ owner: p.id, target: best, life: 4.5, tick: 0.15, dmg: dmg * 0.42 });
        this.damageEnemy(best, dmg * 0.55, 'darkness', p.id, false, false, p);
      } else {
        this.projectiles.push({
          kind: 'dark_orb', role: 'darkness', owner: p.id, x: p.x, y: p.y + 2.8, z: p.z,
          vx: Math.sin(ang) * 44, vz: Math.cos(ang) * 44, life: 1.1, rad: ab.rad, dmg: dmg * 0.7
        });
      }
    } else if (ab.kind === 'umbral_veil') {
      this.addRes(p, ab.umbra || -20);
      p.veilT = 0.85; // Вікно парирування!
      this.pushEvent({ k: 'shock', x: p.x, z: p.z, r: 9, col: '#ff4f9a' });
    } else if (ab.kind === 'void_rift') {
      this.addRes(p, ab.umbra || -45);
      if (this.rifts.length >= 2) this.rifts.shift();
      this.rifts.push({ owner: p.id, x: tx, z: tz, life: 4.0, tick: 0.35, rad: ab.rad, dmg: dmg * 0.28, burstDmg: dmg * 1.15, eaten: 0 });
      this.pushEvent({ k: 'shock', x: tx, z: tz, r: ab.rad, col: '#9b5cff' });

    // ---------- 4. ВІТЕР (Імпульс -> Бумеранг / Підкид / Смерч) ----------
    } else if (ab.kind === 'boomerang') {
      this.addRes(p, ab.gale || 15);
      this.boomerangs.push({
        owner: p.id, x: p.x, z: p.z, vx: Math.sin(ang) * 58, vz: Math.cos(ang) * 58,
        t: 0, dur: 0.45, returning: false, rad: ab.rad, dmg, hitOut: new Set(), hitBack: new Set()
      });
    } else if (ab.kind === 'updraft') {
      this.addRes(p, ab.gale || -20);
      p.airT = 0.7;
      p.y = 14;
      p.inv = Math.max(p.inv, 0.52);
      this.pushEvent({ k: 'shock', x: p.x, z: p.z, r: ab.rad, col: '#38f5b0' });
      for (const e of this.enemies) {
        if (e.dead || e.gone) continue;
        const dx = e.x - p.x, dz = e.z - p.z, d = Math.hypot(dx, dz);
        if (d < ab.rad + e.sc) {
          this.damageEnemy(e, dmg, 'wind', p.id, false, false, p);
          if (!e.boss && !e.T.stationary && d > 0.1) {
            e.x += (dx / d) * 10;
            e.z += (dz / d) * 10;
          }
        }
      }
    } else if (ab.kind === 'tornado') {
      this.addRes(p, ab.gale || -35);
      if (this.tornadoes.length >= 2) this.tornadoes.shift();
      this.tornadoes.push({
        owner: p.id, x: p.x + Math.sin(ang) * 6, z: p.z + Math.cos(ang) * 6,
        vx: Math.sin(ang) * 18, vz: Math.cos(ang) * 18,
        life: 5.2, tick: 0.2, rad: ab.rad, dmg: dmg * 0.45
      });
    }
  }

  damageEnemy(e, rawDmg, role, ownerId, isReaction = false, _unused = false, playerObj = null) {
    if (e.dead || e.gone) return;
    // Парируюча стійка Титана (W1 final stage 1): відбиває удари під час пози
    if (e.parryT > 0 && !isReaction) {
      this.pushEvent({ k: 'block', x: e.x, y: 4.5 * e.sc, z: e.z });
      const attacker = this.clients.get(ownerId) || playerObj;
      if (attacker) {
        this.pushEvent({ k: 'toast', to: attacker.id, txt: '⚠ СТІЙКА ПАРИРУВАННЯ! Чекай кінця пози!', col: '#ff4f9a' });
        this.hurtActor(attacker, e.dmg * 0.75);
      }
      e.parryT = 0;
      return;
    }

    const stagMult = e.stagger > 0 ? 1.38 : 1;
    const dmg = Math.max(1, Math.round(rawDmg * stagMult));
    e.hp = Math.max(0, e.hp - dmg);
    e.flash = 0.14;
    if (ROLE_ORDER.includes(role)) {
      e.threat[role] = (e.threat[role] || 0) + dmg;
    }

    this.pushEvent({ k: 'hit', id: e.uid, x: e.x, y: 5.2 * e.sc + 1.4, z: e.z, dmg, role, ov: isReaction ? 1 : 0 });

    // 6 унікальних міжстихійних реакцій!
    if (!isReaction && ROLE_ORDER.includes(role)) {
      for (const other of ROLE_ORDER) {
        if (other === role) continue;
        if (e.marks[other] > 0) {
          const rx = getReaction(role, other);
          if (rx) {
            e.marks[other] = 0;
            const rxDmg = Math.round(rawDmg * rx.dmgK + e.max * (e.boss ? 0.015 : 0.16));
            this.pushEvent({ k: 'reaction', x: e.x, y: 3.5 * e.sc, z: e.z, name: rx.name, col: rx.col, r: rx.rad });
            if (rx.stun && !e.boss && e.stagger <= 0) e.stagger = rx.stun;
            if (rx.heal && playerObj && playerObj.hp > 0) {
              playerObj.hp = Math.min(this.maxHp(), playerObj.hp + this.maxHp() * rx.heal);
            }
            for (const q of this.enemies) {
              if (q.dead || q.gone) continue;
              const qd = Math.hypot(q.x - e.x, q.z - e.z);
              if (qd < rx.rad + e.sc * 1.5) {
                if (rx.pull && !q.boss && !q.T.stationary && qd > 1) {
                  q.x -= (q.x - e.x) * 0.45;
                  q.z -= (q.z - e.z) * 0.45;
                }
                this.damageEnemy(q, rxDmg, 'both', ownerId, true);
              }
            }
            break;
          }
        }
      }
      e.marks[role] = 5.0;
    }

    if (e.hp <= 0) {
      this.onEnemyKilled(e, role);
    }
  }

  onEnemyKilled(e, killerRole) {
    e.dead = e.resp || 0.01;
    const rew = Math.round(e.rew * this.ascensionMult());
    this.grantAllWallets(rew, ROLE_ORDER.includes(killerRole) ? killerRole : null);

    // Спеціальні смерті острівних ворогів!
    if (e.T.explodeDeath) {
      this.zones.push({ kind: 'blast', x: e.x, z: e.z, r: 7.5, t: -0.75, dur: 0.45, dmg: e.dmg * 1.15, col: e.T.look?.aura || '#ff6a1a' });
    }
    if (e.T.splitDeath && !e.isSplit) {
      for (let s = -1; s <= 1; s += 2) {
        const ch = this.mkEnemy('crystal_devourer', e.isl, e.x + s * 4, e.z, { wave: e.wave, scale: 0.62, hk: 0.45, dk: 0.65, rk: 0.35 });
        ch.isSplit = true;
      }
    }

    this.pushEvent({ k: 'kill', id: e.uid, x: e.x, y: 3, z: e.z, rew, boss: e.boss ? 1 : 0, name: e.name });
    if (e.boss && !(e.T.stage === 1 && e.T.nextStage)) {
      this.pushEvent({ k: 'toast', txt: `🏆 ${e.name} переможений! +${rew} ${this.world.currency}`, col: '#ffe066' });
    }

    // ДВОСТАДІЙНИЙ ФІНАЛЬНИЙ ГІГА-БОС!
    if (e.boss && e.T.stage === 1 && e.T.nextStage && this.cap && this.cap.islIdx === e.isl) {
      const nextT = ENEMY_TYPES[e.T.nextStage];
      const I = this.world.islands[e.isl];
      this.clearHazards();
      this.gigaTransition = { t: 2.3, islIdx: e.isl, nextType: e.T.nextStage };
      this.pushEvent({ k: 'giga_phase', x: I.x, z: I.z, from: e.name, to: nextT.name, icon: nextT.icon });
      this.pushEvent({ k: 'toast', txt: `☠ ${e.name} впав... АЛЕ ПРОКИДАЄТЬСЯ ${nextT.name.toUpperCase()}!`, col: '#ff52d9' });
    }
  }

  hurtActor(p, dmg) {
    if (p.ship || p.inv > 0 || p.hp <= 0) return;

    // Вікно парирування Темряви [R] — Тіньова Завіса!
    if (p.veilT > 0) {
      p.veilT = 0;
      p.inv = 0.6;
      this.addRes(p, 40);
      p.hp = Math.min(this.maxHp(), p.hp + this.maxHp() * 0.16);
      const counterDmg = 340 * this.dmgMult('darkness', p);
      this.pushEvent({ k: 'parry', x: p.x, y: p.y + 3, z: p.z, col: '#ff4f9a' });
      this.pushEvent({ k: 'toast', to: p.id, txt: '🌑 ІДЕАЛЬНЕ ПАРИРУВАННЯ!', col: '#ff4f9a' });
      for (const e of this.enemies) {
        if (!e.dead && !e.gone && Math.hypot(e.x - p.x, e.z - p.z) < 16 + e.sc) {
          this.damageEnemy(e, counterDmg, 'darkness', p.id, false, false, p);
          if (!e.boss) e.stagger = 1.1;
        }
      }
      return;
    }

    const real = Math.max(1, Math.round(dmg * (1 - this.damageReduction())));
    p.hp = Math.max(0, p.hp - real);
    p.inv = 0.34; // Коротше вікно невразливості (хардкор!)
    p.combat = 4.6;
    this.pushEvent({ k: 'hurt', role: p.role, x: p.x, y: p.y + 4, z: p.z, dmg: real });
    if (p.hp <= 0) {
      this.sendPlayerHome(p);
      this.pushEvent({ k: 'toast', to: p.id, txt: '💀 Ти загинув! Повернення на базу', col: '#ff8a80' });
    }
  }

  // ---------- вороги, унікальні архетипи та БЕЗПОДІБНІ боси ----------
  mkEnemy(type, isl, x, z, o = {}) {
    const T = ENEMY_TYPES[type] || ENEMY_TYPES.shield_corsair;
    const sc = o.scale || 1;
    const e = {
      uid: this.uid++,
      type, T, isl, hx: x, hz: z,
      max: Math.round(T.hp * sc * (o.hk || 1)),
      dmg: Math.round(T.dmg * sc * (o.dk || 1)),
      sp: T.sp, sc: T.sc,
      rew: Math.round(T.rew * (o.rk || 1)),
      boss: !!T.boss, name: T.name, title: T.title || '', icon: T.icon || '',
      resp: o.resp || 0, wave: !!o.wave, owner: o.owner || null, gone: false, isClone: !!o.isClone, isSplit: false,
      x, z, hp: 0, dead: 0, yaw: 0, walk: 0, wind: 0, wmax: 1, atk: null,
      cd: 0.85, flash: 0, dash: 0, dx: 0, dz: 0, dsp: 0, hitDone: false,
      leapT: 0, leapDur: 0, leapY: 0, leapSX: x, leapSZ: z, leapTX: x, leapTZ: z,
      stagger: 0, parryT: 0, phase: 0, ax: 0, az: 0, targetRole: null,
      branded: 0, conductive: 0,
      threat: { fire: 0, thunder: 0, darkness: 0, wind: 0 },
      marks: { fire: 0, thunder: 0, darkness: 0, wind: 0 }
    };
    e.hp = e.max;
    this.enemies.push(e);
    return e;
  }

  resetEnemy(e) {
    Object.assign(e, {
      x: e.hx, z: e.hz, hp: e.max, dead: 0, yaw: 0, walk: 0, wind: 0, wmax: 1,
      atk: null, cd: 0.9, flash: 0, dash: 0, stagger: 0, parryT: 0, phase: 0,
      leapT: 0, leapDur: 0, leapY: 0, branded: 0, conductive: 0,
      threat: { fire: 0, thunder: 0, darkness: 0, wind: 0 },
      marks: { fire: 0, thunder: 0, darkness: 0, wind: 0 }
    });
    for (const q of this.enemies) if (q.owner === e) q.gone = true;
  }

  reachOf(e) { return 3.3 + e.sc * 2.15; }

  pickTarget(e) {
    const I = this.world.islands[e.isl];
    if (!I) return null;
    const actors = this.allActors().filter(p => !p.ship && p.hp > 0 && Math.hypot(p.x - I.x, p.z - I.z) < I.r + 4);
    if (!actors.length) return null;
    if (actors.length === 1) return actors[0];
    if (e.boss) {
      let best = actors[0], bs = -1;
      for (const a of actors) {
        const d = Math.hypot(a.x - e.x, a.z - e.z);
        const score = (e.threat[a.role] || 0) * 0.65 + (65 - Math.min(65, d)) * 45;
        if (score > bs) { bs = score; best = a; }
      }
      return best;
    }
    return actors.reduce((a, b) => Math.hypot(a.x - e.x, a.z - e.z) < Math.hypot(b.x - e.x, b.z - e.z) ? a : b);
  }

  execEnemyAttack(e, target) {
    const k = e.atk;
    const ang = Math.atan2(e.ax - e.x, e.az - e.z);
    const dmg = e.dmg;
    const rage = e.boss && e.hp < e.max * 0.5;
    const I = this.world.islands[e.isl] || { x: e.x, z: e.z, r: 40 };
    const actors = this.allActors().filter(p => !p.ship && p.hp > 0 && Math.hypot(p.x - I.x, p.z - I.z) < I.r + 6);

    // ---- Унікальні атаки рядових острівних ворогів ----
    if (k === 'bash' || k === 'ember_bite' || k === 'blade_flurry' || k === 'jade_cleave' || k === 'sentinel_sweep') {
      const reach = this.reachOf(e) + (k === 'sentinel_sweep' ? 4.5 : 1.5);
      for (const p of actors) if (Math.hypot(p.x - e.x, p.z - e.z) < reach && p.y < 5) this.hurtActor(p, dmg);
      if (k === 'sentinel_sweep') this.pushEvent({ k: 'shock', x: e.x, z: e.z, r: reach, col: '#c084ff' });
    } else if (k === 'harpoon' || k === 'lob_rock' || k === 'rune_beam' || k === 'crystal_spit' || k === 'talisman_seal' || k === 'astral_orb') {
      const spd = k === 'harpoon' ? 46 : k === 'rune_beam' ? 52 : 34;
      const col = k === 'harpoon' ? '#7dd3fc' : k === 'rune_beam' ? '#4ff3ff' : k === 'crystal_spit' ? '#67e8f9' : k === 'astral_orb' ? '#ffe169' : '#f59e0b';
      this.shots.push({ x: e.x + Math.sin(ang) * 1.4, z: e.z + Math.cos(ang) * 1.4, y: 2.6, vx: Math.sin(ang) * spd, vz: Math.cos(ang) * spd, life: 2.2, dmg, c: col, s: k === 'lob_rock' ? 1.3 : 1.0 });
    } else if (k === 'skitter_rush' || k === 'ice_lunge' || k === 'arc_hop' || k === 'blink_backstab') {
      if (k === 'blink_backstab' && target) {
        const behindX = target.x - Math.sin(target.yaw) * 4.5;
        const behindZ = target.z - Math.cos(target.yaw) * 4.5;
        e.x = behindX; e.z = behindZ;
        this.pushEvent({ k: 'shock', x: e.x, z: e.z, r: 6, col: '#60a5fa' });
        this.hurtActor(target, dmg * 1.15);
      } else {
        const l = Math.hypot(e.ax - e.x, e.az - e.z) || 1;
        e.dx = (e.ax - e.x) / l; e.dz = (e.az - e.z) / l;
        e.dsp = k === 'ice_lunge' ? 52 : 44;
        e.dash = 0.42; e.hitDone = false;
      }
    } else if (k === 'bubble_zone' || k === 'frost_dome' || k === 'pillar_drop' || k === 'slag_slam' || k === 'snare_net' || k === 'fire_trail') {
      const tx = target ? target.x : e.ax, tz = target ? target.z : e.az;
      const col = k === 'bubble_zone' ? '#2de0ff' : k === 'frost_dome' ? '#7ce8ff' : k === 'pillar_drop' ? '#ffe14a' : k === 'snare_net' ? '#38f5b0' : '#ff6a1a';
      this.zones.push({ kind: k === 'snare_net' ? 'snare' : 'blast', x: tx, z: tz, r: k === 'slag_slam' ? 8.5 : 6.0, t: -0.82, dur: 0.4, dmg, col });
    } else if (k === 'pylon_pulse') {
      this.rings.push({ x: e.x, z: e.z, r: 2, maxR: 26, spd: 20, dmg, hit: {}, col: '#ffe954' });
    } else if (k === 'pop' || k === 'spore_puff') {
      this.zones.push({ kind: 'blast', x: e.x, z: e.z, r: 7.5, t: -0.5, dur: 0.3, dmg, col: k === 'spore_puff' ? '#38f5b0' : '#ff6a1a' });
      if (k === 'pop') e.hp = 0;

    // =========================================================================
    // СВІТ I: УНІКАЛЬНІ БОСИ (НУЛЬ спільних атак!)
    // =========================================================================
    // --- 1. Адмірал Крабобород ---
    } else if (k === 'claw_cross') {
      // Двосторонній удар клешнями навхрест по лініях
      for (const off of [-0.52, 0.52]) {
        this.lines.push({ x: e.x, z: e.z, a: ang + off, len: 24, w: 3.4, t: -0.78, dur: 0.35, dmg: dmg * 1.15, col: '#ff6b4a' });
      }
    } else if (k === 'shell_drift') {
      // Стрімкий ривок у панцирі з відскоками, залишаючи бульбашки-міни
      const l = Math.hypot(e.ax - e.x, e.az - e.z) || 1;
      e.dx = (e.ax - e.x) / l; e.dz = (e.az - e.z) / l;
      e.dsp = rage ? 60 : 50; e.dash = 0.72; e.hitDone = false;
      for (let i = 0; i < (rage ? 5 : 3); i++) {
        const bx = e.x + e.dx * (i * 6), bz = e.z + e.dz * (i * 6);
        this.zones.push({ kind: 'blast', x: bx, z: bz, r: 5.5, t: -0.9 - i * 0.15, dur: 0.3, dmg: dmg * 0.9, col: '#2de0ff' });
      }
    } else if (k === 'foam_geyser') {
      // Пінний кільцевий гейзер навколо боса + під гравцями
      const count = rage ? 7 : 5;
      for (let i = 0; i < count; i++) {
        const base = actors[i % Math.max(1, actors.length)] || e;
        const a = Math.random() * 6.283, q = i < actors.length ? 0 : 8 + Math.random() * 14;
        this.spikes.push({ kind: 'geyser', x: base.x + Math.cos(a) * q, z: base.z + Math.sin(a) * q, t: -1.0 - i * 0.12, dmg: dmg * 1.1, col: '#2de0ff' });
      }
      e.stagger = 0.55;

    // --- 2. Кам'яний Голем ---
    } else if (k === 'tectonic_rift') {
      // Розлом землі у 3 віялові тріщини
      for (let j = -1; j <= 1; j++) {
        this.lines.push({ x: e.x, z: e.z, a: ang + j * 0.42, len: 34, w: 3.8, t: -0.9, dur: 0.4, dmg: dmg * 1.2, col: '#4ff3ff' });
      }
    } else if (k === 'stone_cage') {
      // Кам'яна клітка-кільце навколо гравця: вибухає зовнішня кромка (стій всередині або тікай!)
      const p = target || e;
      this.cages.push({ x: p.x, z: p.z, r: 10.5, t: -1.05, dur: 0.45, dmg: dmg * 1.15, col: '#94a3b8' });
    } else if (k === 'megaton_arc') {
      // Падіння валунів з неба + вікно для контратаки
      const count = rage ? 6 : 4;
      for (let i = 0; i < count; i++) {
        const base = target || e;
        const a = i / count * 6.283, q = 6 + (i % 2) * 8;
        this.bombs.push({ sx: base.x, sz: base.z, x: base.x + Math.cos(a) * q, z: base.z + Math.sin(a) * q, t: 0, dur: 1.05, dmg: dmg * 1.15, rad: 7.2, boulder: 1 });
      }
      e.stagger = 0.9;

    // --- 3. Володар Шторму ---
    } else if (k === 'polar_corridor') {
      // Дві паралельні блискавичні стіни з вузьким коридором посередині
      const px = Math.cos(ang), pz = -Math.sin(ang);
      for (const s of [-1, 1]) {
        this.lines.push({ x: I.x + px * s * 10, z: I.z + pz * s * 10, a: ang, len: 42, w: 5.5, t: -0.95, dur: 0.45, dmg: dmg * 1.25, col: '#ffe954' });
        this.lines.push({ x: I.x + px * s * 10, z: I.z + pz * s * 10, a: ang + Math.PI, len: 42, w: 5.5, t: -0.95, dur: 0.45, dmg: dmg * 1.25, col: '#ffe954' });
      }
    } else if (k === 'judgment_tri') {
      // Три послідовні кільця грому з паузами (стрибай у таймінг!)
      for (let i = 0; i < (rage ? 4 : 3); i++) {
        this.pendingRings.push({ x: e.x, z: e.z, delay: i * 0.56, spd: 26 + i * 2.5, maxR: 44, dmg: dmg * 0.95, col: i % 2 ? '#48c8ff' : '#ffe954' });
      }
    } else if (k === 'storm_waltz') {
      // 3-променевий обертовий електричний хрест
      this.beams.push({ owner: e, x: e.x, z: e.z, a: ang, arms: 3, spd: (Math.random() < 0.5 ? 1 : -1) * (rage ? 1.25 : 0.95), t: -0.95, dur: 2.3, len: 38, dmg: dmg * 0.95, col: '#48c8ff' });

    // --- 4. ГІГА-БОС СВІТУ I, СТАДІЯ I: Вартовий Затемнення (Мечник) ---
    } else if (k === 'greatsword_cleave') {
      // Величезний горизонтальний розмах дворучним мечем
      this.lines.push({ x: e.x, z: e.z, a: ang, len: 28, w: 8.5, t: -0.78, dur: 0.35, dmg: dmg * 1.35, col: '#ff4f9a' });
    } else if (k === 'arena_bisect') {
      // Розсікає всю арену хрестом ліній
      for (let arm = 0; arm < 4; arm++) {
        this.lines.push({ x: e.x, z: e.z, a: ang + arm * Math.PI / 2, len: 48, w: 4.5, t: -0.95, dur: 0.4, dmg: dmg * 1.2, col: '#9b5cff' });
      }
    } else if (k === 'stance_parry') {
      // Захисна стійка парирування на 1.5с — НЕ бити в неї!
      e.parryT = 1.5;
      this.pushEvent({ k: 'toast', txt: `⚔ ${e.name} став у СТІЙКУ ПАРИРУВАННЯ! Не атакуй!`, col: '#ff4f9a' });

    // --- 5. ГІГА-БОС СВІТУ I, СТАДІЯ II: Архонт Безодні ---
    } else if (k === 'inferno_cross') {
      this.beams.push({ owner: e, x: e.x, z: e.z, a: ang, arms: 4, spd: (rage ? -1.4 : 1.1), t: -0.85, dur: 2.7, len: 46, dmg: dmg * 1.05, col: '#f05cff' });
    } else if (k === 'starfall_barrage') {
      for (let i = 0; i < (rage ? 9 : 6); i++) {
        const a = Math.random() * 6.283, q = Math.random() * 28;
        const base = i < actors.length ? actors[i] : I;
        this.bombs.push({ sx: base.x, sz: base.z, x: base.x + Math.cos(a) * q, z: base.z + Math.sin(a) * q, t: 0, dur: 0.95 + i * 0.08, dmg: dmg * 1.1, rad: 6.8 });
      }
    } else if (k === 'gravity_well') {
      // Гравітаційна лійка тягне до центру й вибухає!
      this.zones.push({ kind: 'pull_blast', x: e.x, z: e.z, r: 26, t: -1.15, dur: 0.35, dmg: dmg * 1.35, col: '#7e3aff' });
    } else if (k === 'void_frenzy') {
      this.spirals.push({ owner: e, x: e.x, z: e.z, ang, waves: rage ? 10 : 7, timer: 0, interval: 0.14, dmg: dmg * 0.8, col: '#f05cff' });

    // =========================================================================
    // СВІТ II: УНІКАЛЬНІ БОСИ ЕКСПЕДИЦІЇ
    // =========================================================================
    // --- 1. Нефритовий Тигр ---
    } else if (k === 'pounce_triad') {
      const p = target || e;
      e.leapSX = e.x; e.leapSZ = e.z; e.leapTX = p.x; e.leapTZ = p.z;
      e.leapDur = rage ? 0.65 : 0.78; e.leapT = 0; e.leapY = 0.1;
    } else if (k === 'blade_trail') {
      for (let j = -1; j <= 1; j++) {
        this.lines.push({ x: e.x, z: e.z, a: ang + j * 0.28, len: 32, w: 3.0, t: -0.72, dur: 0.3, dmg: dmg * 1.1, col: '#38f5b0' });
      }
    } else if (k === 'scent_hunt') {
      // Полювання на найближчого гравця серією швидких куль по дузі
      for (let j = -3; j <= 3; j++) {
        const a = ang + j * 0.2;
        this.shots.push({ x: e.x, z: e.z, y: 2.6, vx: Math.sin(a) * 38, vz: Math.cos(a) * 38, life: 2.2, dmg: dmg * 0.85, c: '#2ee59d', s: 1.3 });
      }

    // --- 2. Хранитель Печатки ---
    } else if (k === 'mirror_clones') {
      // Спавнить 2 дзеркальні ілюзії (маленьке HP, розбиваються швидко!)
      const existing = this.enemies.filter(q => q.owner === e && q.isClone && !q.dead && !q.gone);
      if (existing.length < 2) {
        for (const s of [-1, 1]) {
          const cl = this.mkEnemy('paper_golem', e.isl, e.x + s * 11, e.z, { owner: e, wave: e.wave, isClone: true, hk: 0.55, dk: 0.65 });
          cl.name = 'Дзеркальна Тінь';
        }
      }
    } else if (k === 'shrinking_ring') {
      this.cages.push({ x: e.x, z: e.z, r: 16, t: -1.1, dur: 0.5, dmg: dmg * 1.2, col: '#ff6a1a' });
    } else if (k === 'reverse_pull') {
      this.zones.push({ kind: 'pull_blast', x: e.x, z: e.z, r: 24, t: -1.0, dur: 0.35, dmg: dmg * 1.25, col: '#ff8a2a' });

    // --- 3. ГІГА-БОС СВІТУ II, СТАДІЯ I: Шьогун Нефриту ---
    } else if (k === 'iaijutsu_dash') {
      // Блискавичний проріз катаною через усю позицію гравця
      this.lines.push({ x: e.x, z: e.z, a: ang, len: 42, w: 4.5, t: -0.7, dur: 0.35, dmg: dmg * 1.4, col: '#38f5b0' });
      const nx = clamp(e.x + Math.sin(ang) * 28, I.x - I.r + 6, I.x + I.r - 6);
      const nz = clamp(e.z + Math.cos(ang) * 28, I.z - I.r + 6, I.z + I.r - 6);
      e.x = nx; e.z = nz;
    } else if (k === 'bamboo_tempest') {
      for (let i = 0; i < 6; i++) {
        const a = ang + i * (Math.PI / 3);
        this.lines.push({ x: e.x, z: e.z, a, len: 30, w: 3.2, t: -0.82, dur: 0.35, dmg: dmg * 1.15, col: '#2ee59d' });
      }
    } else if (k === 'crimson_seal') {
      for (const p of actors) {
        this.zones.push({ kind: 'blast', x: p.x, z: p.z, r: 8.2, t: -0.88, dur: 0.35, dmg: dmg * 1.3, col: '#ff4f4f' });
      }

    // --- 4. ГІГА-БОС СВІТУ II, СТАДІЯ II: Небесний Левіафан ---
    } else if (k === 'sky_maelstrom') {
      this.spirals.push({ owner: e, x: e.x, z: e.z, ang, waves: rage ? 12 : 9, timer: 0, interval: 0.13, dmg: dmg * 0.85, col: '#38f5b0' });
    } else if (k === 'prism_beams') {
      this.beams.push({ owner: e, x: e.x, z: e.z, a: ang, arms: 4, spd: (Math.random() < 0.5 ? 1 : -1) * (rage ? 1.45 : 1.12), t: -0.85, dur: 2.8, len: 48, dmg: dmg * 1.05, col: '#ffe169' });
    } else if (k === 'rift_collapse') {
      this.cages.push({ x: e.x, z: e.z, r: 19, t: -1.1, dur: 0.45, dmg: dmg * 1.3, col: '#ff52d9' });
      for (let i = 0; i < 3; i++) {
        this.pendingRings.push({ x: e.x, z: e.z, delay: i * 0.48, spd: 30, maxR: 50, dmg: dmg * 0.95, col: '#ffe169' });
      }
    } else if (k === 'celestial_rain') {
      for (let i = 0; i < (rage ? 10 : 7); i++) {
        const a = Math.random() * 6.283, q = Math.random() * 32;
        const base = i < actors.length ? actors[i] : I;
        this.bombs.push({ sx: base.x, sz: base.z, x: base.x + Math.cos(a) * q, z: base.z + Math.sin(a) * q, t: 0, dur: 0.9 + i * 0.07, dmg: dmg * 1.15, rad: 7.2 });
      }
    }
  }

  // ---------- головний крок симуляції ----------
  step(dt) {
    if (this.clients.size === 0) return;
    const now = Date.now();
    const anyOnline = [...this.clients.values()].some(c => !c.away && now - (c.last || 0) <= 12000);
    if (!anyOnline) return; // Повна пауза АФК, коли всі вийшли/згорнули гру!

    this.time += dt;
    const W = this.world;

    // 1. Гравці: кулдауни, ресурси, деші, стрибки, супернова
    const mh = this.maxHp();
    for (const p of this.clients.values()) {
      const dist = Math.hypot(p.x - p.prevX, p.z - p.prevZ);
      p.prevX = p.x; p.prevZ = p.z;
      if (dist > 0.05 && dist < 18 && !p.ship) {
        if (p.role === 'thunder') this.addRes(p, dist * 0.9);
        else if (p.role === 'wind') this.addRes(p, dist * 1.2);
      } else {
        if (p.role === 'wind') p.res = Math.max(0, p.res - dt * 5.5);
        if (p.role === 'fire' && p.combat <= 0) p.res = Math.max(0, p.res - dt * 10);
      }
      if (p.role === 'darkness') this.addRes(p, dt * 3.8);

      p.atk = Math.max(0, p.atk - dt);
      p.atkCd = Math.max(0, p.atkCd - dt);
      p.inv = Math.max(0, p.inv - dt);
      p.combat = Math.max(0, p.combat - dt);
      p.veilT = Math.max(0, p.veilT - dt);
      p.slowT = Math.max(0, p.slowT - dt);
      for (let i = 0; i < 3; i++) p.cd[i] = Math.max(0, p.cd[i] - dt);

      // Підкид Вітру [R]
      if (p.airT > 0) {
        p.airT = Math.max(0, p.airT - dt);
        p.y = Math.sin((p.airT / 0.7) * Math.PI) * 14;
      }

      // Ривок Грому [Q]
      if (p.dashT > 0) {
        p.dashT = Math.max(0, p.dashT - dt);
        p.x = clamp(p.x + p.dashVX * dt, W.bounds.minX, W.bounds.maxX);
        p.z = clamp(p.z + p.dashVZ * dt, W.bounds.minZ, W.bounds.maxZ);
        for (const e of this.enemies) {
          if (!e.dead && !e.gone && !p.dashHit.has(e.uid) && Math.hypot(e.x - p.x, e.z - p.z) < 4.5 + e.sc * 1.5) {
            p.dashHit.add(e.uid);
            e.conductive = 6.0;
            this.damageEnemy(e, p.dashDmg, 'thunder', p.id, false, false, p);
          }
        }
      }

      // Опік Вогню (перегрів 100%)
      if (p.overheatT > 0) {
        p.overheatT = Math.max(0, p.overheatT - dt);
        if (p.hp > mh * 0.15) p.hp = Math.max(mh * 0.15, p.hp - mh * 0.022 * dt);
        if (p.overheatT <= 0) p.res = Math.min(p.res, 45);
      }

      // Серце Супернової [T] Вогню
      if (p.supernovaT > 0) {
        p.supernovaT = Math.max(0, p.supernovaT - dt);
        p.superTick -= dt;
        if (p.superTick <= 0) {
          p.superTick = 0.52;
          const auraDmg = 135 * this.dmgMult('fire', p);
          this.pushEvent({ k: 'shock', x: p.x, z: p.z, r: 15, col: '#ffd24c' });
          for (const e of this.enemies) {
            if (!e.dead && !e.gone && Math.hypot(e.x - p.x, e.z - p.z) < 15 + e.sc) {
              e.branded = 4.0;
              this.damageEnemy(e, auraDmg, 'fire', p.id, false, false, p);
            }
          }
        }
      }

      p.resState = p.overheatT > 0 ? 'overheat'
        : p.veilT > 0 ? 'veil'
        : p.supernovaT > 0 ? 'supernova'
        : p.airT > 0 ? 'air'
        : (p.role === 'thunder' && p.res >= 60) ? 'charged'
        : (p.role === 'wind' && p.res >= 50) ? 'gale' : '';

      // Повільніша хардкорна регенерація поза боєм
      if (p.combat <= 0 && p.hp < mh && p.hp > 0) p.hp = Math.min(mh, p.hp + mh * 0.042 * dt);
    }

    // 2. Дропери і конвеєри (тільки Світ I `mode === 'hybrid'`!)
    if (W.mode === 'hybrid') {
      const synK = this.synergyMult();
      const wMult = this.worldIncomeMult();
      for (const b of this.homeBelts) {
        if (!this.owned.has(b.gate)) continue;
        for (const d of b.droppers) {
          if (!this.owned.has(d.id)) continue;
          this.spawnT[d.id] = (this.spawnT[d.id] || 0) - dt;
          if (this.spawnT[d.id] <= 0 && this.drops.length < MAX_DROPS) {
            this.spawnT[d.id] = b.dt;
            this.drops.push({
              id: this.uid++, bk: b.key, el: d.el || b.wallet,
              x: d.x, y: 5.8, z: b.z + (d.z > b.z ? 1.8 : -1.8),
              val: d.val, up: {}, n: 0
            });
          }
        }
      }
      for (let i = this.drops.length - 1; i >= 0; i--) {
        const o = this.drops[i];
        const b = this.homeBelts.find(q => q.key === o.bk);
        if (!b) { this.drops.splice(i, 1); continue; }
        o.y = Math.max(1.85, o.y - 16 * dt);
        o.z += (b.z - o.z) * Math.min(1, dt * 6);
        if (o.y <= 1.9) o.x += b.dir * 10.5 * dt;
        for (const u of b.upg) {
          if (!this.owned.has(u.id) || o.up[u.id]) continue;
          if ((b.dir > 0 && o.x >= u.x) || (b.dir < 0 && o.x <= u.x)) {
            o.up[u.id] = 1; o.n++; o.val *= u.k;
          }
        }
        if ((b.dir > 0 && o.x >= b.end) || (b.dir < 0 && o.x <= b.end)) {
          const v = o.val * wMult * synK;
          if (b.auto && this.owned.has(b.auto)) {
            this.wallets[b.wallet] = (this.wallets[b.wallet] || 0) + v;
          } else {
            this.chests[b.key] = (this.chests[b.key] || 0) + v;
          }
          this.drops.splice(i, 1);
        }
      }

      this.incomeT += dt;
      if (this.incomeT >= 1) {
        this.incomeT -= 1;
        const sh = this.calcSharedRate();
        if (sh > 0) this.grantAllWallets(Math.round(sh));
      }
    }

    // 3. Скарби
    if (!this.tre) {
      this.treT -= dt;
      if (this.treT <= 0) this.spawnTreasure();
    } else {
      this.tre.t += dt;
      if (this.tre.t > 200) { this.tre = null; this.treT = 32; }
    }

    // 4. Гравецькі снаряди та конструкції (Громовідвід, Розлом, Вихор, Бумеранг, Зв'язок)
    this.stepConstructs(dt);

    // 5. Вороги та боси
    for (const e of this.enemies) {
      if (e.gone) continue;
      e.flash = Math.max(0, e.flash - dt);
      e.stagger = Math.max(0, e.stagger - dt);
      e.parryT = Math.max(0, e.parryT - dt);
      e.branded = Math.max(0, e.branded - dt);
      e.conductive = Math.max(0, e.conductive - dt);
      for (const r of ROLE_ORDER) {
        e.marks[r] = Math.max(0, e.marks[r] - dt);
        e.threat[r] = Math.max(0, e.threat[r] - dt * 14);
      }

      if (e.dead) {
        if (e.resp) { e.dead -= dt; if (e.dead <= 0) this.resetEnemy(e); }
        else e.gone = true;
        continue;
      }

      if (e.stagger > 0 || e.parryT > 0) { e.walk = 0; continue; }

      const I = W.islands[e.isl];
      const clampI = () => {
        if (!I) return;
        const q = Math.hypot(e.x - I.x, e.z - I.z), m = I.r - 4;
        if (q > m) { e.x = I.x + (e.x - I.x) / q * m; e.z = I.z + (e.z - I.z) / q * m; }
      };

      // Підмога босів — ВИКЛЮЧНО кастомні унікальні архетипи (`crab_spawn`, `aether_pylon`, `paper_golem`), БЕЗ піратів!
      if (e.boss && e.T.summonType && e.phase < (e.T.summon || []).length && e.hp < e.max * e.T.summon[e.phase]) {
        e.phase++;
        const sT = ENEMY_TYPES[e.T.summonType];
        this.pushEvent({ k: 'boss_phase', id: e.uid, x: e.x, z: e.z, name: e.name, phase: e.phase });
        this.pushEvent({ k: 'toast', txt: `⚠ ${e.name}: закликає «${sT.name}»!`, col: '#ff8a80' });
        const count = e.T.summonType === 'aether_pylon' ? 2 : 3;
        for (let i = 0; i < count; i++) {
          const a = i / count * 6.283;
          this.mkEnemy(e.T.summonType, e.isl, e.x + Math.cos(a) * 11, e.z + Math.sin(a) * 11, {
            owner: e, wave: e.wave, scale: this.enemyScale(e.isl, false)
          });
        }
      }

      // Стрибок Тигра
      if (e.leapDur > 0) {
        e.leapT += dt;
        const k = Math.min(1, e.leapT / e.leapDur);
        e.x = e.leapSX + (e.leapTX - e.leapSX) * k;
        e.z = e.leapSZ + (e.leapTZ - e.leapSZ) * k;
        e.leapY = Math.sin(k * Math.PI) * 26;
        clampI();
        if (k >= 1) {
          e.leapDur = 0; e.leapY = 0;
          this.pushEvent({ k: 'boom', x: e.x, y: 1.5, z: e.z, r: 12, col: e.T.look?.aura || '#38f5b0' });
          this.rings.push({ x: e.x, z: e.z, r: 2.5, maxR: 32, spd: 30, dmg: e.dmg * 0.9, hit: {}, col: e.T.look?.aura || '#38f5b0' });
          for (const p of this.allActors()) if (!p.ship && Math.hypot(p.x - e.x, p.z - e.z) < 12 && p.y < 3.5) this.hurtActor(p, e.dmg * 1.35);
          e.stagger = 0.65;
        }
        continue;
      }

      // Ривок
      if (e.dash > 0) {
        e.dash -= dt; e.x += e.dx * e.dsp * dt; e.z += e.dz * e.dsp * dt; e.walk += dt * 16; clampI();
        if (!e.hitDone) {
          for (const p of this.allActors()) {
            if (!p.ship && Math.hypot(p.x - e.x, p.z - e.z) < 2.8 + e.sc * 1.4 && p.y < 5 * e.sc) {
              this.hurtActor(p, e.dmg * 1.25); e.hitDone = true;
            }
          }
        }
        continue;
      }

      const target = this.pickTarget(e);
      e.targetRole = target ? target.role : null;
      e.cd -= dt;

      if (e.wind > 0) {
        if (e.wind > 0.28 && target) { e.ax = target.x; e.az = target.z; e.yaw = Math.atan2(target.x - e.x, target.z - e.z); }
        e.wind -= dt;
        if (e.wind <= 0) {
          e.wind = 0;
          const rage = e.boss && e.hp < e.max * 0.5;
          e.cd = (e.boss ? 1.42 : 1.6) * (rage ? 0.7 : 1);
          this.execEnemyAttack(e, target);
        }
        continue;
      }

      if (target) {
        const d = Math.hypot(target.x - e.x, target.z - e.z);
        e.yaw = Math.atan2(target.x - e.x, target.z - e.z);
        const chase = e.wave || e.owner || d < (e.boss ? 52 : 30) || e.hp < e.max;
        if (chase) {
          if (e.cd <= 0 && d < (e.boss ? 48 : (e.T.range ? 34 : 26))) {
            const atks = e.T.atk;
            e.atk = atks[Math.random() * atks.length | 0];
            const rage = e.boss && e.hp < e.max * 0.5;
            e.wmax = e.wind = (e.boss ? 0.85 : 0.58) * (rage ? 0.82 : 1);
            e.ax = target.x; e.az = target.z; e.walk = 0;
            continue;
          }
          if (!e.T.stationary) {
            const want = e.T.range;
            let dir = 0;
            if (want) { if (d > want) dir = 1; else if (d < want * 0.45) dir = -0.5; }
            else if (d > this.reachOf(e) * 0.72) dir = 1;
            if (dir) {
              const k = dir * e.sp * dt / Math.max(d, 0.01);
              e.x += (target.x - e.x) * k; e.z += (target.z - e.z) * k; e.walk += dt * 9.5; clampI();
            } else e.walk = 0;
          }
          continue;
        }
      }

      if (!e.T.stationary) {
        const dd = Math.hypot(e.hx - e.x, e.hz - e.z);
        if (dd > 0.8) {
          e.yaw = Math.atan2(e.hx - e.x, e.hz - e.z);
          e.x += (e.hx - e.x) / dd * e.sp * dt; e.z += (e.hz - e.z) / dd * e.sp * dt; e.walk += dt * 8;
        } else e.walk = 0;
      }
      if (!e.wave && e.hp < e.max) e.hp = Math.min(e.max, e.hp + e.max * 0.05 * dt);
    }
    this.enemies = this.enemies.filter(e => !e.gone);

    // 6. Небезпеки, острівні правила та захоплення
    this.stepHazards(dt);
    this.stepCapture(dt);

    // 7. Автозбереження
    this.saveT += dt;
    if (this.saveT >= 8 && this.onPersist) {
      this.saveT = 0;
      this.onPersist(this.serialize());
    }
  }

  stepConstructs(dt) {
    // Звичайні снаряди (fireball, dark_orb)
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const pr = this.projectiles[i];
      pr.x += pr.vx * dt; pr.z += pr.vz * dt; pr.life -= dt;
      let boom = pr.life <= 0;
      for (const e of this.enemies) if (!e.dead && !e.gone && Math.hypot(e.x - pr.x, e.z - pr.z) < 2.0 + e.sc * 1.4) boom = true;
      if (boom) {
        const col = pr.role === 'darkness' ? '#9b5cff' : '#ff6a1a';
        this.pushEvent({ k: 'boom', x: pr.x, y: pr.y, z: pr.z, r: pr.rad, col });
        const ownerP = this.clients.get(pr.owner);
        for (const e of this.enemies) {
          if (!e.dead && !e.gone && Math.hypot(e.x - pr.x, e.z - pr.z) < pr.rad + e.sc * 1.5) {
            if (pr.brand) e.branded = 5.0;
            this.damageEnemy(e, pr.dmg, pr.role, pr.owner, false, false, ownerP);
          }
        }
        this.projectiles.splice(i, 1);
      }
    }

    // Громовідводи (Thunder R)
    for (let i = this.rods.length - 1; i >= 0; i--) {
      const rd = this.rods[i];
      rd.life -= dt; rd.tick -= dt;
      if (rd.tick <= 0) {
        rd.tick = 0.9;
        const ownerP = this.clients.get(rd.owner);
        for (const e of this.enemies) {
          if (!e.dead && !e.gone && Math.hypot(e.x - rd.x, e.z - rd.z) < rd.rad + e.sc) {
            e.conductive = 5.0;
            this.pushEvent({ k: 'bolt', x: e.x, z: e.z, col: '#ffe954' });
            this.damageEnemy(e, rd.dmg * 0.65, 'thunder', rd.owner, false, false, ownerP);
          }
        }
      }
      if (rd.life <= 0) this.rods.splice(i, 1);
    }

    // Розломи Безодні (Darkness T) — їдять ворожі снаряди!
    for (let i = this.rifts.length - 1; i >= 0; i--) {
      const rf = this.rifts[i];
      rf.life -= dt; rf.tick -= dt;
      for (let s = this.shots.length - 1; s >= 0; s--) {
        if (Math.hypot(this.shots[s].x - rf.x, this.shots[s].z - rf.z) < rf.rad) {
          this.shots.splice(s, 1);
          rf.eaten++;
        }
      }
      if (rf.tick <= 0) {
        rf.tick = 0.45;
        const ownerP = this.clients.get(rf.owner);
        for (const e of this.enemies) {
          if (e.dead || e.gone) continue;
          const d = Math.hypot(e.x - rf.x, e.z - rf.z);
          if (d < rf.rad + e.sc) {
            if (!e.boss && !e.T.stationary && d > 1.2) {
              e.x += (rf.x - e.x) * 0.25;
              e.z += (rf.z - e.z) * 0.25;
            }
            this.damageEnemy(e, rf.dmg, 'darkness', rf.owner, false, false, ownerP);
          }
        }
      }
      if (rf.life <= 0) {
        const bonus = 1 + rf.eaten * 0.25;
        const ownerP = this.clients.get(rf.owner);
        this.pushEvent({ k: 'boom', x: rf.x, y: 2, z: rf.z, r: rf.rad, col: '#9b5cff', big: 1 });
        for (const e of this.enemies) {
          if (!e.dead && !e.gone && Math.hypot(e.x - rf.x, e.z - rf.z) < rf.rad + e.sc) {
            this.damageEnemy(e, rf.burstDmg * bonus, 'darkness', rf.owner, false, false, ownerP);
          }
        }
        this.rifts.splice(i, 1);
      }
    }

    // Небесні Вихори (Wind T)
    for (let i = this.tornadoes.length - 1; i >= 0; i--) {
      const tn = this.tornadoes[i];
      tn.life -= dt; tn.tick -= dt;
      let target = null, bd = 48;
      for (const e of this.enemies) {
        if (e.dead || e.gone) continue;
        const d = Math.hypot(e.x - tn.x, e.z - tn.z);
        if (d < bd) { bd = d; target = e; }
      }
      if (target && bd > 2) {
        tn.vx = (target.x - tn.x) / bd * 20;
        tn.vz = (target.z - tn.z) / bd * 20;
      }
      tn.x += tn.vx * dt; tn.z += tn.vz * dt;
      if (tn.tick <= 0) {
        tn.tick = 0.4;
        const ownerP = this.clients.get(tn.owner);
        for (const e of this.enemies) {
          if (e.dead || e.gone) continue;
          const d = Math.hypot(e.x - tn.x, e.z - tn.z);
          if (d < tn.rad + e.sc) {
            if (!e.boss && !e.T.stationary && d > 1) {
              e.x += (tn.x - e.x) * 0.22;
              e.z += (tn.z - tn.z) * 0.22;
            }
            this.damageEnemy(e, tn.dmg, 'wind', tn.owner, false, false, ownerP);
          }
        }
      }
      if (tn.life <= 0) this.tornadoes.splice(i, 1);
    }

    // Бумеранг Вітру (Wind Q)
    for (let i = this.boomerangs.length - 1; i >= 0; i--) {
      const bm = this.boomerangs[i];
      bm.t += dt;
      const ownerP = this.clients.get(bm.owner);
      if (!bm.returning && bm.t >= bm.dur) bm.returning = true;
      if (bm.returning && ownerP) {
        const dx = ownerP.x - bm.x, dz = ownerP.z - bm.z, d = Math.hypot(dx, dz);
        if (d < 3.6) {
          ownerP.cd[0] = Math.max(0, ownerP.cd[0] - 1.1);
          this.addRes(ownerP, 12);
          this.boomerangs.splice(i, 1);
          continue;
        }
        bm.vx = (dx / d) * 62; bm.vz = (dz / d) * 62;
      }
      bm.x += bm.vx * dt; bm.z += bm.vz * dt;
      const hitSet = bm.returning ? bm.hitBack : bm.hitOut;
      for (const e of this.enemies) {
        if (!e.dead && !e.gone && !hitSet.has(e.uid) && Math.hypot(e.x - bm.x, e.z - bm.z) < bm.rad + e.sc * 1.3) {
          hitSet.add(e.uid);
          this.damageEnemy(e, bm.dmg * (bm.returning ? 1.2 : 1), 'wind', bm.owner, false, false, ownerP);
        }
      }
      if (bm.t > 2.4) this.boomerangs.splice(i, 1);
    }

    // Зв'язок Душ (Darkness Q)
    for (let i = this.tethers.length - 1; i >= 0; i--) {
      const th = this.tethers[i];
      const ownerP = this.clients.get(th.owner);
      if (!ownerP || ownerP.hp <= 0 || !th.target || th.target.dead || th.target.gone) { this.tethers.splice(i, 1); continue; }
      if (Math.hypot(th.target.x - ownerP.x, th.target.z - ownerP.z) > 38) { this.tethers.splice(i, 1); continue; }
      th.life -= dt; th.tick -= dt;
      if (th.tick <= 0) {
        th.tick = 0.65;
        this.damageEnemy(th.target, th.dmg, 'darkness', th.owner, false, false, ownerP);
        ownerP.hp = Math.min(this.maxHp(), ownerP.hp + this.maxHp() * 0.045);
      }
      if (th.life <= 0) this.tethers.splice(i, 1);
    }
  }

  stepHazards(dt) {
    for (let i = this.shots.length - 1; i >= 0; i--) {
      const s = this.shots[i];
      s.x += s.vx * dt; s.z += s.vz * dt; s.life -= dt;
      for (const p of this.allActors()) {
        if (!p.ship && Math.hypot(p.x - s.x, p.z - s.z) < 1.6 + s.s * 0.6 && Math.abs(s.y - (p.y + 2.6)) < 3.0) {
          this.hurtActor(p, s.dmg); s.life = 0; break;
        }
      }
      if (s.life <= 0) this.shots.splice(i, 1);
    }
    for (let i = this.bombs.length - 1; i >= 0; i--) {
      const b = this.bombs[i];
      b.t += dt;
      if (b.t >= (b.dur || 1.05)) {
        this.pushEvent({ k: 'boom', x: b.x, y: 1.2, z: b.z, r: b.rad || 6.5, col: b.boulder ? '#9aa3b2' : '#ff5a00' });
        for (const p of this.allActors()) if (!p.ship && Math.hypot(p.x - b.x, p.z - b.z) < (b.rad || 6.5) && p.y < 3.8) this.hurtActor(p, b.dmg);
        this.bombs.splice(i, 1);
      }
    }
    for (let i = this.rings.length - 1; i >= 0; i--) {
      const r = this.rings[i];
      r.r += (r.spd || 26) * dt;
      for (const p of this.allActors()) {
        if (!p.ship && !r.hit[p.role] && Math.abs(Math.hypot(p.x - r.x, p.z - r.z) - r.r) < 1.5 && p.y < 2.2) {
          r.hit[p.role] = 1;
          this.hurtActor(p, r.dmg);
        }
      }
      if (r.r > (r.maxR || 42)) this.rings.splice(i, 1);
    }
    for (let i = this.spikes.length - 1; i >= 0; i--) {
      const q = this.spikes[i];
      q.t += dt;
      if (q.t >= 0 && !q.fired) {
        q.fired = 1;
        this.pushEvent({ k: 'boom', x: q.x, y: 1.5, z: q.z, r: 6.2, col: q.col });
        for (const p of this.allActors()) if (!p.ship && Math.hypot(p.x - q.x, p.z - q.z) < 5.4 && p.y < 6) this.hurtActor(p, q.dmg);
      }
      if (q.t > 0.9) this.spikes.splice(i, 1);
    }
    for (let i = this.pendingRings.length - 1; i >= 0; i--) {
      const pr = this.pendingRings[i];
      pr.delay -= dt;
      if (pr.delay <= 0) {
        this.rings.push({ x: pr.x, z: pr.z, r: 2.2, maxR: pr.maxR, spd: pr.spd, dmg: pr.dmg, hit: {}, col: pr.col });
        this.pushEvent({ k: 'shock', x: pr.x, z: pr.z, r: 10, col: pr.col });
        this.pendingRings.splice(i, 1);
      }
    }
    for (let i = this.spirals.length - 1; i >= 0; i--) {
      const sp = this.spirals[i];
      if (sp.owner && !sp.owner.dead && !sp.owner.gone) { sp.x = sp.owner.x; sp.z = sp.owner.z; }
      sp.timer -= dt;
      if (sp.timer <= 0) {
        sp.timer = sp.interval;
        sp.waves--;
        for (let arm = 0; arm < 3; arm++) {
          const a = sp.ang + arm * (Math.PI * 2 / 3);
          this.shots.push({
            x: sp.x + Math.sin(a) * 2.2, z: sp.z + Math.cos(a) * 2.2, y: 2.6,
            vx: Math.sin(a) * 30, vz: Math.cos(a) * 30, life: 2.5, dmg: sp.dmg, c: sp.col, s: 1.4
          });
        }
        sp.ang += 0.38;
        if (sp.waves <= 0) this.spirals.splice(i, 1);
      }
    }
    // Телеграфовані зони (включно з pull_blast і snare!)
    for (let i = this.zones.length - 1; i >= 0; i--) {
      const zn = this.zones[i];
      zn.t += dt;
      if (zn.kind === 'pull_blast' && zn.t < 0) {
        for (const p of this.allActors()) {
          if (!p.ship && p.hp > 0) {
            const dx = zn.x - p.x, dz = zn.z - p.z, d = Math.hypot(dx, dz);
            if (d < zn.r && d > 1.5) {
              p.x += (dx / d) * 14 * dt;
              p.z += (dz / d) * 14 * dt;
            }
          }
        }
      }
      if (zn.t >= 0 && !zn.fired) {
        zn.fired = 1;
        this.pushEvent({ k: 'boom', x: zn.x, y: 1.4, z: zn.z, r: zn.r * (zn.kind === 'pull_blast' ? 0.55 : 1), col: zn.col });
        const hitR = zn.kind === 'pull_blast' ? zn.r * 0.55 : zn.r;
        for (const p of this.allActors()) {
          if (!p.ship && Math.hypot(p.x - zn.x, p.z - zn.z) < hitR && p.y < 5) {
            this.hurtActor(p, zn.dmg);
            if (zn.kind === 'snare') p.slowT = 2.6;
          }
        }
      }
      if (zn.t >= zn.dur) this.zones.splice(i, 1);
    }
    // Телеграфовані лінії / розрізи босів
    for (let i = this.lines.length - 1; i >= 0; i--) {
      const ln = this.lines[i];
      ln.t += dt;
      if (ln.t >= 0 && !ln.fired) {
        ln.fired = 1;
        for (const p of this.allActors()) {
          if (p.ship || p.hp <= 0 || p.y > 5) continue;
          const dx = p.x - ln.x, dz = p.z - ln.z;
          const proj = dx * Math.sin(ln.a) + dz * Math.cos(ln.a);
          const perp = Math.abs(dx * Math.cos(ln.a) - dz * Math.sin(ln.a));
          if (proj > -2 && proj < ln.len && perp < ln.w * 0.65) {
            this.hurtActor(p, ln.dmg);
          }
        }
      }
      if (ln.t >= ln.dur) this.lines.splice(i, 1);
    }
    // Клітки-кільця (stone_cage, shrinking_ring, rift_collapse): б'ють зовнішню кромку!
    for (let i = this.cages.length - 1; i >= 0; i--) {
      const cg = this.cages[i];
      cg.t += dt;
      if (cg.t >= 0 && !cg.fired) {
        cg.fired = 1;
        this.pushEvent({ k: 'shock', x: cg.x, z: cg.z, r: cg.r, col: cg.col });
        for (const p of this.allActors()) {
          if (p.ship || p.hp <= 0 || p.y > 4) continue;
          const d = Math.hypot(p.x - cg.x, p.z - cg.z);
          if (d >= cg.r - 4 && d <= cg.r + 7) this.hurtActor(p, cg.dmg);
        }
      }
      if (cg.t >= cg.dur) this.cages.splice(i, 1);
    }
    // Обертові промені босів
    for (let i = this.beams.length - 1; i >= 0; i--) {
      const bm = this.beams[i];
      if (bm.owner && (bm.owner.dead || bm.owner.gone)) { this.beams.splice(i, 1); continue; }
      if (bm.owner) { bm.x = bm.owner.x; bm.z = bm.owner.z; }
      bm.t += dt;
      if (bm.t >= 0) {
        bm.a += bm.spd * dt;
        const arms = bm.arms || 4;
        for (const p of this.allActors()) {
          if (p.ship || p.hp <= 0) continue;
          for (let arm = 0; arm < arms; arm++) {
            const ang = bm.a + arm * (Math.PI * 2 / arms);
            const dx = p.x - bm.x, dz = p.z - bm.z;
            const proj = dx * Math.sin(ang) + dz * Math.cos(ang);
            const perp = Math.abs(dx * Math.cos(ang) - dz * Math.sin(ang));
            if (proj > 1.5 && proj < bm.len && perp < 2.2 && p.y < 5) {
              this.hurtActor(p, bm.dmg);
              break;
            }
          }
        }
      }
      if (bm.t >= bm.dur) this.beams.splice(i, 1);
    }

    if (this.shots.length > MAX_SHOTS) this.shots.splice(0, this.shots.length - MAX_SHOTS);
  }

  stepIslandHazards(dt, I, playersHere) {
    if (!I.rule) return;
    this.hazardT -= dt;
    if (this.hazardT > 0) return;
    const baseDmg = 34 + I.idx * 10 + this.rebirth * 18;
    if (I.rule === 'tide_flood') {
      this.hazardT = 6.5;
      this.cages.push({ x: I.x, z: I.z, r: I.r - 10, t: -1.1, dur: 0.45, dmg: baseDmg, col: '#2de0ff' });
    } else if (I.rule === 'totem_shield') {
      this.hazardT = 5.2;
      for (const p of playersHere) {
        this.zones.push({ kind: 'blast', x: p.x, z: p.z, r: 6.5, t: -0.95, dur: 0.35, dmg: baseDmg, col: this.worldId === 2 ? '#38f5b0' : '#ff6a1a' });
      }
    } else if (I.rule === 'ash_cover') {
      this.hazardT = 7.5;
      this.cages.push({ x: I.x, z: I.z, r: 16, t: -1.2, dur: 0.5, dmg: baseDmg * 1.15, col: '#ff5d1a' });
    } else if (I.rule === 'lighthouse_beam') {
      this.hazardT = 8.0;
      this.beams.push({ x: I.x, z: I.z, a: this.time, arms: 2, spd: 0.85, t: -0.9, dur: 3.6, len: I.r, dmg: baseDmg, col: '#35d0ff' });
    } else if (I.rule === 'storm_pillars' || I.rule === 'resonance_crystals') {
      this.hazardT = 6.0;
      const p = playersHere[Math.random() * playersHere.length | 0];
      if (p) this.spikes.push({ kind: 'geyser', x: p.x, z: p.z, t: -0.95, dmg: baseDmg, col: I.rule === 'storm_pillars' ? '#ffe954' : '#4ff3ff' });
    }
  }

  stepCapture(dt) {
    if (!this.cap) return;
    const I = this.world.islands[this.cap.islIdx];
    const playersHere = this.allActors().filter(p => !p.ship && p.hp > 0 && Math.hypot(p.x - I.x, p.z - I.z) < I.r + 14);
    if (!playersHere.length) {
      for (const e of this.enemies) if (e.wave) e.gone = true;
      this.cap = null;
      this.gigaTransition = null;
      this.clearHazards();
      this.pushEvent({ k: 'toast', txt: 'Захоплення перервано — острів залишився ворогам', col: '#ff8a80' });
      return;
    }

    // Пауза між 1-ю та 2-ю стадіями фінального Гіга-Боса!
    if (this.gigaTransition) {
      this.gigaTransition.t -= dt;
      if (this.gigaTransition.t <= 0) {
        const gt = this.gigaTransition;
        this.gigaTransition = null;
        const e = this.mkEnemy(gt.nextType, I.idx, I.x, I.z, { scale: this.enemyScale(I.idx, true), wave: true });
        this.pushEvent({ k: 'shock', x: I.x, z: I.z, r: 34, col: '#ff52d9' });
        this.pushEvent({ k: 'toast', txt: `👑 СТАДІЯ II: ${e.name}!`, col: '#ff52d9' });
      }
      return;
    }

    this.stepIslandHazards(dt, I, playersHere);

    if (this.cap.t > 0) {
      this.cap.t -= dt;
      if (this.cap.t <= 0) {
        this.cap.t = 0;
        const w = I.cap.waves[this.cap.wave];
        for (const [type, n] of Object.entries(w)) {
          for (let j = 0; j < n; j++) {
            const a = Math.random() * 6.283, q = I.r * (0.28 + Math.random() * 0.34);
            const tx = I.x + Math.cos(a) * q, tz = I.z + Math.sin(a) * q;
            const boss = !!(ENEMY_TYPES[type] && ENEMY_TYPES[type].boss);
            this.mkEnemy(type, I.idx, boss ? I.x : tx, boss ? I.z : tz, {
              scale: this.enemyScale(I.idx, boss),
              wave: true
            });
          }
        }
        const hasBoss = Object.keys(w).some(k => ENEMY_TYPES[k] && ENEMY_TYPES[k].boss);
        this.pushEvent({
          k: 'toast',
          txt: hasBoss ? `👑 БОС НА ОСТРОВІ: ${I.name}!` : `🌊 Хвиля ${this.cap.wave + 1}/${I.cap.waves.length}`,
          col: hasBoss ? '#ffe066' : '#aee4ff'
        });
      }
      return;
    }

    if (this.enemies.some(e => e.wave && !e.dead && !e.gone)) return;

    if (this.cap.wave + 1 >= I.cap.waves.length) {
      const cIdx = this.cap.islIdx;
      this.cap = null;
      this.clearHazards();
      this.captured.add(cIdx);
      const bonus = Math.round((this.world.mode === 'expedition' ? 650 + cIdx * 320 : 1200 + cIdx * 2400) * this.ascensionMult());
      this.grantAllWallets(bonus);

      let rewardTxt = '';
      if (I.reward && !this.relics.has(I.reward)) {
        this.relics.add(I.reward);
        const rel = RELICS[I.reward];
        if (rel) rewardTxt = ` · ${rel.icon} ${rel.name}!`;
      }
      for (const p of this.allActors()) p.hp = this.maxHp();
      this.dirtyMeta = true;
      this.pushEvent({ k: 'capture', isl: cIdx, x: I.x, z: I.z, bonus, reward: I.reward || null });
      this.pushEvent({ k: 'toast', txt: `🚩 ${I.name} — ЗАХОПЛЕНО! +${bonus} ${this.world.currency}${rewardTxt}`, col: '#ffe066' });
      if (this.onPersist) this.onPersist(this.serialize());
      return;
    }

    this.cap.wave++;
    this.cap.t = 2.8;
    for (const p of this.allActors()) p.hp = Math.min(this.maxHp(), p.hp + this.maxHp() * 0.35);
    this.pushEvent({ k: 'toast', txt: `✅ Хвилю пройдено! +35% HP`, col: '#7dff8a' });
  }

  spawnTreasure() {
    const W = this.world;
    const hasShip = this.owned.has(W.prefix + 'ship');
    const idx = hasShip ? (1 + Math.floor(Math.random() * (W.islands.length - 1))) : 0;
    const I = W.islands[idx];
    const a = Math.random() * 6.283, q = I.r * (0.2 + Math.random() * 0.42);
    this.tre = { x: I.x + Math.cos(a) * q, z: I.z + Math.sin(a) * q, islIdx: idx, t: 0 };
    this.pushEvent({ k: 'toast', txt: `💎 На «${I.name}» з'явився скарб!`, col: '#6df0ff' });
  }

  // ---------- компактний знімок для розсилки ----------
  buildSnapshot() {
    const players = [];
    for (const p of this.clients.values()) {
      players.push([
        p.id, p.role, p.name,
        r1(p.x), r1(p.y), r1(p.z), r2(p.yaw),
        Math.ceil(p.hp), p.ship ? 1 : 0, p.atk > 0 ? 1 : 0,
        r1(p.sx || 0), r1(p.sz || 0), r2(p.syaw || 0),
        0, p.emoteV | 0,
        [r1(p.cd[0]), r1(p.cd[1]), r1(p.cd[2])],
        r2(p.amp || 0), r2(p.walk || 0), p.away ? 1 : 0,
        Math.round(p.res || 0), p.resState || ''
      ]);
    }
    const enemies = [];
    for (const e of this.enemies) {
      if (e.dead || e.gone) continue;
      let markIdx = 0;
      for (let i = 0; i < ROLE_ORDER.length; i++) if (e.marks[ROLE_ORDER[i]] > 0) { markIdx = i + 1; break; }
      const tgtIdx = ROLE_ORDER.indexOf(e.targetRole) + 1;
      enemies.push([
        e.uid, e.type, e.isl, r1(e.x), r1(e.z), r2(e.yaw),
        Math.ceil(e.hp), e.max, r2(e.walk),
        e.wind > 0 ? r2(e.wind) : 0, r2(e.wmax), e.atk || '',
        r1(e.ax), r1(e.az), e.dash > 0 ? 1 : 0,
        e.flash > 0 ? 1 : 0, e.stagger > 0 ? 1 : (e.parryT > 0 ? 2 : 0),
        e.phase, markIdx, tgtIdx,
        e.boss ? 1 : 0, r1(e.leapY || 0), e.leapDur > 0 ? r1(e.leapTX) : 0, e.leapDur > 0 ? r1(e.leapTZ) : 0
      ]);
    }

    const wMap = {};
    for (const r of ROLE_ORDER) wMap[r] = Math.floor(this.wallets[r] || 0);
    const chMap = {};
    for (const [k, v] of Object.entries(this.chests)) chMap[k] = Math.floor(v || 0);

    const snap = {
      t: 'u',
      w: wMap,
      ch: chMap,
      p: players,
      e: enemies,
      d: this.drops.map(o => [o.id, o.el, r1(o.x), r1(o.y), r1(o.z), o.n, Math.round(o.val)]),
      sh: this.shots.map(s => [r1(s.x), r1(s.y), r1(s.z), s.c, s.s]),
      bm: this.bombs.map(b => [r1(b.sx), r1(b.sz), r1(b.x), r1(b.z), r2(b.t / (b.dur || 1.05)), b.rad || 6.5, b.boulder ? 1 : 0]),
      rg: this.rings.map(r => [r1(r.x), r1(r.z), r1(r.r), r.col || '#ffe14a']),
      sp: this.spikes.map(q => [r1(q.x), r1(q.z), r2(q.t), q.col || '#d65cff', q.kind === 'geyser' ? 1 : 0]),
      bb: this.beams.map(bm => [r1(bm.x), r1(bm.z), r2(bm.a), r2(bm.t), bm.len, bm.col, bm.arms || 4]),
      zn: this.zones.map(z => [r1(z.x), r1(z.z), r1(z.r), r2(z.t), z.col, z.kind === 'pull_blast' ? 1 : 0]),
      ln: this.lines.map(l => [r1(l.x), r1(l.z), r2(l.a), r1(l.len), r1(l.w), r2(l.t), l.col]),
      cg: this.cages.map(c => [r1(c.x), r1(c.z), r1(c.r), r2(c.t), c.col]),
      pr: this.projectiles.map(pr => [pr.kind, r1(pr.x), r1(pr.y), r1(pr.z), pr.rad]),
      rd: this.rods.map(r => [r1(r.x), r1(r.z), r1(r.life)]),
      rf: this.rifts.map(r => [r1(r.x), r1(r.z), r1(r.rad), r1(r.life)]),
      tn: this.tornadoes.map(t => [r1(t.x), r1(t.z), r1(t.rad)]),
      bm2: this.boomerangs.map(b => [r1(b.x), r1(b.z)]),
      th: this.tethers.map(t => {
        const o = this.clients.get(t.owner);
        return (o && t.target && !t.target.dead) ? [r1(o.x), r1(o.y + 3), r1(o.z), r1(t.target.x), r1(t.target.z)] : null;
      }).filter(Boolean),
      cap: this.cap ? [this.cap.islIdx, this.cap.wave, r1(this.cap.t)] : null,
      gigaT: this.gigaTransition ? r1(this.gigaTransition.t) : 0,
      tre: this.tre ? [r1(this.tre.x), r1(this.tre.z), this.tre.islIdx] : null,
      ev: this.events
    };
    if (this.dirtyMeta) {
      snap.meta = this.makeMeta();
      this.dirtyMeta = false;
    }
    this.events = [];
    return snap;
  }

  flush() {
    if (!this.clients.size) return;
    const snap = this.buildSnapshot();
    const json = JSON.stringify(snap);
    for (const c of this.clients.values()) {
      try { c.send(json); } catch (_) {}
    }
    if (this.onBroadcast) this.onBroadcast(snap);
  }
}

const TICK_MS = 66;
const SIM_DT = 0.05;
const IDLE_MS = 60000;
const MAX_MSG = 4096;
const ID_RE = /^[a-zA-Z0-9_-]{1,32}$/;
const ROOM_RE = /^[a-z0-9]{0,12}$/;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const p = url.pathname;

    if (p === '/ws' || p === '/status') {
      const code = (url.searchParams.get('room') || '').toLowerCase();
      if (!ROOM_RE.test(code)) return new Response('Bad request', { status: 400 });
      if (p === '/ws') {
        if ((request.headers.get('Upgrade') || '').toLowerCase() !== 'websocket') {
          return new Response('Expected WebSocket', { status: 426 });
        }
        if (!ID_RE.test(url.searchParams.get('id') || '')) {
          return new Response('Bad request', { status: 400 });
        }
      }
      const stub = env.ROOM.get(env.ROOM.idFromName('elroom:' + code));
      return stub.fetch(request);
    }

    if (p === '/' || p === '/index.html' || p === '/game.html') {
      return new Response(request.method === 'HEAD' ? null : HTML, {
        headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' }
      });
    }
    if (p === '/favicon.ico') return new Response(null, { status: 204 });
    return new Response('404', { status: 404 });
  }
};

export class Room {
  constructor(state, env) {
    this.state = state;
    this.sockets = new Map();
    this.lastTick = Date.now();
    this.tickTimer = null;
    this.sweepTimer = null;
    this.ready = this.init(state);
  }

  async init(state) {
    this.engine = new RoomEngine(
      '',
      null,
      (saved) => {
        try { state.storage.put('room_save', saved); } catch (_) {}
      }
    );
    try {
      const saved = await state.storage.get('room_save');
      if (saved) this.engine.loadSaved(saved);
    } catch (_) {}
  }

  async fetch(request) {
    await this.ready;
    const url = new URL(request.url);

    if (url.pathname === '/status') {
      const players = [...this.engine.clients.values()].map(c => ({ role: c.role, name: c.name }));
      return new Response(JSON.stringify({ worldId: this.engine.worldId, rebirth: this.engine.rebirth, players }, null, 2), {
        headers: { 'Content-Type': 'application/json; charset=utf-8' }
      });
    }

    const id = url.searchParams.get('id') || '';
    const role = url.searchParams.get('role') || 'fire';
    const name = url.searchParams.get('name') || '';
    const room = (url.searchParams.get('room') || '').toLowerCase();
    if (!ID_RE.test(id)) return new Response('Bad request', { status: 400 });
    this.engine.roomCode = room;

    const pair = new WebSocketPair();
    const client = pair[0], ws = pair[1];
    ws.accept();

    const sendFn = (str) => { try { if (ws.readyState === 1) ws.send(str); } catch (_) {} };
    const res = this.engine.addClient(id, name, role, sendFn);
    if (!res.ok) {
      try { ws.send(JSON.stringify({ t: 'full', max: 2 })); ws.close(4001, 'full'); } catch (_) {}
      return new Response(null, { status: 101, webSocket: client });
    }

    const old = this.sockets.get(id);
    if (old && old !== ws) {
      try { old.close(4000, 'replaced'); } catch (_) {}
    }
    this.sockets.set(id, ws);

    ws.addEventListener('message', ev => {
      if (typeof ev.data !== 'string' || ev.data.length > MAX_MSG) return;
      let msg;
      try { msg = JSON.parse(ev.data); } catch (_) { return; }
      this.engine.handleMessage(id, msg);
    });
    const cleanup = () => {
      if (this.sockets.get(id) === ws) {
        this.sockets.delete(id);
        this.engine.removeClient(id);
        if (!this.sockets.size) this.stopTimers();
      }
    };
    ws.addEventListener('close', cleanup);
    ws.addEventListener('error', cleanup);

    this.ensureTimers();
    return new Response(null, { status: 101, webSocket: client });
  }

  ensureTimers() {
    if (!this.tickTimer) {
      this.lastTick = Date.now();
      this.tickTimer = setInterval(() => {
        const now = Date.now();
        const dt = Math.min(SIM_DT, Math.max(0.01, (now - this.lastTick) / 1000));
        this.lastTick = now;
        this.engine.step(dt);
        this.engine.flush();
      }, TICK_MS);
    }
    if (!this.sweepTimer) {
      this.sweepTimer = setInterval(() => {
        const now = Date.now();
        for (const [id, c] of [...this.engine.clients.entries()]) {
          if (now - c.last > IDLE_MS) {
            const ws = this.sockets.get(id);
            if (ws) { try { ws.close(4002, 'idle'); } catch (_) {} }
            this.sockets.delete(id);
            this.engine.removeClient(id);
          }
        }
        if (!this.sockets.size) this.stopTimers();
      }, 15000);
    }
  }

  stopTimers() {
    clearInterval(this.tickTimer);
    clearInterval(this.sweepTimer);
    this.tickTimer = this.sweepTimer = null;
  }
}
