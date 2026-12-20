// Стихії Морів: Вогонь і Грім — Cloudflare Worker + Durable Object (авторитетний сервер)
// Деплой: поклади worker.js та wrangler.toml в одну папку і виконай: npx wrangler deploy

const HTML = "<!DOCTYPE html>\n<html lang=\"uk\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover\">\n<meta name=\"mobile-web-app-capable\" content=\"yes\">\n<meta name=\"apple-mobile-web-app-capable\" content=\"yes\">\n<meta name=\"theme-color\" content=\"#071524\">\n<title>Стихії Морів: Вогонь і Грім</title>\n<style>\n:root{\n  --bg-panel:rgba(7,17,30,.78);\n  --border-panel:rgba(255,255,255,.16);\n  --fire:#ff6a1a;\n  --fire-light:#ffd24c;\n  --thunder:#3bb8ff;\n  --thunder-light:#b78cff;\n  --gold:#ffe066;\n  --ok:#35d066;\n  --danger:#ff5c52;\n  --ui-op:1;\n  --lb-scale:1;\n}\n*{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none}\nhtml,body{width:100%;height:100%;overflow:hidden;background:#071524;touch-action:none;overscroll-behavior:none}\n#root{position:fixed;left:0;top:0;overflow:hidden;transform-origin:0 0;font-family:\"Plus Jakarta Sans\",\"Rubik\",system-ui,-apple-system,\"Segoe UI\",Roboto,sans-serif;color:#fff;touch-action:none}\n#gl{position:absolute;left:0;top:0;width:100%;height:100%;display:block;touch-action:none}\n#labels{position:absolute;inset:0;pointer-events:none;overflow:hidden;contain:strict}\n.lb{position:absolute;left:0;top:0;text-align:center;white-space:nowrap;font-weight:800;font-size:calc(12px * var(--lb-scale));text-shadow:0 1px 0 #000,0 2px 6px rgba(0,0,0,.85);line-height:1.25;will-change:transform}\n.lb b{display:block;font-size:calc(13px * var(--lb-scale))}\n.lb .p{color:#7dff8a;font-variant-numeric:tabular-nums}\n.lb .p.no{color:#ff8a80}\n.lb .bar{width:68px;height:7px;background:rgba(0,0,0,.78);border:1px solid rgba(255,255,255,.35);border-radius:4px;margin:2px auto 0;overflow:hidden}\n.lb .bar i{display:block;height:100%;background:linear-gradient(90deg,#ff5040,#ff9a2e)}\n.lb .mk{display:inline-block;margin-left:3px;font-size:12px}\n.float{font-size:19px;font-weight:900;font-variant-numeric:tabular-nums;text-shadow:0 2px 0 #000,0 0 8px rgba(0,0,0,.85)}\n.float.ov{font-size:25px;color:#ffe45c;text-shadow:0 2px 0 #5b1800,0 0 14px #ff6a1a}\n.emo{font-size:32px;text-shadow:none}\n\n/* ---------- HUD ---------- */\n#hud{position:absolute;inset:0;pointer-events:none;display:none}\n.panel{position:absolute;background:var(--bg-panel);border:1px solid var(--border-panel);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border-radius:14px;box-shadow:0 8px 24px rgba(0,0,0,.35)}\n#stats{left:12px;top:12px;padding:10px 14px;min-width:210px}\n.role-row{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:4px;font-size:12px;font-weight:700;color:rgba(255,255,255,.82)}\n#money{font-size:22px;font-weight:900;color:var(--gold);font-variant-numeric:tabular-nums;text-shadow:0 2px 0 rgba(120,75,0,.85);line-height:1.1}\n#rate{font-size:11px;font-weight:700;color:#8affab;font-variant-numeric:tabular-nums;margin-top:2px}\n#hp{height:13px;background:rgba(0,0,0,.65);border:1px solid rgba(255,255,255,.15);border-radius:8px;margin-top:7px;overflow:hidden;position:relative}\n#hp i{display:block;height:100%;background:linear-gradient(90deg,#25b858,#5ef08a);transition:width .14s}\n#hp span{position:absolute;inset:0;font-size:9px;font-weight:800;text-align:center;line-height:12px;font-variant-numeric:tabular-nums;text-shadow:0 1px 2px #000}\n#partnerRow{margin-top:7px;padding-top:6px;border-top:1px solid rgba(255,255,255,.1);display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:11px;font-variant-numeric:tabular-nums;color:rgba(255,255,255,.86)}\n#ptHp{height:8px;background:rgba(0,0,0,.62);border:1px solid rgba(255,255,255,.14);border-radius:6px;margin-top:4px;overflow:hidden;position:relative;display:none}\n#ptHp i{display:block;height:100%;background:linear-gradient(90deg,#3bb8ff,#7ce8ff);transition:width .14s}\n#ptHp span{position:absolute;inset:0;font-size:7.5px;font-weight:900;text-align:center;line-height:7px;font-variant-numeric:tabular-nums;text-shadow:0 1px 2px #000}\n#relicRow{margin-top:5px;font-size:10px;color:#aee4ff;display:flex;flex-wrap:wrap;gap:6px}\n\n#topCenter{position:absolute;left:50%;top:12px;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:6px;max-width:44vw;min-width:200px}\n#goal{padding:7px 14px;font-size:12px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:relative}\n#bossBar{display:none;width:min(380px,44vw);padding:8px 12px;position:relative}\n.bb-head{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;font-weight:900;margin-bottom:5px}\n.bb-track{position:relative;height:13px;background:rgba(0,0,0,.78);border:1px solid rgba(255,255,255,.28);border-radius:7px;overflow:hidden}\n.bb-fill{height:100%;background:linear-gradient(90deg,#c9241a,#ff6a1a,#ffd24c);transition:width .12s}\n.bb-txt{position:absolute;inset:0;text-align:center;font-size:9px;font-weight:900;line-height:12px;font-variant-numeric:tabular-nums;text-shadow:0 1px 2px #000}\n#bReb{pointer-events:auto;display:none;border:2px solid rgba(255,255,255,.65);border-radius:12px;padding:7px 16px;background:linear-gradient(135deg,#ff9800,#ff4f2a);color:#fff;font-size:12px;font-weight:900;box-shadow:0 4px 16px rgba(255,106,26,.45);cursor:pointer;white-space:nowrap}\n\n#rightTop{position:absolute;right:12px;top:12px;display:flex;align-items:flex-start;gap:8px}\n#topBtns{display:flex;flex-direction:column;gap:6px;pointer-events:auto}\n.sm{pointer-events:auto;width:40px;height:40px;border-radius:12px;border:1px solid rgba(255,255,255,.24);background:var(--bg-panel);backdrop-filter:blur(8px);color:#fff;font-size:17px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:transform .12s,background .15s}\n.sm:active{transform:scale(.92)}\n#map{width:118px;height:118px;border-radius:50%;border:2px solid rgba(255,255,255,.35);background:rgba(7,35,58,.86);box-shadow:0 8px 20px rgba(0,0,0,.4)}\n#worldMeta{position:absolute;right:12px;top:136px;padding:4px 10px;font-size:10px;font-weight:800;color:#c9ecff;white-space:nowrap}\n\n/* ---------- Кнопки керування ---------- */\n#joy{position:absolute;width:128px;height:128px;border-radius:50%;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.07);left:28px;bottom:24px;pointer-events:none;opacity:var(--ui-op);transform-origin:center}\n#knob{position:absolute;width:54px;height:54px;border-radius:50%;left:35px;top:35px;background:rgba(255,255,255,.82);box-shadow:0 4px 12px rgba(0,0,0,.5)}\n#hintBar{position:absolute;left:12px;bottom:12px;font-size:11px;font-weight:600;color:rgba(255,255,255,.72);background:rgba(7,17,30,.6);padding:5px 10px;border-radius:10px;border:1px solid rgba(255,255,255,.1);pointer-events:none}\n.rb{position:absolute;pointer-events:auto;border-radius:50%;border:2px solid rgba(255,255,255,.45);color:#fff;font-size:26px;display:flex;align-items:center;justify-content:center;flex-direction:column;box-shadow:0 5px 0 rgba(0,0,0,.45),0 8px 18px rgba(0,0,0,.35);touch-action:none;overflow:hidden;cursor:pointer;opacity:var(--ui-op);transition:transform .1s}\n.rb:active{transform:scale(.92)}\n.rb small{position:absolute;inset:0;display:none;align-items:center;justify-content:center;background:rgba(0,0,0,.72);font-size:17px;font-weight:900;font-variant-numeric:tabular-nums}\n.rb kbd{font-size:9px;font-weight:800;opacity:.85;line-height:1;font-family:inherit;margin-top:-2px}\n#bMain{right:24px;bottom:24px;width:96px;height:96px;font-size:38px;background:linear-gradient(145deg,#e54636,#b82319)}\n#bMain.ctx{background:linear-gradient(145deg,#27c75c,#118539);animation:pulse 1s ease-in-out infinite}\n@keyframes pulse{50%{transform:scale(1.06)}}\n#bJump{right:134px;bottom:28px;width:62px;height:62px;font-size:24px;background:linear-gradient(145deg,#3398ff,#1963c2)}\n#bSk1{right:126px;bottom:106px;width:58px;height:58px;font-size:22px}\n#bSk2{right:60px;bottom:136px;width:58px;height:58px;font-size:22px}\n#bSk3{right:194px;bottom:100px;width:58px;height:58px;font-size:22px}\n.rb.locked{opacity:.38;filter:grayscale(.9)}\n#bEmo{right:208px;bottom:34px;width:46px;height:46px;font-size:20px;background:rgba(10,20,34,.82);box-shadow:0 3px 0 rgba(0,0,0,.45)}\n#emoRow{position:absolute;left:50%;bottom:20px;transform:translateX(-50%);display:none;gap:8px;pointer-events:auto;z-index:5}\n#emoRow .sm{width:46px;height:46px;font-size:22px}\n#bAct{position:absolute;pointer-events:auto;display:none;left:50%;bottom:88px;transform:translateX(-50%);border:2px solid rgba(255,255,255,.65);border-radius:14px;color:#fff;font-weight:900;font-size:14px;padding:10px 18px;background:linear-gradient(135deg,#25c75a,#128538);box-shadow:0 5px 14px rgba(0,0,0,.45);cursor:pointer;white-space:nowrap}\n\n#toast{position:absolute;left:50%;top:24%;transform:translate(-50%,-50%);font-size:21px;font-weight:900;text-align:center;text-shadow:0 2px 0 #000,0 0 14px rgba(0,0,0,.95);opacity:0;transition:opacity .25s;pointer-events:none;width:88%;max-width:680px}\n#hurt{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 95px rgba(255,30,15,.95);opacity:0;transition:opacity .2s}\n#ovFlash{position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle,rgba(255,220,90,.28),rgba(255,106,26,.14) 50%,transparent 75%);opacity:0;transition:opacity .18s}\n\n/* ---------- Налаштування (4 вкладки) ---------- */\n#settings{position:fixed;right:14px;top:14px;bottom:14px;width:min(380px,92vw);display:none;flex-direction:column;pointer-events:auto;z-index:30;padding:16px;overflow:hidden}\n.st-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px}\n.st-head h3{font-size:17px;font-weight:900;letter-spacing:.2px}\n.st-tabs{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;background:rgba(255,255,255,.06);padding:4px;border-radius:10px;margin-bottom:12px}\n.st-tab{border:0;background:transparent;color:rgba(255,255,255,.68);font-weight:800;font-size:11px;padding:7px 4px;border-radius:7px;cursor:pointer;white-space:nowrap}\n.st-tab.on{background:rgba(255,255,255,.16);color:#fff}\n.st-body{flex:1;overflow-y:auto;padding-right:4px;display:flex;flex-direction:column;gap:11px}\n.st-row{display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:12px;font-weight:700;color:rgba(255,255,255,.9)}\n.st-col{display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;color:rgba(255,255,255,.9)}\n.st-col input[type=range]{width:100%;accent-color:#3bb8ff}\n.st-seg{display:flex;gap:4px;background:rgba(255,255,255,.07);padding:3px;border-radius:9px}\n.st-seg button{flex:1;border:0;background:transparent;color:rgba(255,255,255,.72);font-size:11px;font-weight:800;padding:6px 4px;border-radius:6px;cursor:pointer;white-space:nowrap}\n.st-seg button.on{background:#1b7cc4;color:#fff}\n.st-btn{border:1px solid rgba(255,255,255,.22);background:rgba(255,255,255,.08);color:#fff;font-weight:800;font-size:12px;padding:9px 12px;border-radius:10px;cursor:pointer;text-align:center}\n.st-btn:hover{background:rgba(255,255,255,.16)}\n.st-btn.primary{background:linear-gradient(135deg,#1d87d8,#145a9e);border-color:rgba(255,255,255,.35)}\n.st-btn.danger{background:rgba(210,45,35,.28);border-color:rgba(255,100,90,.4)}\n.st-div{height:1px;background:rgba(255,255,255,.1);margin:2px 0}\n.st-val{color:#8cd4ff;font-variant-numeric:tabular-nums;font-size:11px}\n\n/* ---------- Лобі / Екран старту ---------- */\n#start{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;background:linear-gradient(180deg,rgba(6,16,30,.72),rgba(6,16,30,.38) 50%,rgba(6,16,30,.82));text-align:center;padding:18px;z-index:20}\n.kicker{font-size:12px;font-weight:700;letter-spacing:2px;color:#aee4ff;text-transform:uppercase}\n#start h1{font-size:clamp(32px,6vw,58px);font-weight:900;color:#ffe066;text-shadow:0 5px 0 #8a3d00,0 12px 28px rgba(0,0,0,.65);line-height:1.05;max-width:780px}\n.lobby-card{width:min(540px,94vw);background:rgba(7,17,30,.84);border:1px solid rgba(255,255,255,.18);backdrop-filter:blur(12px);border-radius:20px;padding:18px;display:flex;flex-direction:column;gap:12px;box-shadow:0 20px 50px rgba(0,0,0,.5)}\n.inputs{display:grid;grid-template-columns:1fr 1fr auto;gap:8px}\n.inp{font-size:15px;font-weight:700;padding:10px 12px;border-radius:11px;border:1px solid rgba(255,255,255,.22);background:rgba(0,0,0,.45);color:#fff;outline:none;user-select:text;-webkit-user-select:text;min-width:0}\n.inp:focus{border-color:#4fb8ff}\n.roles{display:grid;grid-template-columns:1fr 1fr;gap:10px}\n.role-card{border:2px solid rgba(255,255,255,.16);background:rgba(255,255,255,.04);border-radius:14px;padding:12px 10px;cursor:pointer;text-align:left;color:#fff;transition:transform .14s,border-color .14s,background .14s}\n.role-card:hover{background:rgba(255,255,255,.09)}\n.role-card .rc-title{font-size:16px;font-weight:900;display:flex;align-items:center;gap:6px;margin-bottom:4px}\n.role-card .rc-desc{font-size:11px;color:rgba(255,255,255,.76);line-height:1.35}\n.role-card.fire.on{border-color:#ff7b24;background:rgba(255,106,26,.2);box-shadow:0 0 22px rgba(255,106,26,.28)}\n.role-card.thunder.on{border-color:#48c8ff;background:rgba(59,184,255,.2);box-shadow:0 0 22px rgba(59,184,255,.28)}\n.lobby-actions{display:flex;gap:10px;align-items:center}\n#play{flex:1;font-size:19px;font-weight:900;color:#fff;background:linear-gradient(135deg,#2dd462,#138f3c);border:1px solid rgba(255,255,255,.35);border-radius:13px;padding:12px 24px;box-shadow:0 5px 0 #0a5422;cursor:pointer}\n#play:active{transform:translateY(3px);box-shadow:0 2px 0 #0a5422}\n#btnCf{padding:12px 14px;border-radius:13px;border:1px solid rgba(255,255,255,.24);background:rgba(255,255,255,.08);color:#fff;font-weight:800;font-size:13px;cursor:pointer;white-space:nowrap}\n#err{color:#ff9a90;font-weight:800;font-size:13px;min-height:1.1em}\n.sub-help{font-size:11px;color:rgba(255,255,255,.72);line-height:1.45;max-width:640px}\n\n/* ---------- Модалка експорту Cloudflare ---------- */\n#cfModal{position:fixed;inset:0;background:rgba(4,10,18,.72);display:none;align-items:center;justify-content:center;z-index:40;padding:16px}\n.cf-box{width:min(460px,94vw);padding:20px;display:flex;flex-direction:column;gap:12px;text-align:left;position:relative}\n.cf-box h3{font-size:18px;font-weight:900}\n.cf-box p{font-size:12px;color:rgba(255,255,255,.78);line-height:1.5}\n.cf-links{display:flex;flex-direction:column;gap:8px}\n.cf-links a{display:flex;align-items:center;justify-content:space-between;text-decoration:none;color:#fff;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.18);padding:10px 14px;border-radius:10px;font-weight:800;font-size:13px}\n.cf-links a:hover{background:rgba(59,184,255,.22)}\n\n@media (max-width:640px){\n  .inputs{grid-template-columns:1fr 1fr}\n  .inputs button{grid-column:span 2}\n  #hintBar{display:none}\n  #stats{min-width:170px;padding:7px 10px}\n  #money{font-size:18px}\n  #map{width:92px;height:92px}\n  #worldMeta{top:110px;font-size:9px}\n  #bSk3{right:192px;bottom:92px;width:50px;height:50px}\n}\n@media (max-height:480px){\n  #start{gap:6px;padding:8px}\n  #start h1{font-size:28px}\n  .lobby-card{padding:12px;gap:8px}\n  .sub-help{display:none}\n}\n@media (prefers-reduced-motion:reduce){#bMain.ctx{animation:none}}\n</style>\n</head>\n<body>\n<div id=\"root\">\n  <canvas id=\"gl\"></canvas>\n  <div id=\"labels\"></div>\n  <div id=\"hurt\"></div>\n  <div id=\"ovFlash\"></div>\n\n  <div id=\"hud\">\n    <div class=\"panel\" id=\"stats\">\n      <div class=\"role-row\">\n        <span id=\"myRoleLabel\">🔥 Вогонь</span>\n        <span id=\"synBadge\">⚛ x1.0</span>\n      </div>\n      <div id=\"money\">0</div>\n      <div id=\"rate\">+0 / сек</div>\n      <div id=\"hp\"><i></i><span>220 / 220</span></div>\n      <div id=\"partnerRow\">\n        <span id=\"ptName\">⚡ Напарник</span>\n        <span id=\"ptMoney\">0</span>\n      </div>\n      <div id=\"ptHp\"><i></i><span>220 / 220</span></div>\n      <div id=\"relicRow\"></div>\n    </div>\n\n    <div id=\"topCenter\">\n      <div class=\"panel\" id=\"goal\">Завантаження...</div>\n      <div class=\"panel\" id=\"bossBar\">\n        <div class=\"bb-head\">\n          <span id=\"bbName\">Бос</span>\n          <span id=\"bbMeta\">Фаза 1</span>\n        </div>\n        <div class=\"bb-track\">\n          <div class=\"bb-fill\" id=\"bbFill\" style=\"width:100%\"></div>\n          <div class=\"bb-txt\" id=\"bbTxt\">0 / 0</div>\n        </div>\n      </div>\n      <button id=\"bReb\">👑 ПЕРЕРОДИТИСЯ → СВІТ II</button>\n    </div>\n\n    <div id=\"rightTop\">\n      <div id=\"topBtns\">\n        <button class=\"sm\" id=\"bSettings\" title=\"Налаштування\">⚙</button>\n        <button class=\"sm\" id=\"bHome\" title=\"На базу\">🏠</button>\n        <button class=\"sm\" id=\"bRoleSwap\" title=\"Змінити стихію\">🔄</button>\n      </div>\n      <canvas id=\"map\" width=\"236\" height=\"236\"></canvas>\n    </div>\n    <div class=\"panel\" id=\"worldMeta\">Солоні Моря</div>\n\n    <div id=\"joy\"><div id=\"knob\"></div></div>\n    <div id=\"hintBar\">WASD — рух · Миша — камера · Пробіл — стрибок · F — удар · Q/R/T — скіли · E — дія · 1–5 — емоції</div>\n\n    <button class=\"rb\" id=\"bMain\">👊</button>\n    <button class=\"rb\" id=\"bJump\">⬆</button>\n    <button class=\"rb\" id=\"bSk1\">🔥<kbd>Q</kbd><small></small></button>\n    <button class=\"rb\" id=\"bSk2\">☄<kbd>R</kbd><small></small></button>\n    <button class=\"rb\" id=\"bSk3\">☀<kbd>T</kbd><small></small></button>\n    <button class=\"rb\" id=\"bEmo\">😀</button>\n    <div id=\"emoRow\"></div>\n    <button id=\"bAct\"></button>\n    <div id=\"toast\"></div>\n  </div>\n\n  <!-- Налаштування -->\n  <div class=\"panel\" id=\"settings\">\n    <div class=\"st-head\">\n      <h3>Налаштування</h3>\n      <button class=\"sm\" id=\"stClose\" style=\"width:32px;height:32px;font-size:14px\">✕</button>\n    </div>\n    <div class=\"st-tabs\">\n      <button class=\"st-tab on\" data-tab=\"gfx\">Графіка</button>\n      <button class=\"st-tab\" data-tab=\"snd\">Звук</button>\n      <button class=\"st-tab\" data-tab=\"ctl\">Керування</button>\n      <button class=\"st-tab\" data-tab=\"gam\">Гра</button>\n    </div>\n    <div class=\"st-body\" id=\"stBody\"></div>\n  </div>\n\n  <!-- Лобі старту -->\n  <div id=\"start\">\n    <div class=\"kicker\">Кооперативний 3D-тайкун · Вогонь і Грім</div>\n    <h1>СТИХІЇ МОРІВ</h1>\n    <div class=\"lobby-card\">\n      <div class=\"inputs\">\n        <input id=\"nick\" class=\"inp\" maxlength=\"14\" autocomplete=\"off\" placeholder=\"Твоє ім'я\">\n        <input id=\"code\" class=\"inp\" maxlength=\"10\" autocomplete=\"off\" placeholder=\"Код кімнати\">\n        <button id=\"rnd\" class=\"st-btn\" type=\"button\">🎲 Код</button>\n      </div>\n      <div class=\"roles\">\n        <button class=\"role-card fire on\" data-role=\"fire\" type=\"button\">\n          <div class=\"rc-title\">🔥 Вогонь</div>\n          <div class=\"rc-desc\">Західне крило · Вогняні кулі, метеори, сонячний промінь і вибухова шкода</div>\n        </button>\n        <button class=\"role-card thunder\" data-role=\"thunder\" type=\"button\">\n          <div class=\"rc-title\">⚡ Грім</div>\n          <div class=\"rc-desc\">Східне крило · Блискавки, кульова блискавка, небесний суд і контроль босів</div>\n        </button>\n      </div>\n      <div class=\"lobby-actions\">\n        <button id=\"play\" type=\"button\">▶ ГРАТИ РАЗОМ</button>\n        <button id=\"btnCf\" type=\"button\">☁ Cloudflare</button>\n      </div>\n      <div id=\"err\"></div>\n    </div>\n    <div class=\"sub-help\">Два гравці грають на одному спільному острові з окремими гаманцями та спільними покупками.<br>Якщо ти один — допоможе АІ-напарник протилежної стихії! Поєднуйте Вогонь + Грім для комбо «Перевантаження».</div>\n  </div>\n\n  <!-- Модалка Cloudflare -->\n  <div id=\"cfModal\">\n    <div class=\"panel cf-box\">\n      <h3>Файли для Cloudflare Worker</h3>\n      <p>Завантаж ці файли — вони містять ту саму гру та серверний Durable Object (<code>Room</code>) із повною синхронізацією HP босів, гаманців, островів і двох світів. Поклади їх у папку та виконай <code>npx wrangler deploy</code>.</p>\n      <div class=\"cf-links\">\n        <a href=\"/cloudflare/worker.js\" download=\"worker.js\"><span>worker.js (гра + Durable Object)</span><span>⬇</span></a>\n        <a href=\"/cloudflare/wrangler.toml\" download=\"wrangler.toml\"><span>wrangler.toml (конфіг Cloudflare)</span><span>⬇</span></a>\n        <a href=\"/cloudflare/index.html\" download=\"index.html\"><span>index.html (окрема веб-копія)</span><span>⬇</span></a>\n      </div>\n      <button class=\"st-btn primary\" id=\"cfClose\" type=\"button\">Закрити</button>\n    </div>\n  </div>\n</div>\n\n<script>\n'use strict';\n// Спільні декларативні дані світів для клієнта, Express-сервера і Cloudflare Worker.\n// Жодних залежностей від браузера чи Node.js.\n\nconst ROLES = {\n  fire: {\n    id: 'fire',\n    name: 'Вогонь',\n    short: 'Вогонь',\n    icon: '🔥',\n    color: '#ff6a1a',\n    accent: '#ffd24c',\n    beltSide: -1,\n    desc: 'Вибухова шкода по площі, метеори та сонячний промінь'\n  },\n  thunder: {\n    id: 'thunder',\n    name: 'Грім',\n    short: 'Грім',\n    icon: '⚡',\n    color: '#3bb8ff',\n    accent: '#b78cff',\n    beltSide: 1,\n    desc: 'Миттєві блискавки, ланцюговий розряд та контроль шторму'\n  }\n};\n\nconst RELICS = {\n  // Світ 1\n  crab_armor: { id: 'crab_armor', world: 1, type: 'armor', name: 'Панцир Краба', icon: '🛡', hp: 220, dr: 0.12, spd: 0, col: '#ff6b4a', desc: '+220 HP · -12% шкоди' },\n  coco_forge: { id: 'coco_forge', world: 1, type: 'armor', name: 'Кокосовий Амулет', icon: '❤', hp: 160, dr: 0.05, spd: 0, col: '#4fd16e', desc: '+160 HP · -5% шкоди' },\n  ice_blade:  { id: 'ice_blade',  world: 1, type: 'sword', name: 'Крижане Лезо', icon: '🗡', dmgK: 1.65, col: '#6df0ff', desc: 'Шкода x1.65' },\n  ash_skill2: { id: 'ash_skill2', world: 1, type: 'skill', slot: 2, name: 'Дар Попелу', icon: '✨', fireName: 'Метеор', thunderName: 'Кульова Блискавка', desc: 'Відкриває 2-гу стихійну здібність' },\n  rune_armor: { id: 'rune_armor', world: 1, type: 'armor', name: 'Рунічна Броня', icon: '🛡', hp: 420, dr: 0.18, spd: 0.12, col: '#9b8aff', desc: '+420 HP · -18% шкоди · +12% шв.' },\n  tide_sword: { id: 'tide_sword', world: 1, type: 'sword', name: 'Меч Припливів', icon: '⚔', dmgK: 2.25, col: '#35d0ff', desc: 'Шкода x2.25' },\n  storm_ult:  { id: 'storm_ult',  world: 1, type: 'skill', slot: 3, name: 'Серце Шторму', icon: '💫', fireName: 'Сонячний Промінь', thunderName: 'Небесний Суд', desc: 'Відкриває ульту стихії' },\n  abyss_blade:{ id: 'abyss_blade',world: 1, type: 'sword', name: 'Клинок Безодні', icon: '⚔', dmgK: 3.1, col: '#f05cff', desc: 'Шкода x3.1 · Портал у Світ 2' },\n\n  // Світ 2 (Нефритовий Архіпелаг)\n  jade_armor:  { id: 'jade_armor',  world: 2, type: 'armor', name: 'Луска Тигра', icon: '🛡', hp: 850, dr: 0.2, spd: 0.1, col: '#2ee59d', desc: '+850 HP · -20% шкоди' },\n  pearl_ring:  { id: 'pearl_ring',  world: 2, type: 'armor', name: 'Перлина Лагуни', icon: '❤', hp: 500, dr: 0.08, spd: 0.06, col: '#6cf8ff', desc: '+500 HP · +6% шв.' },\n  jade_blade:  { id: 'jade_blade',  world: 2, type: 'sword', name: 'Нефритовий Клинок', icon: '🗡', dmgK: 2.4, col: '#38f5b0', desc: 'Шкода x2.4' },\n  bamboo_s2:   { id: 'bamboo_s2',   world: 2, type: 'skill', slot: 2, name: 'Свиток Стихії II', icon: '✨', fireName: 'Лавовий Потік', thunderName: 'Штормова Сітка', desc: 'Покращена 2-га здібність' },\n  obs_armor:   { id: 'obs_armor',   world: 2, type: 'armor', name: 'Обсидіановий Обладунок', icon: '🛡', hp: 1600, dr: 0.28, spd: 0.12, col: '#ff8a2a', desc: '+1600 HP · -28% шкоди' },\n  star_katana: { id: 'star_katana', world: 2, type: 'sword', name: 'Зоряна Катана', icon: '⚔', dmgK: 3.6, col: '#ffe169', desc: 'Шкода x3.6 + Ульта II' },\n  dragon_crown:{ id: 'dragon_crown',world: 2, type: 'sword', name: 'Корона Дракона', icon: '👑', dmgK: 4.8, col: '#ff52d9', desc: 'Шкода x4.8 · Вознесіння' }\n};\n\nconst ABILITIES = {\n  fire: {\n    1: { key: 'Q', icon: '🔥', name: 'Вогняна Куля', cd: 3.6, dmg: 170, range: 52, rad: 7, kind: 'fireball', col: '#ff6a1a' },\n    2: { key: 'R', icon: '☄', name: 'Метеор', cd: 7.5, dmg: 390, range: 58, rad: 12, kind: 'meteor', col: '#ff3d1a' },\n    3: { key: 'T', icon: '☀', name: 'Сонячний Промінь', cd: 13, dmg: 880, range: 48, rad: 9, kind: 'beam', col: '#ffd24c' }\n  },\n  thunder: {\n    1: { key: 'Q', icon: '⚡', name: 'Блискавка', cd: 4.2, dmg: 190, range: 36, rad: 22, kind: 'bolt', col: '#ffe954' },\n    2: { key: 'R', icon: '🔮', name: 'Кульова Блискавка', cd: 8.0, dmg: 360, range: 50, rad: 13, kind: 'orb', col: '#48c8ff' },\n    3: { key: 'T', icon: '🌩', name: 'Небесний Суд', cd: 13.5, dmg: 920, range: 42, rad: 30, kind: 'judgment', col: '#b78cff' }\n  }\n};\n\nconst ENEMY_TYPES = {\n  // Звичайні вороги\n  melee:   { name: 'Бандит', hp: 130, dmg: 12, sp: 10, sc: 0.95, rew: 400, atk: ['slash', 'dash'], look: { skin: '#e0a070', shirt: '#8e2f2f', pants: '#3f3a2c', band: '#1c1c1c', sword: '#b9c2cc' } },\n  gunner:  { name: 'Стрілець', hp: 100, dmg: 14, sp: 8.5, sc: 0.95, rew: 520, range: 20, atk: ['shot'], look: { skin: '#c98e60', shirt: '#2f7d3a', pants: '#3f3a2c', band: '#d8b03a', gun: true } },\n  bomber:  { name: 'Підривник', hp: 145, dmg: 22, sp: 8.5, sc: 1.0, rew: 650, range: 17, atk: ['bomb'], look: { skin: '#e0a070', shirt: '#e07b12', pants: '#2c2c33', band: '#7a1f1f', bomb: true, patch: true } },\n  brute:   { name: 'Громило', hp: 460, dmg: 24, sp: 7.8, sc: 1.48, rew: 1800, atk: ['slash', 'pound'], look: { skin: '#b9764f', shirt: '#6a402c', pants: '#4b4f58', band: '#111111', club: true, beard: '#2a1a0e' } },\n  spirit:  { name: 'Дух Лотоса', hp: 620, dmg: 28, sp: 10.5, sc: 1.05, rew: 2600, range: 18, atk: ['fan', 'dash'], look: { skin: '#a8f7e4', shirt: '#1a8b78', pants: '#0e4a44', band: '#ffe169', sword: '#7dffda', glow: true } },\n  samurai: { name: 'Нефритовий Вартовий', hp: 1200, dmg: 38, sp: 9.8, sc: 1.25, rew: 5000, atk: ['slash', 'dash', 'wave'], look: { skin: '#d8f5ea', shirt: '#176b5e', pants: '#13302c', band: '#ffd24c', hat: '#114d43', sword: '#38f5b0' } },\n\n  // Боси Світу 1\n  crab: {\n    name: 'Адмірал Крабобород', title: 'Володар Рифу', icon: '🦀',\n    hp: 16500, dmg: 44, sp: 11.4, sc: 2.55, rew: 65000, boss: true, summon: [0.68, 0.36],\n    atk: ['claw', 'charge', 'geyser', 'spiral', 'leap', 'wave'],\n    look: { skin: '#e85a3c', shirt: '#1d2e6b', pants: '#151c3d', beard: '#f4f4f4', hat: '#14141c', claw: true, patch: true, cape: '#c92a2a', aura: '#ff6b4a' }\n  },\n  golem: {\n    name: 'Кам\\'яний Голем', title: 'Охоронець Храму', icon: '🗿',\n    hp: 32000, dmg: 64, sp: 9.2, sc: 2.85, rew: 190000, boss: true, summon: [0.65, 0.32],\n    atk: ['pound', 'quake', 'leap', 'boulders', 'charge'],\n    look: { skin: '#7c828f', shirt: '#505663', pants: '#363b45', band: '#4ff3ff', club: true, beard: '#3a404a', glow: true, aura: '#4ff3ff' }\n  },\n  stormlord: {\n    name: 'Володар Шторму', title: 'Цитадель Бурі', icon: '⛈',\n    hp: 56000, dmg: 82, sp: 11.8, sc: 2.65, rew: 560000, boss: true, summon: [0.68, 0.34],\n    atk: ['nova', 'bolts', 'crossbeam', 'spiral', 'charge', 'wave'],\n    look: { skin: '#89a8ff', shirt: '#2b2066', pants: '#17113b', hat: '#14112e', sword: '#ffe954', cape: '#48c8ff', glow: true, aura: '#48c8ff' }\n  },\n  kraken: {\n    name: 'Адмірал Кракен', title: 'Повелитель Безодні', icon: '🐙',\n    hp: 95000, dmg: 98, sp: 10.6, sc: 2.95, rew: 1850000, boss: true, summon: [0.7, 0.38],\n    atk: ['claw', 'tentacles', 'geyser', 'crossbeam', 'spiral', 'nova', 'leap'],\n    look: { skin: '#9b6bd6', shirt: '#0f4f55', pants: '#0a2e33', beard: '#5b2a9a', hat: '#0b0b10', tent: true, sword: '#f05cff', cape: '#5b2a9a', aura: '#f05cff' }\n  },\n\n  // Боси Світу 2 (Нефритовий Архіпелаг)\n  tiger: {\n    name: 'Нефритовий Тигр', title: 'Мисливець Скелі', icon: '🐯',\n    hp: 130000, dmg: 118, sp: 12.8, sc: 2.65, rew: 3200000, boss: true, summon: [0.62, 0.3],\n    atk: ['claw', 'leap', 'charge', 'spiral', 'fan', 'wave'],\n    look: { skin: '#38f5b0', shirt: '#0e4a44', pants: '#092d29', beard: '#e8fff5', claw: true, cape: '#ffd24c', glow: true, aura: '#38f5b0' }\n  },\n  keeper: {\n    name: 'Хранитель Печатки', title: 'Обсидіанова Пагода', icon: '👹',\n    hp: 240000, dmg: 152, sp: 11.2, sc: 2.9, rew: 10500000, boss: true, summon: [0.66, 0.34],\n    atk: ['pound', 'quake', 'boulders', 'crossbeam', 'nova', 'bolts'],\n    look: { skin: '#382a3b', shirt: '#9c261c', pants: '#1f1821', hat: '#1a1216', club: true, cape: '#ff8a2a', glow: true, aura: '#ff6a1a' }\n  },\n  dragon: {\n    name: 'Нефритовий Дракон', title: 'Трон Морського Дракона', icon: '🐉',\n    hp: 440000, dmg: 195, sp: 12.0, sc: 3.25, rew: 32000000, boss: true, summon: [0.72, 0.44, 0.2],\n    atk: ['tentacles', 'geyser', 'crossbeam', 'spiral', 'leap', 'boulders', 'nova', 'bolts'],\n    look: { skin: '#26d99c', shirt: '#134e4a', pants: '#0a2e2c', beard: '#ffe169', hat: '#ffd24c', tent: true, sword: '#ffe169', cape: '#ff52d9', glow: true, aura: '#ffe169' }\n  }\n};\n\nfunction makeHomeBase(worldId, scale) {\n  const isW2 = worldId === 2;\n  const fCol = isW2 ? '#ff4f2a' : '#ff6a1a';\n  const fDark = isW2 ? '#591616' : '#6e2a12';\n  const tCol = isW2 ? '#29f0b8' : '#3bb8ff';\n  const tDark = isW2 ? '#124a4a' : '#1b355e';\n  const p = isW2 ? 'w2_' : '';\n  const k = scale;\n\n  const fireDroppers = [\n    { id: p + 'f_d1', x: -50, z: 34, val: 8 * k, col: fCol, el: 'fire', name: isW2 ? 'Драконяча Кузня' : 'Лавовий Дропер', price: 0, req: [] },\n    { id: p + 'f_d2', x: -40, z: 34, val: 20 * k, col: '#ff962a', el: 'fire', name: isW2 ? 'Жаровий Котел' : 'Піч Жар-Птаха', price: 120 * k, req: [p + 'f_d1'] },\n    { id: p + 'f_d3', x: -30, z: 34, val: 58 * k, col: '#ff3424', el: 'fire', name: isW2 ? 'Магмова Башта' : 'Метеорна Шахта', price: 950 * k, req: [p + 'f_up1'] },\n    { id: p + 'f_can', x: -20, z: 34, val: 220 * k, col: '#2f2426', el: 'fire', cannon: true, name: isW2 ? 'Гармата Дракона' : 'Вогняна Гармата', price: 6800 * k, req: [p + 'f_d3'] }\n  ];\n  const thunderDroppers = [\n    { id: p + 't_d1', x: 50, z: 34, val: 8 * k, col: tCol, el: 'thunder', name: isW2 ? 'Нефритовий Дзвін' : 'Іскровий Дропер', price: 0, req: [] },\n    { id: p + 't_d2', x: 40, z: 34, val: 20 * k, col: '#7a9cff', el: 'thunder', name: isW2 ? 'Храм Резонансу' : 'Котушка Тесли', price: 120 * k, req: [p + 't_d1'] },\n    { id: p + 't_d3', x: 30, z: 34, val: 58 * k, col: '#b78cff', el: 'thunder', name: isW2 ? 'Пілон Аврори' : 'Штормовий Кондуктор', price: 950 * k, req: [p + 't_up1'] },\n    { id: p + 't_can', x: 20, z: 34, val: 220 * k, col: '#242c3b', el: 'thunder', cannon: true, name: isW2 ? 'Небесна Рейка' : 'Громова Рейка', price: 6800 * k, req: [p + 't_d3'] }\n  ];\n  const fireUpg = [\n    { id: p + 'f_up1', x: -34, z: 26, k: 2, col: '#ffae2a', name: isW2 ? 'Лінза Лотоса x2' : 'Плавильник x2', price: 450 * k, req: [p + 'f_d2'] },\n    { id: p + 'f_up2', x: -24, z: 26, k: 2.5, col: '#ff4f4f', name: isW2 ? 'Сонячна Брама x2.5' : 'Сонячна Призма x2.5', price: 13000 * k, req: [p + 'f_can'] }\n  ];\n  const thunderUpg = [\n    { id: p + 't_up1', x: 34, z: 26, k: 2, col: '#6df0ff', name: isW2 ? 'Дзеркало Неба x2' : 'Вольт-Арка x2', price: 450 * k, req: [p + 't_d2'] },\n    { id: p + 't_up2', x: 24, z: 26, k: 2.5, col: '#d65cff', name: isW2 ? 'Штормова Арка x2.5' : 'Громова Брама x2.5', price: 13000 * k, req: [p + 't_can'] }\n  ];\n\n  const items = [];\n\n  // Вогняний конвеєр (рух зліва направо: -50 → -11)\n  fireDroppers.forEach((d, idx) => {\n    items.push({\n      id: d.id, side: 'fire', name: d.name, icon: '🔥', price: d.price, req: d.req,\n      btn: [d.x, 17], kind: idx === 0 ? 'belt_f' : 'dropper', d\n    });\n  });\n  fireUpg.forEach(u => {\n    items.push({ id: u.id, side: 'fire', name: u.name, icon: '💎', price: u.price, req: u.req, btn: [u.x, 17], kind: 'arch', u });\n  });\n  items.push({\n    id: p + 'f_auto', side: 'fire', name: isW2 ? 'Дух-Збирач Вогню' : 'Авто-збір Вогню', icon: '📦',\n    price: 24000 * k, req: [p + 'f_up2'], btn: [-11, 10], kind: 'auto_f'\n  });\n\n  // Громовий конвеєр (рух справа наліво: 50 → 11)\n  thunderDroppers.forEach((d, idx) => {\n    items.push({\n      id: d.id, side: 'thunder', name: d.name, icon: '⚡', price: d.price, req: d.req,\n      btn: [d.x, 17], kind: idx === 0 ? 'belt_t' : 'dropper', d\n    });\n  });\n  thunderUpg.forEach(u => {\n    items.push({ id: u.id, side: 'thunder', name: u.name, icon: '🔮', price: u.price, req: u.req, btn: [u.x, 17], kind: 'arch', u });\n  });\n  items.push({\n    id: p + 't_auto', side: 'thunder', name: isW2 ? 'Дух-Збирач Грому' : 'Авто-збір Грому', icon: '📦',\n    price: 24000 * k, req: [p + 't_up2'], btn: [11, 10], kind: 'auto_t'\n  });\n\n  // Спільні споруди острова\n  items.push(\n    { id: p + 'synergy', side: 'both', name: isW2 ? 'Нефритове Ядро (x1.6 дохід)' : 'Реактор Синергії (x1.6 дохід)', icon: '⚛', price: 1800 * k, req: [p + 'f_d2', p + 't_d2'], btn: [0, 14], kind: 'synergy', synK: 1.6 },\n    { id: p + 'walls', side: 'both', name: isW2 ? 'Нефритовий Мур' : 'Стихійний Частокіл', icon: '🧱', price: 320 * k, req: [p + 'f_d1'], btn: [0, 2], kind: 'walls' },\n    { id: p + 'sword', side: 'both', name: isW2 ? 'Зброярня Дракона' : 'Кузня Клинків', icon: '⚔', price: 1400 * k, req: [p + 'walls'], btn: [-16, -2], kind: 'sword' },\n    { id: p + 'tavern', side: 'both', name: isW2 ? 'Чайна Пагода (+120/с)' : 'Таверна Стихії (+45/с)', icon: '🏮', price: 2800 * k, req: [p + 'synergy'], btn: [-34, -8], inc: 45 * k, kind: 'tavern' },\n    { id: p + 'ship', side: 'both', name: isW2 ? 'Нефритовий Причал і Кораблі' : 'Спільний Причал і Кораблі', icon: '⛵', price: 4200 * k, req: [p + 'sword'], btn: [0, -45], kind: 'ship' },\n    { id: p + 'shrine_f', side: 'fire', name: isW2 ? 'Вівтар Фенікса (+Вогонь)' : 'Амулет Вогню (урон +25%)', icon: '🔥', price: 9500 * k, req: [p + 'ship'], btn: [-20, -24], kind: 'shrine_f' },\n    { id: p + 'shrine_t', side: 'thunder', name: isW2 ? 'Вівтар Громовержця (+Грім)' : 'Тотем Грому (урон +25%)', icon: '⚡', price: 9500 * k, req: [p + 'ship'], btn: [20, -24], kind: 'shrine_t' },\n    { id: p + 'tower', side: 'both', name: isW2 ? 'Пагода Ліхтарів (+650/с)' : 'Стихійний Маяк (+260/с)', icon: '🗼', price: 22000 * k, req: [p + 'tavern'], btn: [34, -8], inc: 260 * k, kind: 'tower' },\n    { id: p + 'statue', side: 'both', name: isW2 ? 'Монумент Дракона (+1800/с)' : 'Монумент Союзу (+700/с)', icon: '🏆', price: 65000 * k, req: [p + 'tower'], btn: [0, -14], inc: 700 * k, kind: 'statue' },\n    { id: p + 'fort', side: 'both', name: isW2 ? 'Нефритова Цитадель (x1.5)' : 'Фортеця Стихії (x1.5)', icon: '🏰', price: 110000 * k, req: [p + 'statue', p + 'shrine_f', p + 'shrine_t'], btn: [0, -34], kind: 'fort' }\n  );\n\n  const belts = [\n    {\n      key: 'fire', gate: p + 'f_d1', auto: p + 'f_auto', wallet: 'fire', dir: 1,\n      z: 26, startX: -50, end: -11, cx: -6.5, cz: 19, hx: -6.5, hz: 26, dt: 1.35,\n      droppers: fireDroppers, upg: fireUpg\n    },\n    {\n      key: 'thunder', gate: p + 't_d1', auto: p + 't_auto', wallet: 'thunder', dir: -1,\n      z: 26, startX: 50, end: 11, cx: 6.5, cz: 19, hx: 6.5, hz: 26, dt: 1.35,\n      droppers: thunderDroppers, upg: thunderUpg\n    }\n  ];\n\n  return { items, belts, colors: { fCol, fDark, tCol, tDark } };\n}\n\nfunction addIslandFactory(items, belts, isl, cfg, worldPrefix) {\n  const x = isl.x, z = isl.z, p = worldPrefix + 'i' + isl.idx;\n  const dr = [0, 1, 2].map(k => ({\n    id: p + ['_belt', '_d2', '_d3'][k],\n    x: x - 20 + k * 10,\n    z: z + 34,\n    val: cfg.v * [1, 2.2, 4.8][k],\n    col: ['#7a5230', isl.col, '#ff5238'][k],\n    el: k % 2 === 0 ? 'fire' : 'thunder',\n    cannon: k === 2\n  }));\n  const up = { id: p + '_up', x: x + 10, z: z + 27, k: 3, col: isl.accent || isl.col };\n  belts.push({\n    key: p, gate: p + '_belt', auto: p + '_auto', wallet: 'split', dir: 1,\n    z: z + 27, startX: x - 20, end: x + 21, cx: x + 25, cz: z + 18, hx: x + 26, hz: z + 27, dt: 1.15,\n    droppers: dr, upg: [up]\n  });\n  items.push(\n    { id: p + '_belt', isl: isl.idx, side: 'both', name: '🏭 Конвеєр острова', icon: '🏭', price: cfg.price, req: [], btn: [x - 20, z + 18], kind: 'isl_belt', dr, ix: x, iz: z },\n    { id: p + '_d2', isl: isl.idx, side: 'both', name: '⚙ Дропер II', icon: '⚙', price: cfg.price * 2, req: [p + '_belt'], btn: [x - 10, z + 18], kind: 'isl_drop', d: dr[1] },\n    { id: p + '_up', isl: isl.idx, side: 'both', name: '💎 Огранка x3', icon: '💎', price: cfg.price * 4, req: [p + '_d2'], btn: [x + 10, z + 18], kind: 'isl_arch', u: up },\n    { id: p + '_d3', isl: isl.idx, side: 'both', name: '💣 Гармата-дропер', icon: '💣', price: cfg.price * 7, req: [p + '_up'], btn: [x, z + 18], kind: 'isl_drop', d: dr[2] },\n    { id: p + '_auto', isl: isl.idx, side: 'both', name: '📦 Авто-розподіл (50/50)', icon: '📦', price: cfg.price * 10, req: [p + '_d3'], btn: [x + 15, z + 7], kind: 'isl_auto', ix: x, iz: z }\n  );\n}\n\nfunction buildWorlds() {\n  // СВІТ 1: СОЛОНІ МОРЯ\n  const w1Home = makeHomeBase(1, 1);\n  const w1Islands = [\n    { idx: 0, name: 'База Вогню і Грому', theme: 'home_el', x: 0, z: 0, r: 68, col: '#4f9c45', sand: '#ead39c', accent: '#ff7b24' },\n    { idx: 1, name: 'Острів Бандитів', theme: 'bandit', x: -85, z: -225, r: 48, col: '#79a83a', sand: '#edd69d', accent: '#d9a12b' },\n    { idx: 2, name: 'Риф Крабоборода', theme: 'crab', x: 205, z: -200, r: 54, col: '#8d7a68', sand: '#d9be92', accent: '#e85a3c', bossType: 'crab', reward: 'crab_armor', cap: { stars: 1, bonus: 80000, hk: 1.0, dk: 1.0, rk: 1, waves: [{ crab: 1 }] } },\n    { idx: 3, name: 'Кокосова Бухта', theme: 'coco', x: -335, z: -65, r: 60, col: '#52bd48', sand: '#f2dea8', accent: '#2f9e32', reward: 'coco_forge', cap: { stars: 1, bonus: 65000, hk: 1.25, dk: 1.15, rk: 4, waves: [{ melee: 4 }, { melee: 4, gunner: 2 }, { melee: 4, gunner: 3, brute: 1 }] }, factory: { price: 22000, v: 460 } },\n    { idx: 4, name: 'Крижаний Ікол', theme: 'ice', x: -360, z: -430, r: 62, col: '#e2f2ff', sand: '#b3dbf2', accent: '#4eb3f2', reward: 'ice_blade', cap: { stars: 2, bonus: 420000, hk: 2.1, dk: 1.55, rk: 18, waves: [{ melee: 5, gunner: 2 }, { melee: 5, bomber: 3 }, { melee: 4, gunner: 3, brute: 2 }] }, factory: { price: 180000, v: 3200 } },\n    { idx: 5, name: 'Попільний Острів', theme: 'volcano', x: 40, z: -535, r: 64, col: '#5c5059', sand: '#382e36', accent: '#ff5f1a', reward: 'ash_skill2', cap: { stars: 3, bonus: 1800000, hk: 3.1, dk: 2.0, rk: 85, waves: [{ melee: 5, bomber: 3 }, { gunner: 4, bomber: 3, brute: 1 }, { melee: 5, gunner: 3, bomber: 2, brute: 2 }] }, factory: { price: 1100000, v: 18000 } },\n    { idx: 6, name: 'Храм Морських Скель', theme: 'temple', x: 465, z: -130, r: 58, col: '#697c74', sand: '#b8b099', accent: '#4ff3ff', bossType: 'golem', reward: 'rune_armor', cap: { stars: 3, bonus: 2200000, hk: 1.0, dk: 1.0, rk: 1, waves: [{ melee: 4, gunner: 2 }, { golem: 1 }] } },\n    { idx: 7, name: 'Затонулий Маяк', theme: 'ruin', x: -165, z: -690, r: 56, col: '#4a7a78', sand: '#9eb8b2', accent: '#35d0ff', reward: 'tide_sword', cap: { stars: 4, bonus: 5500000, hk: 4.1, dk: 2.45, rk: 220, waves: [{ gunner: 4, bomber: 3 }, { melee: 5, brute: 2, bomber: 2 }, { melee: 6, gunner: 4, brute: 3 }] } },\n    { idx: 8, name: 'Цитадель Бурі', theme: 'storm', x: 430, z: -425, r: 62, col: '#4d4a7a', sand: '#2e2b4f', accent: '#ffe954', bossType: 'stormlord', reward: 'storm_ult', cap: { stars: 4, bonus: 9000000, hk: 1.0, dk: 1.0, rk: 1, waves: [{ gunner: 4, bomber: 2 }, { stormlord: 1 }] } },\n    { idx: 9, name: 'Острів Безодні', theme: 'abyss', x: 300, z: -725, r: 70, col: '#553887', sand: '#24183d', accent: '#f05cff', bossType: 'kraken', reward: 'abyss_blade', final: true, cap: { stars: 5, bonus: 32000000, hk: 4.8, dk: 2.8, rk: 650, waves: [{ melee: 6, gunner: 3 }, { gunner: 4, bomber: 4, brute: 2 }, { kraken: 1 }] }, factory: { price: 8500000, v: 110000 } }\n  ];\n  w1Islands.forEach(isl => {\n    if (isl.factory) addIslandFactory(w1Home.items, w1Home.belts, isl, isl.factory, '');\n  });\n\n  // СВІТ 2: НЕФРИТОВИЙ АРХІПЕЛАГ (повністю інший світ після Переродження)\n  const w2Home = makeHomeBase(2, 12);\n  const w2Islands = [\n    { idx: 0, name: 'Нефритова Цитадель', theme: 'home_jade', x: 0, z: 0, r: 68, col: '#238c6e', sand: '#cfe8d2', accent: '#38f5b0' },\n    { idx: 1, name: 'Сад Лотоса', theme: 'lotus', x: -100, z: -235, r: 50, col: '#35a87a', sand: '#e6e8c5', accent: '#ff8ad4' },\n    { idx: 2, name: 'Скеля Нефритового Тигра', theme: 'tiger', x: 225, z: -210, r: 56, col: '#1f705c', sand: '#9fd4be', accent: '#38f5b0', bossType: 'tiger', reward: 'jade_armor', cap: { stars: 2, bonus: 15000000, hk: 1.0, dk: 1.0, rk: 1, waves: [{ spirit: 3 }, { tiger: 1 }] } },\n    { idx: 3, name: 'Кришталева Лагуна', theme: 'lagoon', x: -345, z: -85, r: 60, col: '#26b0a6', sand: '#c5f5ee', accent: '#6cf8ff', reward: 'pearl_ring', cap: { stars: 2, bonus: 12000000, hk: 2.2, dk: 1.7, rk: 12, waves: [{ spirit: 4 }, { spirit: 4, samurai: 2 }, { spirit: 5, samurai: 3 }] }, factory: { price: 2400000, v: 26000 } },\n    { idx: 4, name: 'Грот Мідних Дзвінків', theme: 'bells', x: -340, z: -430, r: 60, col: '#5c7c48', sand: '#d4be8a', accent: '#ffd24c', reward: 'jade_blade', cap: { stars: 3, bonus: 42000000, hk: 3.1, dk: 2.1, rk: 36, waves: [{ spirit: 4, samurai: 2 }, { samurai: 5 }, { spirit: 5, samurai: 4 }] }, factory: { price: 14000000, v: 185000 } },\n    { idx: 5, name: 'Бамбукові Тераси', theme: 'bamboo', x: 20, z: -510, r: 62, col: '#48a84a', sand: '#cce0b4', accent: '#8cff66', reward: 'bamboo_s2', cap: { stars: 3, bonus: 95000000, hk: 4.0, dk: 2.5, rk: 90, waves: [{ samurai: 4, bomber: 3 }, { spirit: 5, samurai: 4 }, { samurai: 6, brute: 2 }] } },\n    { idx: 6, name: 'Обсидіанова Пагода', theme: 'pagoda', x: 455, z: -265, r: 62, col: '#3b2b3d', sand: '#231926', accent: '#ff702a', bossType: 'keeper', reward: 'obs_armor', cap: { stars: 4, bonus: 160000000, hk: 1.0, dk: 1.0, rk: 1, waves: [{ samurai: 4, spirit: 2 }, { keeper: 1 }] }, factory: { price: 62000000, v: 850000 } },\n    { idx: 7, name: 'Острів Зоряної Черепахи', theme: 'turtle', x: -120, z: -695, r: 62, col: '#2d3f7a', sand: '#7891cf', accent: '#ffe169', reward: 'star_katana', cap: { stars: 4, bonus: 320000000, hk: 5.5, dk: 3.2, rk: 240, waves: [{ samurai: 5, spirit: 4 }, { samurai: 6, brute: 3 }, { spirit: 6, samurai: 5, brute: 2 }] } },\n    { idx: 8, name: 'Трон Морського Дракона', theme: 'dragon', x: 315, z: -670, r: 72, col: '#184e4a', sand: '#0f2f2e', accent: '#ff52d9', bossType: 'dragon', reward: 'dragon_crown', final: true, cap: { stars: 5, bonus: 900000000, hk: 6.2, dk: 3.4, rk: 420, waves: [{ spirit: 5, samurai: 3 }, { samurai: 6, brute: 2 }, { dragon: 1 }] } }\n  ];\n  w2Islands.forEach(isl => {\n    if (isl.factory) addIslandFactory(w2Home.items, w2Home.belts, isl, isl.factory, 'w2_');\n  });\n\n  return {\n    1: {\n      id: 1,\n      name: 'Солоні Моря',\n      subtitle: 'Світ I · Вогонь і Грім',\n      palette: {\n        waterDeep: [0.02, 0.25, 0.56],\n        waterShallow: [0.06, 0.62, 0.78],\n        waterFoam: [0.92, 0.98, 1.0],\n        dayFog: [0.64, 0.85, 0.98],\n        sunsetFog: [0.92, 0.58, 0.42],\n        nightFog: [0.03, 0.06, 0.16],\n        dayTint: [1.0, 1.0, 0.98],\n        sunsetTint: [1.05, 0.82, 0.72],\n        nightTint: [0.42, 0.52, 0.82],\n        skyZenith: [0.14, 0.48, 0.92],\n        skyHorizon: [0.68, 0.88, 0.99],\n        aurora: 0\n      },\n      bounds: { minX: -540, maxX: 640, minZ: -860, maxZ: 210 },\n      islands: w1Islands,\n      items: w1Home.items,\n      belts: w1Home.belts,\n      colors: w1Home.colors,\n      homeSpawns: { fire: { x: -24, z: 0 }, thunder: { x: 24, z: 0 } },\n      shipSpawns: { fire: { x: -12, z: -80 }, thunder: { x: 12, z: -80 } },\n      rebirthGate: { item: 'fort', relic: 'abyss_blade' },\n      campSpawns: [\n        { type: 'melee', isl: 1, dx: 0, dz: 14 },\n        { type: 'melee', isl: 1, dx: 15, dz: 2 },\n        { type: 'melee', isl: 1, dx: -15, dz: -4 },\n        { type: 'melee', isl: 1, dx: 6, dz: -15 },\n        { type: 'gunner', isl: 1, dx: 20, dz: 20 },\n        { type: 'gunner', isl: 1, dx: -22, dz: -18 },\n        { type: 'bomber', isl: 1, dx: -8, dz: -26 },\n        { type: 'brute', isl: 1, dx: 0, dz: -2 },\n        { type: 'melee', isl: 2, dx: -22, dz: 10 },\n        { type: 'melee', isl: 2, dx: 22, dz: 10 }\n      ],\n      prefix: ''\n    },\n    2: {\n      id: 2,\n      name: 'Нефритовий Архіпелаг',\n      subtitle: 'Світ II · Землі Дракона',\n      palette: {\n        waterDeep: [0.01, 0.28, 0.26],\n        waterShallow: [0.08, 0.72, 0.58],\n        waterFoam: [0.85, 1.0, 0.94],\n        dayFog: [0.54, 0.84, 0.78],\n        sunsetFog: [0.88, 0.68, 0.42],\n        nightFog: [0.02, 0.09, 0.11],\n        dayTint: [0.96, 1.03, 0.97],\n        sunsetTint: [1.06, 0.9, 0.7],\n        nightTint: [0.42, 0.72, 0.68],\n        skyZenith: [0.05, 0.34, 0.38],\n        skyHorizon: [0.62, 0.89, 0.76],\n        aurora: 1\n      },\n      bounds: { minX: -540, maxX: 640, minZ: -860, maxZ: 210 },\n      islands: w2Islands,\n      items: w2Home.items,\n      belts: w2Home.belts,\n      colors: w2Home.colors,\n      homeSpawns: { fire: { x: -24, z: 0 }, thunder: { x: 24, z: 0 } },\n      shipSpawns: { fire: { x: -12, z: -80 }, thunder: { x: 12, z: -80 } },\n      rebirthGate: { item: 'w2_fort', relic: 'dragon_crown' },\n      campSpawns: [\n        { type: 'spirit', isl: 1, dx: 0, dz: 14 },\n        { type: 'spirit', isl: 1, dx: 16, dz: -4 },\n        { type: 'spirit', isl: 1, dx: -16, dz: -4 },\n        { type: 'samurai', isl: 1, dx: 0, dz: -18 },\n        { type: 'samurai', isl: 1, dx: 20, dz: 14 },\n        { type: 'bomber', isl: 1, dx: -18, dz: 14 }\n      ],\n      prefix: 'w2_'\n    }\n  };\n}\n\nconst WORLDS = buildWorlds();\n\nconst $=id=>document.getElementById(id);\nconst root=$('root'), cv=$('gl');\nconst touchDev=('ontouchstart' in window)||navigator.maxTouchPoints>0;\n\n/* ---------- гнучкі налаштування ---------- */\nconst DEF_SET={\n  preset:0,        // 0 авто, 1 економія, 2 висока, 3 ультра\n  resScale:100,    // 55..100\n  shadows:2,       // 0 вимк, 1 низькі, 2 високі\n  waterQ:2,        // 0 проста, 1 хвилі, 2 повна + піна\n  partPct:100,     // 25..100\n  fogDist:100,     // 60..140 (% від бази)\n  fpsCap:0,        // 0 макс, 60, 30\n  clouds:1,\n  timeMode:0,      // 0 авто, 1 день, 2 захід, 3 ніч\n  volMaster:80,\n  volSfx:90,\n  volMusic:55,\n  muted:0,\n  autoFight:1,\n  autoCast:1,\n  camSens:100,\n  camDist:24,\n  invertY:0,\n  joySize:100,\n  uiOp:95,\n  dmgNums:1,\n  lbScale:100,\n  shake:100,\n  reducedMotion:0,\n  partnerArrow:1\n};\nlet SET={...DEF_SET};\ntry{Object.assign(SET,JSON.parse(localStorage.getItem('el_tycoon_set_v2'))||{})}catch(e){}\nconst saveSet=()=>{try{localStorage.setItem('el_tycoon_set_v2',JSON.stringify(SET))}catch(e){}};\n\n/* ---------- екран та адаптивна орієнтація ---------- */\nlet W=1,H=1,rotated=false,autoRS=1;\nconst maxDpr=Math.min(devicePixelRatio||1,touchDev?1.75:2);\nfunction layout(){\n  const iw=innerWidth, ih=innerHeight;\n  rotated = touchDev && ih>iw && iw<520;\n  W=rotated?ih:iw; H=rotated?iw:ih;\n  root.style.width=W+'px'; root.style.height=H+'px';\n  root.style.transform=rotated?'rotate(90deg) translateY(-100%)':'none';\n  const scale=(SET.resScale/100)*(SET.preset===0?autoRS:1);\n  const dpr=Math.max(0.5,maxDpr*scale);\n  cv.width=Math.max(2,Math.round(W*dpr));\n  cv.height=Math.max(2,Math.round(H*dpr));\n  document.documentElement.style.setProperty('--ui-op',String(SET.uiOp/100));\n  document.documentElement.style.setProperty('--lb-scale',String(SET.lbScale/100));\n  const j=$('joy');\n  j.style.transform=`scale(${SET.joySize/100})`;\n}\naddEventListener('resize',layout);\naddEventListener('orientationchange',()=>setTimeout(layout,220));\nlayout();\nfunction toLocal(e){ return rotated?[e.clientY, innerWidth-e.clientX]:[e.clientX,e.clientY]; }\n\n/* ---------- матрична математика ---------- */\nconst M={\n  id(){return new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])},\n  mul(a,b){const o=new Float32Array(16);\n    for(let c=0;c<4;c++)for(let r=0;r<4;r++)\n      o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];\n    return o},\n  persp(f,as,n,fa){const t=1/Math.tan(f/2),o=new Float32Array(16);\n    o[0]=t/as;o[5]=t;o[10]=(fa+n)/(n-fa);o[11]=-1;o[14]=2*fa*n/(n-fa);return o},\n  ortho(s,n,f){const o=new Float32Array(16);\n    o[0]=1/s;o[5]=1/s;o[10]=-2/(f-n);o[14]=-(f+n)/(f-n);o[15]=1;return o},\n  look(e,c){let zx=e[0]-c[0],zy=e[1]-c[1],zz=e[2]-c[2];\n    let l=Math.hypot(zx,zy,zz)||1;zx/=l;zy/=l;zz/=l;\n    let xx=zz,xy=0,xz=-zx;l=Math.hypot(xx,xz)||1;xx/=l;xz/=l;\n    const yx=zy*xz-zz*xy,yy=zz*xx-zx*xz,yz=zx*xy-zy*xx;\n    return new Float32Array([xx,yx,zx,0,xy,yy,zy,0,xz,yz,zz,0,\n      -(xx*e[0]+xy*e[1]+xz*e[2]),-(yx*e[0]+yy*e[1]+yz*e[2]),-(zx*e[0]+zy*e[1]+zz*e[2]),1])}\n};\nconst IDENT=M.id();\nconst FPL=new Float32Array(24);\nfunction setFrustum(m){\n  const rows=[[3,0,1],[3,0,-1],[3,1,1],[3,1,-1],[3,2,1],[3,2,-1]];\n  for(let i=0;i<6;i++){\n    const [a,b,s]=rows[i];let o=i*4,x=m[a]+s*m[b],y=m[4+a]+s*m[4+b],z=m[8+a]+s*m[8+b],w=m[12+a]+s*m[12+b];\n    const l=Math.hypot(x,y,z)||1;FPL[o]=x/l;FPL[o+1]=y/l;FPL[o+2]=z/l;FPL[o+3]=w/l;\n  }\n}\nfunction inView(x,y,z,r){\n  for(let i=0;i<24;i+=4)if(FPL[i]*x+FPL[i+1]*y+FPL[i+2]*z+FPL[i+3]<-r)return false;\n  return true;\n}\n\n/* ---------- WebGL2 ---------- */\nconst gl=cv.getContext('webgl2',{antialias:!touchDev,alpha:false,powerPreference:'high-performance'});\nif(!gl){$('err').textContent='Браузер не підтримує WebGL2. Відкрий у Chrome / Safari.';throw new Error('no webgl2')}\ncv.addEventListener('webglcontextlost',e=>{e.preventDefault()});\ncv.addEventListener('webglcontextrestored',()=>location.reload());\n\nconst SH=touchDev?1024:2048;\nfunction prog(vs,fs,def=''){\n  const p=gl.createProgram();\n  for(const [t,s] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){\n    const sh=gl.createShader(t);gl.shaderSource(sh,'#version 300 es\\n'+def+'precision highp float;\\n'+s);gl.compileShader(sh);\n    if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(sh));\n    gl.attachShader(p,sh);\n  }\n  gl.linkProgram(p);\n  if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));\n  return p;\n}\n\n// 1. Небесний купол із градієнтом, сонцем/місяцем, зорями та полярним сяйвом (Світ II)\nconst pSky=prog(`\nlayout(location=0) in vec2 aP;\nout vec2 vUV;\nvoid main(){vUV=aP;gl_Position=vec4(aP,0.9999,1.);}`,`\nin vec2 vUV;\nuniform vec3 uZen,uHor,uSunDir;\nuniform float uDay,uT,uAur;\nuniform float uAspect;\nuniform vec3 uFwd,uRight,uUp;\nout vec4 o;\nfloat hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}\nvoid main(){\n  vec3 dir=normalize(uFwd+vUV.x*uAspect*0.62*uRight+vUV.y*0.62*uUp);\n  float h=clamp(dir.y,0.,1.);\n  vec3 col=mix(uHor,uZen,pow(h,0.58));\n  float sd=max(dot(dir,uSunDir),0.);\n  // Сонце або місяць\n  col+=vec3(1.0,0.92,0.72)*pow(sd,22.)*0.42*uDay;\n  col+=vec3(1.0,0.97,0.85)*smoothstep(0.9965,0.9985,sd)*1.1*uDay;\n  vec3 moonDir=normalize(-uSunDir*vec3(1.,-1.,1.));\n  float md=max(dot(dir,moonDir),0.);\n  col+=vec3(0.68,0.82,1.0)*smoothstep(0.997,0.9988,md)*(1.-uDay)*0.95;\n  // Зорі вночі\n  if(uDay<0.65 && dir.y>0.04){\n    vec2 g=floor(dir.xz/(dir.y+0.15)*34.);\n    float s=hash(g);\n    if(s>0.972){\n      float tw=0.55+0.45*sin(uT*3.2+s*90.);\n      col+=vec3(0.85,0.94,1.0)*tw*(0.65-uDay)*1.4;\n    }\n  }\n  // Нефритове полярне сяйво у Світі II\n  if(uAur>0.5 && dir.y>0.08){\n    float wave=sin(dir.x*6.+uT*0.45+sin(dir.z*4.-uT*0.25)*1.4);\n    float band=smoothstep(0.18,0.48,dir.y)*smoothstep(0.92,0.42,dir.y)*smoothstep(0.25,0.95,wave);\n    vec3 aCol=mix(vec3(0.12,0.95,0.68),vec3(0.95,0.82,0.35),sin(dir.x*2.5+uT*0.2)*0.5+0.5);\n    col+=aCol*band*(0.35+0.35*(1.-uDay));\n  }\n  o=vec4(col,1.);\n}`);\n\n// 2. Основний шейдер з гемісферним освітленням, rim light, PCF-тінями та рухомою стрічкою конвеєру\nconst pMain=prog(`\nlayout(location=0) in vec3 aP; layout(location=1) in vec3 aN; layout(location=2) in vec3 aC; layout(location=3) in float aM;\nuniform mat4 uVP,uL;\nout vec3 vP,vN,vC; out float vM; out vec4 vS;\nvoid main(){vP=aP;vN=aN;vC=aC;vM=aM;vS=uL*vec4(aP+aN*.12,1.);gl_Position=uVP*vec4(aP,1.);}`,`\nprecision highp sampler2DShadow;\nin vec3 vP,vN,vC; in float vM; in vec4 vS;\nuniform sampler2DShadow uSh;\nuniform vec3 uSun,uEye,uFog,uTint;\nuniform float uT,uSunK,uShOn,uFogNear,uFogFar;\nout vec4 o;\nvoid main(){\n  vec3 n=normalize(vN), c=vC, V=normalize(uEye-vP);\n  // mt=1: текстурований верх острова (шипи + легкий шум)\n  if(vM>.5&&vM<1.5&&n.y>.85){\n    vec2 f=fract(vP.xz/1.8)-.5; float d=length(f);\n    c*=mix(1.,1.12,1.-smoothstep(.24,.30,d));\n    c*=1.-.14*smoothstep(.22,.28,d)*(1.-smoothstep(.30,.36,d));\n    float gr=sin(vP.x*0.35)*sin(vP.z*0.35)*0.04;\n    c+=gr;\n  }\n  // mt=4: легка кам'яна / металева фактура\n  if(vM>3.5&&vM<4.5){\n    float s=0.94+0.08*sin(vP.y*2.4+vP.x*0.7);\n    c*=s;\n  }\n  // mt=5: анімовані шеврони конвеєру\n  if(vM>4.5&&vM<5.5){\n    float dir=vP.x<0.?1.:-1.;\n    float p=fract((vP.x*dir)*0.32-uT*1.65+abs(vP.z-26.)*0.18);\n    c*=mix(0.75,1.28,smoothstep(0.42,0.58,p)*smoothstep(0.85,0.68,p));\n  }\n  float sh=1.;\n  if(uShOn>.5){\n    vec3 s=vS.xyz/vS.w*.5+.5;\n    if(s.x>0.&&s.x<1.&&s.y>0.&&s.y<1.&&s.z<1.){\n#ifdef HQ\n      float t=1./SHN; sh=0.;\n      sh+=texture(uSh,vec3(s.xy+vec2(-t,-t),s.z));\n      sh+=texture(uSh,vec3(s.xy+vec2( t,-t),s.z));\n      sh+=texture(uSh,vec3(s.xy+vec2(-t, t),s.z));\n      sh+=texture(uSh,vec3(s.xy+vec2( t, t),s.z));\n      sh*=.25;\n#else\n      sh=texture(uSh,s);\n#endif\n    }\n  }\n  float diff=max(dot(n,uSun),0.)*sh;\n  vec3 hemi=mix(vec3(.28,.31,.38),vec3(.62,.68,.78),n.y*.5+.5);\n  float rim=pow(1.-max(dot(n,V),0.),3.2)*0.22*(0.35+0.65*uSunK);\n  vec3 H=normalize(uSun+V);\n  float spec=pow(max(dot(n,H),0.),28.)*sh*0.18*uSunK*(vM>3.5?1.6:0.7);\n  vec3 col=c*(hemi+diff*vec3(.78,.72,.58)*uSunK)*uTint + vec3(rim)*uTint + vec3(spec);\n  if(vM>2.5&&vM<3.5) col=c*(0.85+0.25*uSunK)*uTint; // хмари\n  else if(vM>1.5&&vM<2.5) col=c*(1.18+0.22*sin(uT*4.5+vP.x*0.2)); // світіння\n  float fg=smoothstep(uFogNear,uFogFar,length(vP-uEye));\n  o=vec4(mix(col,uFog,fg),1.);\n}`,(touchDev?'':'#define HQ\\n')+'#define SHN '+SH+'.\\n');\n\nconst pSh=prog(`\nlayout(location=0) in vec3 aP; uniform mat4 uL;\nvoid main(){gl_Position=uL*vec4(aP,1.);}`,`\nout vec4 o; void main(){o=vec4(1.);}`);\n\n// 3. Вода: багатохвильові нормалі, відблиски сонця, глибина та ПІНА біля островів\nconst pWater=prog(`\nlayout(location=0) in vec3 aP;\nuniform mat4 uVP; uniform float uT,uWQ; uniform vec2 uOff;\nout vec3 vP;\nvoid main(){\n  vec3 p=aP; p.xz+=uOff;\n  if(uWQ>0.5){\n    p.y=-1.45+sin(p.x*.10+uT*1.25)*.34+sin(p.z*.15+uT*1.65)*.27+sin((p.x+p.z)*.07+uT*.9)*.18;\n  }else{\n    p.y=-1.45;\n  }\n  vP=p;gl_Position=uVP*vec4(p,1.);}`,`\nin vec3 vP;\nuniform vec3 uEye,uFog,uTint,uSun,uDeep,uShal,uFoam;\nuniform float uT,uWQ,uFogNear,uFogFar,uSunK;\nuniform vec4 uIsl[10];\nout vec4 o;\nvoid main(){\n  float w=sin(vP.x*.10+uT*1.25)*.34+sin(vP.z*.15+uT*1.65)*.27;\n  vec3 c=mix(uDeep,uShal,clamp(w*.85+.5,0.,1.));\n  if(uWQ>0.5){\n    vec3 N=normalize(vec3(\n      -cos(vP.x*.10+uT*1.25)*.08,\n      1.,\n      -cos(vP.z*.15+uT*1.65)*.08\n    ));\n    vec3 V=normalize(uEye-vP);\n    float fres=pow(1.-max(dot(N,V),0.),3.0);\n    c=mix(c,mix(uFog,uShal*1.35,0.4),fres*0.42);\n    float glint=pow(max(dot(reflect(-uSun,N),V),0.),42.)*uSunK;\n    c+=vec3(1.,0.95,0.82)*glint*0.65;\n    float k=sin(vP.x*.6+sin(vP.z*.28+uT)*1.8)*sin(vP.z*.7+uT*1.4);\n    c+=smoothstep(.92,1.,k)*.22*uSunK;\n  }\n  // Піна біля берегів островів\n  if(uWQ>1.5){\n    float shore=1e4;\n    for(int i=0;i<10;i++){\n      if(uIsl[i].z<=0.)continue;\n      float d=length(vP.xz-uIsl[i].xy)-uIsl[i].z;\n      shore=min(shore,d);\n    }\n    if(shore<9.){\n      float f1=smoothstep(6.5,0.2,shore);\n      float ring=smoothstep(0.6,0.92,sin(shore*1.35-uT*2.8)*0.5+0.5)*f1;\n      float edge=smoothstep(1.8,-0.5,shore);\n      c=mix(c,uShal*1.28,f1*0.45);\n      c=mix(c,uFoam,clamp(edge*0.65+ring*0.42,0.,0.88));\n    }\n  }\n  c*=uTint;\n  float fg=smoothstep(uFogNear,uFogFar,length(vP-uEye));\n  o=vec4(mix(c,uFog,fg),1.);\n}`);\n\nconst U=(p,n)=>gl.getUniformLocation(p,n);\nconst uSk={Zen:U(pSky,'uZen'),Hor:U(pSky,'uHor'),SunDir:U(pSky,'uSunDir'),Day:U(pSky,'uDay'),T:U(pSky,'uT'),Aur:U(pSky,'uAur'),Aspect:U(pSky,'uAspect'),Fwd:U(pSky,'uFwd'),Right:U(pSky,'uRight'),Up:U(pSky,'uUp')};\nconst uM={VP:U(pMain,'uVP'),L:U(pMain,'uL'),Sh:U(pMain,'uSh'),Sun:U(pMain,'uSun'),Eye:U(pMain,'uEye'),Fog:U(pMain,'uFog'),T:U(pMain,'uT'),Tint:U(pMain,'uTint'),SunK:U(pMain,'uSunK'),ShOn:U(pMain,'uShOn'),FogN:U(pMain,'uFogNear'),FogF:U(pMain,'uFogFar')};\nconst uS={L:U(pSh,'uL')};\nconst uW={VP:U(pWater,'uVP'),T:U(pWater,'uT'),Off:U(pWater,'uOff'),Eye:U(pWater,'uEye'),Fog:U(pWater,'uFog'),Tint:U(pWater,'uTint'),Sun:U(pWater,'uSun'),Deep:U(pWater,'uDeep'),Shal:U(pWater,'uShal'),Foam:U(pWater,'uFoam'),WQ:U(pWater,'uWQ'),FogN:U(pWater,'uFogNear'),FogF:U(pWater,'uFogFar'),SunK:U(pWater,'uSunK'),Isl:U(pWater,'uIsl')};\n\nconst SUN=(()=>{const v=[.48,1,.36],l=Math.hypot(...v);return v.map(x=>x/l)})();\nconst shTex=gl.createTexture();\ngl.bindTexture(gl.TEXTURE_2D,shTex);\ngl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,SH,SH);\ngl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);\ngl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);\ngl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);\ngl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);\ngl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE);\nconst shFb=gl.createFramebuffer();\ngl.bindFramebuffer(gl.FRAMEBUFFER,shFb);\ngl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,shTex,0);\ngl.bindFramebuffer(gl.FRAMEBUFFER,null);\n\n// Fullscreen triangle/quad для неба\nconst skyVao=gl.createVertexArray();\ngl.bindVertexArray(skyVao);\ngl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());\ngl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);\ngl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);\ngl.bindVertexArray(null);\n\n/* ---------- конструктор геометрії ---------- */\nconst colCache={};\nfunction rgb(h){if(!h||h[0]!=='#')return [1,1,1];if(colCache[h])return colCache[h];const n=parseInt(h.slice(1),16);return colCache[h]=[(n>>16)/255,(n>>8&255)/255,(n&255)/255]}\nclass Builder{\n  constructor(maxVerts){this.a=new Float32Array(maxVerts*10);this.i=0;this.m=M.id();this.pool=[];this.sp=0;this.over=false}\n  reset(){this.i=0;this.m.set(IDENT);this.sp=0;this.over=false}\n  push(){let s=this.pool[this.sp];if(!s)s=this.pool[this.sp]=new Float32Array(16);s.set(this.m);this.sp++}\n  pop(){this.sp--;this.m.set(this.pool[this.sp])}\n  t(x,y,z){const m=this.m;m[12]+=m[0]*x+m[4]*y+m[8]*z;m[13]+=m[1]*x+m[5]*y+m[9]*z;m[14]+=m[2]*x+m[6]*y+m[10]*z}\n  ry(a){const c=Math.cos(a),s=Math.sin(a),m=this.m;for(let k=0;k<3;k++){const x=m[k],z=m[8+k];m[k]=x*c-z*s;m[8+k]=x*s+z*c}}\n  rx(a){const c=Math.cos(a),s=Math.sin(a),m=this.m;for(let k=0;k<3;k++){const y=m[4+k],z=m[8+k];m[4+k]=y*c+z*s;m[8+k]=-y*s+z*c}}\n  rz(a){const c=Math.cos(a),s=Math.sin(a),m=this.m;for(let k=0;k<3;k++){const x=m[k],y=m[4+k];m[k]=x*c+y*s;m[4+k]=-x*s+y*c}}\n  s(k){const m=this.m;for(let j=0;j<11;j++)if(j%4!==3)m[j]*=k}\n  v(x,y,z,nx,ny,nz,c,mt){\n    if(this.i+10>this.a.length){this.over=true;return}\n    const m=this.m,a=this.a;let i=this.i;\n    a[i++]=m[0]*x+m[4]*y+m[8]*z+m[12];a[i++]=m[1]*x+m[5]*y+m[9]*z+m[13];a[i++]=m[2]*x+m[6]*y+m[10]*z+m[14];\n    let X=m[0]*nx+m[4]*ny+m[8]*nz,Y=m[1]*nx+m[5]*ny+m[9]*nz,Z=m[2]*nx+m[6]*ny+m[10]*nz;const l=Math.hypot(X,Y,Z)||1;\n    a[i++]=X/l;a[i++]=Y/l;a[i++]=Z/l;a[i++]=c[0];a[i++]=c[1];a[i++]=c[2];a[i++]=mt;this.i=i;\n  }\n  box(x,y,z,w,h,d,col,mt=0){\n    const c=rgb(col),a=x-w/2,b=x+w/2,e=y-h/2,f=y+h/2,g=z-d/2,k=z+d/2;\n    const q=(p,n)=>{for(const j of[0,1,2,0,2,3])this.v(p[j][0],p[j][1],p[j][2],n[0],n[1],n[2],c,mt)};\n    q([[a,e,k],[b,e,k],[b,f,k],[a,f,k]],[0,0,1]);\n    q([[b,e,g],[a,e,g],[a,f,g],[b,f,g]],[0,0,-1]);\n    q([[b,e,k],[b,e,g],[b,f,g],[b,f,k]],[1,0,0]);\n    q([[a,e,g],[a,e,k],[a,f,k],[a,f,g]],[-1,0,0]);\n    q([[a,f,k],[b,f,k],[b,f,g],[a,f,g]],[0,1,0]);\n    q([[a,e,g],[b,e,g],[b,e,k],[a,e,k]],[0,-1,0]);\n  }\n  cyl(x,y,z,r,h,col,seg=12,mt=0,rt=null){\n    const c=rgb(col);if(rt===null)rt=r;const y0=y-h/2,y1=y+h/2,sl=(r-rt)/Math.max(h,.001);\n    for(let j=0;j<seg;j++){\n      const A=j/seg*6.2832,B_=(j+1)/seg*6.2832,ca=Math.cos(A),sa=Math.sin(A),cb=Math.cos(B_),sb=Math.sin(B_);\n      this.v(x+ca*r,y0,z+sa*r,ca,sl,sa,c,mt);this.v(x+cb*rt,y1,z+sb*rt,cb,sl,sb,c,mt);this.v(x+cb*r,y0,z+sb*r,cb,sl,sb,c,mt);\n      this.v(x+ca*r,y0,z+sa*r,ca,sl,sa,c,mt);this.v(x+ca*rt,y1,z+sa*rt,ca,sl,sa,c,mt);this.v(x+cb*rt,y1,z+sb*rt,cb,sl,sb,c,mt);\n      if(rt>0){this.v(x,y1,z,0,1,0,c,mt);this.v(x+cb*rt,y1,z+sb*rt,0,1,0,c,mt);this.v(x+ca*rt,y1,z+sa*rt,0,1,0,c,mt);}\n    }\n  }\n}\nclass Mesh{\n  constructor(dynCap=0){\n    this.vao=gl.createVertexArray();this.buf=gl.createBuffer();this.n=0;this.cx=0;this.cz=0;this.r=1e9;\n    gl.bindVertexArray(this.vao);gl.bindBuffer(gl.ARRAY_BUFFER,this.buf);\n    if(dynCap>0)gl.bufferData(gl.ARRAY_BUFFER,dynCap*40,gl.DYNAMIC_DRAW);\n    [[0,3,0],[1,3,12],[2,3,24],[3,1,36]].forEach(([l,s,o])=>{gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,s,gl.FLOAT,false,40,o)});\n    gl.bindVertexArray(null);\n  }\n  set(B,cx,cz,r){this.n=B.i/10;this.cx=cx;this.cz=cz;this.r=r;gl.bindBuffer(gl.ARRAY_BUFFER,this.buf);gl.bufferData(gl.ARRAY_BUFFER,B.a.subarray(0,B.i),gl.STATIC_DRAW)}\n  upload(B){this.n=B.i/10;if(!B.i)return;gl.bindBuffer(gl.ARRAY_BUFFER,this.buf);gl.bufferSubData(gl.ARRAY_BUFFER,0,B.a,0,B.i)}\n  draw(){if(!this.n)return;gl.bindVertexArray(this.vao);gl.drawArrays(gl.TRIANGLES,0,this.n)}\n}\nconst SB=new Builder(150000);\nconst DB=new Builder(180000), DM=new Mesh(180000);\nconst cloudM=new Mesh();\nconst water={vao:gl.createVertexArray(),n:0,S:14.2};\n(()=>{const N=86,S=water.S,pos=new Float32Array((N+1)*(N+1)*3),idx=new Uint16Array(N*N*6);\n  let p=0;for(let i=0;i<=N;i++)for(let j=0;j<=N;j++){pos[p++]=(i-N/2)*S;pos[p++]=0;pos[p++]=(j-N/2)*S}\n  let q=0;for(let i=0;i<N;i++)for(let j=0;j<N;j++){const a=i*(N+1)+j,b=a+1,c=a+N+1,d=c+1;idx[q++]=a;idx[q++]=b;idx[q++]=c;idx[q++]=c;idx[q++]=b;idx[q++]=d}\n  water.n=idx.length;\n  gl.bindVertexArray(water.vao);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());\n  gl.bufferData(gl.ARRAY_BUFFER,pos,gl.STATIC_DRAW);\n  gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,0,0);\n  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,idx,gl.STATIC_DRAW);\n  gl.bindVertexArray(null);\n})();\n\n/* ---------- звук з гнучкою гучністю ---------- */\nlet AC=null,musicT=0,musicI=0;\nfunction tone(f,dur,type='square',vol=.06,slide=0,delay=0,kind='sfx'){\n  if(!AC||SET.muted)return;\n  const gMul=(SET.volMaster/100)*((kind==='music'?SET.volMusic:SET.volSfx)/100);\n  if(gMul<=0.005)return;\n  const t=AC.currentTime+delay,o=AC.createOscillator(),g=AC.createGain();\n  o.type=type;o.frequency.setValueAtTime(Math.max(40,f),t);\n  if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(30,f+slide),t+dur);\n  g.gain.setValueAtTime(vol*gMul,t);g.gain.exponentialRampToValueAtTime(.0008,t+dur);\n  o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur);\n}\nconst SFX={\n  coin(){tone(880,.09,'square',.045);tone(1320,.16,'triangle',.05,0,.06)},\n  buy(){[523,659,784,1047].forEach((f,i)=>tone(f,.16,'triangle',.085,0,i*.065))},\n  swing(){tone(310,.12,'sawtooth',.03,-210)},\n  hit(){tone(165,.11,'square',.055,-95)},\n  hurt(){tone(220,.22,'sawtooth',.075,-150)},\n  fire(){tone(420,.42,'sawtooth',.065,-340);tone(180,.3,'triangle',.05,-90,.05)},\n  bolt(){tone(1480,.36,'sawtooth',.07,-1200);tone(95,.5,'square',.065,-45,.06)},\n  overload(){[220,440,660,1180].forEach((f,i)=>tone(f,.32,'sawtooth',.07,-f*.4,i*.04))},\n  jump(){tone(330,.15,'triangle',.05,280)},\n  no(){tone(145,.18,'square',.045)},\n  emo(){tone(640,.1,'triangle',.05,220)},\n  treasure(){[784,988,1175,1568].forEach((f,i)=>tone(f,.22,'triangle',.08,0,i*.07))}\n};\nconst MEL1=[0,0,7,5,3,0,-2,0,3,5,7,10,7,5,3,-2, 0,3,7,12,10,7,5,7,3,2,0,-2,-5,-2,0,0];\nconst MEL2=[0,2,5,7,10,7,5,2, 0,5,7,12,10,7,5,0, 2,5,9,12,10,9,5,2, 0,2,5,7,5,2,0,0];\nfunction music(dt){\n  if(!AC||SET.muted||!started)return;\n  musicT-=dt;if(musicT>0)return;musicT=.35;\n  const mel=worldId===2?MEL2:MEL1;\n  const n=mel[musicI%mel.length];\n  const base=worldId===2?330:294;\n  tone(base*Math.pow(2,n/12),.28,'triangle',.024,0,0,'music');\n  if(musicI%4===0)tone((musicI%16<8?82.4:73.4)*2,.9,'sine',.038,0,0,'music');\n  musicI++;\n}\n\n/* ---------- стан клієнта (авторитетні дані приходять з сервера!) ---------- */\nlet worldId=1,rebirth=0,myId='',myRole='fire',myName='Пірат'+(100+Math.random()*900|0),myCode='';\nlet started=false;\nlet OWNED=new Set(),CAP=new Set(),RELICS_ON=new Set();\nlet meta={synergy:1,maxHp:220,dr:0,spd:1,canRebirth:false,incomeRate:{fire:0,thunder:0,shared:0}};\nlet wallets=[0,0],chests={fire:0,thunder:0};\nlet serverPlayers=[],serverEnemies=[],serverDrops=[],serverShots=[],serverBombs=[],serverRings=[],serverSpikes=[],serverBeams=[],serverProjs=[];\nlet serverCap=null,serverTre=null;\nconst interpP=new Map(),interpE=new Map();\n\n// Локальний прогноз руху власного гравця\nconst P={x:-24,y:0,z:0,vy:0,yaw:Math.PI,hp:220,walk:0,amp:0,atk:0,ground:true,ship:false,sx:-12,sz:-80,syaw:Math.PI,sp:0};\nlet T=0,camYaw=0,camPitch=.46,camDist=SET.camDist,atkHeld=false,ctxTxt='',shakeT=0,shakeMag=0;\nlet parts=[],floats=[],localBolts=[],localBeams=[],localShocks=[],dropIn=null;\nlet mapDirty=true,meshDirty=true,islandMeshes=[],colSets=new Map(),grid=new Map(),CS=null;\n\nconst WDATA=()=>WORLDS[worldId]||WORLDS[1];\nconst fmt=n=>{n=Math.floor(n||0);return n>=1e9?(n/1e9).toFixed(2)+'B':n>=1e6?(n/1e6).toFixed(2)+'M':n>=1e4?(n/1e3).toFixed(1)+'K':String(n)};\nconst esc=s=>String(s).replace(/[&<>\"']/g,c=>'&#'+c.charCodeAt(0)+';');\nconst setT=(el,v)=>{if(el._v!==v){el._v=v;el.textContent=v}};\nconst setH=(el,v)=>{if(el._v!==v){el._v=v;el.innerHTML=v}};\nconst setD=(el,v)=>{if(el._d!==v){el._d=v;el.style.display=v}};\n\ntry{myName=localStorage.getItem('el_name')||myName;myCode=localStorage.getItem('el_code')||'';myRole=localStorage.getItem('el_role')||'fire'}catch(e){}\n$('nick').value=myName;$('code').value=myCode;\nfunction selectLobbyRole(r){\n  myRole=r==='thunder'?'thunder':'fire';\n  try{localStorage.setItem('el_role',myRole)}catch(e){}\n  document.querySelectorAll('.role-card').forEach(el=>el.classList.toggle('on',el.dataset.role===myRole));\n}\nselectLobbyRole(myRole);\ndocument.querySelectorAll('.role-card').forEach(el=>el.onclick=()=>selectLobbyRole(el.dataset.role));\n$('rnd').onclick=()=>{$('code').value=String(1000+Math.random()*9000|0)};\n\n/* ---------- колайдери ---------- */\nfunction solid(x,z,w,d,top){if(CS)CS.push({x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2,top})}\nfunction block(B,x,z,w,h,d,col,y=0,mt=4){B.box(x,y+h/2,z,w,h,d,col,mt);solid(x,z,w,d,y+h)}\nconst CELL=24,NOCOL=[],gk=(i,j)=>(i+512)*1024+(j+512);\nfunction gridRebuild(){\n  grid.clear();\n  for(const list of colSets.values())for(const c of list){\n    const a=Math.floor((c.x0-.6)/CELL),b=Math.floor((c.x1+.6)/CELL),e=Math.floor((c.z0-.6)/CELL),f=Math.floor((c.z1+.6)/CELL);\n    for(let i=a;i<=b;i++)for(let j=e;j<=f;j++){const k=gk(i,j);let l=grid.get(k);if(!l)grid.set(k,l=[]);l.push(c)}\n  }\n}\nconst colAt=(x,z)=>grid.get(gk(Math.floor(x/CELL),Math.floor(z/CELL)))||NOCOL;\n\n/* ---------- побудова 3D-світу (Світ I & Світ II) ---------- */\nconst rng=s=>()=>(s=s*16807%2147483647)/2147483647;\n\nfunction palm(B,x,z,h,R,isJade){\n  B.push();B.t(x,0,z);B.ry(R()*6.283);\n  if(isJade){\n    // Бамбукове дерево\n    for(let s=0;s<6;s++){B.cyl(0,s*h/6+h/12,0,.55,.8*h/6+0.3,s%2?'#44a846':'#62c95d',7,0);B.cyl(0,(s+1)*h/6,0,.64,.2,'#d4e89c',7,0)}\n    for(let l=0;l<5;l++){B.push();B.t(0,h,0);B.ry(l*1.25);B.rz(-.4);B.box(1.9,0,0,3.8,.22,1.1,'#39bd68');B.pop()}\n  }else{\n    let px=0;for(let s=0;s<5;s++){B.box(px,h/10+s*h/5,0,1.0,h/5+.22,1.0,s%2?'#8c5829':'#754820');px+=s*.14}\n    for(let l=0;l<6;l++){B.push();B.t(px,h,0);B.ry(l*1.047);B.rz(-.35);B.box(2.7,0,0,5.4,.28,1.65,l%2?'#2d9e32':'#45c440');B.pop()}\n    B.box(px,h-.7,.6,.95,.95,.95,'#5b3716');\n  }\n  B.pop();solid(x,z,1.3,1.3,h);\n}\n\nfunction house(B,x,z,w,h,d,wall,roof,isPagoda=false){\n  block(B,x,z,w,h,d,wall,0,4);\n  if(isPagoda){\n    B.box(x,h+.7,z,w+4.2,.9,d+4.2,roof,4);\n    B.box(x,h+3.2,z,w*.72,4.2,d*.72,wall,4);\n    B.box(x,h+5.5,z,w*.72+3.6,.9,d*.72+3.6,roof,4);\n    B.cyl(x,h+7.5,z,1.2,3,'#ffd24c',8,2,0);\n  }else{\n    for(let k=0;k<5;k++)B.box(x,h+.5+k,z,w+2.2-k*w/5,1,d+1.8,roof);\n  }\n  B.box(x,2.2,z+d/2+.12,2.6,4.4,.35,'#4a2b12');\n  B.box(x-w/2+2.3,h*.6,z+d/2+.12,2,2,.3,'#ffe58a',2);\n  B.box(x+w/2-2.3,h*.6,z+d/2+.12,2,2,.3,'#ffe58a',2);\n}\n\nfunction drawDropper(B,d,isW2){\n  const x=d.x, z=d.z, isFire=d.el==='fire';\n  const baseCol=isFire?(isW2?'#4f201b':'#3e363a'):(isW2?'#1c3f3d':'#2e3c54');\n  const glow=isFire?'#ff7a22':'#3bb8ff';\n  block(B,x,z,4.2,5.6,4.2,baseCol,0,4);\n  B.box(x,5.9,z+(z>26?-2.4:2.4),2.4,.9,5.4,'#383e47',4);\n  if(d.cannon){\n    // Вогняна або Громова гармата-дропер\n    B.box(x,6.6,z,3.6,1.6,3.6,isFire?'#6e2c18':'#1d3d5e',4);\n    B.push();B.t(x,7.6,z);B.rx(z>26?-1.25:1.25);\n    B.cyl(0,2.2,0,1.15,5.2,isFire?'#2f2426':'#202a3b',14,4);\n    B.cyl(0,4.7,0,1.4,.7,glow,14,2);\n    B.pop();\n  }else if(isFire){\n    // Лавова піч / Драконяча кузня\n    B.cyl(x,7.8,z-0.8,2.1,4.2,d.col,12,4,1.6);\n    B.cyl(x,10.2,z-0.8,1.5,1.2,'#ffd24c',10,2,0.5);\n    B.box(x,3.5,z-2.18,2.2,2.2,.25,'#ff6a1a',2);\n  }else{\n    // Котушка Тесли / Нефритовий дзвін\n    B.cyl(x,7.5,z-0.8,1.4,4.4,'#2b384d',12,4);\n    for(const y of [6.5,7.8,9.1])B.cyl(x,y,z-0.8,2.1,.45,glow,14,2);\n    B.cyl(x,10.4,z-0.8,1.2,1.6,'#e8f8ff',12,2,0.2);\n  }\n}\n\nfunction drawArch(B,u,isFire){\n  const Z=u.z||26;\n  block(B,u.x,Z+3.2,1.6,6.4,1.4,isFire?'#4b2e26':'#263b4f',0,4);\n  block(B,u.x,Z-3.2,1.6,6.4,1.4,isFire?'#4b2e26':'#263b4f',0,4);\n  B.box(u.x,6.6,Z,2.0,1.4,8.0,'#373e48',4);\n  B.box(u.x,5.7,Z,1.2,.45,5.2,u.col,2);\n  B.box(u.x,7.8,Z,1.2,1.2,1.2,u.col,2);\n}\n\nfunction drawBelt(B,startX,endX,z,col,chestX,chestZ,accent){\n  const len=Math.abs(endX-startX)+6;\n  const mid=(startX+endX)/2;\n  block(B,mid,z,len,1.3,5.2,'#262b33',0,4);\n  // Анімована поверхня конвеєру (mt=5)\n  B.box(mid,1.36,z,len-0.8,.12,4.1,accent,5);\n  for(const s of [-2.4,2.4])B.box(mid,1.6,z+s,len,.45,.35,col,2);\n  // Скриня-накопичувач\n  block(B,chestX,z,7.2,5.4,6.6,col,0,4);\n  B.box(chestX,5.9,z,7.8,1.1,7.2,'#30231b',4);\n  B.box(chestX,3.6,z-3.35,2.2,2.2,.3,'#ffe46b',2);\n}\n\nfunction buildHomeMesh(B,I){\n  const W=WDATA(), isW2=worldId===2, p=W.prefix;\n  // Основа острова + дві стихійні зони (західна — Вогонь, східна — Грім)\n  B.cyl(0,-3.5,0,I.r,6.4,I.sand,56,0);\n  B.cyl(0,-2.8,0,I.r-6,5.8,I.col,56,1);\n  // Вогняне крило (ліворуч / захід)\n  B.box(-34,0.08,16,44,0.22,42,isW2?'#4f201b':'#423333',1);\n  B.box(-34,0.12,35,42,0.26,2.5,'#ff6a1a',2);\n  // Громове крило (праворуч / схід)\n  B.box(34,0.08,16,44,0.22,42,isW2?'#163d3b':'#26344a',1);\n  B.box(34,0.12,35,42,0.26,2.5,'#3bb8ff',2);\n  // Центральний міст-доріжка\n  B.box(0,0.1,-8,14,0.24,78,isW2?'#b5dfd2':'#6c7685',4);\n  for(let z=-42;z<32;z+=12){\n    B.box(-7.5,0.25,z,1.2,0.5,1.2,'#ff6a1a',2);\n    B.box(7.5,0.25,z,1.2,0.5,1.2,'#3bb8ff',2);\n  }\n  // Декор берега\n  const R=rng(worldId*97+7);\n  for(const a of [.25,.65,1.08,2.06,2.52,2.92,3.62,5.15,5.68,6.0]){\n    palm(B,Math.cos(a)*(I.r-4),Math.sin(a)*(I.r-4),9.5+R()*4,R,isW2);\n  }\n  // Маячки периметру: вогонь зліва, грім справа\n  for(let q=0;q<44;q++){\n    const a=q/44*6.283;\n    const x=Math.cos(a)*(I.r-2.8), z=Math.sin(a)*(I.r-2.8);\n    if(Math.abs(x)<10&&z<-55)continue;\n    B.box(x,0.1,z,1.4,.55,1.4,x<0?'#ff6a1a':'#3bb8ff',2);\n  }\n\n  // Куплені предмети\n  for(const it of W.items){\n    if(it.isl!==undefined || !OWNED.has(it.id))continue;\n    if(dropIn&&dropIn.id===it.id)continue;\n    drawHomeItem(B,it,isW2);\n  }\n}\n\nfunction drawHomeItem(B,it,isW2){\n  if(it.kind==='belt_f'){\n    drawBelt(B,-50,-11,26,'#7d2e18',-6.5,26,'#ff6a1a');\n    drawDropper(B,it.d,isW2);\n  }else if(it.kind==='belt_t'){\n    drawBelt(B,50,11,26,'#1a436e',6.5,26,'#3bb8ff');\n    drawDropper(B,it.d,isW2);\n  }else if(it.kind==='dropper'){\n    drawDropper(B,it.d,isW2);\n  }else if(it.kind==='arch'){\n    drawArch(B,it.u,it.side==='fire');\n  }else if(it.kind==='auto_f'||it.kind==='auto_t'){\n    const x=it.side==='fire'?-11:11, col=it.side==='fire'?'#ff6a1a':'#3bb8ff';\n    block(B,x,10,3.2,4.2,3.2,'#cbd5e1',0,4);\n    B.box(x,7.6,10,.55,6.5,.55,'#374151',4);\n    B.box(x,11.2,10,2.2,2.2,2.2,col,2);\n  }else if(it.kind==='synergy'){\n    block(B,0,18,12,2.2,10,'#26303d',0,4);\n    B.cyl(0,7,18,1.2,12,'#cbd5e1',12,4);\n    B.cyl(0,11,18,4.6,0.9,'#ff6a1a',18,2);\n    B.cyl(0,13.5,18,4.6,0.9,'#3bb8ff',18,2);\n    B.cyl(0,15.5,18,2.2,3.2,'#ffe46b',12,2,0.4);\n  }else if(it.kind==='walls'){\n    for(let a=0;a<6.283;a+=.08){\n      if(Math.abs(a-4.712)<.24)continue;\n      const x=Math.cos(a)*61.5,z=Math.sin(a)*61.5,h=4.0+((a*40|0)%3)*.5;\n      B.cyl(x,h/2,z,.85,h,isW2?'#2c6e5e':(x<0?'#6b3c2c':'#3b4f6e'),6,4);\n      B.cyl(x,h+.7,z,.85,1.4,isW2?'#38f5b0':(x<0?'#ff7a22':'#3bb8ff'),6,2,0);\n      solid(x,z,2.3,2.3,h+2);\n    }\n  }else if(it.kind==='sword'){\n    block(B,-16,-6,8,1.2,3.5,'#4b5563',0,4);\n    B.box(-19.5,3.2,-6,.6,6.4,.6,'#4b2e19');B.box(-12.5,3.2,-6,.6,6.4,.6,'#4b2e19');B.box(-16,6.2,-6,7.6,.6,.6,'#4b2e19');\n    B.box(-17.8,3.6,-6,.35,3.8,.18,'#ff6a1a',2);B.box(-16,3.8,-6,.38,4.2,.18,'#ffe46b',2);B.box(-14.2,3.6,-6,.35,3.8,.18,'#3bb8ff',2);\n  }else if(it.kind==='tavern'){\n    house(B,-40,-10,16,8,12,isW2?'#d6e8d5':'#d9a45b',isW2?'#b8292f':'#a3261d',isW2);\n  }else if(it.kind==='ship'){\n    B.box(0,-.15,-74,16,.8,28,isW2?'#8c6c46':'#a9743d',4);\n    for(let z=-62;z>-88;z-=6)for(const x of[-7.8,0,7.8])B.cyl(x,-1.2,z,.55,5,'#5e381a',8);\n  }else if(it.kind==='shrine_f'){\n    block(B,-24,-28,6,2.2,6,'#3d2420',0,4);\n    B.cyl(-24,3.8,-28,2.2,2.8,'#1f1716',12,4);\n    B.cyl(-24,7.4,-28,1.9,4.8,'#ff6a1a',8,2,0);B.cyl(-24,6.4,-28,1.1,3.5,'#ffe14a',7,2,0);\n  }else if(it.kind==='shrine_t'){\n    block(B,24,-28,6,2.2,6,'#202b40',0,4);\n    B.cyl(24,4.2,-28,1.8,4.2,'#263b5c',12,4);\n    B.cyl(24,8.2,-28,1.6,4.2,'#3bb8ff',8,2,0);B.box(24,11.6,-28,1.2,2.8,1.2,'#e0f8ff',2);\n  }else if(it.kind==='tower'){\n    for(let k=0;k<6;k++)B.cyl(42,2.5+k*5,-12,4.8-k*.38,5,isW2?(k%2?'#196e5a':'#e8f5ee'):(k%2?'#d6352b':'#f7f3ea'),14,4,4.42-k*.38);\n    solid(42,-12,8.5,8.5,32);\n    B.cyl(42,33,-12,3.6,4.2,isW2?'#38f5b0':'#fff27a',10,2);B.cyl(42,37,-12,4.6,4.4,isW2?'#b8292f':'#1f3a6d',10,0,0);\n  }else if(it.kind==='statue'){\n    block(B,0,-20,12,3.2,12,'#cbd5e1',0,4);\n    B.push();B.t(0,3.2,-20);B.s(2.1);\n    drawBody(B,{skin:'#ffcf24',shirt:'#ff6a1a',pants:'#9a3412',band:'#ffe46b',sword:'#ffd24c'},0,0,-2.4,0);\n    B.pop();\n    B.push();B.t(4.2,3.2,-20);B.s(1.65);\n    drawBody(B,{skin:'#e0f4ff',shirt:'#3bb8ff',pants:'#1e3a8a',band:'#b78cff',sword:'#6df0ff'},0,0,-2.4,0);\n    B.pop();\n  }else if(it.kind==='fort'){\n    for(const [x,z,c] of[[-38,-36,'#ff6a1a'],[38,-36,'#3bb8ff'],[-44,2,'#ff6a1a'],[44,2,'#3bb8ff']]){\n      B.cyl(x,7.5,z,4.6,15,isW2?'#1e4d46':'#8d98a8',12,4);solid(x,z,8,8,15);\n      B.cyl(x,15.8,z,5.6,1.8,isW2?'#12302b':'#5e6978',12,4);\n      B.cyl(x,20.5,z,5.8,7.8,isW2?'#b8292f':c,12,0,0);\n      B.box(x,26,z,.35,5.5,.35,'#3a2a18');B.box(x+2,27.5,z,3.8,2.2,.25,c,2);\n    }\n  }\n}\n\nfunction buildNeutralMesh(B,I){\n  const isW2=worldId===2, R=rng(200+worldId*100+I.idx*37);\n  B.cyl(I.x,-3.5,I.z,I.r,6.4,I.sand,48);\n  B.cyl(I.x,-2.8,I.z,I.r-6,5.8,I.col,48,1);\n  const ring=(n,rad,fn)=>{for(let q=0;q<n;q++){const a=2.7+q/n*4.1,d=I.r-rad-R()*5;fn(I.x+Math.cos(a)*d,I.z+Math.sin(a)*d,q)}};\n\n  // Унікальні пам'ятки для кожного острова обох світів!\n  if(I.theme==='bandit'){\n    for(const [dx,dz] of[[-20,-18],[18,-20],[-24,14]])house(B,I.x+dx,I.z+dz,11,6,9,'#b98a55','#4d5b2a');\n    for(const [dx,dz] of[[6,2],[16,14],[-10,10]])block(B,I.x+dx,I.z+dz,3.2,3.2,3.2,'#a9743d');\n  }else if(I.theme==='crab'){\n    ring(12,9,(x,z)=>{const h=8+R()*13;B.push();B.t(x,0,z);B.ry(R()*3);B.box(0,h/2,0,8,h,7,'#6e5f56',4);B.box(1,h+1.5,0,5,3,5,'#8a786c',4);B.pop();solid(x,z,7,7,h)});\n    block(B,I.x,I.z-32,16,3,10,'#4b3d52',0,4);\n    B.box(I.x,8,I.z-35,10,11,2.6,'#a32028',4);\n    for(let q=0;q<6;q++)B.box(I.x-10+q*4,.9,I.z-24+(q%2)*2,2.4,1.8,2,'#ffd24c',2);\n  }else if(I.theme==='coco'){\n    for(let q=0;q<14;q++){const a=2.75+R()*3.95;palm(B,I.x+Math.cos(a)*(I.r-6-R()*10),I.z+Math.sin(a)*(I.r-6-R()*10),10+R()*4,R,false)}\n    house(B,I.x+24,I.z-26,12,6.5,9,'#e0b070','#d9531e');house(B,I.x-18,I.z-32,12,6.5,9,'#e0b070','#1b9aaa');\n  }else if(I.theme==='ice'){\n    ring(15,8,(x,z,q)=>{\n      if(q%2){const h=9+R()*9;B.cyl(x,h/2,z,2.4,h,'#8fdcff',5,2,0);solid(x,z,2.6,2.6,h)}\n      else{B.cyl(x,1.5,z,.7,3,'#6b4220',6);for(let j=0;j<3;j++)B.cyl(x,4+j*2.4,z,3.8-j*.9,3.6,j===2?'#fff':'#2b7a5e',8,0,0);solid(x,z,1.5,1.5,9)}\n    });\n  }else if(I.theme==='volcano'){\n    B.cyl(I.x,14,I.z-42,19,28,'#423537',16,4,6);B.cyl(I.x,28.4,I.z-42,5.8,1.2,'#ff6a10',16,2);\n    for(let q=0;q<14;q++)B.box(I.x+(R()-.5)*80,.1,I.z-22+R()*34,3+R()*7,.2,.9,'#ff5f1a',2);\n    ring(10,8,(x,z)=>{const h=6+R()*7;B.box(x,h/2,z,2.8,h,2.8,'#2c2224',4);solid(x,z,2.8,2.8,h)});\n  }else if(I.theme==='temple'){\n    ring(8,10,(x,z)=>{block(B,x,z,4,14,4,'#60706c',0,4);B.box(x,14.5,z,5.2,1.6,5.2,'#829691',4);B.box(x,8,z+2.2,1.4,4,.3,'#4ff3ff',2)});\n    for(const s of[-1,1])block(B,I.x+s*14,I.z-32,4.5,20,4.5,'#4c5c58',0,4);\n    B.box(I.x,21,I.z-32,34,3.5,5.5,'#4c5c58',4);B.box(I.x,21,I.z-29,8,2,.5,'#4ff3ff',2);\n  }else if(I.theme==='ruin'){\n    for(let k=0;k<5;k++)B.cyl(I.x,2.5+k*4.8,I.z-32,5-k*.4,4.8,k%2?'#4f6e6e':'#dce8e6',12,4,4.6-k*.4);\n    B.cyl(I.x,26,I.z-32,3.4,3.6,'#35d0ff',10,2);\n    for(let q=0;q<12;q++){const a=q/12*6.283;B.box(I.x+Math.cos(a)*28,.4,I.z+Math.sin(a)*28,4,.8,4,'#617c7a',4)}\n  }else if(I.theme==='storm'){\n    ring(10,10,(x,z)=>{block(B,x,z,3.2,16,3.2,'#2d2a4d',0,4);B.cyl(x,18,z,1.8,4,'#ffe954',6,2,0)});\n    B.cyl(I.x,14,I.z-34,5,24,'#1c1836',8,4);B.box(I.x,28,I.z-34,4,4,4,'#48c8ff',2);\n  }else if(I.theme==='abyss'){\n    ring(14,9,(x,z,q)=>{const h=8+R()*11;B.cyl(x,h/2,z,2,h,q%2?'#f05cff':'#4ff3ff',5,2,0);solid(x,z,2.4,2.4,h)});\n    for(const s of[-1,1])block(B,I.x+s*18,I.z-42,5,24,5,'#24193d',0,4);\n    B.box(I.x,25,I.z-42,44,4,6,'#24193d',4);B.box(I.x,25,I.z-38.8,8,2.6,.5,'#f05cff',2);\n  }\n  // Світ II — Нефритовий Архіпелаг\n  else if(I.theme==='lotus'){\n    for(let q=0;q<10;q++){const a=R()*6.283,d=16+R()*24;B.cyl(I.x+Math.cos(a)*d,.15,I.z+Math.sin(a)*d,2.8,.3,'#2ea86a',10);B.cyl(I.x+Math.cos(a)*d,.9,I.z+Math.sin(a)*d,1.2,1.2,'#ff8ad4',6,2,0)}\n    house(B,I.x,I.z-26,14,7,10,'#e8f5ee','#d93b52',true);\n  }else if(I.theme==='tiger'){\n    ring(10,10,(x,z)=>{const h=8+R()*10;B.cyl(x,h/2,z,3,h,'#185c4a',6,4,1);B.box(x,h+1,z,1.8,2,1.8,'#38f5b0',2);solid(x,z,3,3,h)});\n    for(const s of[-1,1])block(B,I.x+s*14,I.z-34,4,18,4,'#b8292f',0,4);\n    B.box(I.x,19,I.z-34,36,2.8,4,'#b8292f',4);B.box(I.x,21,I.z-34,32,1.2,2,'#ffd24c',2);\n  }else if(I.theme==='lagoon'){\n    ring(12,10,(x,z,q)=>{B.cyl(x,5+q%3*3,z,2.4,10+q%3*6,q%2?'#6cf8ff':'#38f5b0',6,2,0.5);solid(x,z,2.6,2.6,12)});\n    house(B,I.x-22,I.z-28,12,6,10,'#d4f8f2','#1d9e94',true);\n  }else if(I.theme==='bells'){\n    for(const [dx,dz] of[[-22,-22],[22,-22],[0,-36]]){\n      block(B,I.x+dx,I.z+dz,10,2,8,'#6e5633',0,4);\n      B.cyl(I.x+dx,6,I.z+dz,3.2,6,'#d4a238',10,4,1.6);\n      B.box(I.x+dx,10,I.z+dz,1.4,1.8,1.4,'#ffe46b',2);\n    }\n  }else if(I.theme==='bamboo'){\n    for(let q=0;q<18;q++){const a=2.6+R()*4.2,d=I.r-6-R()*16;palm(B,I.x+Math.cos(a)*d,I.z+Math.sin(a)*d,12+R()*8,R,true)}\n    house(B,I.x,I.z-30,14,7,10,'#e8f5df','#2f9e32',true);\n  }else if(I.theme==='pagoda'){\n    house(B,I.x,I.z-36,16,9,14,'#2d2230','#ff6a1a',true);\n    ring(8,10,(x,z)=>{B.cyl(x,4,z,1.8,8,'#261b29',8,4);B.cyl(x,9,z,1.5,2.8,'#ff6a1a',6,2,0)});\n  }else if(I.theme==='turtle'){\n    B.cyl(I.x,4,I.z-32,12,8,'#3d549c',12,4,6);\n    B.cyl(I.x,12,I.z-32,4.5,6,'#ffe169',12,2);\n    ring(10,9,(x,z)=>{block(B,x,z,3,10,3,'#24356b',0,4);B.box(x,11,z,1.8,2,1.8,'#ffe169',2)});\n  }else if(I.theme==='dragon'){\n    for(const s of[-1,1]){block(B,I.x+s*20,I.z-42,5.5,26,5.5,'#143d39',0,4);B.cyl(I.x+s*20,28,I.z-42,3,4,'#ffe169',8,2,0)}\n    B.box(I.x,26,I.z-42,46,4,6,'#b8292f',4);B.box(I.x,28,I.z-42,10,3,3,'#ff52d9',2);\n    ring(12,9,(x,z,q)=>{const h=9+R()*9;B.cyl(x,h/2,z,2,h,q%2?'#38f5b0':'#ff52d9',6,2,0);solid(x,z,2.4,2.4,h)});\n  }\n\n  // Прапор захоплення\n  if(I.cap){\n    const mine=CAP.has(I.idx);\n    B.cyl(I.x,.16,I.z-8,4.6,.32,'#9aa3ad',18,4);\n    block(B,I.x,I.z-8,.9,20,.9,'#4a2b12');\n    B.box(I.x+4,16.5,I.z-8,7,4.5,.3,mine?'#35d066':'#1b1b20',0);\n    B.box(I.x+4,16.5,I.z-8,mine?7.1:2.6,mine?1.4:2.6,.4,mine?'#ffe066':I.accent,2);\n  }\n\n  // Острівні фабрики\n  const W=WDATA();\n  for(const it of W.items){\n    if(it.isl!==I.idx||!OWNED.has(it.id))continue;\n    if(dropIn&&dropIn.id===it.id)continue;\n    if(it.kind==='isl_belt'){\n      drawBelt(B,it.ix-20,it.ix+21,it.iz+27,I.accent,it.ix+25,it.iz+27,I.accent);\n      drawDropper(B,it.dr[0],isW2);\n    }else if(it.kind==='isl_drop'){\n      drawDropper(B,it.d,isW2);\n    }else if(it.kind==='isl_arch'){\n      drawArch(B,it.u,true);\n    }else if(it.kind==='isl_auto'){\n      block(B,it.ix+20,it.iz+10,3.2,4.2,3.2,'#cbd5e1',0,4);\n      B.box(it.ix+20,7.6,it.iz+10,.5,6,.5,'#374151',4);\n      B.box(it.ix+20,11.2,it.iz+10,2,2,2,'#35d066',2);\n    }\n  }\n}\n\nfunction buildClouds(){\n  const B=SB,R=rng(999+worldId*41);B.reset();\n  const c1=worldId===2?'#e8fff5':'#ffffff', c2=worldId===2?'#c7f2e3':'#e8f4ff';\n  for(let k=0;k<44;k++){\n    const x=(R()-.4)*1600,z=(R()-.7)*1250,y=82+R()*48,w=26+R()*46;\n    B.box(x,y,z,w,6.5,w*.55,c1,3);\n    B.box(x+w*.18,y+5.2,z,w*.58,6,w*.38,c2,3);\n  }\n  cloudM.set(B,0,0,1e9);\n}\n\nconst islUniformData=new Float32Array(40);\nfunction rebuildWorld(){\n  const W=WDATA();\n  islandMeshes=[];colSets.clear();\n  for(let i=0;i<W.islands.length;i++){\n    const I=W.islands[i];\n    const m=new Mesh();\n    SB.reset();CS=[];colSets.set('i'+i,CS);\n    if(i===0)buildHomeMesh(SB,I);\n    else buildNeutralMesh(SB,I);\n    m.set(SB,I.x,I.z,I.r+44);\n    islandMeshes.push(m);\n    if(i<10){islUniformData[i*4]=I.x;islUniformData[i*4+1]=I.z;islUniformData[i*4+2]=I.r;islUniformData[i*4+3]=0}\n  }\n  for(let i=W.islands.length;i<10;i++)islUniformData[i*4+2]=0;\n  buildClouds();\n  gridRebuild();\n  meshDirty=false;\n  mapDirty=true;\n  setT($('worldMeta'),`${W.name}${rebirth>0?' · x'+Math.pow(2.2,rebirth).toFixed(1):''}`);\n}\n\n/* ---------- моделі персонажів, повних стихійних обладунків, мечів і босів ---------- */\nfunction drawBody(B,L,walk,amp,arm,breath=0){\n  const sw=Math.sin(walk)*amp;\n  const by=Math.sin(breath)*0.08;\n  const ar=L.armorTier||0, isFireAr=L.armorRole==='fire', aCol=L.armor||'#6b7280', aTrim=L.armorTrim||(isFireAr?'#ff6a1a':'#48c8ff'), aBase=L.armorBase||(isFireAr?'#2b1414':'#13223b');\n\n  // Ноги + поножі + броньовані чоботи\n  for(const s of[-1,1]){\n    B.push();B.t(s*.5,2,0);B.rx(sw*s);\n    B.box(0,-.8,0,.95,1.6,1,ar>0?aBase:L.pants,4);\n    if(ar>0){\n      // Поножі та наколінники\n      B.box(0,-.75,.06,1.06,1.45,1.1,aBase,4);\n      B.box(0,-.25,.58,.68,.55,.22,aCol,2);\n      B.box(0,-1.05,.55,.88,.16,.2,aTrim,2);\n      B.box(0,-1.78,.14,1.14,.48,1.42,aCol,4);\n      B.box(0,-1.6,.82,.72,.22,.22,aTrim,2);\n    }else{\n      B.box(0,-1.8,.12,1,.4,1.25,'#231710',4);\n    }\n    B.pop();\n  }\n\n  // Торс + дихання\n  B.box(0,3+by,0,2.05,2.0,1.05,ar>0?aBase:L.shirt,4);\n  B.box(0,2.12+by,0,2.1,.34,1.1,ar>0?aBase:'#4a2f16',4);\n  B.box(0,2.12+by,.58,.52,.42,.12,ar>0?aTrim:'#f2c11d',2);\n\n  // Повні стихійні доспехи (нагрудник, горжет, набедренні щитки, наплічники, крила/пілони)\n  if(ar>0){\n    // Скульптурний нагрудник і комір\n    B.box(0,3.15+by,0,2.34,1.65,1.34,aCol,4);\n    B.box(0,3.88+by,0,2.1,.34,1.38,aTrim,2);\n    // Стихійне ядро на грудях\n    if(isFireAr){\n      B.push();B.t(0,3.25+by,.72);B.rz(.785);\n      B.box(0,0,0,.62,.62,.2,aTrim,2);\n      B.box(0,0,.08,.36,.36,.16,'#ffe45c',2);\n      B.pop();\n      // Спинні ребра-плавники полум'я (Тір 2+)\n      if(ar>=2){\n        for(const s of[-1,1]){\n          B.push();B.t(s*1.1,3.9+by,-.78);B.rz(s*-.42);B.rx(-.25);\n          B.box(0,1.1,0,.38,2.2,.24,aTrim,2);\n          B.box(s*.22,1.6,0,.22,1.4,.18,'#ffe45c',2);\n          B.pop();\n        }\n      }\n    }else{\n      B.box(0,3.25+by,.72,.68,.68,.2,aTrim,2);\n      B.box(0,3.25+by,.8,.36,.36,.18,'#ffffff',2);\n      // Парні штормові пілони за спиною (Тір 2+)\n      if(ar>=2){\n        for(const s of[-1,1]){\n          B.push();B.t(s*1.22,4.3+by+Math.sin(breath*2+s)*.2,-.85);\n          B.box(0,0,0,.32,1.5,.32,aBase,4);\n          B.box(0,.85,0,.44,.44,.44,aTrim,2);\n          B.box(0,-.85,0,.4,.4,.4,'#b78cff',2);\n          B.pop();\n        }\n      }\n    }\n    // Набедрені пластини (тассети)\n    for(const s of[-1,1]){\n      B.push();B.t(s*.88,2.08+by,.12);B.rz(s*.22);\n      B.box(0,-.38,0,.85,.88,1.18,aCol,4);\n      B.box(0,-.75,.04,.88,.14,1.22,aTrim,2);\n      B.pop();\n    }\n    // Бокові щитки пояса\n    B.box(0,2.02+by,.58,.66,.95,.22,aCol,4);\n    B.box(0,1.55+by,.6,.52,.16,.24,aTrim,2);\n  }\n\n  // Плащ (оновлений для обладунків)\n  if(L.cape){\n    B.push();B.t(0,3.85+by,-.58);B.rx(0.18+Math.sin(walk)*amp*0.35);\n    B.box(0,-1.45,0,ar>0?2.3:2.1,ar>0?3.2:2.9,.22,L.cape,ar>=2?2:0);B.pop();\n  }\n\n  // Руки + багатошарові наплічники + броньовані рукавиці\n  for(const s of[-1,1]){\n    B.push();B.t(s*1.48,3.8+by,0);B.rx(s<0?arm:-sw);\n    B.box(0,-.35,0,.94,.95,1.02,ar>0?aBase:L.shirt,4);\n    if(ar>0){\n      // Наплічник\n      B.box(s*.18,.28,0,1.42,.72,1.42,aCol,4);\n      B.box(s*.45,.56,0,1.05,.24,1.22,aTrim,2);\n      if(isFireAr){\n        // Вогняні шипи на наплічнику\n        B.push();B.t(s*.65,.78,0);B.rz(s*-.42);\n        B.box(0,.35,0,.28,.75,.55,aTrim,2);\n        if(ar>=2)B.box(0,.78,0,.18,.48,.32,'#ffe45c',2);\n        B.pop();\n      }else{\n        // Громові котушки-шипи на наплічнику\n        B.box(s*.55,.88,-.25,.24,.65,.24,aCol,4);\n        B.box(s*.55,1.22,-.25,.34,.22,.34,aTrim,2);\n        if(ar>=2){B.box(s*.55,.88,.28,.24,.65,.24,aCol,4);B.box(s*.55,1.22,.28,.34,.22,.34,'#b78cff',2)}\n      }\n      // Наручі та рукавиці\n      B.box(0,-1.35,0,1.06,1.12,1.08,aCol,4);\n      B.box(0,-1.72,.08,1.12,.38,1.14,aBase,4);\n      B.box(0,-1.8,.58,.72,.24,.18,aTrim,2);\n    }else if(L.claw){\n      B.box(0,-1.35,0,.88,1.1,.92,L.skin,4);\n      B.box(-.45,-2.5,0,.72,1.65,1.1,'#ff3b26',2);B.box(.5,-2.35,0,.55,1.25,1,'#ff3b26',2);\n    }else B.box(0,-1.35,0,.88,1.1,.95,L.skin);\n    if(s<0&&L.gun){B.box(0,-2,.9,.42,.5,1.9,'#2b2b33',4);B.box(0,-1.95,2.2,.26,.26,.9,'#8a939e',4)}\n    if(s<0&&L.bomb){B.box(0,-2.5,.4,1.35,1.35,1.35,'#1c1c22',4);B.box(0,-1.65,.4,.26,.55,.26,'#ff9f1a',2)}\n    if(s<0&&L.club){B.box(0,-2,1.9,.5,.5,3.4,'#6b4220',4);B.box(0,-2,3.7,1.4,1.4,1.8,L.glow?'#4ff3ff':'#4a2b12',L.glow?2:4)}\n    if(s<0&&L.sword){\n      B.box(0,-2,.78,.32,.32,.85,'#40210a');\n      B.box(0,-2,1.28,1.15,.36,.24,'#f2c11d',2);\n      B.box(0,-1.95,3.25,.22,.6,3.9,L.sword,2);\n    }\n    B.pop();\n  }\n\n  // Голова / Повний стихійний шолом\n  if(ar>0){\n    B.box(0,4.72+by,0,1.58,1.5,1.56,aCol,4);\n    // Темне забрало + світна візор-щілина\n    B.box(0,4.78+by,.76,1.24,.46,.16,'#090d14',0);\n    B.box(0,4.78+by,.84,1.08,.18,.1,aTrim,2);\n    // Підборіддя/маска\n    B.box(0,4.35+by,.7,1.38,.44,.22,aBase,4);\n    if(isFireAr){\n      // Гребінь Фенікса + Вогняні роги\n      B.box(0,5.58+by,0,.38,.5,1.72,aTrim,2);\n      B.box(0,5.88+by,-.22,.26,.45,1.1,'#ffe45c',2);\n      for(const s of[-1,1]){\n        B.push();B.t(s*.82,5.38+by,.12);B.rz(s*-.45);B.rx(.25);\n        B.box(0,.52,0,.28,1.05,.32,aTrim,2);\n        if(ar>=2)B.box(s*.12,1.02,0,.2,.58,.24,'#ffe45c',2);\n        B.pop();\n      }\n    }else{\n      // Крилатий штормовий шолом + корона-німб\n      B.box(0,5.58+by,0,1.42,.32,1.48,aBase,4);\n      B.box(0,5.68+by,.65,.42,.62,.2,aTrim,2);\n      for(const s of[-1,1]){\n        B.push();B.t(s*.95,5.15+by,-.12);B.ry(s*.35);B.rz(s*-.3);\n        B.box(0,.42,-.2,.18,.95,.95,aTrim,2);\n        if(ar>=2)B.box(0,.78,-.52,.14,.62,.7,'#b78cff',2);\n        B.pop();\n      }\n      if(ar>=2){\n        B.push();B.t(0,6.12+by,0);B.ry(breath*1.5);\n        for(let i=0;i<4;i++){const a=i*Math.PI/2;B.box(Math.cos(a)*.85,0,Math.sin(a)*.85,.34,.14,.34,'#7ce8ff',2)}\n        B.pop();\n      }\n    }\n  }else{\n    B.box(0,4.68+by,0,1.38,1.32,1.32,L.skin);\n    B.box(-.3,4.9+by,.68,.24,.32,.08,'#141414');\n    if(L.patch){B.box(.3,4.9+by,.7,.44,.44,.1,'#111');B.box(0,5.1+by,0,1.44,.12,1.38,'#111')}\n    else B.box(.3,4.9+by,.68,.24,.32,.08,'#141414');\n    B.box(0,4.35+by,.68,.55,.14,.08,'#7a241b');\n    if(L.beard)B.box(0,3.98+by,.58,1.48,.96,.55,L.beard);\n    if(L.hat){B.box(0,5.58+by,0,2.95,.56,1.65,L.hat,4);B.box(0,6.1+by,0,1.72,.75,1.42,L.hat,4);B.box(0,6.0+by,.76,.62,.62,.12,'#f2c11d',2)}\n    else{B.box(0,5.48+by,0,1.48,.44,1.42,L.band,2);B.box(-.8,5.18+by,-.62,.3,.9,.3,L.band,2)}\n  }\n\n  if(L.tent)for(let k=0;k<6;k++){\n    B.push();B.t((k-2.5)*.62,3.4+by,-.52);\n    for(let j=0;j<5;j++){\n      B.rx(.42-j*.1+Math.sin(T*2.5+k+j*.8)*.24);\n      B.ry((k-2.5)*.15+Math.cos(T*1.9+k+j)*.12);\n      const w=.95-j*.13;B.box(0,0,-.55,w,w,1.2,j%2?L.aura||'#d65cff':'#6a2199',j%2?2:0);B.t(0,0,-1.05);\n    }\n    B.pop();\n  }\n}\n\nfunction getHeroLook(role){\n  const isF=role==='fire';\n  let swordCol;\n  if(OWNED.has(WDATA().prefix+'sword')){\n    swordCol=isF?'#ff7a22':'#48c8ff';\n    if(RELICS_ON.has('dragon_crown'))swordCol='#ff52d9';\n    else if(RELICS_ON.has('star_katana'))swordCol='#ffe169';\n    else if(RELICS_ON.has('abyss_blade'))swordCol='#f05cff';\n    else if(RELICS_ON.has('jade_blade'))swordCol='#38f5b0';\n    else if(RELICS_ON.has('tide_sword'))swordCol='#35d0ff';\n    else if(RELICS_ON.has('ice_blade'))swordCol='#6df0ff';\n  }\n  let armorTier=0;\n  if(RELICS_ON.has('obs_armor'))armorTier=3;\n  else if(RELICS_ON.has('jade_armor')||RELICS_ON.has('rune_armor'))armorTier=2;\n  else if(RELICS_ON.has('crab_armor')||RELICS_ON.has('coco_forge')||RELICS_ON.has('pearl_ring'))armorTier=1;\n\n  let armorCol, armorTrim, armorBase;\n  if(armorTier>0){\n    if(isF){\n      // Повна стихійна броня ВОГНЮ (багряно-обсидіанова з лавовим золотом)\n      armorCol=armorTier===3?'#7a1814':armorTier===2?'#9e2318':'#b83a22';\n      armorBase=armorTier>=2?'#221010':'#361915';\n      armorTrim=armorTier===3?'#ffe45c':armorTier===2?'#ff7b1a':'#ff9f2e';\n    }else{\n      // Повна стихійна броня ГРОМУ (кобальтово-титанова з неоновою блискавкою)\n      armorCol=armorTier===3?'#234078':armorTier===2?'#28559e':'#2f6fb5';\n      armorBase=armorTier>=2?'#111c33':'#182947';\n      armorTrim=armorTier===3?'#c78cff':armorTier===2?'#52e0ff':'#7de8ff';\n    }\n  }\n  return {\n    skin:'#f1c27d',\n    shirt:isF?'#d43f1c':'#1a65b8',\n    pants:'#1e293b',\n    band:isF?'#ffd24c':'#78e8ff',\n    cape:isF?(armorTier>=2?'#ff4a1a':'#ff5f1a'):(armorTier>=2?'#3ba8ff':'#48c8ff'),\n    sword:swordCol,\n    armor:armorCol,\n    armorTrim,\n    armorBase,\n    armorTier,\n    armorRole:role\n  };\n}\n\nfunction drawShip(B,t,x,z,yaw,role,rider){\n  const isF=role==='fire', accent=isF?'#ff6a1a':'#3bb8ff';\n  B.push();B.t(x,-0.95+Math.sin(t*1.8)*.32,z);B.ry(yaw);B.rz(Math.sin(t*1.4)*.04);\n  B.box(0,1,0,7.2,3.4,16.5,'#6b3b16',4);B.box(0,1.2,9.6,5.2,3,3.2,'#6b3b16',4);B.box(0,1.6,12,2.6,2.6,2.2,'#6b3b16',4);\n  B.box(0,2.85,0,6.6,.4,16,'#c89254',4);\n  for(const s of[-1,1]){B.box(s*3.55,3.5,0,.55,1.4,16.5,accent,2);for(const zz of[-4,0,4])B.box(s*3.7,1.4,zz,.55,1,1,'#18181f')}\n  B.box(0,4.6,-6.5,7,3.4,4.2,'#8f5222',4);B.box(0,6.45,-6.5,7.5,.4,4.7,accent,2);\n  B.box(0,11.2,1.5,.75,17.5,.75,'#4a2b12');\n  const b=Math.sin(t*2.4)*.32;\n  B.box(0,13.2,2.3+b,11.6,7.8,.35,'#fff7e6');B.box(0,13.2,2.58+b,11.6,1.8,.2,accent,2);\n  B.box(0,18.4,1.6,7.8,4.2,.35,'#fff7e6');\n  B.box(1.8,20.8,1.6,3.4,1.8,.15,accent,2);\n  B.box(0,3.6,13.4,.9,.9,4.2,'#f2c11d',2);\n  if(rider){B.push();B.t(0,3.0,-1.8);B.s(.96);drawBody(B,getHeroLook(role),0,0,0,t*2.5);B.pop()}\n  B.pop();\n}\n\n/* ---------- ефекти та частинки ---------- */\nfunction maxParts(){return Math.max(80,Math.round((SET.preset===1?220:SET.preset===3?750:500)*(SET.partPct/100)))}\nfunction burst(x,y,z,n,cols,sp=13,size=.6){\n  const cap=maxParts(), count=Math.max(1,Math.round(n*(SET.partPct/100)));\n  for(let k=0;k<count&&parts.length<cap;k++){\n    const a=Math.random()*6.283,u=0.25+Math.random()*0.75;\n    parts.push({x,y,z,vx:Math.cos(a)*sp*u,vz:Math.sin(a)*sp*u,vy:4+Math.random()*sp*1.05,life:.45+Math.random()*.65,s:size*(.55+Math.random()*.8),c:cols[k%cols.length]});\n  }\n}\nfunction floatText(x,y,z,txt,col,ov=false){\n  if(!SET.dmgNums && !ov)return;\n  floats.push({x,y,z,txt,col,ov,t:0,id:'f'+(Math.random()*1e9|0)});\n}\nfunction addShake(amount){\n  const k=(SET.shake/100)*(SET.reducedMotion?0:1);\n  if(k>0.01){shakeMag=Math.max(shakeMag,amount*k);shakeT=Math.max(shakeT,.24)}\n}\nlet toastT=0;\nfunction toast(t,col='#fff'){const e=$('toast');e.textContent=t;e.style.color=col;e.style.opacity=1;toastT=2.6}\n\n/* ---------- WebSocket мультиплеєр ---------- */\nconst Net={ws:null,state:0,id:localStorage.getItem('el_cid')||Math.random().toString(36).slice(2,12),room:'',timer:0,want:false,first:null};\ntry{localStorage.setItem('el_cid',Net.id)}catch(e){}\nconst netSend=o=>{const w=Net.ws;if(w&&w.readyState===1)w.send(JSON.stringify(o))};\n\nfunction netOpen(code){\n  netClose();\n  Net.room=code;Net.want=true;\n  return new Promise(res=>{\n    Net.first=res;\n    setTimeout(()=>{if(Net.first===res){Net.first=null;res('timeout')}},4500);\n    netConnect();\n  });\n}\nfunction netConnect(){\n  if(!Net.want)return;\n  const proto=location.protocol==='https:'?'wss://':'ws://';\n  const url=`${proto}${location.host}/ws?id=${encodeURIComponent(Net.id)}&room=${encodeURIComponent(Net.room)}&role=${encodeURIComponent(myRole)}&name=${encodeURIComponent(myName)}`;\n  let ws;\n  try{ws=new WebSocket(url)}catch(e){return netRetry()}\n  Net.ws=ws;\n  ws.onmessage=e=>{try{onNet(JSON.parse(e.data))}catch(_){}};\n  ws.onclose=()=>{if(Net.ws!==ws)return;Net.ws=null;Net.state=0;netRetry()};\n  ws.onerror=()=>{};\n}\nfunction netRetry(){if(!Net.want)return;clearTimeout(Net.timer);Net.timer=setTimeout(netConnect,1500)}\nfunction netClose(){Net.want=false;clearTimeout(Net.timer);if(Net.ws){const w=Net.ws;Net.ws=null;w.onclose=null;try{w.close()}catch(_){}}Net.state=0}\n\nfunction applyMeta(m){\n  if(!m)return;\n  const prevWorld=worldId;\n  meta=m;\n  worldId=m.worldId||1;\n  rebirth=m.rebirth||0;\n  const prevOwned=OWNED.size, prevCap=CAP.size;\n  OWNED=new Set(m.owned||[]);\n  CAP=new Set(m.captured||[]);\n  RELICS_ON=new Set(m.relics||[]);\n  if(prevWorld!==worldId||prevOwned!==OWNED.size||prevCap!==CAP.size){meshDirty=true}\n  updateSkillButtons();\n}\n\nfunction onNet(m){\n  if(m.t==='w'){\n    Net.state=2;\n    myId=m.id;\n    myRole=m.role;\n    applyMeta(m.meta);\n    if(meshDirty)rebuildWorld();\n    const sp=WDATA().homeSpawns[myRole];\n    const sh=WDATA().shipSpawns[myRole];\n    P.x=sp.x;P.z=sp.z;P.y=0;P.ship=false;P.sx=sh.x;P.sz=sh.z;P.syaw=Math.PI;\n    if(Net.first){const f=Net.first;Net.first=null;f('ok')}\n  }else if(m.t==='full'){\n    Net.want=false;\n    if(Net.first){const f=Net.first;Net.first=null;f('full')}\n  }else if(m.t==='toast'){\n    toast(m.txt,m.col||'#fff');\n  }else if(m.t==='u'){\n    wallets=m.w||wallets;\n    chests=m.ch||chests;\n    serverPlayers=m.p||[];\n    serverEnemies=m.e||[];\n    serverDrops=m.d||[];\n    serverShots=m.sh||[];\n    serverBombs=m.bm||[];\n    serverRings=m.rg||[];\n    serverSpikes=m.sp||[];\n    serverBeams=m.bb||[];\n    serverProjs=m.pr||[];\n    serverCap=m.cap||null;\n    serverTre=m.tre||null;\n    if(m.meta)applyMeta(m.meta);\n    if(Array.isArray(m.ev))for(const ev of m.ev)onEvent(ev);\n    // Синхронізація власного HP\n    const me=serverPlayers.find(p=>p[0]===myId);\n    if(me){P.hp=me[7];}\n  }\n}\n\nfunction onEvent(ev){\n  if(ev.to && ev.to!==myId)return;\n  if(ev.k==='toast'){toast(ev.txt,ev.col||'#fff')}\n  else if(ev.k==='no'){toast(ev.txt,'#ff8a80');SFX.no()}\n  else if(ev.k==='buy'){\n    SFX.buy();\n    dropIn={id:ev.id,isl:ev.isl,t:0};\n    burst(ev.x,2,ev.z,32,['#35d066','#ffe066',ev.role==='fire'?'#ff6a1a':'#3bb8ff'],18,.75);\n    addShake(0.35);\n    meshDirty=true;\n  }else if(ev.k==='collect'){\n    SFX.coin();\n    burst(ev.x,1.5,ev.z,18,['#ffe066','#fff3a0'],12,.55);\n    floatText(ev.x,6,ev.z,'+'+fmt(ev.v)+' 💰','#ffe066');\n  }else if(ev.k==='swing'){\n    SFX.swing();\n  }else if(ev.k==='hit'){\n    SFX.hit();\n    floatText(ev.x,ev.y,ev.z,(ev.ov?'⚡🔥 ':'-')+fmt(ev.dmg),ev.ov?'#ffe45c':(ev.role==='fire'?'#ff914d':'#6df0ff'),!!ev.ov);\n    burst(ev.x,ev.y-2,ev.z,ev.ov?18:6,[ev.role==='fire'?'#ff6a1a':'#3bb8ff','#ffffff'],ev.ov?16:9,.45);\n  }else if(ev.k==='overload'){\n    SFX.overload();\n    localShocks.push({x:ev.x,z:ev.z,r:1,maxR:16,t:0,col:'#ffe45c'});\n    burst(ev.x,ev.y,ev.z,45,['#ff6a1a','#3bb8ff','#ffe45c','#ffffff'],24,.8);\n    floatText(ev.x,ev.y+7,ev.z,'ПЕРЕВАНТАЖЕННЯ!','#ffe45c',true);\n    addShake(0.75);\n    $('ovFlash').style.opacity=1;setTimeout(()=>$('ovFlash').style.opacity=0,170);\n  }else if(ev.k==='hurt'){\n    if(ev.role===myRole){\n      SFX.hurt();addShake(0.45);\n      $('hurt').style.opacity=.85;setTimeout(()=>$('hurt').style.opacity=0,180);\n    }\n  }else if(ev.k==='cast'){\n    if(ev.role==='fire')SFX.fire();else SFX.bolt();\n    localShocks.push({x:ev.x,z:ev.z,r:0.5,maxR:8,t:0,col:ev.role==='fire'?'#ff6a1a':'#48c8ff'});\n  }else if(ev.k==='bolt'){\n    localBolts.push({x:ev.x,z:ev.z,t:0.42,col:ev.col||'#ffe954',big:!!ev.big});\n    burst(ev.x,2,ev.z,ev.big?28:14,[ev.col||'#ffe954','#ffffff'],18,.55);\n    if(ev.big)addShake(0.5);\n  }else if(ev.k==='beam'){\n    localBeams.push({x:ev.x,z:ev.z,a:ev.a,len:ev.len,t:0.55,col:ev.col||'#ffd24c'});\n    addShake(0.55);\n  }else if(ev.k==='boom'){\n    burst(ev.x,ev.y||1.5,ev.z,ev.big?55:30,[ev.col||'#ff6a1a','#ffb020','#fff'],ev.big?26:18,.8);\n    localShocks.push({x:ev.x,z:ev.z,r:1,maxR:ev.r||8,t:0,col:ev.col||'#ff6a1a'});\n    if(ev.big)addShake(0.8);\n  }else if(ev.k==='shock'){\n    localShocks.push({x:ev.x,z:ev.z,r:1,maxR:ev.r||12,t:0,col:ev.col||'#ffe14a'});\n    addShake(0.55);\n  }else if(ev.k==='spike'){\n    burst(ev.x,1,ev.z,18,[ev.col||'#d65cff','#ffffff'],15,.65);\n  }else if(ev.k==='kill'){\n    SFX.coin();\n    burst(ev.x,3,ev.z,ev.boss?110:26,['#ffe066','#ff6a1a','#3bb8ff','#fff'],ev.boss?32:16,.85);\n    if(ev.boss)addShake(1.0);\n  }else if(ev.k==='boss_phase'){\n    SFX.overload();\n    localShocks.push({x:ev.x,z:ev.z,r:1,maxR:28,t:0,col:'#ff4f4f'});\n    addShake(0.95);\n  }else if(ev.k==='capture'){\n    SFX.buy();\n    for(let k=0;k<6;k++)burst(ev.x+(Math.random()-.5)*40,14,ev.z+(Math.random()-.5)*40,32,['#ffe066','#35d066','#ff6a1a','#3bb8ff'],22,.9);\n    meshDirty=true;\n  }else if(ev.k==='tre_claim'){\n    SFX.treasure();\n    burst(ev.x,2,ev.z,55,['#6df0ff','#ffe066','#fff'],24,.75);\n  }else if(ev.k==='rebirth'){\n    SFX.buy();addShake(1.1);\n    meshDirty=true;\n  }else if(ev.k==='reset'){\n    SFX.no();\n    interpP.clear();interpE.clear();\n    serverDrops=[];serverShots=[];serverBombs=[];serverRings=[];serverSpikes=[];serverBeams=[];serverProjs=[];\n    meshDirty=true;mapDirty=true;\n  }\n}\n\n/* ---------- керування ---------- */\nconst keys={};let joyId=null,joyX=0,joyY=0,joyC=[0,0],camId=null,camP=[0,0],pinch={},pinchD=0;\nconst joyEl=$('joy'),knob=$('knob');\ncv.addEventListener('pointerdown',e=>{\n  if(!started)return;\n  try{cv.setPointerCapture(e.pointerId)}catch(_){}\n  const [x,y]=toLocal(e);\n  if(e.pointerType==='touch'&&x<W*.42&&joyId===null){\n    joyId=e.pointerId;joyC=[Math.max(72,x),Math.min(H-72,y)];\n    joyEl.style.left=(joyC[0]-64)+'px';joyEl.style.bottom=(H-joyC[1]-64)+'px';\n  }else{\n    pinch[e.pointerId]=[x,y];\n    if(camId===null){camId=e.pointerId;camP=[x,y]}\n    const k=Object.values(pinch);if(k.length===2)pinchD=Math.hypot(k[0][0]-k[1][0],k[0][1]-k[1][1]);\n  }\n});\ncv.addEventListener('pointermove',e=>{\n  const [x,y]=toLocal(e);\n  if(e.pointerId===joyId){\n    let dx=x-joyC[0],dy=y-joyC[1];const l=Math.hypot(dx,dy),m=52;\n    if(l>m){dx*=m/l;dy*=m/l}\n    joyX=dx/m;joyY=dy/m;knob.style.transform=`translate(${dx}px,${dy}px)`;\n    return;\n  }\n  if(!(e.pointerId in pinch))return;\n  pinch[e.pointerId]=[x,y];\n  const k=Object.values(pinch);\n  const sens=0.0062*(SET.camSens/100);\n  if(k.length>=2){\n    const d=Math.hypot(k[0][0]-k[1][0],k[0][1]-k[1][1]);\n    if(pinchD>0)camDist=Math.min(54,Math.max(11,camDist*pinchD/Math.max(d,1)));\n    pinchD=d;\n  }else if(e.pointerId===camId){\n    camYaw-=(x-camP[0])*sens;\n    const dy=(y-camP[1])*sens*(SET.invertY?-1:1);\n    camPitch=Math.min(1.32,Math.max(.12,camPitch+dy));\n    camP=[x,y];\n  }\n});\nfunction pUp(e){\n  if(e.pointerId===joyId){joyId=null;joyX=joyY=0;knob.style.transform='';joyEl.style.left='28px';joyEl.style.bottom='24px'}\n  delete pinch[e.pointerId];pinchD=0;\n  if(e.pointerId===camId){const ids=Object.keys(pinch);camId=ids.length?+ids[0]:null;if(camId!==null)camP=pinch[camId].slice()}\n}\ncv.addEventListener('pointerup',pUp);cv.addEventListener('pointercancel',pUp);\ncv.addEventListener('wheel',e=>{camDist=Math.min(54,Math.max(11,camDist+e.deltaY*.022))},{passive:true});\n\naddEventListener('keydown',e=>{\n  if(e.target.tagName==='INPUT')return;\n  keys[e.code]=true;\n  if(!started||e.repeat)return;\n  if(e.code==='Space'){e.preventDefault();jump()}\n  if(e.code==='KeyQ')castSkill(1);\n  if(e.code==='KeyR')castSkill(2);\n  if(e.code==='KeyT')castSkill(3);\n  if(e.code==='KeyE')doAct();\n  if(e.code==='Escape')toggleSettings();\n  if(/^Digit[1-5]$/.test(e.code))netSend({t:'a',k:'emo',id:+e.code[5]});\n});\naddEventListener('keyup',e=>keys[e.code]=false);\naddEventListener('blur',()=>{for(const k in keys)keys[k]=false;atkHeld=false});\n\nconst press=(id,fn)=>$(id).addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();fn()});\npress('bJump',jump);\npress('bSk1',()=>castSkill(1));\npress('bSk2',()=>castSkill(2));\npress('bSk3',()=>castSkill(3));\npress('bMain',()=>{if(ctxTxt){doAct();return}atkHeld=true;doAttack()});\nfor(const ev of['pointerup','pointercancel','pointerleave'])$('bMain').addEventListener(ev,()=>atkHeld=false);\n$('bAct').onclick=doAct;\n$('bHome').onclick=()=>netSend({t:'a',k:'home'});\n$('bRoleSwap').onclick=()=>{netSend({t:'a',k:'role',role:myRole==='fire'?'thunder':'fire'})};\n$('bReb').onclick=()=>{if(meta.canRebirth)netSend({t:'a',k:'rebirth'})};\nconst EMO=['','👋','😂','😡','💰','❤'];\nEMO.forEach((s,i)=>{if(!i)return;const b=document.createElement('button');b.className='sm';b.textContent=s;\n  b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();netSend({t:'a',k:'emo',id:i});SFX.emo();$('emoRow').style.display='none'});$('emoRow').appendChild(b)});\npress('bEmo',()=>{const r=$('emoRow');r.style.display=r.style.display==='flex'?'none':'flex'});\n\n/* ---------- дії ---------- */\nfunction jump(){if(!P.ship&&P.ground){P.vy=28;P.ground=false;SFX.jump()}}\nfunction doAttack(){if(!P.ship&&started)netSend({t:'a',k:'atk'})}\nfunction castSkill(slot){if(!P.ship&&started)netSend({t:'a',k:'sk',slot})}\nfunction nearIsland(){\n  for(const I of WDATA().islands)if(Math.hypot(P.sx-I.x,P.sz-I.z)<I.r+21)return I;\n  return null;\n}\nfunction capHere(){\n  if(serverCap||P.ship)return null;\n  for(const I of WDATA().islands){\n    if(I.cap&&!CAP.has(I.idx)&&Math.hypot(P.x-I.x,P.z-(I.z-8))<16)return I;\n  }\n  return null;\n}\nfunction doAct(){\n  if(!started)return;\n  if(P.ship){\n    const I=nearIsland();if(!I)return;\n    const a=Math.atan2(P.sz-I.z,P.sx-I.x);\n    P.ship=false;P.x=I.x+Math.cos(a)*(I.r-6);P.z=I.z+Math.sin(a)*(I.r-6);\n    if(I.idx===0&&Math.abs(P.sx)<30&&P.sz<-56){P.x=myRole==='fire'?-6:6;P.z=-74}\n    P.y=1;P.vy=0;P.sp=0;toast('🏝 '+I.name,'#aee4ff');\n    return;\n  }\n  const ci=capHere();\n  if(ci){netSend({t:'a',k:'cap',isl:ci.idx});return}\n  if(OWNED.has(WDATA().prefix+'ship')&&Math.hypot(P.x-P.sx,P.z-P.sz)<21){\n    P.ship=true;camYaw=P.syaw+Math.PI;toast('⛵ Повний вперед!','#aee4ff');\n  }\n}\nfunction hasSkill(slot){\n  if(slot===1)return true;\n  for(const rid of RELICS_ON){const r=RELICS[rid];if(r&&r.type==='skill'&&r.slot===slot)return true}\n  if(slot===3&&RELICS_ON.has('star_katana'))return true;\n  return false;\n}\nfunction updateSkillButtons(){\n  const abs=ABILITIES[myRole]||ABILITIES.fire;\n  for(let i=1;i<=3;i++){\n    const b=$('bSk'+i), ab=abs[i], un=hasSkill(i);\n    b.classList.toggle('locked',!un);\n    b.style.background=myRole==='fire'\n      ? `linear-gradient(145deg,#ff7b24,#b82c10)`\n      : `linear-gradient(145deg,#3bb8ff,#4b32a8)`;\n    b.firstChild.textContent=ab.icon;\n    b.querySelector('kbd').textContent=ab.key;\n    b.title=ab.name+(un?'':' (захопи острів)');\n  }\n}\n\n/* ---------- меню гнучких налаштувань (4 вкладки) ---------- */\nlet activeTab='gfx';\nfunction toggleSettings(force){\n  const el=$('settings');\n  const open=force!==undefined?force:(el.style.display!=='flex');\n  el.style.display=open?'flex':'none';\n  if(open)renderSettingsTab();\n}\n$('bSettings').onclick=()=>toggleSettings();\n$('stClose').onclick=()=>toggleSettings(false);\ndocument.querySelectorAll('.st-tab').forEach(btn=>{\n  btn.onclick=()=>{\n    activeTab=btn.dataset.tab;\n    document.querySelectorAll('.st-tab').forEach(b=>b.classList.toggle('on',b===btn));\n    renderSettingsTab();\n  };\n});\n\nfunction sliderRow(label,val,min,max,step,unit,onChange){\n  const d=document.createElement('div');d.className='st-col';\n  d.innerHTML=`<div class=\"st-row\"><span>${label}</span><span class=\"st-val\">${val}${unit}</span></div><input type=\"range\" min=\"${min}\" max=\"${max}\" step=\"${step}\" value=\"${val}\">`;\n  const inp=d.querySelector('input'), vEl=d.querySelector('.st-val');\n  inp.oninput=()=>{vEl.textContent=inp.value+unit;onChange(+inp.value)};\n  return d;\n}\nfunction segRow(label,opts,cur,onPick){\n  const d=document.createElement('div');d.className='st-col';\n  const lbl=document.createElement('div');lbl.textContent=label;d.appendChild(lbl);\n  const seg=document.createElement('div');seg.className='st-seg';\n  opts.forEach(([txt,val])=>{\n    const b=document.createElement('button');b.textContent=txt;if(cur===val)b.className='on';\n    b.onclick=()=>{onPick(val);seg.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b))};\n    seg.appendChild(b);\n  });\n  d.appendChild(seg);return d;\n}\nfunction toggleBtn(label,on,onToggle){\n  const b=document.createElement('button');b.className='st-btn'+(on?' primary':'');\n  b.textContent=`${label}: ${on?'Так':'Ні'}`;\n  b.onclick=()=>{const nv=!on;on=nv;b.className='st-btn'+(nv?' primary':'');b.textContent=`${label}: ${nv?'Так':'Ні'}`;onToggle(nv)};\n  return b;\n}\n\nfunction renderSettingsTab(){\n  const body=$('stBody');body.innerHTML='';\n  if(activeTab==='gfx'){\n    body.appendChild(segRow('Пресет якості',[['Авто',0],['Екон.',1],['Висока',2],['Ультра',3]],SET.preset,v=>{\n      SET.preset=v;\n      if(v===1){SET.resScale=70;SET.shadows=0;SET.waterQ=0;SET.partPct=40;SET.fpsCap=30}\n      else if(v===2){SET.resScale=90;SET.shadows=2;SET.waterQ=2;SET.partPct=90;SET.fpsCap=60}\n      else if(v===3){SET.resScale=100;SET.shadows=2;SET.waterQ=2;SET.partPct=100;SET.fpsCap=0}\n      saveSet();layout();renderSettingsTab();\n    }));\n    body.appendChild(sliderRow('Роздільність рендеру',SET.resScale,55,100,5,'%',v=>{SET.resScale=v;saveSet();layout()}));\n    body.appendChild(segRow('Тіні',[['Вимк',0],['Базові',1],['М\\'які',2]],SET.shadows,v=>{SET.shadows=v;saveSet()}));\n    body.appendChild(segRow('Якість води',[['Проста',0],['Хвилі',1],['Піна + відбл.',2]],SET.waterQ,v=>{SET.waterQ=v;saveSet()}));\n    body.appendChild(sliderRow('Щільність ефектів (VFX)',SET.partPct,25,100,5,'%',v=>{SET.partPct=v;saveSet()}));\n    body.appendChild(sliderRow('Дальність видимості / туман',SET.fogDist,60,145,5,'%',v=>{SET.fogDist=v;saveSet()}));\n    body.appendChild(segRow('Обмеження FPS',[['30',30],['60',60],['Без ліміту',0]],SET.fpsCap,v=>{SET.fpsCap=v;saveSet()}));\n    body.appendChild(segRow('Час доби',[['Авто',0],['День',1],['Захід',2],['Ніч',3]],SET.timeMode,v=>{SET.timeMode=v;saveSet()}));\n    body.appendChild(toggleBtn('Хмари на небі',!!SET.clouds,v=>{SET.clouds=v?1:0;saveSet()}));\n  }else if(activeTab==='snd'){\n    body.appendChild(toggleBtn('Вимкнути весь звук',!!SET.muted,v=>{SET.muted=v?1:0;saveSet()}));\n    body.appendChild(sliderRow('Загальна гучність',SET.volMaster,0,100,5,'%',v=>{SET.volMaster=v;saveSet()}));\n    body.appendChild(sliderRow('Гучність ефектів (SFX)',SET.volSfx,0,100,5,'%',v=>{SET.volSfx=v;saveSet()}));\n    body.appendChild(sliderRow('Гучність музики',SET.volMusic,0,100,5,'%',v=>{SET.volMusic=v;saveSet()}));\n  }else if(activeTab==='ctl'){\n    body.appendChild(toggleBtn('Авто-атака поруч із ворогом',!!SET.autoFight,v=>{SET.autoFight=v?1:0;saveSet()}));\n    body.appendChild(toggleBtn('Авто-закляття у бою',!!SET.autoCast,v=>{SET.autoCast=v?1:0;saveSet()}));\n    body.appendChild(sliderRow('Чутливість камери',SET.camSens,40,180,5,'%',v=>{SET.camSens=v;saveSet()}));\n    body.appendChild(sliderRow('Базова відстань камери',SET.camDist,13,44,1,' м',v=>{SET.camDist=v;camDist=v;saveSet()}));\n    body.appendChild(toggleBtn('Інверсія камери Y',!!SET.invertY,v=>{SET.invertY=v?1:0;saveSet()}));\n    body.appendChild(sliderRow('Розмір джойстика',SET.joySize,75,135,5,'%',v=>{SET.joySize=v;saveSet();layout()}));\n    body.appendChild(sliderRow('Прозорість кнопок',SET.uiOp,40,100,5,'%',v=>{SET.uiOp=v;saveSet();layout()}));\n    const fsBtn=document.createElement('button');fsBtn.className='st-btn';fsBtn.textContent='⛶ Повний екран';\n    fsBtn.onclick=()=>{try{if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen()}catch(_){}};\n    body.appendChild(fsBtn);\n  }else{\n    body.appendChild(toggleBtn('Цифри шкоди',!!SET.dmgNums,v=>{SET.dmgNums=v?1:0;saveSet()}));\n    body.appendChild(toggleBtn('Стрілка до цілі / напарника',!!SET.partnerArrow,v=>{SET.partnerArrow=v?1:0;saveSet()}));\n    body.appendChild(sliderRow('Масштаб підписів',SET.lbScale,75,130,5,'%',v=>{SET.lbScale=v;saveSet();layout()}));\n    body.appendChild(sliderRow('Трясіння камери',SET.shake,0,150,10,'%',v=>{SET.shake=v;saveSet()}));\n    body.appendChild(toggleBtn('Зменшення руху (комфорт)',!!SET.reducedMotion,v=>{SET.reducedMotion=v?1:0;saveSet()}));\n    const dv=document.createElement('div');dv.className='st-div';body.appendChild(dv);\n    const rm=document.createElement('div');rm.className='st-row';\n    rm.innerHTML=`<span>Кімната: <b>${esc(myCode||'загальна')}</b></span><span>Стихія: <b>${ROLES[myRole].icon} ${ROLES[myRole].name}</b></span>`;\n    body.appendChild(rm);\n    const sw=document.createElement('button');sw.className='st-btn primary';sw.textContent='🔄 Змінити стихію (Вогонь / Грім)';\n    sw.onclick=()=>{netSend({t:'a',k:'role',role:myRole==='fire'?'thunder':'fire'})};\n    body.appendChild(sw);\n    const cf=document.createElement('button');cf.className='st-btn';cf.textContent='☁ Завантажити файли Cloudflare Worker';\n    cf.onclick=()=>{toggleSettings(false);$('cfModal').style.display='flex'};\n    body.appendChild(cf);\n    const rstProg=document.createElement('button');rstProg.className='st-btn danger';rstProg.textContent='🗑 Скинути прогрес (з початку)';\n    let armT=0;\n    rstProg.onclick=()=>{\n      if(!rstProg._arm){\n        rstProg._arm=true;\n        rstProg.textContent='⚠️ Підтвердити скидання всього прогресу?';\n        armT=setTimeout(()=>{rstProg._arm=false;rstProg.textContent='🗑 Скинути прогрес (з початку)'},4000);\n        return;\n      }\n      clearTimeout(armT);rstProg._arm=false;\n      rstProg.textContent='🗑 Скинути прогрес (з початку)';\n      netSend({t:'a',k:'reset'});\n      toggleSettings(false);\n    };\n    body.appendChild(rstProg);\n    const rst=document.createElement('button');rst.className='st-btn';rst.textContent='Скинути налаштування';\n    rst.onclick=()=>{SET={...DEF_SET};saveSet();layout();renderSettingsTab();toast('Налаштування скинуто','#aee4ff')};\n    body.appendChild(rst);\n  }\n}\n\n$('btnCf').onclick=()=>{$('cfModal').style.display='flex'};\n$('cfClose').onclick=()=>{$('cfModal').style.display='none'};\n\n/* ---------- старт ---------- */\n$('play').onclick=async()=>{\n  if($('play')._busy)return;$('play')._busy=true;\n  myName=($('nick').value||'').trim().slice(0,14)||myName;\n  myCode=($('code').value||'').trim().toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,10);\n  $('code').value=myCode;\n  try{localStorage.setItem('el_name',myName);localStorage.setItem('el_code',myCode)}catch(_){}\n  try{AC=new (window.AudioContext||window.webkitAudioContext)();AC.resume()}catch(_){}\n  $('err').textContent='';$('play').textContent='⏳ Підключення...';\n  const r=await netOpen(myCode);\n  if(r==='full'){\n    $('err').textContent='⛔ У цій кімнаті вже є 2 гравці (Вогонь і Грім). Введи інший код.';\n    $('play').textContent='▶ ГРАТИ РАЗОМ';$('play')._busy=false;return;\n  }\n  if(r!=='ok'){\n    $('err').textContent='⚠ Не вдалося підключитися до сервера. Перевір з\\'єднання.';\n    $('play').textContent='▶ ГРАТИ РАЗОМ';$('play')._busy=false;return;\n  }\n  $('start').style.display='none';\n  $('hud').style.display='block';\n  started=true;$('play')._busy=false;\n  updateSkillButtons();\n  toast(`${ROLES[myRole].icon} Твоя стихія: ${ROLES[myRole].name}!`,ROLES[myRole].color);\n};\n\n/* ---------- фізика клієнта (локомоція + відправка на сервер) ---------- */\nfunction groundAt(x,z,y){\n  let g=-99;\n  for(const I of WDATA().islands){\n    const d2=(x-I.x)**2+(z-I.z)**2;\n    if(d2<I.r*I.r){const d=Math.sqrt(d2);g=Math.max(g,d<I.r-6?0:-.4)}\n  }\n  if(OWNED.has(WDATA().prefix+'ship')&&Math.abs(x)<8.2&&z<-56&&z>-90)g=Math.max(g,.25);\n  if(g<-90)return g;\n  for(const c of colAt(x,z))if(x>c.x0&&x<c.x1&&z>c.z0&&z<c.z1&&c.top<=y+.8)g=Math.max(g,c.top);\n  return g;\n}\nfunction canStand(x,z,y){\n  if(groundAt(x,z,y)<-90)return false;\n  for(const c of colAt(x,z))if(x>c.x0-.55&&x<c.x1+.55&&z>c.z0-.55&&z<c.z1+.55&&c.top>y+.8)return false;\n  return true;\n}\n\nlet sendT=0,buyCooldown=0,collectCooldown=0,autoT=0,treCooldown=0;\nfunction update(dt,t){\n  if(meshDirty)rebuildWorld();\n  let ix=joyX,iy=joyY;\n  if(keys.KeyA||keys.ArrowLeft)ix-=1;if(keys.KeyD||keys.ArrowRight)ix+=1;\n  if(keys.KeyW||keys.ArrowUp)iy-=1;if(keys.KeyS||keys.ArrowDown)iy+=1;\n  const il=Math.hypot(ix,iy);if(il>1){ix/=il;iy/=il}\n  const fx=-Math.sin(camYaw),fz=-Math.cos(camYaw);\n  const mx=-fz*ix-fx*iy,mz=fx*ix-fz*iy,mag=Math.hypot(mx,mz);\n\n  if(P.ship){\n    if(mag>.1){\n      const want=Math.atan2(mx,mz);let d=want-P.syaw;d=Math.atan2(Math.sin(d),Math.cos(d));\n      P.syaw+=d*Math.min(1,dt*3.2);P.sp+=(50*mag-P.sp)*Math.min(1,dt*2.0);\n    }else P.sp*=Math.pow(.22,dt);\n    let nx=P.sx+Math.sin(P.syaw)*P.sp*dt,nz=P.sz+Math.cos(P.syaw)*P.sp*dt;\n    for(const I of WDATA().islands){\n      const d=Math.hypot(nx-I.x,nz-I.z),m=I.r+10;\n      if(d<m){nx=I.x+(nx-I.x)/(d||1)*m;nz=I.z+(nz-I.z)/(d||1)*m}\n    }\n    const B=WDATA().bounds;\n    P.sx=Math.max(B.minX,Math.min(B.maxX,nx));P.sz=Math.max(B.minZ,Math.min(B.maxZ,nz));\n    P.x=P.sx;P.z=P.sz;P.y=3.2;\n    if(P.sp>14&&Math.random()<.55)burst(P.sx-Math.sin(P.syaw)*10,-1,P.sz-Math.cos(P.syaw)*10,2,['#ffffff','#c9f2ff'],6,.8);\n  }else{\n    const sp=20*(meta.spd||1);\n    if(mag>.08){\n      let turn=Math.atan2(mx,mz)-P.yaw;turn=Math.atan2(Math.sin(turn),Math.cos(turn));\n      P.yaw+=turn*Math.min(1,dt*16);\n      const nx=P.x+mx*sp*dt,nz=P.z+mz*sp*dt;\n      if(canStand(nx,P.z,P.y))P.x=nx;\n      if(canStand(P.x,nz,P.y))P.z=nz;\n      P.walk+=dt*11.5*mag;P.amp=Math.min(.85,P.amp+dt*6);\n    }else P.amp=Math.max(0,P.amp-dt*6);\n    P.vy-=75*dt;P.y+=P.vy*dt;\n    const g=groundAt(P.x,P.z,P.y);\n    if(P.y<=g){P.y=g;P.vy=0;P.ground=true}else P.ground=P.y-g<.18;\n    if(P.y<-22)netSend({t:'a',k:'home'});\n  }\n\n  // Авто-бій (відправляє реальні запити на сервер!)\n  if(atkHeld||keys.KeyF){autoT-=dt;if(autoT<=0){autoT=.24;doAttack()}}\n  else if(SET.autoFight&&!P.ship){\n    autoT-=dt;\n    if(autoT<=0){\n      autoT=.22;\n      let nd=1e9,cnt=0;\n      for(const e of serverEnemies){const d=Math.hypot(e[3]-P.x,e[4]-P.z);if(d<nd)nd=d;if(d<34)cnt++}\n      if(nd<8.2)doAttack();\n      else if(SET.autoCast&&nd<36){\n        const me=serverPlayers.find(p=>p[0]===myId);\n        const cds=me?me[15]:[0,0,0];\n        if(hasSkill(3)&&cds[2]<=0&&cnt>=2)castSkill(3);\n        else if(hasSkill(2)&&cds[1]<=0)castSkill(2);\n        else if(cds[0]<=0)castSkill(1);\n      }\n    }\n  }\n\n  // Перевірка плит покупок (відправляє авторитетний запит 'buy' на сервер)\n  buyCooldown-=dt;\n  if(!P.ship&&buyCooldown<=0){\n    const W=WDATA();\n    for(const it of W.items){\n      if(OWNED.has(it.id))continue;\n      if(it.isl!==undefined&&!CAP.has(it.isl))continue;\n      if(!it.req.every(r=>OWNED.has(r)))continue;\n      if(Math.hypot(P.x-it.btn[0],P.z-it.btn[1])<3.1&&P.y<2.5){\n        buyCooldown=.65;\n        netSend({t:'a',k:'buy',id:it.id});\n        break;\n      }\n    }\n  }\n\n  // Перевірка плит збору золота зі скринь\n  collectCooldown-=dt;\n  if(!P.ship&&collectCooldown<=0){\n    const W=WDATA();\n    for(const b of W.belts){\n      if(!OWNED.has(b.gate))continue;\n      if((chests[b.key]||0)<1)continue;\n      if(Math.hypot(P.x-b.cx,P.z-b.cz)<4.2){\n        collectCooldown=.45;\n        netSend({t:'a',k:'collect',key:b.key});\n        break;\n      }\n    }\n  }\n\n  // Скарб\n  treCooldown-=dt;\n  if(serverTre&&!P.ship&&treCooldown<=0&&Math.hypot(P.x-serverTre[0],P.z-serverTre[1])<4.6){\n    treCooldown=.6;netSend({t:'a',k:'tre'});\n  }\n\n  // Відправка руху на сервер ~15 Гц\n  sendT-=dt;\n  if(sendT<=0&&Net.state===2){\n    sendT=.066;\n    const q=v=>Math.round(v*10)/10;\n    netSend({t:'m',x:q(P.x),y:q(P.y),z:q(P.z),a:Math.round((P.ship?P.syaw:P.yaw)*100)/100,sh:P.ship?1:0,sx:q(P.sx),sz:q(P.sz),sa:Math.round(P.syaw*100)/100,amp:Math.round(P.amp*100)/100,wk:Math.round(P.walk*10)/10,aw:document.hidden?1:0});\n  }\n\n  if(dropIn){dropIn.t+=dt;if(dropIn.t>=.75){dropIn=null;meshDirty=true}}\n\n  // Частинки й локальні VFX\n  for(let k=parts.length-1;k>=0;k--){\n    const p=parts[k];p.life-=dt;if(p.life<=0){parts[k]=parts[parts.length-1];parts.pop();continue}\n    p.vy-=38*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;\n  }\n  for(let k=localBolts.length-1;k>=0;k--){localBolts[k].t-=dt;if(localBolts[k].t<=0)localBolts.splice(k,1)}\n  for(let k=localBeams.length-1;k>=0;k--){localBeams[k].t-=dt;if(localBeams[k].t<=0)localBeams.splice(k,1)}\n  for(let k=localShocks.length-1;k>=0;k--){const s=localShocks[k];s.t+=dt;s.r=s.maxR*Math.min(1,s.t/.45);if(s.t>.45)localShocks.splice(k,1)}\n  for(let k=floats.length-1;k>=0;k--){floats[k].t+=dt;if(floats[k].t>1.25)floats.splice(k,1)}\n  if(shakeT>0){shakeT-=dt;if(shakeT<=0)shakeMag=0}\n  if(toastT>0){toastT-=dt;if(toastT<=0)$('toast').style.opacity=0}\n  music(dt);\n}\n\n/* ---------- малювання динамічної сцени ---------- */\nfunction drawPad(B,x,z,c1,t,side){\n  B.cyl(x,.14,z,3.1,.26,'#e8eef5',20,4);\n  B.cyl(x,.32,z,2.55,.36,c1,20,2);\n  B.push();B.t(x,2.8+Math.sin(t*2.8+x)*.45,z);B.ry(t*2.0);\n  B.box(0,0,0,1.0,1.0,1.0,side==='fire'?'#ff6a1a':side==='thunder'?'#3bb8ff':'#ffe066',2);\n  B.pop();\n}\nfunction ringDots(B,x,z,r,col,n=24){for(let k=0;k<n;k++){const a=k/n*6.283;B.box(x+Math.cos(a)*r,.28,z+Math.sin(a)*r,.78,.32,.78,col,2)}}\nfunction lineDots(B,x,z,a,len,col,step=2.0){for(let q=2;q<len;q+=step)B.box(x+Math.sin(a)*q,.28,z+Math.cos(a)*q,.68,.3,.68,col,2)}\nfunction drawArrow(B,x,y,z,yaw,col,t){\n  B.push();B.t(x,y+Math.sin(t*4)*.4,z);B.ry(yaw);B.t(0,0,6.8);\n  B.box(0,0,-1.6,1.25,.8,4.2,col,2);\n  for(const s of[-1,1]){B.push();B.t(0,0,.8);B.ry(s*2.5);B.box(0,0,1.25,1.25,.8,3.2,col,2);B.pop()}\n  B.pop();\n}\n\nfunction scene(t,dt){\n  T=t;DB.reset();\n  const W=WDATA(), myW=wallets[myRole==='fire'?0:1]||0;\n\n  // Плити покупок\n  for(const it of W.items){\n    if(OWNED.has(it.id))continue;\n    if(it.isl!==undefined&&!CAP.has(it.isl))continue;\n    if(!it.req.every(r=>OWNED.has(r)))continue;\n    if((it.btn[0]-P.x)**2+(it.btn[1]-P.z)**2>260**2)continue;\n    drawPad(DB,it.btn[0],it.btn[1],myW>=it.price?'#25d95b':'#e2463c',t,it.side);\n  }\n\n  // Плити збору золота зі скринь + гора монет\n  for(const b of W.belts){\n    if(!OWNED.has(b.gate))continue;\n    if((b.cx-P.x)**2+(b.cz-P.z)**2>260**2)continue;\n    const col=b.wallet==='fire'?'#ff8822':b.wallet==='thunder'?'#3bb8ff':'#ffd21f';\n    DB.cyl(b.cx,.14,b.cz,3.9,.26,'#5c4308',24,4);\n    DB.cyl(b.cx,.32,b.cz,3.3,.36,col,24,2);\n    const v=chests[b.key]||0;\n    const n=Math.min(12,Math.ceil(Math.log2(1+v/20)));\n    for(let k=0;k<n;k++)DB.box(b.hx-1.6+(k%3)*1.6,6.8+Math.floor(k/3)*.72,b.hz-1.1+(k%2)*1.8,1.35,.68,1.05,'#ffe066',2);\n  }\n\n  // Анімація падіння щойно збудованого предмета\n  if(dropIn){\n    const it=W.items.find(q=>q.id===dropIn.id);\n    if(it){\n      const k=1-Math.min(1,dropIn.t/.75);\n      const bounce=Math.abs(Math.sin(k*Math.PI*2))*k*12;\n      CS=null;DB.push();DB.t(0,k*k*48+bounce,0);\n      if(it.isl===undefined)drawHomeItem(DB,it,worldId===2);\n      DB.pop();\n    }\n  }\n\n  // Синхронізовані куби/кристали на конвеєрі\n  for(const d of serverDrops){\n    const [,el,x,y,z,n]=d;\n    if((x-P.x)**2+(z-P.z)**2>240**2)continue;\n    const sz=1.05+Math.min(n,3)*0.22;\n    const col=n>=2?'#ffe45c':(el==='fire'?'#ff6a1a':'#3bb8ff');\n    DB.push();DB.t(x,y,z);DB.ry(t*2.4+d[0]);DB.box(0,0,0,sz,sz,sz,col,2);DB.pop();\n  }\n\n  // Кораблі та гравці\n  const hasShip=OWNED.has(W.prefix+'ship');\n  if(hasShip)drawShip(DB,t,P.sx,P.sz,P.syaw,myRole,P.ship);\n  if(!P.ship){\n    const me=serverPlayers.find(p=>p[0]===myId);\n    const atk=me&&me[9];\n    DB.push();DB.t(P.x,P.y,P.z);DB.ry(P.yaw);DB.s(.96);\n    const arm=atk?-2.7+Math.sin(t*28)*.4:-Math.sin(P.walk)*-P.amp;\n    drawBody(DB,getHeroLook(myRole),P.walk,P.ground?P.amp:.5,arm,t*2.8);\n    DB.pop();\n  }\n\n  // Напарник (живий гравець або АІ-бот)\n  for(const p of serverPlayers){\n    const [id,role,,x,y,z,yaw,hp,riding,atk,sx,sz,sa,,,,amp,wk,,deadT]=p;\n    if(id===myId)continue;\n    let o=interpP.get(id);\n    if(!o){o={x,y,z,yaw};interpP.set(id,o)}\n    const k=Math.min(1,dt*12);\n    o.x+=(x-o.x)*k;o.y+=(y-o.y)*k;o.z+=(z-o.z)*k;\n    let da=yaw-o.yaw;da=Math.atan2(Math.sin(da),Math.cos(da));o.yaw+=da*k;\n    if(hasShip&&!riding)drawShip(DB,t,sx,sz,sa,role,false);\n    if(deadT>0||hp<=0)continue;\n    if(riding)drawShip(DB,t,o.x,o.z,o.yaw,role,true);\n    else{\n      DB.push();DB.t(o.x,o.y,o.z);DB.ry(o.yaw);DB.s(.96);\n      drawBody(DB,getHeroLook(role),wk,amp,atk?-2.6:-Math.sin(wk)*-amp,t*2.8+1);\n      DB.pop();\n    }\n  }\n\n  // Вороги, боси, телеграфи та мітки Вогню/Грому\n  for(const e of serverEnemies){\n    const [uid,type,,x,z,yaw,hp,max,wk,wind,wmax,atk,ax,az,dash,flash,stagger,,mark,,boss,leapY=0,ltx=0,ltz=0]=e;\n    if((x-P.x)**2+(z-P.z)**2>290**2)continue;\n    let o=interpE.get(uid);\n    if(!o){o={x,z,yaw,ly:leapY};interpE.set(uid,o)}\n    const k=Math.min(1,dt*14);\n    o.x+=(x-o.x)*k;o.z+=(z-o.z)*k;o.ly+=(leapY-o.ly)*k;\n    let da=yaw-o.yaw;da=Math.atan2(Math.sin(da),Math.cos(da));o.yaw+=da*k;\n    const T0=ENEMY_TYPES[type]||ENEMY_TYPES.melee;\n    const sc=T0.sc||1;\n    DB.push();DB.t(o.x,(o.ly||0)+(stagger?Math.sin(t*30)*0.3:0),o.z);DB.ry(o.yaw);DB.s(sc*.96);\n    if(stagger)DB.rz(Math.sin(t*18)*0.18);\n    if(o.ly>1)DB.rx(Math.sin(t*8)*0.22);\n    const L=flash?{...T0.look,shirt:'#ff3b26',skin:'#ff9a90'}:T0.look;\n    drawBody(DB,L,wk,wk?.75:0,wind>0?-2.7*(1-wind/Math.max(wmax,.1)):dash?-1.7:0,t*2.5+uid);\n    DB.pop();\n    // Тінь / зона приземлення під час стрибка боса\n    if(leapY>0.5&&(ltx||ltz)){ringDots(DB,ltx,ltz,12.5,'#ff2a1a',26);ringDots(DB,ltx,ltz,4+Math.sin(t*14)*2,'#ffe45c',14)}\n    // Кільце стихійної мітки (Вогонь = помаранчеве, Грім = синє — бий іншою стихією!)\n    if(mark>0)ringDots(DB,o.x,o.z,sc*2.8,mark===1?'#ff6a1a':'#48c8ff',12);\n    // Телеграф атаки\n    if(wind>0){\n      const a=Math.atan2(ax-o.x,az-o.z), R='#ff2a1a';\n      if(atk==='slash'||atk==='claw')ringDots(DB,o.x,o.z,3.5+sc*2,R,20);\n      else if(atk==='dash')lineDots(DB,o.x,o.z,a,22,R);\n      else if(atk==='charge'){for(const s of[-1.8,1.8])lineDots(DB,o.x+Math.cos(a)*s,o.z-Math.sin(a)*s,a,42,R)}\n      else if(atk==='shot')lineDots(DB,o.x,o.z,a,30,R);\n      else if(atk==='fan')for(let j=-3;j<=3;j++)lineDots(DB,o.x,o.z,a+j*.23,20,'#48c8ff',2.8);\n      else if(atk==='bomb'||atk==='boulders')ringDots(DB,ax,az,7.2,'#ff9f1a',18);\n      else if(atk==='pound'||atk==='quake')ringDots(DB,o.x,o.z,13,atk==='quake'?'#ffe14a':R,30);\n      else if(atk==='wave')ringDots(DB,o.x,o.z,4+8*(1-wind/Math.max(wmax,.1)),'#ffe14a',26);\n      else if(atk==='tentacles'||atk==='bolts'||atk==='geyser')ringDots(DB,ax,az,5.2,atk==='geyser'?'#2de0ff':atk==='bolts'?'#ffe954':'#d65cff',16);\n      else if(atk==='nova'||atk==='spiral')for(let j=0;j<12;j++)lineDots(DB,o.x,o.z,j/12*6.283+(atk==='spiral'?t*2:0),16,atk==='spiral'?'#ff7b4a':'#f05cff',3);\n      else if(atk==='leap')ringDots(DB,ax,az,12.5,'#ff2a1a',26);\n      else if(atk==='crossbeam')for(let j=0;j<4;j++)lineDots(DB,o.x,o.z,a+j*Math.PI/2,36,'#ffe169',3);\n    }\n  }\n\n  // Червоні кола захоплення\n  for(const I of W.islands){\n    if(I.cap&&!CAP.has(I.idx)&&(!serverCap||serverCap[0]!==I.idx)){\n      if((I.x-P.x)**2+(I.z-P.z)**2<260**2)ringDots(DB,I.x,I.z-8,9.2,I.accent||'#ff2a1a',28);\n    }\n  }\n\n  // Ворожі снаряди, бомби, кільця, шипи/гейзери/блискавки, хрестові промені\n  for(const s of serverShots){DB.push();DB.t(s[0],s[1],s[2]);DB.ry(t*9);DB.box(0,0,0,s[4],s[4],s[4],s[3],2);DB.pop()}\n  for(const b of serverBombs){\n    const [sx,sz,tx,tz,k,rad,boulder]=b;\n    const x=sx+(tx-sx)*k,z=sz+(tz-sz)*k,y=boulder?(36*(1-k)):(2+Math.sin(k*Math.PI)*14);\n    DB.box(x,y,z,boulder?2.8:1.6,boulder?2.8:1.6,boulder?2.8:1.6,boulder?'#6d7480':'#1c1c22',4);\n    if(!boulder)DB.box(x,y+1.2,z,.45,.8,.45,'#ff9f1a',2);\n    ringDots(DB,tx,tz,rad,boulder?'#ff6a1a':'#ff9f1a',18);\n  }\n  for(const r of serverRings){\n    const col=r[3]||'#ffe14a';\n    const n=Math.min(64,14+r[2]*1.8|0);\n    for(let j=0;j<n;j++){const a=j/n*6.283;DB.box(r[0]+Math.cos(a)*r[2],.8,r[1]+Math.sin(a)*r[2],1.35,1.65,1.35,col,2)}\n  }\n  for(const q of serverSpikes){\n    const [x,z,qt,col,isGeyser]=q;\n    if(qt<0){\n      ringDots(DB,x,z,isGeyser?5.2:4.5,col,16);\n      if(isGeyser)ringDots(DB,x,z,Math.max(1,5.2*(1+qt/1.2)),'#ffffff',10);\n    }else if(isGeyser){\n      const h=Math.sin(Math.min(1,qt/1.05)*Math.PI);\n      for(let j=0;j<10;j++){\n        const sw=t*12+j*.7;\n        const r=1.1+j*.18;\n        DB.box(x+Math.cos(sw)*r,(j*2.4+1.2)*h,z+Math.sin(sw)*r,2.4-j*.12,2.5*h+.15,2.4-j*.12,j%2?col:'#e0fcff',2);\n      }\n      ringDots(DB,x,z,5.4*h+1.2,'#ffffff',16);\n    }else{\n      const h=Math.sin(Math.min(1,qt/.85)*Math.PI);\n      for(let j=0;j<6;j++)DB.box(x+Math.sin(t*7+j)*.45,(j*1.8+.8)*h,z+Math.cos(t*6+j)*.45,2.2-j*.28,2.0*h+.1,2.2-j*.28,j%2?col:'#2a1d3d',2);\n    }\n  }\n  // Обертові 4-променеві хрести босів\n  for(const bm of serverBeams){\n    const [bx,bz,ba,bt,len,col]=bm;\n    for(let arm=0;arm<4;arm++){\n      const ang=ba+arm*Math.PI/2;\n      if(bt<0){\n        lineDots(DB,bx,bz,ang,len,col,3.2);\n      }else{\n        const steps=12;\n        for(let j=1;j<=steps;j++){\n          const d=j*len/steps;\n          const w=j%2?2.4:1.65;\n          DB.box(bx+Math.sin(ang)*d,2.4,bz+Math.cos(ang)*d,w,w,len/steps+.9,j%2?col:'#ffffff',2);\n        }\n      }\n    }\n  }\n\n  // Гравцеві снаряди (вогняні кулі, метеори, кульова блискавка)\n  for(const pr of serverProjs){\n    const [kind,x,y,z,rad]=pr;\n    if(kind==='fireball'){\n      DB.push();DB.t(x,y,z);DB.ry(t*10);DB.rx(t*8);DB.box(0,0,0,2.2,2.2,2.2,'#ff6a1a',2);DB.box(0,0,0,1.3,1.3,1.3,'#ffe45c',2);DB.pop();\n    }else if(kind==='meteor'){\n      DB.push();DB.t(x,y,z);DB.ry(t*8);DB.box(0,0,0,4.6,4.6,4.6,'#ff3d1a',2);DB.pop();\n      ringDots(DB,x,z,rad,'#ff3d1a',20);\n    }else if(kind==='orb'){\n      DB.push();DB.t(x,y,z);DB.ry(t*12);DB.box(0,0,0,2.6,2.6,2.6,'#48c8ff',2);DB.pop();\n      ringDots(DB,x,z,rad*.75,'#b78cff',14);\n    }\n  }\n\n  // Локальні VFX: блискавки, промінь, ударні хвилі\n  for(const b of localBolts){\n    let x=b.x,z=b.z;\n    for(let y=0;y<64;y+=6){\n      const w=b.big?1.5:0.95;\n      DB.box(x,y+3,z,w,6.6,w,b.col,2);\n      x+=Math.sin(y*3.1+t*36)*1.5;z+=Math.cos(y*2.4+t*29)*1.5;\n    }\n  }\n  for(const bm of localBeams){\n    const steps=14;\n    for(let i=0;i<steps;i++){\n      const d=i*bm.len/steps;\n      DB.box(bm.x+Math.sin(bm.a)*d,3,bm.z+Math.cos(bm.a)*d,3.4,3.4,bm.len/steps+.8,bm.col,2);\n    }\n  }\n  for(const sh of localShocks){\n    const n=Math.min(48,12+sh.r*1.8|0);\n    for(let j=0;j<n;j++){const a=j/n*6.283;DB.box(sh.x+Math.cos(a)*sh.r,.45,sh.z+Math.sin(a)*sh.r,1.1,.55,1.1,sh.col,2)}\n  }\n\n  // Скарб\n  if(serverTre){\n    const [tx,tz]=serverTre;\n    DB.box(tx,36,tz,1.7,72,1.7,'#6df0ff',2);\n    DB.box(tx,1,tz,2.8,2,1.8,'#8b4a12',4);DB.box(tx,2.2,tz,3.1,.5,2.1,'#ffe066',2);\n    DB.push();DB.t(tx,5+Math.sin(t*2.6)*.6,tz);DB.ry(t*2.2);DB.rx(.6);DB.box(0,0,0,1.6,1.6,1.6,'#6df0ff',2);DB.pop();\n  }\n\n  // Стрілка-навігатор над головою\n  if(started&&SET.partnerArrow&&GI.ok&&!serverCap){\n    const dx=GI.x-P.x,dz=GI.z-P.z;\n    if(dx*dx+dz*dz>14*14)drawArrow(DB,P.x,P.ship?18:P.y+10.5,P.z,Math.atan2(dx,dz),myRole==='fire'?'#ffd24c':'#48c8ff',t);\n  }\n\n  // Частинки\n  for(const p of parts){const s=p.s*Math.min(1,p.life*2.4);DB.box(p.x,p.y,p.z,s,s,s,p.c,2)}\n  DM.upload(DB);\n}\n\n/* ---------- підписи (DOM pool) ---------- */\nconst lbPool=new Map(),lbEl=$('labels');let lbFrame=0;\nfunction labels(VP){\n  lbFrame++;\n  const put=(key,x,y,z,html,cls,op=1,maxD=95)=>{\n    if((x-P.x)**2+(z-P.z)**2>maxD*maxD)return;\n    const w=VP[3]*x+VP[7]*y+VP[11]*z+VP[15];if(w<1)return;\n    const sx=((VP[0]*x+VP[4]*y+VP[8]*z+VP[12])/w*.5+.5)*W,sy=(.5-(VP[1]*x+VP[5]*y+VP[9]*z+VP[13])/w*.5)*H;\n    if(sx<-160||sx>W+160||sy<-90||sy>H+90)return;\n    let o=lbPool.get(key);\n    if(!o){o={e:document.createElement('div'),h:'',c:null,o:-1,k:'',hid:false,last:0};lbEl.appendChild(o.e);lbPool.set(key,o)}\n    if(o.h!==html){o.e.innerHTML=html;o.h=html}\n    if(o.c!==cls){o.e.className='lb '+(cls||'');o.c=cls}\n    if(o.o!==op){o.e.style.opacity=op;o.o=op}\n    const k=(sx|0)+'|'+(sy|0);\n    if(o.k!==k){o.k=k;o.e.style.transform=`translate(${sx|0}px,${sy|0}px) translate(-50%,-100%)`}\n    if(o.hid){o.e.style.display='';o.hid=false}\n    o.last=lbFrame;\n  };\n  if(started){\n    const W=WDATA(), myW=wallets[myRole==='fire'?0:1]||0;\n    for(const it of W.items){\n      if(OWNED.has(it.id))continue;\n      if(it.isl!==undefined&&!CAP.has(it.isl))continue;\n      if(!it.req.every(r=>OWNED.has(r)))continue;\n      put(it.id,it.btn[0],4.8,it.btn[1],`<b>${it.icon||'⭐'} ${it.name}</b><span class=\"p${myW>=it.price?'':' no'}\">${it.price?'💰 '+fmt(it.price):'БЕЗКОШТОВНО'}</span>`,'',1,80);\n    }\n    for(const b of W.belts)if(OWNED.has(b.gate)){\n      const txt=b.wallet==='fire'?'СКРИНЯ ВОГНЮ':b.wallet==='thunder'?'СКРИНЯ ГРОМУ':'СПІЛЬНА СКРИНЯ';\n      put('c'+b.key,b.cx,4.8,b.cz,b.auto&&OWNED.has(b.auto)?`<b>📦 Авто-збір</b>`:`<b>${txt}</b><span class=\"p\">💰 ${fmt(chests[b.key]||0)}</span>`,'',1,95);\n    }\n    for(const I of W.islands){\n      if(Math.hypot(P.x-I.x,P.z-I.z)<I.r)continue;\n      const sub=I.idx===0?'Спільна база':CAP.has(I.idx)?'🚩 захоплено':I.bossType?'👑 Бос':I.cap?`${'★'.repeat(I.cap.stars)} · хвилі`:'фарм';\n      put('i'+I.idx,I.x,44,I.z,`<b>${I.name}</b>${sub}`,'',1,780);\n    }\n    for(const I of W.islands){\n      if(I.cap&&!CAP.has(I.idx)&&!serverCap){\n        const rel=I.reward&&RELICS[I.reward]?RELICS[I.reward]:null;\n        put('fg'+I.idx,I.x,23,I.z-8,`<b>⚔ Захопити: ${I.name}</b>${rel?rel.icon+' '+rel.name:''}`,'',1,85);\n      }\n    }\n    for(const p of serverPlayers){\n      const [id,role,name,x,y,z,,hp,riding,,,,,isBot,,,, ,isAway,deadT]=p;\n      if(id===myId)continue;\n      const py=riding?24:10.0;\n      const pTag=isBot?(deadT>0?` (АІ · 💀${deadT}с)`:isAway?' (АІ · АФК)':' (АІ)'):(isAway?' (АФК)':'');\n      const mh=meta.maxHp||220;\n      const hpBar=deadT>0?'<div class=\"bar\"><i style=\"width:0%\"></i></div>':`<div class=\"bar\"><i style=\"width:${Math.max(0,Math.min(100,hp/mh*100)).toFixed(0)}%;background:${role==='fire'?'#ff6a1a':'#3bb8ff'}\"></i></div>`;\n      put('p'+id,x,py,z,`<b>${ROLES[role].icon} ${esc(name)}${pTag}</b>${hpBar}`,'',1,220);\n    }\n    for(const e of serverEnemies){\n      const [uid,type,,x,z,,hp,max,,,,,,,,,,,,mark,,boss]=e;\n      if(boss)continue;\n      const T0=ENEMY_TYPES[type]||ENEMY_TYPES.melee;\n      const mk=mark===1?'<span class=\"mk\">🔥</span>':mark===2?'<span class=\"mk\">⚡</span>':'';\n      put('e'+uid,x,6.2*(T0.sc||1)+1,z,`${T0.name}${mk}<div class=\"bar\"><i style=\"width:${Math.max(0,hp/max*100).toFixed(0)}%\"></i></div>`,'',1,75);\n    }\n    if(serverTre)put('tre',serverTre[0],9,serverTre[1],`<b>💎 Скарб</b><span class=\"p\">${Math.round(Math.hypot(serverTre[0]-P.x,serverTre[1]-P.z))} м</span>`,'',1,800);\n    for(const f of floats)put(f.id,f.x,f.y+f.t*4.2,f.z,f.txt,'float'+(f.ov?' ov':''),Math.min(1,(1.25-f.t)*2.3),320);\n  }\n  for(const [k,o] of lbPool)if(o.last!==lbFrame){\n    if(!o.hid){o.e.style.display='none';o.hid=true}\n    if(lbFrame-o.last>200){o.e.remove();lbPool.delete(k)}\n  }\n}\n\n/* ---------- мінікарта ---------- */\nconst mapC=$('map').getContext('2d'),mapBg=document.createElement('canvas');mapBg.width=mapBg.height=236;\nconst MS=.215,MCX=50,MCZ=-310,MX=x=>118+(x-MCX)*MS,MZ=z=>118+(z-MCZ)*MS;\nfunction drawMapBg(){\n  const g=mapBg.getContext('2d');g.clearRect(0,0,236,236);\n  g.font='bold 14px system-ui';g.textAlign='center';g.textBaseline='middle';\n  for(const I of WDATA().islands){\n    g.beginPath();g.arc(MX(I.x),MZ(I.z),Math.max(10,I.r*MS),0,7);\n    g.fillStyle=I.idx===0?'#ff7b24':CAP.has(I.idx)?'#35c759':I.bossType?'#d9384a':I.accent||'#3a7ca5';\n    g.fill();g.lineWidth=2.5;g.strokeStyle=I.sand||'#fff';g.stroke();\n    g.fillStyle='#fff';g.fillText(I.idx===0?'🏠':CAP.has(I.idx)?'🚩':I.bossType?'👑':'⚔',MX(I.x),MZ(I.z));\n  }\n}\nlet mapT=0;\nfunction minimap(dt){\n  mapT-=dt;if(mapT>0)return;mapT=.09;\n  if(mapDirty){mapDirty=false;drawMapBg()}\n  const g=mapC;g.clearRect(0,0,236,236);g.drawImage(mapBg,0,0);\n  for(const p of serverPlayers){\n    if(p[0]===myId)continue;\n    g.beginPath();g.arc(MX(p[3]),MZ(p[5]),5.5,0,7);g.fillStyle=p[1]==='fire'?'#ff6a1a':'#3bb8ff';g.fill();g.lineWidth=2;g.strokeStyle='#000';g.stroke();\n  }\n  if(serverTre){g.font='bold 18px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillText('💎',MX(serverTre[0]),MZ(serverTre[1]))}\n  g.save();g.translate(MX(P.x),MZ(P.z));g.rotate(Math.PI-(P.ship?P.syaw:P.yaw));\n  g.beginPath();g.moveTo(0,-10);g.lineTo(7,8);g.lineTo(0,3.5);g.lineTo(-7,8);g.closePath();\n  g.fillStyle='#fff';g.strokeStyle='#000';g.lineWidth=2;g.fill();g.stroke();g.restore();\n}\n\n/* ---------- HUD ---------- */\nconst GI={txt:'',x:0,z:0,ok:false};\nlet hudT=0;\nfunction computeGoal(){\n  GI.ok=false;\n  const W=WDATA();\n  if(serverCap){\n    const I=W.islands[serverCap[0]];\n    GI.txt=serverCap[2]>0?`🌊 ${I.name}: хвиля ${serverCap[1]+1}/${I.cap.waves.length} через ${Math.ceil(serverCap[2])} с`:`🌊 ${I.name}: хвиля ${serverCap[1]+1}/${I.cap.waves.length}`;\n    return;\n  }\n  if(serverTre){\n    const d=Math.round(Math.hypot(serverTre[0]-P.x,serverTre[1]-P.z));\n    if(d<180){GI.txt=`💎 Скарб поруч — ${d} м`;GI.x=serverTre[0];GI.z=serverTre[1];GI.ok=true;return}\n  }\n  const av=W.items.filter(it=>!OWNED.has(it.id)&&(it.isl===undefined||CAP.has(it.isl))&&it.req.every(r=>OWNED.has(r)));\n  const mine=av.filter(it=>it.side===myRole||it.side==='both').sort((a,b)=>a.price-b.price);\n  const pick=mine[0]||av[0];\n  if(pick){GI.txt=`🎯 ${pick.name} — ${pick.price?fmt(pick.price):'безкоштовно'}`;GI.x=pick.btn[0];GI.z=pick.btn[1];GI.ok=true;return}\n  const nextIsl=W.islands.find(I=>I.cap&&!CAP.has(I.idx));\n  if(nextIsl&&OWNED.has(W.prefix+'ship')){GI.txt=`⚔ Захопити: ${nextIsl.name}`;GI.x=nextIsl.x;GI.z=nextIsl.z-8;GI.ok=true;return}\n  GI.txt=meta.canRebirth?'👑 Доступне Переродження!':'🏆 Усе збудовано й захоплено!';\n}\n\nfunction updateHud(dt){\n  const rIdx=myRole==='fire'?0:1, pIdx=1-rIdx;\n  const pRole=myRole==='fire'?'thunder':'fire';\n  setT($('myRoleLabel'),`${ROLES[myRole].icon} ${ROLES[myRole].name}`);\n  setT($('synBadge'),`⚛ x${(meta.synergy||1).toFixed(2)}`);\n  setT($('money'),'💰 '+fmt(wallets[rIdx]||0));\n  const myRate=((meta.incomeRate&&meta.incomeRate[myRole])||0)+((meta.incomeRate&&meta.incomeRate.shared)||0);\n  setT($('rate'),`+${fmt(myRate)} / сек`);\n\n  const mh=meta.maxHp||220;\n  const hw=Math.max(0,Math.min(100,P.hp/mh*100)).toFixed(0)+'%';\n  $('hp').firstElementChild.style.width=hw;\n  const drPct=Math.round((meta.dr||0)*100);\n  setT($('hp').lastElementChild,`❤ ${Math.ceil(P.hp)} / ${mh}${drPct?` · 🛡-${drPct}%`:''}`);\n\n  const partner=serverPlayers.find(p=>p[1]===pRole);\n  const pTag=partner?(partner[13]?(partner[19]>0?` (АІ · 💀${partner[19]}с)`:partner[18]?' (АІ · АФК)':' (АІ)'):(partner[18]?' (АФК)':'')):'';\n  setT($('ptName'),`${ROLES[pRole].icon} ${partner?partner[2]+pTag:'Очікування...'}`);\n  setT($('ptMoney'),'💰 '+fmt(wallets[pIdx]||0));\n  const ptHpEl=$('ptHp');\n  if(partner){\n    setD(ptHpEl,'block');\n    const php=partner[7]||0, pdead=partner[19]||0;\n    const pw=pdead>0?'0%':Math.max(0,Math.min(100,php/mh*100)).toFixed(0)+'%';\n    ptHpEl.firstElementChild.style.width=pw;\n    ptHpEl.firstElementChild.style.background=pRole==='fire'?'linear-gradient(90deg,#ff5f1a,#ffae2a)':'linear-gradient(90deg,#1e90ff,#5ae8ff)';\n    setT(ptHpEl.lastElementChild,pdead>0?`💀 Відродження: ${pdead} с`:`❤ ${Math.ceil(php)} / ${mh}`);\n  }else setD(ptHpEl,'none');\n  setT($('relicRow'),`Реліквій: ${RELICS_ON.size} · Островів: ${CAP.size}/${WDATA().islands.filter(i=>i.cap).length}`);\n\n  // Бос HP бар (закріплений зверху під час бою з босом!)\n  const boss=serverEnemies.find(e=>e[20]===1&&Math.hypot(e[3]-P.x,e[4]-P.z)<115);\n  if(boss){\n    const T0=ENEMY_TYPES[boss[1]]||{};\n    setD($('bossBar'),'block');\n    setT($('bbName'),`${T0.icon||'👑'} ${T0.name||'Бос'}`);\n    const mk=boss[18]===1?' · 🔥 Мітка':boss[18]===2?' · ⚡ Мітка':'';\n    const tg=boss[19]===1?' · Ціль: 🔥':boss[19]===2?' · Ціль: ⚡':'';\n    setT($('bbMeta'),`Фаза ${boss[17]+1}${mk}${tg}`);\n    $('bbFill').style.width=Math.max(0,boss[6]/boss[7]*100).toFixed(1)+'%';\n    setT($('bbTxt'),`${fmt(boss[6])} / ${fmt(boss[7])}`);\n  }else setD($('bossBar'),'none');\n\n  hudT-=dt;\n  if(hudT<=0){hudT=.25;computeGoal();setT($('goal'),GI.txt)}\n\n  // Кулдауни 3 скілів\n  const me=serverPlayers.find(p=>p[0]===myId);\n  const cds=me?me[15]:[0,0,0];\n  for(let i=1;i<=3;i++){\n    const b=$('bSk'+i), sm=b.querySelector('small');\n    const c=cds[i-1]||0;\n    setD(sm,c>0.05?'flex':'none');\n    if(c>0.05)setT(sm,String(Math.ceil(c)));\n  }\n\n  // Контекстна дія\n  let txt='',icon='';\n  if(P.ship){const I=nearIsland();if(I){txt='🏝 Зійти: '+I.name;icon='🏝'}}\n  else if(capHere()){txt='⚔ Почати захоплення';icon='🚩'}\n  else if(OWNED.has(WDATA().prefix+'ship')&&Math.hypot(P.x-P.sx,P.z-P.sz)<21){txt='⛵ Сісти в корабель';icon='⛵'}\n  ctxTxt=txt;\n  setD($('bAct'),txt?'block':'none');setT($('bAct'),txt);\n  setT($('bMain'),txt?icon:OWNED.has(WDATA().prefix+'sword')?'⚔':'👊');\n  $('bMain').classList.toggle('ctx',!!txt);\n  setD($('bJump'),P.ship?'none':'flex');\n  setD($('bReb'),meta.canRebirth?'block':'none');\n  setT($('bReb'),worldId===1?'👑 ПЕРЕРОДИТИСЯ → СВІТ II':'👑 ВОЗНЕСІННЯ → СВІТ I');\n  minimap(dt);\n}\n\n/* ---------- рендер кадру ---------- */\nconst FOG=[.64,.85,.98],TINT=[1,1,1],ZEN=[.14,.48,.92],HOR=[.68,.88,.99];\nlet dayK=1;\nfunction updateDayNight(t){\n  const pal=WDATA().palette;\n  if(SET.timeMode===1)dayK=1;\n  else if(SET.timeMode===2)dayK=0.45;\n  else if(SET.timeMode===3)dayK=0.05;\n  else{const ph=Math.sin(t*.02+0.9);dayK=Math.min(1,Math.max(0,.5+ph*.75))}\n  for(let i=0;i<3;i++){\n    if(dayK>=0.5){\n      const k=(dayK-0.5)*2;\n      FOG[i]=pal.sunsetFog[i]+(pal.dayFog[i]-pal.sunsetFog[i])*k;\n      TINT[i]=pal.sunsetTint[i]+(pal.dayTint[i]-pal.sunsetTint[i])*k;\n    }else{\n      const k=dayK*2;\n      FOG[i]=pal.nightFog[i]+(pal.sunsetFog[i]-pal.nightFog[i])*k;\n      TINT[i]=pal.nightTint[i]+(pal.sunsetTint[i]-pal.nightTint[i])*k;\n    }\n    ZEN[i]=pal.skyZenith[i]*(0.16+0.84*dayK);\n    HOR[i]=FOG[i];\n  }\n}\n\nlet fAcc=0,fN=0,fT=performance.now()+2500,last=performance.now();\nfunction adapt(fps){\n  if(SET.preset!==0)return;\n  if(fps<38&&autoRS>0.62){autoRS=Math.max(0.6,autoRS-0.1);layout()}\n  else if(fps>56&&autoRS<1){autoRS=Math.min(1,autoRS+0.06);layout()}\n}\n\nfunction frame(now){\n  requestAnimationFrame(frame);\n  if(SET.fpsCap>0 && now-last<(1000/SET.fpsCap)-2)return;\n  const raw=Math.min(.25,(now-last)/1000),dt=Math.min(.05,raw);last=now;\n  const t=now/1000;\n  if(started&&!document.hidden){fAcc+=raw;fN++;if(now-fT>2200){adapt(fN/fAcc);fAcc=0;fN=0;fT=now}}\n  if(started)update(dt,t);else camYaw+=dt*.14;\n  updateDayNight(t);\n  scene(t,dt);\n\n  const shOff=shakeMag>0?[(Math.random()-.5)*shakeMag,(Math.random()-.5)*shakeMag]:[0,0];\n  const fy=(P.ship?6.5:P.y+4.8)+shOff[1];\n  const dist=P.ship?camDist*1.85:camDist;\n  const cx=started?P.x:0,cz=started?P.z:0;\n  const eye=[cx+Math.sin(camYaw)*Math.cos(camPitch)*dist+shOff[0],Math.max(1.2,fy+Math.sin(camPitch)*dist),cz+Math.cos(camYaw)*Math.cos(camPitch)*dist];\n  const view=M.look(eye,[cx,fy,cz]);\n  const VP=M.mul(M.persp(1.02,W/H,.5,1800),view);\n  setFrustum(VP);\n\n  // Напрямні вектори камери для неба\n  const fwd=[-view[2],-view[6],-view[10]], rgt=[view[0],view[4],view[8]], upv=[view[1],view[5],view[9]];\n\n  const SR=touchDev?65:82;\n  const q=164/SH*2,lx=Math.round(cx/q)*q,lz=Math.round(cz/q)*q;\n  const L=M.mul(M.ortho(SR,10,270),M.look([lx+SUN[0]*135,SUN[1]*135,lz+SUN[2]*135],[lx,0,lz]));\n  const fogNear=140*(SET.fogDist/100), fogFar=560*(SET.fogDist/100);\n\n  gl.enable(gl.DEPTH_TEST);\n  if(SET.shadows>0){\n    gl.bindFramebuffer(gl.FRAMEBUFFER,shFb);\n    gl.viewport(0,0,SH,SH);gl.clear(gl.DEPTH_BUFFER_BIT);\n    gl.useProgram(pSh);gl.uniformMatrix4fv(uS.L,false,L);\n    for(const m of islandMeshes){const R=m.r+SR+80;if((m.cx-cx)**2+(m.cz-cz)**2<R*R)m.draw()}\n    DM.draw();\n    gl.bindFramebuffer(gl.FRAMEBUFFER,null);\n  }\n\n  gl.viewport(0,0,cv.width,cv.height);\n  gl.clearColor(FOG[0],FOG[1],FOG[2],1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);\n\n  // Небесний купол\n  gl.depthMask(false);\n  gl.useProgram(pSky);\n  gl.uniform3fv(uSk.Zen,ZEN);gl.uniform3fv(uSk.Hor,HOR);gl.uniform3fv(uSk.SunDir,SUN);\n  gl.uniform1f(uSk.Day,dayK);gl.uniform1f(uSk.T,t);gl.uniform1f(uSk.Aur,WDATA().palette.aurora||0);\n  gl.uniform1f(uSk.Aspect,W/H);gl.uniform3fv(uSk.Fwd,fwd);gl.uniform3fv(uSk.Right,rgt);gl.uniform3fv(uSk.Up,upv);\n  gl.bindVertexArray(skyVao);gl.drawArrays(gl.TRIANGLES,0,3);\n  gl.depthMask(true);\n\n  // Основна геометрія\n  gl.useProgram(pMain);\n  gl.uniformMatrix4fv(uM.VP,false,VP);gl.uniformMatrix4fv(uM.L,false,L);\n  gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,shTex);gl.uniform1i(uM.Sh,0);\n  gl.uniform3fv(uM.Sun,SUN);gl.uniform3fv(uM.Eye,eye);gl.uniform3fv(uM.Fog,FOG);gl.uniform3fv(uM.Tint,TINT);\n  gl.uniform1f(uM.T,t);gl.uniform1f(uM.SunK,dayK);gl.uniform1f(uM.ShOn,SET.shadows>0?1:0);\n  gl.uniform1f(uM.FogN,fogNear);gl.uniform1f(uM.FogF,fogFar);\n  for(const m of islandMeshes)if(inView(m.cx,14,m.cz,m.r+20))m.draw();\n  DM.draw();\n  if(SET.clouds)cloudM.draw();\n\n  // Вода з піною навколо островів\n  const pal=WDATA().palette;\n  gl.useProgram(pWater);\n  gl.uniformMatrix4fv(uW.VP,false,VP);gl.uniform1f(uW.T,t);gl.uniform1f(uW.WQ,SET.waterQ);\n  gl.uniform2f(uW.Off,Math.round(cx/water.S)*water.S,Math.round(cz/water.S)*water.S);\n  gl.uniform3fv(uW.Eye,eye);gl.uniform3fv(uW.Fog,FOG);gl.uniform3fv(uW.Tint,TINT);gl.uniform3fv(uW.Sun,SUN);\n  gl.uniform3fv(uW.Deep,pal.waterDeep);gl.uniform3fv(uW.Shal,pal.waterShallow);gl.uniform3fv(uW.Foam,pal.waterFoam);\n  gl.uniform1f(uW.FogN,fogNear);gl.uniform1f(uW.FogF,fogFar);gl.uniform1f(uW.SunK,dayK);\n  gl.uniform4fv(uW.Isl,islUniformData);\n  gl.bindVertexArray(water.vao);gl.drawElements(gl.TRIANGLES,water.n,gl.UNSIGNED_SHORT,0);\n\n  labels(VP);\n  if(started)updateHud(dt);\n}\n\n// Початкова сцена для фону лобі\nOWNED=new Set(['f_d1','t_d1','f_d2','t_d2','synergy']);\nrebuildWorld();\nupdateSkillButtons();\ndocument.addEventListener('visibilitychange',()=>{\n  if(Net.state===2)netSend({t:'a',k:'away',v:document.hidden?1:0});\n});\nwindow.addEventListener('pagehide',()=>{\n  if(Net.state===2)netSend({t:'a',k:'away',v:1});\n});\nrequestAnimationFrame(frame);\n</script>\n</body>\n</html>\n";

// Спільні декларативні дані світів для клієнта, Express-сервера і Cloudflare Worker.
// Жодних залежностей від браузера чи Node.js.

const ROLES = {
  fire: {
    id: 'fire',
    name: 'Вогонь',
    short: 'Вогонь',
    icon: '🔥',
    color: '#ff6a1a',
    accent: '#ffd24c',
    beltSide: -1,
    desc: 'Вибухова шкода по площі, метеори та сонячний промінь'
  },
  thunder: {
    id: 'thunder',
    name: 'Грім',
    short: 'Грім',
    icon: '⚡',
    color: '#3bb8ff',
    accent: '#b78cff',
    beltSide: 1,
    desc: 'Миттєві блискавки, ланцюговий розряд та контроль шторму'
  }
};

const RELICS = {
  // Світ 1
  crab_armor: { id: 'crab_armor', world: 1, type: 'armor', name: 'Панцир Краба', icon: '🛡', hp: 220, dr: 0.12, spd: 0, col: '#ff6b4a', desc: '+220 HP · -12% шкоди' },
  coco_forge: { id: 'coco_forge', world: 1, type: 'armor', name: 'Кокосовий Амулет', icon: '❤', hp: 160, dr: 0.05, spd: 0, col: '#4fd16e', desc: '+160 HP · -5% шкоди' },
  ice_blade:  { id: 'ice_blade',  world: 1, type: 'sword', name: 'Крижане Лезо', icon: '🗡', dmgK: 1.65, col: '#6df0ff', desc: 'Шкода x1.65' },
  ash_skill2: { id: 'ash_skill2', world: 1, type: 'skill', slot: 2, name: 'Дар Попелу', icon: '✨', fireName: 'Метеор', thunderName: 'Кульова Блискавка', desc: 'Відкриває 2-гу стихійну здібність' },
  rune_armor: { id: 'rune_armor', world: 1, type: 'armor', name: 'Рунічна Броня', icon: '🛡', hp: 420, dr: 0.18, spd: 0.12, col: '#9b8aff', desc: '+420 HP · -18% шкоди · +12% шв.' },
  tide_sword: { id: 'tide_sword', world: 1, type: 'sword', name: 'Меч Припливів', icon: '⚔', dmgK: 2.25, col: '#35d0ff', desc: 'Шкода x2.25' },
  storm_ult:  { id: 'storm_ult',  world: 1, type: 'skill', slot: 3, name: 'Серце Шторму', icon: '💫', fireName: 'Сонячний Промінь', thunderName: 'Небесний Суд', desc: 'Відкриває ульту стихії' },
  abyss_blade:{ id: 'abyss_blade',world: 1, type: 'sword', name: 'Клинок Безодні', icon: '⚔', dmgK: 3.1, col: '#f05cff', desc: 'Шкода x3.1 · Портал у Світ 2' },

  // Світ 2 (Нефритовий Архіпелаг)
  jade_armor:  { id: 'jade_armor',  world: 2, type: 'armor', name: 'Луска Тигра', icon: '🛡', hp: 850, dr: 0.2, spd: 0.1, col: '#2ee59d', desc: '+850 HP · -20% шкоди' },
  pearl_ring:  { id: 'pearl_ring',  world: 2, type: 'armor', name: 'Перлина Лагуни', icon: '❤', hp: 500, dr: 0.08, spd: 0.06, col: '#6cf8ff', desc: '+500 HP · +6% шв.' },
  jade_blade:  { id: 'jade_blade',  world: 2, type: 'sword', name: 'Нефритовий Клинок', icon: '🗡', dmgK: 2.4, col: '#38f5b0', desc: 'Шкода x2.4' },
  bamboo_s2:   { id: 'bamboo_s2',   world: 2, type: 'skill', slot: 2, name: 'Свиток Стихії II', icon: '✨', fireName: 'Лавовий Потік', thunderName: 'Штормова Сітка', desc: 'Покращена 2-га здібність' },
  obs_armor:   { id: 'obs_armor',   world: 2, type: 'armor', name: 'Обсидіановий Обладунок', icon: '🛡', hp: 1600, dr: 0.28, spd: 0.12, col: '#ff8a2a', desc: '+1600 HP · -28% шкоди' },
  star_katana: { id: 'star_katana', world: 2, type: 'sword', name: 'Зоряна Катана', icon: '⚔', dmgK: 3.6, col: '#ffe169', desc: 'Шкода x3.6 + Ульта II' },
  dragon_crown:{ id: 'dragon_crown',world: 2, type: 'sword', name: 'Корона Дракона', icon: '👑', dmgK: 4.8, col: '#ff52d9', desc: 'Шкода x4.8 · Вознесіння' }
};

const ABILITIES = {
  fire: {
    1: { key: 'Q', icon: '🔥', name: 'Вогняна Куля', cd: 3.6, dmg: 170, range: 52, rad: 7, kind: 'fireball', col: '#ff6a1a' },
    2: { key: 'R', icon: '☄', name: 'Метеор', cd: 7.5, dmg: 390, range: 58, rad: 12, kind: 'meteor', col: '#ff3d1a' },
    3: { key: 'T', icon: '☀', name: 'Сонячний Промінь', cd: 13, dmg: 880, range: 48, rad: 9, kind: 'beam', col: '#ffd24c' }
  },
  thunder: {
    1: { key: 'Q', icon: '⚡', name: 'Блискавка', cd: 4.2, dmg: 190, range: 36, rad: 22, kind: 'bolt', col: '#ffe954' },
    2: { key: 'R', icon: '🔮', name: 'Кульова Блискавка', cd: 8.0, dmg: 360, range: 50, rad: 13, kind: 'orb', col: '#48c8ff' },
    3: { key: 'T', icon: '🌩', name: 'Небесний Суд', cd: 13.5, dmg: 920, range: 42, rad: 30, kind: 'judgment', col: '#b78cff' }
  }
};

const ENEMY_TYPES = {
  // Звичайні вороги
  melee:   { name: 'Бандит', hp: 130, dmg: 12, sp: 10, sc: 0.95, rew: 400, atk: ['slash', 'dash'], look: { skin: '#e0a070', shirt: '#8e2f2f', pants: '#3f3a2c', band: '#1c1c1c', sword: '#b9c2cc' } },
  gunner:  { name: 'Стрілець', hp: 100, dmg: 14, sp: 8.5, sc: 0.95, rew: 520, range: 20, atk: ['shot'], look: { skin: '#c98e60', shirt: '#2f7d3a', pants: '#3f3a2c', band: '#d8b03a', gun: true } },
  bomber:  { name: 'Підривник', hp: 145, dmg: 22, sp: 8.5, sc: 1.0, rew: 650, range: 17, atk: ['bomb'], look: { skin: '#e0a070', shirt: '#e07b12', pants: '#2c2c33', band: '#7a1f1f', bomb: true, patch: true } },
  brute:   { name: 'Громило', hp: 460, dmg: 24, sp: 7.8, sc: 1.48, rew: 1800, atk: ['slash', 'pound'], look: { skin: '#b9764f', shirt: '#6a402c', pants: '#4b4f58', band: '#111111', club: true, beard: '#2a1a0e' } },
  spirit:  { name: 'Дух Лотоса', hp: 620, dmg: 28, sp: 10.5, sc: 1.05, rew: 2600, range: 18, atk: ['fan', 'dash'], look: { skin: '#a8f7e4', shirt: '#1a8b78', pants: '#0e4a44', band: '#ffe169', sword: '#7dffda', glow: true } },
  samurai: { name: 'Нефритовий Вартовий', hp: 1200, dmg: 38, sp: 9.8, sc: 1.25, rew: 5000, atk: ['slash', 'dash', 'wave'], look: { skin: '#d8f5ea', shirt: '#176b5e', pants: '#13302c', band: '#ffd24c', hat: '#114d43', sword: '#38f5b0' } },

  // Боси Світу 1
  crab: {
    name: 'Адмірал Крабобород', title: 'Володар Рифу', icon: '🦀',
    hp: 16500, dmg: 44, sp: 11.4, sc: 2.55, rew: 65000, boss: true, summon: [0.68, 0.36],
    atk: ['claw', 'charge', 'geyser', 'spiral', 'leap', 'wave'],
    look: { skin: '#e85a3c', shirt: '#1d2e6b', pants: '#151c3d', beard: '#f4f4f4', hat: '#14141c', claw: true, patch: true, cape: '#c92a2a', aura: '#ff6b4a' }
  },
  golem: {
    name: 'Кам\'яний Голем', title: 'Охоронець Храму', icon: '🗿',
    hp: 32000, dmg: 64, sp: 9.2, sc: 2.85, rew: 190000, boss: true, summon: [0.65, 0.32],
    atk: ['pound', 'quake', 'leap', 'boulders', 'charge'],
    look: { skin: '#7c828f', shirt: '#505663', pants: '#363b45', band: '#4ff3ff', club: true, beard: '#3a404a', glow: true, aura: '#4ff3ff' }
  },
  stormlord: {
    name: 'Володар Шторму', title: 'Цитадель Бурі', icon: '⛈',
    hp: 56000, dmg: 82, sp: 11.8, sc: 2.65, rew: 560000, boss: true, summon: [0.68, 0.34],
    atk: ['nova', 'bolts', 'crossbeam', 'spiral', 'charge', 'wave'],
    look: { skin: '#89a8ff', shirt: '#2b2066', pants: '#17113b', hat: '#14112e', sword: '#ffe954', cape: '#48c8ff', glow: true, aura: '#48c8ff' }
  },
  kraken: {
    name: 'Адмірал Кракен', title: 'Повелитель Безодні', icon: '🐙',
    hp: 95000, dmg: 98, sp: 10.6, sc: 2.95, rew: 1850000, boss: true, summon: [0.7, 0.38],
    atk: ['claw', 'tentacles', 'geyser', 'crossbeam', 'spiral', 'nova', 'leap'],
    look: { skin: '#9b6bd6', shirt: '#0f4f55', pants: '#0a2e33', beard: '#5b2a9a', hat: '#0b0b10', tent: true, sword: '#f05cff', cape: '#5b2a9a', aura: '#f05cff' }
  },

  // Боси Світу 2 (Нефритовий Архіпелаг)
  tiger: {
    name: 'Нефритовий Тигр', title: 'Мисливець Скелі', icon: '🐯',
    hp: 130000, dmg: 118, sp: 12.8, sc: 2.65, rew: 3200000, boss: true, summon: [0.62, 0.3],
    atk: ['claw', 'leap', 'charge', 'spiral', 'fan', 'wave'],
    look: { skin: '#38f5b0', shirt: '#0e4a44', pants: '#092d29', beard: '#e8fff5', claw: true, cape: '#ffd24c', glow: true, aura: '#38f5b0' }
  },
  keeper: {
    name: 'Хранитель Печатки', title: 'Обсидіанова Пагода', icon: '👹',
    hp: 240000, dmg: 152, sp: 11.2, sc: 2.9, rew: 10500000, boss: true, summon: [0.66, 0.34],
    atk: ['pound', 'quake', 'boulders', 'crossbeam', 'nova', 'bolts'],
    look: { skin: '#382a3b', shirt: '#9c261c', pants: '#1f1821', hat: '#1a1216', club: true, cape: '#ff8a2a', glow: true, aura: '#ff6a1a' }
  },
  dragon: {
    name: 'Нефритовий Дракон', title: 'Трон Морського Дракона', icon: '🐉',
    hp: 440000, dmg: 195, sp: 12.0, sc: 3.25, rew: 32000000, boss: true, summon: [0.72, 0.44, 0.2],
    atk: ['tentacles', 'geyser', 'crossbeam', 'spiral', 'leap', 'boulders', 'nova', 'bolts'],
    look: { skin: '#26d99c', shirt: '#134e4a', pants: '#0a2e2c', beard: '#ffe169', hat: '#ffd24c', tent: true, sword: '#ffe169', cape: '#ff52d9', glow: true, aura: '#ffe169' }
  }
};

function makeHomeBase(worldId, scale) {
  const isW2 = worldId === 2;
  const fCol = isW2 ? '#ff4f2a' : '#ff6a1a';
  const fDark = isW2 ? '#591616' : '#6e2a12';
  const tCol = isW2 ? '#29f0b8' : '#3bb8ff';
  const tDark = isW2 ? '#124a4a' : '#1b355e';
  const p = isW2 ? 'w2_' : '';
  const k = scale;

  const fireDroppers = [
    { id: p + 'f_d1', x: -50, z: 34, val: 8 * k, col: fCol, el: 'fire', name: isW2 ? 'Драконяча Кузня' : 'Лавовий Дропер', price: 0, req: [] },
    { id: p + 'f_d2', x: -40, z: 34, val: 20 * k, col: '#ff962a', el: 'fire', name: isW2 ? 'Жаровий Котел' : 'Піч Жар-Птаха', price: 120 * k, req: [p + 'f_d1'] },
    { id: p + 'f_d3', x: -30, z: 34, val: 58 * k, col: '#ff3424', el: 'fire', name: isW2 ? 'Магмова Башта' : 'Метеорна Шахта', price: 950 * k, req: [p + 'f_up1'] },
    { id: p + 'f_can', x: -20, z: 34, val: 220 * k, col: '#2f2426', el: 'fire', cannon: true, name: isW2 ? 'Гармата Дракона' : 'Вогняна Гармата', price: 6800 * k, req: [p + 'f_d3'] }
  ];
  const thunderDroppers = [
    { id: p + 't_d1', x: 50, z: 34, val: 8 * k, col: tCol, el: 'thunder', name: isW2 ? 'Нефритовий Дзвін' : 'Іскровий Дропер', price: 0, req: [] },
    { id: p + 't_d2', x: 40, z: 34, val: 20 * k, col: '#7a9cff', el: 'thunder', name: isW2 ? 'Храм Резонансу' : 'Котушка Тесли', price: 120 * k, req: [p + 't_d1'] },
    { id: p + 't_d3', x: 30, z: 34, val: 58 * k, col: '#b78cff', el: 'thunder', name: isW2 ? 'Пілон Аврори' : 'Штормовий Кондуктор', price: 950 * k, req: [p + 't_up1'] },
    { id: p + 't_can', x: 20, z: 34, val: 220 * k, col: '#242c3b', el: 'thunder', cannon: true, name: isW2 ? 'Небесна Рейка' : 'Громова Рейка', price: 6800 * k, req: [p + 't_d3'] }
  ];
  const fireUpg = [
    { id: p + 'f_up1', x: -34, z: 26, k: 2, col: '#ffae2a', name: isW2 ? 'Лінза Лотоса x2' : 'Плавильник x2', price: 450 * k, req: [p + 'f_d2'] },
    { id: p + 'f_up2', x: -24, z: 26, k: 2.5, col: '#ff4f4f', name: isW2 ? 'Сонячна Брама x2.5' : 'Сонячна Призма x2.5', price: 13000 * k, req: [p + 'f_can'] }
  ];
  const thunderUpg = [
    { id: p + 't_up1', x: 34, z: 26, k: 2, col: '#6df0ff', name: isW2 ? 'Дзеркало Неба x2' : 'Вольт-Арка x2', price: 450 * k, req: [p + 't_d2'] },
    { id: p + 't_up2', x: 24, z: 26, k: 2.5, col: '#d65cff', name: isW2 ? 'Штормова Арка x2.5' : 'Громова Брама x2.5', price: 13000 * k, req: [p + 't_can'] }
  ];

  const items = [];

  // Вогняний конвеєр (рух зліва направо: -50 → -11)
  fireDroppers.forEach((d, idx) => {
    items.push({
      id: d.id, side: 'fire', name: d.name, icon: '🔥', price: d.price, req: d.req,
      btn: [d.x, 17], kind: idx === 0 ? 'belt_f' : 'dropper', d
    });
  });
  fireUpg.forEach(u => {
    items.push({ id: u.id, side: 'fire', name: u.name, icon: '💎', price: u.price, req: u.req, btn: [u.x, 17], kind: 'arch', u });
  });
  items.push({
    id: p + 'f_auto', side: 'fire', name: isW2 ? 'Дух-Збирач Вогню' : 'Авто-збір Вогню', icon: '📦',
    price: 24000 * k, req: [p + 'f_up2'], btn: [-11, 10], kind: 'auto_f'
  });

  // Громовий конвеєр (рух справа наліво: 50 → 11)
  thunderDroppers.forEach((d, idx) => {
    items.push({
      id: d.id, side: 'thunder', name: d.name, icon: '⚡', price: d.price, req: d.req,
      btn: [d.x, 17], kind: idx === 0 ? 'belt_t' : 'dropper', d
    });
  });
  thunderUpg.forEach(u => {
    items.push({ id: u.id, side: 'thunder', name: u.name, icon: '🔮', price: u.price, req: u.req, btn: [u.x, 17], kind: 'arch', u });
  });
  items.push({
    id: p + 't_auto', side: 'thunder', name: isW2 ? 'Дух-Збирач Грому' : 'Авто-збір Грому', icon: '📦',
    price: 24000 * k, req: [p + 't_up2'], btn: [11, 10], kind: 'auto_t'
  });

  // Спільні споруди острова
  items.push(
    { id: p + 'synergy', side: 'both', name: isW2 ? 'Нефритове Ядро (x1.6 дохід)' : 'Реактор Синергії (x1.6 дохід)', icon: '⚛', price: 1800 * k, req: [p + 'f_d2', p + 't_d2'], btn: [0, 14], kind: 'synergy', synK: 1.6 },
    { id: p + 'walls', side: 'both', name: isW2 ? 'Нефритовий Мур' : 'Стихійний Частокіл', icon: '🧱', price: 320 * k, req: [p + 'f_d1'], btn: [0, 2], kind: 'walls' },
    { id: p + 'sword', side: 'both', name: isW2 ? 'Зброярня Дракона' : 'Кузня Клинків', icon: '⚔', price: 1400 * k, req: [p + 'walls'], btn: [-16, -2], kind: 'sword' },
    { id: p + 'tavern', side: 'both', name: isW2 ? 'Чайна Пагода (+120/с)' : 'Таверна Стихії (+45/с)', icon: '🏮', price: 2800 * k, req: [p + 'synergy'], btn: [-34, -8], inc: 45 * k, kind: 'tavern' },
    { id: p + 'ship', side: 'both', name: isW2 ? 'Нефритовий Причал і Кораблі' : 'Спільний Причал і Кораблі', icon: '⛵', price: 4200 * k, req: [p + 'sword'], btn: [0, -45], kind: 'ship' },
    { id: p + 'shrine_f', side: 'fire', name: isW2 ? 'Вівтар Фенікса (+Вогонь)' : 'Амулет Вогню (урон +25%)', icon: '🔥', price: 9500 * k, req: [p + 'ship'], btn: [-20, -24], kind: 'shrine_f' },
    { id: p + 'shrine_t', side: 'thunder', name: isW2 ? 'Вівтар Громовержця (+Грім)' : 'Тотем Грому (урон +25%)', icon: '⚡', price: 9500 * k, req: [p + 'ship'], btn: [20, -24], kind: 'shrine_t' },
    { id: p + 'tower', side: 'both', name: isW2 ? 'Пагода Ліхтарів (+650/с)' : 'Стихійний Маяк (+260/с)', icon: '🗼', price: 22000 * k, req: [p + 'tavern'], btn: [34, -8], inc: 260 * k, kind: 'tower' },
    { id: p + 'statue', side: 'both', name: isW2 ? 'Монумент Дракона (+1800/с)' : 'Монумент Союзу (+700/с)', icon: '🏆', price: 65000 * k, req: [p + 'tower'], btn: [0, -14], inc: 700 * k, kind: 'statue' },
    { id: p + 'fort', side: 'both', name: isW2 ? 'Нефритова Цитадель (x1.5)' : 'Фортеця Стихії (x1.5)', icon: '🏰', price: 110000 * k, req: [p + 'statue', p + 'shrine_f', p + 'shrine_t'], btn: [0, -34], kind: 'fort' }
  );

  const belts = [
    {
      key: 'fire', gate: p + 'f_d1', auto: p + 'f_auto', wallet: 'fire', dir: 1,
      z: 26, startX: -50, end: -11, cx: -6.5, cz: 19, hx: -6.5, hz: 26, dt: 1.35,
      droppers: fireDroppers, upg: fireUpg
    },
    {
      key: 'thunder', gate: p + 't_d1', auto: p + 't_auto', wallet: 'thunder', dir: -1,
      z: 26, startX: 50, end: 11, cx: 6.5, cz: 19, hx: 6.5, hz: 26, dt: 1.35,
      droppers: thunderDroppers, upg: thunderUpg
    }
  ];

  return { items, belts, colors: { fCol, fDark, tCol, tDark } };
}

function addIslandFactory(items, belts, isl, cfg, worldPrefix) {
  const x = isl.x, z = isl.z, p = worldPrefix + 'i' + isl.idx;
  const dr = [0, 1, 2].map(k => ({
    id: p + ['_belt', '_d2', '_d3'][k],
    x: x - 20 + k * 10,
    z: z + 34,
    val: cfg.v * [1, 2.2, 4.8][k],
    col: ['#7a5230', isl.col, '#ff5238'][k],
    el: k % 2 === 0 ? 'fire' : 'thunder',
    cannon: k === 2
  }));
  const up = { id: p + '_up', x: x + 10, z: z + 27, k: 3, col: isl.accent || isl.col };
  belts.push({
    key: p, gate: p + '_belt', auto: p + '_auto', wallet: 'split', dir: 1,
    z: z + 27, startX: x - 20, end: x + 21, cx: x + 25, cz: z + 18, hx: x + 26, hz: z + 27, dt: 1.15,
    droppers: dr, upg: [up]
  });
  items.push(
    { id: p + '_belt', isl: isl.idx, side: 'both', name: '🏭 Конвеєр острова', icon: '🏭', price: cfg.price, req: [], btn: [x - 20, z + 18], kind: 'isl_belt', dr, ix: x, iz: z },
    { id: p + '_d2', isl: isl.idx, side: 'both', name: '⚙ Дропер II', icon: '⚙', price: cfg.price * 2, req: [p + '_belt'], btn: [x - 10, z + 18], kind: 'isl_drop', d: dr[1] },
    { id: p + '_up', isl: isl.idx, side: 'both', name: '💎 Огранка x3', icon: '💎', price: cfg.price * 4, req: [p + '_d2'], btn: [x + 10, z + 18], kind: 'isl_arch', u: up },
    { id: p + '_d3', isl: isl.idx, side: 'both', name: '💣 Гармата-дропер', icon: '💣', price: cfg.price * 7, req: [p + '_up'], btn: [x, z + 18], kind: 'isl_drop', d: dr[2] },
    { id: p + '_auto', isl: isl.idx, side: 'both', name: '📦 Авто-розподіл (50/50)', icon: '📦', price: cfg.price * 10, req: [p + '_d3'], btn: [x + 15, z + 7], kind: 'isl_auto', ix: x, iz: z }
  );
}

function buildWorlds() {
  // СВІТ 1: СОЛОНІ МОРЯ
  const w1Home = makeHomeBase(1, 1);
  const w1Islands = [
    { idx: 0, name: 'База Вогню і Грому', theme: 'home_el', x: 0, z: 0, r: 68, col: '#4f9c45', sand: '#ead39c', accent: '#ff7b24' },
    { idx: 1, name: 'Острів Бандитів', theme: 'bandit', x: -85, z: -225, r: 48, col: '#79a83a', sand: '#edd69d', accent: '#d9a12b' },
    { idx: 2, name: 'Риф Крабоборода', theme: 'crab', x: 205, z: -200, r: 54, col: '#8d7a68', sand: '#d9be92', accent: '#e85a3c', bossType: 'crab', reward: 'crab_armor', cap: { stars: 1, bonus: 80000, hk: 1.0, dk: 1.0, rk: 1, waves: [{ crab: 1 }] } },
    { idx: 3, name: 'Кокосова Бухта', theme: 'coco', x: -335, z: -65, r: 60, col: '#52bd48', sand: '#f2dea8', accent: '#2f9e32', reward: 'coco_forge', cap: { stars: 1, bonus: 65000, hk: 1.25, dk: 1.15, rk: 4, waves: [{ melee: 4 }, { melee: 4, gunner: 2 }, { melee: 4, gunner: 3, brute: 1 }] }, factory: { price: 22000, v: 460 } },
    { idx: 4, name: 'Крижаний Ікол', theme: 'ice', x: -360, z: -430, r: 62, col: '#e2f2ff', sand: '#b3dbf2', accent: '#4eb3f2', reward: 'ice_blade', cap: { stars: 2, bonus: 420000, hk: 2.1, dk: 1.55, rk: 18, waves: [{ melee: 5, gunner: 2 }, { melee: 5, bomber: 3 }, { melee: 4, gunner: 3, brute: 2 }] }, factory: { price: 180000, v: 3200 } },
    { idx: 5, name: 'Попільний Острів', theme: 'volcano', x: 40, z: -535, r: 64, col: '#5c5059', sand: '#382e36', accent: '#ff5f1a', reward: 'ash_skill2', cap: { stars: 3, bonus: 1800000, hk: 3.1, dk: 2.0, rk: 85, waves: [{ melee: 5, bomber: 3 }, { gunner: 4, bomber: 3, brute: 1 }, { melee: 5, gunner: 3, bomber: 2, brute: 2 }] }, factory: { price: 1100000, v: 18000 } },
    { idx: 6, name: 'Храм Морських Скель', theme: 'temple', x: 465, z: -130, r: 58, col: '#697c74', sand: '#b8b099', accent: '#4ff3ff', bossType: 'golem', reward: 'rune_armor', cap: { stars: 3, bonus: 2200000, hk: 1.0, dk: 1.0, rk: 1, waves: [{ melee: 4, gunner: 2 }, { golem: 1 }] } },
    { idx: 7, name: 'Затонулий Маяк', theme: 'ruin', x: -165, z: -690, r: 56, col: '#4a7a78', sand: '#9eb8b2', accent: '#35d0ff', reward: 'tide_sword', cap: { stars: 4, bonus: 5500000, hk: 4.1, dk: 2.45, rk: 220, waves: [{ gunner: 4, bomber: 3 }, { melee: 5, brute: 2, bomber: 2 }, { melee: 6, gunner: 4, brute: 3 }] } },
    { idx: 8, name: 'Цитадель Бурі', theme: 'storm', x: 430, z: -425, r: 62, col: '#4d4a7a', sand: '#2e2b4f', accent: '#ffe954', bossType: 'stormlord', reward: 'storm_ult', cap: { stars: 4, bonus: 9000000, hk: 1.0, dk: 1.0, rk: 1, waves: [{ gunner: 4, bomber: 2 }, { stormlord: 1 }] } },
    { idx: 9, name: 'Острів Безодні', theme: 'abyss', x: 300, z: -725, r: 70, col: '#553887', sand: '#24183d', accent: '#f05cff', bossType: 'kraken', reward: 'abyss_blade', final: true, cap: { stars: 5, bonus: 32000000, hk: 4.8, dk: 2.8, rk: 650, waves: [{ melee: 6, gunner: 3 }, { gunner: 4, bomber: 4, brute: 2 }, { kraken: 1 }] }, factory: { price: 8500000, v: 110000 } }
  ];
  w1Islands.forEach(isl => {
    if (isl.factory) addIslandFactory(w1Home.items, w1Home.belts, isl, isl.factory, '');
  });

  // СВІТ 2: НЕФРИТОВИЙ АРХІПЕЛАГ (повністю інший світ після Переродження)
  const w2Home = makeHomeBase(2, 12);
  const w2Islands = [
    { idx: 0, name: 'Нефритова Цитадель', theme: 'home_jade', x: 0, z: 0, r: 68, col: '#238c6e', sand: '#cfe8d2', accent: '#38f5b0' },
    { idx: 1, name: 'Сад Лотоса', theme: 'lotus', x: -100, z: -235, r: 50, col: '#35a87a', sand: '#e6e8c5', accent: '#ff8ad4' },
    { idx: 2, name: 'Скеля Нефритового Тигра', theme: 'tiger', x: 225, z: -210, r: 56, col: '#1f705c', sand: '#9fd4be', accent: '#38f5b0', bossType: 'tiger', reward: 'jade_armor', cap: { stars: 2, bonus: 15000000, hk: 1.0, dk: 1.0, rk: 1, waves: [{ spirit: 3 }, { tiger: 1 }] } },
    { idx: 3, name: 'Кришталева Лагуна', theme: 'lagoon', x: -345, z: -85, r: 60, col: '#26b0a6', sand: '#c5f5ee', accent: '#6cf8ff', reward: 'pearl_ring', cap: { stars: 2, bonus: 12000000, hk: 2.2, dk: 1.7, rk: 12, waves: [{ spirit: 4 }, { spirit: 4, samurai: 2 }, { spirit: 5, samurai: 3 }] }, factory: { price: 2400000, v: 26000 } },
    { idx: 4, name: 'Грот Мідних Дзвінків', theme: 'bells', x: -340, z: -430, r: 60, col: '#5c7c48', sand: '#d4be8a', accent: '#ffd24c', reward: 'jade_blade', cap: { stars: 3, bonus: 42000000, hk: 3.1, dk: 2.1, rk: 36, waves: [{ spirit: 4, samurai: 2 }, { samurai: 5 }, { spirit: 5, samurai: 4 }] }, factory: { price: 14000000, v: 185000 } },
    { idx: 5, name: 'Бамбукові Тераси', theme: 'bamboo', x: 20, z: -510, r: 62, col: '#48a84a', sand: '#cce0b4', accent: '#8cff66', reward: 'bamboo_s2', cap: { stars: 3, bonus: 95000000, hk: 4.0, dk: 2.5, rk: 90, waves: [{ samurai: 4, bomber: 3 }, { spirit: 5, samurai: 4 }, { samurai: 6, brute: 2 }] } },
    { idx: 6, name: 'Обсидіанова Пагода', theme: 'pagoda', x: 455, z: -265, r: 62, col: '#3b2b3d', sand: '#231926', accent: '#ff702a', bossType: 'keeper', reward: 'obs_armor', cap: { stars: 4, bonus: 160000000, hk: 1.0, dk: 1.0, rk: 1, waves: [{ samurai: 4, spirit: 2 }, { keeper: 1 }] }, factory: { price: 62000000, v: 850000 } },
    { idx: 7, name: 'Острів Зоряної Черепахи', theme: 'turtle', x: -120, z: -695, r: 62, col: '#2d3f7a', sand: '#7891cf', accent: '#ffe169', reward: 'star_katana', cap: { stars: 4, bonus: 320000000, hk: 5.5, dk: 3.2, rk: 240, waves: [{ samurai: 5, spirit: 4 }, { samurai: 6, brute: 3 }, { spirit: 6, samurai: 5, brute: 2 }] } },
    { idx: 8, name: 'Трон Морського Дракона', theme: 'dragon', x: 315, z: -670, r: 72, col: '#184e4a', sand: '#0f2f2e', accent: '#ff52d9', bossType: 'dragon', reward: 'dragon_crown', final: true, cap: { stars: 5, bonus: 900000000, hk: 6.2, dk: 3.4, rk: 420, waves: [{ spirit: 5, samurai: 3 }, { samurai: 6, brute: 2 }, { dragon: 1 }] } }
  ];
  w2Islands.forEach(isl => {
    if (isl.factory) addIslandFactory(w2Home.items, w2Home.belts, isl, isl.factory, 'w2_');
  });

  return {
    1: {
      id: 1,
      name: 'Солоні Моря',
      subtitle: 'Світ I · Вогонь і Грім',
      palette: {
        waterDeep: [0.02, 0.25, 0.56],
        waterShallow: [0.06, 0.62, 0.78],
        waterFoam: [0.92, 0.98, 1.0],
        dayFog: [0.64, 0.85, 0.98],
        sunsetFog: [0.92, 0.58, 0.42],
        nightFog: [0.03, 0.06, 0.16],
        dayTint: [1.0, 1.0, 0.98],
        sunsetTint: [1.05, 0.82, 0.72],
        nightTint: [0.42, 0.52, 0.82],
        skyZenith: [0.14, 0.48, 0.92],
        skyHorizon: [0.68, 0.88, 0.99],
        aurora: 0
      },
      bounds: { minX: -540, maxX: 640, minZ: -860, maxZ: 210 },
      islands: w1Islands,
      items: w1Home.items,
      belts: w1Home.belts,
      colors: w1Home.colors,
      homeSpawns: { fire: { x: -24, z: 0 }, thunder: { x: 24, z: 0 } },
      shipSpawns: { fire: { x: -12, z: -80 }, thunder: { x: 12, z: -80 } },
      rebirthGate: { item: 'fort', relic: 'abyss_blade' },
      campSpawns: [
        { type: 'melee', isl: 1, dx: 0, dz: 14 },
        { type: 'melee', isl: 1, dx: 15, dz: 2 },
        { type: 'melee', isl: 1, dx: -15, dz: -4 },
        { type: 'melee', isl: 1, dx: 6, dz: -15 },
        { type: 'gunner', isl: 1, dx: 20, dz: 20 },
        { type: 'gunner', isl: 1, dx: -22, dz: -18 },
        { type: 'bomber', isl: 1, dx: -8, dz: -26 },
        { type: 'brute', isl: 1, dx: 0, dz: -2 },
        { type: 'melee', isl: 2, dx: -22, dz: 10 },
        { type: 'melee', isl: 2, dx: 22, dz: 10 }
      ],
      prefix: ''
    },
    2: {
      id: 2,
      name: 'Нефритовий Архіпелаг',
      subtitle: 'Світ II · Землі Дракона',
      palette: {
        waterDeep: [0.01, 0.28, 0.26],
        waterShallow: [0.08, 0.72, 0.58],
        waterFoam: [0.85, 1.0, 0.94],
        dayFog: [0.54, 0.84, 0.78],
        sunsetFog: [0.88, 0.68, 0.42],
        nightFog: [0.02, 0.09, 0.11],
        dayTint: [0.96, 1.03, 0.97],
        sunsetTint: [1.06, 0.9, 0.7],
        nightTint: [0.42, 0.72, 0.68],
        skyZenith: [0.05, 0.34, 0.38],
        skyHorizon: [0.62, 0.89, 0.76],
        aurora: 1
      },
      bounds: { minX: -540, maxX: 640, minZ: -860, maxZ: 210 },
      islands: w2Islands,
      items: w2Home.items,
      belts: w2Home.belts,
      colors: w2Home.colors,
      homeSpawns: { fire: { x: -24, z: 0 }, thunder: { x: 24, z: 0 } },
      shipSpawns: { fire: { x: -12, z: -80 }, thunder: { x: 12, z: -80 } },
      rebirthGate: { item: 'w2_fort', relic: 'dragon_crown' },
      campSpawns: [
        { type: 'spirit', isl: 1, dx: 0, dz: 14 },
        { type: 'spirit', isl: 1, dx: 16, dz: -4 },
        { type: 'spirit', isl: 1, dx: -16, dz: -4 },
        { type: 'samurai', isl: 1, dx: 0, dz: -18 },
        { type: 'samurai', isl: 1, dx: 20, dz: 14 },
        { type: 'bomber', isl: 1, dx: -18, dz: 14 }
      ],
      prefix: 'w2_'
    }
  };
}

const WORLDS = buildWorlds();

// Авторитетний серверний рушій кімнати (працює однаково в Node Express+WS і в Cloudflare Durable Object).
const MAX_DROPS = 90;
const MAX_EVENTS = 48;
const MAX_PARTS_HAZARDS = 80;

const r1 = v => Math.round(v * 10) / 10;
const r2 = v => Math.round(v * 100) / 100;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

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
    this.wallets = { fire: 0, thunder: 0 };
    this.chests = { fire: 0, thunder: 0 };

    // Гравці: до 2 живих людей (одна на 'fire', одна на 'thunder')
    this.clients = new Map(); // id -> clientObj
    this.roles = { fire: null, thunder: null }; // client id або null (якщо бот)

    // Бот-напарник (активний, коли в кімнаті 1 гравець)
    this.bot = {
      active: false, role: 'thunder', name: 'Бот-напарник',
      x: 24, y: 0, z: 0, yaw: Math.PI, hp: 220, maxHp: 220,
      sx: 20, sz: -58, syaw: Math.PI,
      atk: 0, atkCd: 0, cd: [0, 0, 0], inv: 0, combat: 0, ship: false, walk: 0, amp: 0,
      buyCd: 1.5, ecoT: 0.8, colCd: 0, deadT: 0, away: false
    };

    // Стан симуляції світу
    this.uid = 1;
    this.enemies = [];
    this.drops = [];
    this.spawnT = {};
    this.shots = [];
    this.bombs = [];
    this.rings = [];
    this.spikes = [];
    this.beams = [];       // обертові хрестові промені босів
    this.pendingRings = []; // відкладені сейсмічні кільця (quake)
    this.spirals = [];     // спіральні черги снарядів (spiral)
    this.projectiles = []; // гравцеві вогняні кулі / метеори / орби
    this.cap = null;       // { islIdx, wave, t }
    this.tre = null;       // { x, z, islIdx, t }
    this.treT = 18;
    this.incomeT = 0;
    this.events = [];      // буфер візуальних подій на поточний тік
    this.time = 0;
    this.saveT = 0;
    this.dirtyMeta = false;
    this.started = false;

    this.initWorld(1, false);
  }

  get world() {
    return WORLDS[this.worldId] || WORLDS[1];
  }

  // Перший спавн / перемикання світу
  initWorld(worldId, keepRebirth = true) {
    this.worldId = WORLDS[worldId] ? worldId : 1;
    if (!keepRebirth) this.rebirth = 0;
    const W = this.world;
    this.owned.clear();
    this.captured.clear();
    this.relics.clear();
    this.wallets = { fire: 0, thunder: 0 };
    this.chests = { fire: 0, thunder: 0 };
    this.drops = [];
    this.spawnT = {};
    this.shots = [];
    this.bombs = [];
    this.rings = [];
    this.spikes = [];
    this.beams = [];
    this.pendingRings = [];
    this.spirals = [];
    this.projectiles = [];
    this.cap = null;
    this.tre = null;
    this.treT = 16;

    // Стартові безкоштовні дропери для обох крил
    for (const it of W.items) {
      if (it.price === 0 && it.req.length === 0) this.owned.add(it.id);
    }

    // Спавнимо стартових ворогів та нейтральні боси
    this.enemies = [];
    this.spawnCampEnemies();

    // Повертаємо всіх гравців та бота на нову базу
    for (const c of this.clients.values()) this.sendPlayerHome(c);
    this.syncBotRole();
    this.resetBot();
    this.dirtyMeta = true;
  }

  spawnCampEnemies() {
    const W = this.world;
    for (const sp of W.campSpawns) {
      const I = W.islands[sp.isl];
      if (!I) continue;
      this.mkEnemy(sp.type, sp.isl, I.x + sp.dx, I.z + sp.dz, { resp: 11, scale: this.enemyScale(sp.isl, false) });
    }
    // Початкові вільні боси на островах із босом (щоб можна було битися й поза хвилею, якщо не захоплено)
    for (const isl of W.islands) {
      if (isl.bossType && isl.cap && isl.cap.waves.length === 1 && isl.cap.waves[0][isl.bossType]) {
        // Крабобород тощо — стоїть одразу на острові як авторитетний бос
      }
    }
  }

  ascensionMult() {
    return Math.pow(2.2, this.rebirth);
  }

  worldIncomeMult() {
    const W = this.world;
    let m = this.ascensionMult();
    if (this.owned.has(W.prefix + 'fort')) m *= 1.5;
    return m;
  }

  synergyMult() {
    const W = this.world;
    if (!this.owned.has(W.prefix + 'synergy')) return 1;
    let fTier = 0, tTier = 0;
    const fIds = [W.prefix + 'f_d1', W.prefix + 'f_d2', W.prefix + 'f_d3', W.prefix + 'f_can'];
    const tIds = [W.prefix + 't_d1', W.prefix + 't_d2', W.prefix + 't_d3', W.prefix + 't_can'];
    fIds.forEach(id => { if (this.owned.has(id)) fTier++; });
    tIds.forEach(id => { if (this.owned.has(id)) tTier++; });
    return 1.6 + Math.min(fTier, tTier) * 0.15;
  }

  maxHp() {
    let hp = 220;
    for (const rid of this.relics) {
      const r = RELICS[rid];
      if (r && r.hp) hp += r.hp;
    }
    return hp;
  }

  damageReduction() {
    let dr = 0;
    for (const rid of this.relics) {
      const r = RELICS[rid];
      if (r && r.dr) dr += r.dr;
    }
    return Math.min(0.6, dr);
  }

  speedMult() {
    let s = 1;
    for (const rid of this.relics) {
      const r = RELICS[rid];
      if (r && r.spd) s += r.spd;
    }
    return s;
  }

  dmgMult(role) {
    const W = this.world;
    let k = 1;
    if (this.worldId === 2) k *= 2.8;
    k *= Math.pow(1.4, this.rebirth);
    for (const rid of this.relics) {
      const r = RELICS[rid];
      if (r && r.dmgK) k *= r.dmgK;
    }
    if (role === 'fire' && this.owned.has(W.prefix + 'shrine_f')) k *= 1.25;
    if (role === 'thunder' && this.owned.has(W.prefix + 'shrine_t')) k *= 1.25;
    return k;
  }

  enemyScale(islIdx, isBoss) {
    const base = Math.pow(1.55, this.rebirth);
    return isBoss ? base : base * (1 + islIdx * 0.04);
  }

  hasSkill(slot) {
    if (slot === 1) return true;
    for (const rid of this.relics) {
      const r = RELICS[rid];
      if (r && r.type === 'skill' && r.slot === slot) return true;
    }
    if (slot === 3 && this.relics.has('star_katana')) return true;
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

  // ---------- серіалізація / відновлення (для Durable Object Storage) ----------
  serialize() {
    return {
      worldId: this.worldId,
      rebirth: this.rebirth,
      owned: [...this.owned],
      captured: [...this.captured],
      relics: [...this.relics],
      wallets: { ...this.wallets },
      chests: { ...this.chests }
    };
  }

  loadSaved(data) {
    if (!data || typeof data !== 'object') return;
    if (data.worldId === 1 || data.worldId === 2) this.worldId = data.worldId;
    if (typeof data.rebirth === 'number' && data.rebirth >= 0) this.rebirth = Math.floor(data.rebirth);
    this.owned = new Set(Array.isArray(data.owned) ? data.owned : []);
    this.captured = new Set(Array.isArray(data.captured) ? data.captured : []);
    this.relics = new Set(Array.isArray(data.relics) ? data.relics : []);
    for (const it of this.world.items) {
      if (it.price === 0 && it.req.length === 0) this.owned.add(it.id);
    }
    if (data.wallets) {
      this.wallets.fire = Math.max(0, Number(data.wallets.fire) || 0);
      this.wallets.thunder = Math.max(0, Number(data.wallets.thunder) || 0);
    }
    if (data.chests && typeof data.chests === 'object') {
      this.chests = { fire: 0, thunder: 0, ...data.chests };
    }
    this.enemies = [];
    this.spawnCampEnemies();
  }

  // ---------- підключення клієнтів і вибір ролей ----------
  assignRole(preferred) {
    if ((preferred === 'fire' || preferred === 'thunder') && !this.roles[preferred]) return preferred;
    if (!this.roles.fire) return 'fire';
    if (!this.roles.thunder) return 'thunder';
    return null;
  }

  addClient(id, name, preferredRole, sendFn) {
    // Якщо перепідключився той самий id
    const existing = this.clients.get(id);
    if (existing) {
      existing.send = sendFn;
      existing.last = Date.now();
      if (name) existing.name = name.slice(0, 14);
      this.syncBotRole();
      existing.send(JSON.stringify(this.makeWelcome(existing)));
      this.dirtyMeta = true;
      return { ok: true, role: existing.role };
    }

    const role = this.assignRole(preferredRole);
    if (!role) {
      return { ok: false, reason: 'full' };
    }

    const sp = this.world.homeSpawns[role];
    const sh = this.world.shipSpawns[role];
    const c = {
      id,
      role,
      name: (name || (role === 'fire' ? 'Піромант' : 'Громовержець')).replace(/[<>&"'`]/g, '').slice(0, 14),
      x: sp.x, y: 0, z: sp.z, yaw: Math.PI,
      hp: this.maxHp(),
      ship: false, sx: sh.x, sz: sh.z, syaw: Math.PI,
      atk: 0, atkCd: 0, cd: [0, 0, 0], inv: 0, combat: 0,
      walk: 0, amp: 0, emoteV: 0, last: Date.now(),
      send: sendFn
    };
    this.clients.set(id, c);
    this.roles[role] = id;
    this.started = true;
    this.syncBotRole();

    c.send(JSON.stringify(this.makeWelcome(c)));
    this.pushEvent({ k: 'toast', txt: `${ROLES[role].icon} ${c.name} приєднався (${ROLES[role].name})`, col: ROLES[role].color });
    this.dirtyMeta = true;
    return { ok: true, role };
  }

  removeClient(id) {
    const c = this.clients.get(id);
    if (!c) return;
    this.clients.delete(id);
    if (this.roles[c.role] === id) this.roles[c.role] = null;
    this.syncBotRole();
    this.dirtyMeta = true;
    if (this.clients.size === 0) {
      this.cap = null;
      if (this.onPersist) this.onPersist(this.serialize());
    }
  }

  switchRole(client, wantRole) {
    if (wantRole !== 'fire' && wantRole !== 'thunder') return;
    if (client.role === wantRole) return;
    if (this.roles[wantRole]) {
      client.send(JSON.stringify({ t: 'toast', txt: 'Ця стихія вже зайнята напарником!', col: '#ff8a80' }));
      return;
    }
    this.roles[client.role] = null;
    client.role = wantRole;
    this.roles[wantRole] = client.id;
    this.syncBotRole();
    this.dirtyMeta = true;
    this.pushEvent({ k: 'toast', txt: `${client.name} обрав ${ROLES[wantRole].icon} ${ROLES[wantRole].name}`, col: ROLES[wantRole].color });
    client.send(JSON.stringify(this.makeWelcome(client)));
  }

  syncBotRole() {
    if (this.clients.size === 1) {
      const human = [...this.clients.values()][0];
      const botRole = human.role === 'fire' ? 'thunder' : 'fire';
      if (!this.bot.active || this.bot.role !== botRole) {
        this.bot.role = botRole;
        this.bot.name = botRole === 'fire' ? 'АІ Вогонь' : 'АІ Грім';
        this.resetBot();
      }
      this.bot.active = true;
    } else {
      this.bot.active = false;
    }
  }

  resetBot() {
    const sp = this.world.homeSpawns[this.bot.role];
    const sh = this.world.shipSpawns[this.bot.role];
    Object.assign(this.bot, {
      x: sp.x, y: 0, z: sp.z, yaw: Math.PI,
      sx: sh.x, sz: sh.z, syaw: Math.PI,
      hp: this.maxHp(), maxHp: this.maxHp(),
      atk: 0, atkCd: 0, cd: [0, 0, 0], inv: 1.2, combat: 0, ship: false, walk: 0, amp: 0,
      buyCd: 1.5, ecoT: 0.8, colCd: 0, deadT: 0
    });
  }

  sendPlayerHome(p) {
    const sp = this.world.homeSpawns[p.role];
    const sh = this.world.shipSpawns[p.role];
    p.x = sp.x; p.y = 0; p.z = sp.z; p.yaw = Math.PI;
    p.ship = false; p.sx = sh.x; p.sz = sh.z; p.syaw = Math.PI;
    p.hp = this.maxHp(); p.inv = 1.2; p.combat = 0;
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
    return {
      worldId: this.worldId,
      rebirth: this.rebirth,
      owned: [...this.owned],
      captured: [...this.captured],
      relics: [...this.relics],
      synergy: r2(this.synergyMult()),
      maxHp: this.maxHp(),
      dr: r2(this.damageReduction()),
      spd: r2(this.speedMult()),
      canRebirth: this.canRebirth(),
      incomeRate: {
        fire: Math.round(this.calcBeltRate('fire')),
        thunder: Math.round(this.calcBeltRate('thunder')),
        shared: Math.round(this.calcSharedRate())
      }
    };
  }

  calcBeltRate(walletKey) {
    const W = this.world;
    let total = 0;
    for (const b of W.belts) {
      if (!this.owned.has(b.gate)) continue;
      if (b.wallet !== walletKey && b.wallet !== 'split') continue;
      let k = 1;
      for (const u of b.upg) if (this.owned.has(u.id)) k *= u.k;
      let sum = 0;
      for (const d of b.droppers) if (this.owned.has(d.id)) sum += d.val * k / b.dt;
      const mult = this.worldIncomeMult() * this.synergyMult();
      total += b.wallet === 'split' ? sum * mult * 0.5 : sum * mult;
    }
    return total;
  }

  calcSharedRate() {
    let inc = 0;
    for (const it of this.world.items) if (it.inc && this.owned.has(it.id)) inc += it.inc;
    return inc * this.worldIncomeMult() * this.synergyMult() * 0.5;
  }

  // ---------- вхідні дії від клієнтів ----------
  handleMessage(clientId, msg) {
    const c = this.clients.get(clientId);
    if (!c || !msg || typeof msg !== 'object') return;
    c.last = Date.now();

    if (msg.t === 'm') {
      // Рух і позиція гравця (з валідацією меж карти)
      const B = this.world.bounds;
      if (typeof msg.x === 'number' && isFinite(msg.x)) c.x = clamp(msg.x, B.minX - 60, B.maxX + 60);
      if (typeof msg.y === 'number' && isFinite(msg.y)) c.y = clamp(msg.y, -5, 45);
      if (typeof msg.z === 'number' && isFinite(msg.z)) c.z = clamp(msg.z, B.minZ - 60, B.maxZ + 60);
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
      if (k === 'role') this.switchRole(c, msg.role);
      else if (k === 'atk') this.playerAttack(c);
      else if (k === 'sk') this.playerCast(c, msg.slot | 0);
      else if (k === 'buy') this.tryBuy(c, String(msg.id || ''));
      else if (k === 'collect') this.tryCollect(c, String(msg.key || ''));
      else if (k === 'cap') this.tryStartCap(c, msg.isl | 0);
      else if (k === 'home') { this.sendPlayerHome(c); this.pushEvent({ k: 'toast', to: c.id, txt: '🏠 Ти на базі', col: '#aee4ff' }); }
      else if (k === 'rebirth') this.tryRebirth(c);
      else if (k === 'reset') this.tryReset(c);
      else if (k === 'away') {
        c.away = !!msg.v;
        if (this.clients.size === 1 && this.bot.active) {
          this.bot.away = c.away;
          if (c.away) this.bot.amp = 0;
        }
      }
      else if (k === 'tre') this.tryClaimTreasure(c);
      else if (k === 'emo') { c.emoteV = ((c.emoteV >> 3) + 1) * 8 + (msg.id & 7); }
    }
  }

  tryBuy(c, itemId) {
    const it = this.world.items.find(q => q.id === itemId);
    if (!it || !this.itemVisible(it)) return;
    if (this.wallets[c.role] < it.price) {
      this.pushEvent({ k: 'no', to: c.id, txt: `Не вистачає ${Math.ceil(it.price - this.wallets[c.role])} монет` });
      return;
    }
    this.wallets[c.role] -= it.price;
    this.owned.add(it.id);
    this.dirtyMeta = true;
    const x = it.btn[0], z = it.btn[1];
    this.pushEvent({ k: 'buy', id: it.id, isl: it.isl ?? 0, x, z, name: it.name, by: c.name, role: c.role });
    this.pushEvent({ k: 'toast', txt: `${ROLES[c.role].icon} ${c.name} збудував: ${it.name}`, col: '#7dff8a' });
    if (this.onPersist) this.onPersist(this.serialize());
  }

  tryCollect(c, beltKey) {
    const v = Math.floor(this.chests[beltKey] || 0);
    if (v < 1) return;
    const b = this.world.belts.find(q => q.key === beltKey);
    if (!b) return;
    if (b.wallet === 'fire') {
      this.wallets.fire += v;
      this.chests[beltKey] = 0;
      this.pushEvent({ k: 'collect', x: b.cx, z: b.cz, v, role: 'fire' });
    } else if (b.wallet === 'thunder') {
      this.wallets.thunder += v;
      this.chests[beltKey] = 0;
      this.pushEvent({ k: 'collect', x: b.cx, z: b.cz, v, role: 'thunder' });
    } else {
      // Острівна скриня ділиться 50/50 + бонус коопу!
      const share = Math.floor(v * 0.55);
      this.wallets.fire += share;
      this.wallets.thunder += share;
      this.chests[beltKey] = 0;
      this.pushEvent({ k: 'collect', x: b.cx, z: b.cz, v: share, role: 'both' });
    }
  }

  tryStartCap(c, islIdx) {
    if (this.cap) return;
    const isl = this.world.islands[islIdx];
    if (!isl || !isl.cap || this.captured.has(islIdx)) return;
    if (Math.hypot(c.x - isl.x, c.z - (isl.z - 8)) > 19) return;
    this.cap = { islIdx, wave: 0, t: 2.8 };
    this.pushEvent({ k: 'cap_start', isl: islIdx, name: isl.name });
    this.pushEvent({ k: 'toast', txt: `⚔ Захоплення «${isl.name}» почалося!`, col: '#ff967a' });
  }

  tryRebirth(c) {
    if (!this.canRebirth()) return;
    const nextWorld = this.worldId === 1 ? 2 : 1;
    this.rebirth++;
    this.initWorld(nextWorld, true);
    this.pushEvent({ k: 'rebirth', worldId: nextWorld, rebirth: this.rebirth, by: c.name });
    this.pushEvent({
      k: 'toast',
      txt: `👑 ПЕРЕРОДЖЕННЯ! ${this.world.name} (x${r2(this.ascensionMult())})`,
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
    this.pushEvent({
      k: 'toast',
      txt: `🗑 ${c.name} скинув прогрес кімнати. Новий старт!`,
      col: '#ffb74d'
    });
    for (const cl of this.clients.values()) cl.send(JSON.stringify(this.makeWelcome(cl)));
    if (this.onPersist) this.onPersist(this.serialize());
  }

  tryClaimTreasure(c) {
    if (!this.tre || c.ship) return;
    if (Math.hypot(c.x - this.tre.x, c.z - this.tre.z) > 6.5) return;
    const rate = this.calcBeltRate('fire') + this.calcBeltRate('thunder') + this.calcSharedRate() * 2;
    const hasShip = this.owned.has(this.world.prefix + 'ship');
    const v = Math.round(Math.max(700 * (this.worldId === 2 ? 12 : 1), rate * (hasShip ? 120 : 60)));
    this.wallets.fire += Math.round(v * 0.6);
    this.wallets.thunder += Math.round(v * 0.6);
    this.pushEvent({ k: 'tre_claim', x: this.tre.x, z: this.tre.z, v: Math.round(v * 0.6), by: c.name });
    this.pushEvent({ k: 'toast', txt: `💎 ${c.name} знайшов скарб! +${Math.round(v * 0.6)} кожному`, col: '#6df0ff' });
    this.tre = null;
    this.treT = 55 + Math.random() * 40;
  }

  // ---------- бойова система та СТИХІЙНА СИНЕРГІЯ (Перевантаження!) ----------
  allActors() {
    const arr = [];
    for (const c of this.clients.values()) arr.push(c);
    if (this.bot.active) arr.push(this.bot);
    return arr;
  }

  playerAttack(p) {
    if (p.ship || p.atkCd > 0 || p.hp <= 0) return;
    p.atkCd = 0.4;
    p.atk = 0.3;
    const hasSword = this.owned.has(this.world.prefix + 'sword');
    const baseDmg = (hasSword ? 62 : 24) * this.dmgMult(p.role);
    let hits = 0;
    let best = null, bd = 1e9;
    for (const e of this.enemies) {
      if (e.dead) continue;
      const d = Math.hypot(e.x - p.x, e.z - p.z) - e.sc * 1.6;
      if (d < 7.2 && d < bd) { bd = d; best = e; }
    }
    this.pushEvent({ k: 'swing', role: p.role, x: p.x, y: p.y, z: p.z, a: p.yaw, sword: hasSword });
    if (!best) return;
    p.yaw = Math.atan2(best.x - p.x, best.z - p.z);
    for (const e of this.enemies) {
      if (e.dead) continue;
      const d = Math.hypot(e.x - p.x, e.z - p.z) - e.sc * 1.6;
      if (e === best || (hits < 4 && d < 7.2)) {
        hits++;
        this.damageEnemy(e, baseDmg, p.role, p.id || null);
      }
    }
  }

  playerCast(p, slot) {
    if (p.ship || p.hp <= 0 || slot < 1 || slot > 3) return;
    if (!this.hasSkill(slot)) return;
    const ab = ABILITIES[p.role][slot];
    if (!ab || p.cd[slot - 1] > 0) return;
    p.cd[slot - 1] = ab.cd;
    p.atk = 0.42;

    // Пошук найближчої цілі для автонаведення
    let best = null, bd = ab.range;
    for (const e of this.enemies) {
      if (e.dead) continue;
      const d = Math.hypot(e.x - p.x, e.z - p.z);
      if (d < bd) { bd = d; best = e; }
    }
    const tx = best ? best.x : p.x + Math.sin(p.yaw) * 24;
    const tz = best ? best.z : p.z + Math.cos(p.yaw) * 24;
    const ang = Math.atan2(tx - p.x, tz - p.z);
    p.yaw = ang;

    const dmg = ab.dmg * this.dmgMult(p.role);
    this.pushEvent({ k: 'cast', role: p.role, slot, kind: ab.kind, x: p.x, y: p.y + 3, z: p.z, tx, tz, a: ang });

    if (ab.kind === 'fireball') {
      this.projectiles.push({ kind: 'fireball', role: p.role, owner: p.id || null, x: p.x, y: p.y + 3, z: p.z, vx: Math.sin(ang) * 52, vz: Math.cos(ang) * 52, life: 1.4, rad: ab.rad, dmg });
    } else if (ab.kind === 'meteor') {
      this.projectiles.push({ kind: 'meteor', role: p.role, owner: p.id || null, x: tx, y: 45, z: tz, tx, tz, t: 0, dur: 0.72, rad: ab.rad, dmg });
    } else if (ab.kind === 'beam') {
      // Сонячний промінь: миттєво вражає всіх уздовж лінії
      for (const e of this.enemies) {
        if (e.dead) continue;
        const dx = e.x - p.x, dz = e.z - p.z;
        const proj = dx * Math.sin(ang) + dz * Math.cos(ang);
        const perp = Math.abs(dx * Math.cos(ang) - dz * Math.sin(ang));
        if (proj > -2 && proj < ab.range + 6 && perp < ab.rad + e.sc * 1.4) {
          this.damageEnemy(e, dmg, p.role, p.id || null);
        }
      }
      this.pushEvent({ k: 'beam', x: p.x, z: p.z, a: ang, len: ab.range, col: ab.col });
    } else if (ab.kind === 'bolt') {
      let hit = 0;
      for (const e of this.enemies) {
        if (e.dead) continue;
        if (Math.hypot(e.x - p.x, e.z - p.z) < ab.rad + 10) {
          hit++;
          this.pushEvent({ k: 'bolt', x: e.x, z: e.z, col: ab.col });
          this.damageEnemy(e, dmg, p.role, p.id || null);
        }
      }
      if (!hit) this.pushEvent({ k: 'bolt', x: tx, z: tz, col: ab.col });
    } else if (ab.kind === 'orb') {
      this.projectiles.push({ kind: 'orb', role: p.role, owner: p.id || null, x: p.x, y: p.y + 3.2, z: p.z, vx: Math.sin(ang) * 28, vz: Math.cos(ang) * 28, life: 2.2, tick: 0, rad: ab.rad, dmg: dmg * 0.42 });
    } else if (ab.kind === 'judgment') {
      for (const e of this.enemies) {
        if (e.dead) continue;
        if (Math.hypot(e.x - p.x, e.z - p.z) < ab.rad + 6) {
          this.pushEvent({ k: 'bolt', x: e.x, z: e.z, col: '#b78cff', big: 1 });
          this.damageEnemy(e, dmg, p.role, p.id || null);
        }
      }
      this.pushEvent({ k: 'shock', x: p.x, z: p.z, r: ab.rad, col: '#b78cff' });
    }
  }

  damageEnemy(e, rawDmg, role, ownerId, isOverload = false) {
    if (e.dead || e.gone) return;
    const stagMult = e.stagger > 0 ? 1.35 : 1;
    const dmg = Math.max(1, Math.round(rawDmg * stagMult));
    e.hp = Math.max(0, e.hp - dmg);
    e.flash = 0.16;
    if (role === 'fire' || role === 'thunder') {
      e.threat[role] = (e.threat[role] || 0) + dmg;
    }

    this.pushEvent({ k: 'hit', id: e.uid, x: e.x, y: 5.5 * e.sc + 1.5, z: e.z, dmg, role, ov: isOverload ? 1 : 0 });

    // Реакція ПЕРЕВАНТАЖЕННЯ (Вогонь + Грім!)
    if (!isOverload && (role === 'fire' || role === 'thunder')) {
      const opp = role === 'fire' ? 'thunder' : 'fire';
      if (e.marks[opp] > 0) {
        e.marks[opp] = 0;
        const ovDmg = Math.round(rawDmg * 2.15 + e.max * (e.boss ? 0.018 : 0.18));
        this.pushEvent({ k: 'overload', x: e.x, y: 3 * e.sc, z: e.z });
        if (!e.boss && e.stagger <= 0) e.stagger = 1.0;
        for (const q of this.enemies) {
          if (q.dead || q.gone) continue;
          if (Math.hypot(q.x - e.x, q.z - e.z) < 10 + e.sc * 2) {
            this.damageEnemy(q, ovDmg, 'both', ownerId, true);
          }
        }
      } else {
        e.marks[role] = 4.5;
      }
    }

    if (e.hp <= 0) {
      e.dead = e.resp || 0.01;
      const rew = Math.round(e.rew * this.ascensionMult());
      // Нагорода: більша частина вбивці, щедра частка напарнику!
      if (role === 'fire') {
        this.wallets.fire += Math.round(rew * 0.7);
        this.wallets.thunder += Math.round(rew * 0.45);
      } else if (role === 'thunder') {
        this.wallets.thunder += Math.round(rew * 0.7);
        this.wallets.fire += Math.round(rew * 0.45);
      } else {
        this.wallets.fire += Math.round(rew * 0.6);
        this.wallets.thunder += Math.round(rew * 0.6);
      }
      this.pushEvent({ k: 'kill', id: e.uid, x: e.x, y: 3, z: e.z, rew, boss: e.boss ? 1 : 0, name: e.name });
      if (e.boss) {
        this.pushEvent({ k: 'toast', txt: `🏆 ${e.name} переможений! +${rew} кожному`, col: '#ffe066' });
      }
    }
  }

  hurtActor(p, dmg) {
    if (p.ship || p.inv > 0 || p.hp <= 0 || p.deadT > 0) return;
    const real = Math.max(1, Math.round(dmg * (1 - this.damageReduction())));
    p.hp = Math.max(0, p.hp - real);
    p.inv = 0.45;
    p.combat = 4.0;
    this.pushEvent({ k: 'hurt', role: p.role, x: p.x, y: p.y + 4, z: p.z, dmg: real });
    if (p.hp <= 0) {
      if (p === this.bot) {
        p.deadT = 7.0;
        p.amp = 0;
        p.ship = false;
        p.combat = 0;
        this.pushEvent({ k: 'kill', id: 'bot', x: p.x, y: 2.5, z: p.z, boss: 0, name: p.name });
        this.pushEvent({ k: 'toast', txt: `💀 ${p.name} впав! Відродження через 7 с`, col: '#ff8a80' });
      } else {
        this.sendPlayerHome(p);
        this.pushEvent({ k: 'toast', to: p.id, txt: '💀 Повертаємо на базу!', col: '#ff8a80' });
      }
    }
  }

  // ---------- вороги та розумний ІІ босів ----------
  mkEnemy(type, isl, x, z, o = {}) {
    const T = ENEMY_TYPES[type] || ENEMY_TYPES.melee;
    const sc = o.scale || 1;
    const e = {
      uid: this.uid++,
      type, T, isl, hx: x, hz: z,
      max: Math.round(T.hp * sc * (o.hk || 1)),
      dmg: Math.round(T.dmg * sc * (o.dk || 1)),
      sp: T.sp, sc: T.sc,
      rew: Math.round(T.rew * (o.rk || 1)),
      boss: !!T.boss, name: T.name, title: T.title || '', icon: T.icon || '',
      resp: o.resp || 0, wave: !!o.wave, owner: o.owner || null, gone: false,
      x, z, hp: 0, dead: 0, yaw: 0, walk: 0, wind: 0, wmax: 1, atk: null,
      cd: 0.9, flash: 0, dash: 0, dx: 0, dz: 0, dsp: 0, hitDone: false,
      leapT: 0, leapDur: 0, leapY: 0, leapSX: x, leapSZ: z, leapTX: x, leapTZ: z,
      stagger: 0, phase: 0, ax: 0, az: 0, targetRole: null,
      threat: { fire: 0, thunder: 0 },
      marks: { fire: 0, thunder: 0 }
    };
    e.hp = e.max;
    this.enemies.push(e);
    return e;
  }

  resetEnemy(e) {
    Object.assign(e, {
      x: e.hx, z: e.hz, hp: e.max, dead: 0, yaw: 0, walk: 0, wind: 0, wmax: 1,
      atk: null, cd: 0.9, flash: 0, dash: 0, stagger: 0, phase: 0,
      leapT: 0, leapDur: 0, leapY: 0,
      threat: { fire: 0, thunder: 0 }, marks: { fire: 0, thunder: 0 }
    });
    for (const q of this.enemies) if (q.owner === e) q.gone = true;
  }

  reachOf(e) { return 3.3 + e.sc * 2.1; }

  pickTarget(e) {
    const I = this.world.islands[e.isl];
    if (!I) return null;
    const actors = this.allActors().filter(p => !p.ship && p.hp > 0 && Math.hypot(p.x - I.x, p.z - I.z) < I.r + 3);
    if (!actors.length) return null;
    if (actors.length === 1) return actors[0];
    if (e.boss) {
      // Бос б'є того, хто завдав більше загрози, але враховує відстань
      let best = actors[0], bs = -1;
      for (const a of actors) {
        const d = Math.hypot(a.x - e.x, a.z - e.z);
        const score = (e.threat[a.role] || 0) * 0.65 + (60 - Math.min(60, d)) * 45;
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
    const rage = e.boss && e.hp < e.max * 0.55;

    if (k === 'slash' || k === 'claw') {
      for (const p of this.allActors()) {
        if (!p.ship && Math.hypot(p.x - e.x, p.z - e.z) < this.reachOf(e) + 1.2 && p.y < 5 * e.sc) {
          this.hurtActor(p, dmg);
        }
      }
    } else if (k === 'dash' || k === 'charge') {
      const l = Math.hypot(e.ax - e.x, e.az - e.z) || 1;
      e.dx = (e.ax - e.x) / l; e.dz = (e.az - e.z) / l;
      e.dsp = k === 'charge' ? (rage ? 56 : 48) : 40;
      e.dash = k === 'charge' ? 0.78 : 0.48;
      e.hitDone = false; e.yaw = Math.atan2(e.dx, e.dz);
    } else if (k === 'shot') {
      this.shots.push({ x: e.x + Math.sin(ang) * 1.5 * e.sc, z: e.z + Math.cos(ang) * 1.5 * e.sc, y: 2.6, vx: Math.sin(ang) * 42, vz: Math.cos(ang) * 42, life: 2.2, dmg, c: '#ffe14a', s: 0.9 });
    } else if (k === 'fan') {
      const n = rage ? 4 : 3;
      for (let j = -n; j <= n; j++) {
        const a = ang + j * 0.23;
        this.shots.push({ x: e.x + Math.sin(a) * 1.5 * e.sc, z: e.z + Math.cos(a) * 1.5 * e.sc, y: 2.6, vx: Math.sin(a) * 32, vz: Math.cos(a) * 32, life: 2.4, dmg: dmg * 0.85, c: '#6df0ff', s: 1.35 });
      }
    } else if (k === 'bomb') {
      this.bombs.push({ sx: e.x, sz: e.z, x: e.ax, z: e.az, t: 0, dur: 1.05, dmg, rad: 6.5 });
    } else if (k === 'pound') {
      this.pushEvent({ k: 'shock', x: e.x, z: e.z, r: 11, col: '#ff8a2a' });
      for (const p of this.allActors()) if (!p.ship && Math.hypot(p.x - e.x, p.z - e.z) < 11 && p.y < 2.6) this.hurtActor(p, dmg * 1.25);
      if (e.boss) e.stagger = 0.85;
    } else if (k === 'wave') {
      this.rings.push({ x: e.x, z: e.z, r: 2.2, maxR: 38, spd: rage ? 29 : 24, dmg: dmg * 0.9, hit: {} });
    } else if (k === 'tentacles' || k === 'bolts') {
      const count = rage ? 8 : 6;
      const col = k === 'bolts' ? '#ffe954' : '#d65cff';
      for (let i = 0; i < count; i++) {
        const base = (i === 0 && target) ? target : e;
        const a = Math.random() * 6.283, q = i === 0 ? 0 : 6 + Math.random() * 14;
        this.spikes.push({ kind: k, x: base.x + Math.cos(a) * q, z: base.z + Math.sin(a) * q, t: -1.0 - i * 0.08, dmg, hit: {}, col });
      }
    } else if (k === 'boulders') {
      const count = rage ? 6 : 4;
      for (let i = 0; i < count; i++) {
        const base = target || e;
        const a = Math.random() * 6.283, q = i === 0 ? 0 : 5 + Math.random() * 15;
        this.bombs.push({ sx: base.x + Math.cos(a) * q, sz: base.z + Math.sin(a) * q, x: base.x + Math.cos(a) * q, z: base.z + Math.sin(a) * q, t: 0, dur: 1.15, dmg: dmg * 1.1, rad: 7.5, boulder: 1 });
      }
      if (e.boss) e.stagger = 0.95;
    } else if (k === 'nova') {
      const n = rage ? 22 : 16;
      for (let i = 0; i < n; i++) {
        const a = i / n * 6.283;
        this.shots.push({ x: e.x + Math.sin(a) * 2, z: e.z + Math.cos(a) * 2, y: 2.6, vx: Math.sin(a) * 27, vz: Math.cos(a) * 27, life: 2.6, dmg: dmg * 0.85, c: '#f05cff', s: 1.45 });
      }
      e.stagger = 0.65;
    } else if (k === 'geyser') {
      // Вогняні/водні/нефритові гейзери під гравцями й навколо боса
      const actors = this.allActors().filter(p => !p.ship && p.hp > 0 && p.deadT <= 0 && Math.hypot(p.x - e.x, p.z - e.z) < 60);
      const count = rage ? 7 : 5;
      const col = e.type === 'crab' ? '#2de0ff' : e.type === 'dragon' ? '#38f5b0' : '#d65cff';
      for (let i = 0; i < count; i++) {
        const base = actors.length ? actors[i % actors.length] : (target || e);
        const a = Math.random() * 6.283, q = i < actors.length ? 0 : 7 + Math.random() * 14;
        this.spikes.push({ kind: 'geyser', x: base.x + Math.cos(a) * q, z: base.z + Math.sin(a) * q, t: -1.05 - i * 0.14, dmg: dmg * 1.15, hit: {}, col });
      }
    } else if (k === 'spiral') {
      // Подвійна обертова спіраль куль
      const col = e.type === 'crab' ? '#ff7b4a' : e.type === 'stormlord' ? '#ffe954' : e.type === 'dragon' ? '#38f5b0' : '#f05cff';
      this.spirals.push({
        owner: e, x: e.x, z: e.z, ang: ang, waves: rage ? 9 : 7, timer: 0, interval: 0.16, dmg: dmg * 0.82, col
      });
    } else if (k === 'quake') {
      // Потрійна сейсмічна хвиля з різним інтервалом (потрібно перестрибувати!)
      this.pushEvent({ k: 'shock', x: e.x, z: e.z, r: 13, col: '#ff8a2a' });
      for (let i = 0; i < (rage ? 4 : 3); i++) {
        this.pendingRings.push({ x: e.x, z: e.z, delay: i * 0.52, spd: 25 + i * 3, maxR: 42, dmg: dmg * 0.92, col: i % 2 ? '#ff6a1a' : '#ffe14a' });
      }
      if (e.boss) e.stagger = 0.75;
    } else if (k === 'leap') {
      // Стрибок високо в повітря і нищівний удар по землі!
      const tx = target ? target.x : e.ax;
      const tz = target ? target.z : e.az;
      e.leapSX = e.x; e.leapSZ = e.z;
      e.leapTX = tx; e.leapTZ = tz;
      e.leapDur = rage ? 0.72 : 0.85;
      e.leapT = 0;
      e.leapY = 0.1;
      this.pushEvent({ k: 'toast', txt: `⚠ ${e.name} стрибає — розбігайтеся!`, col: '#ff967a' });
    } else if (k === 'crossbeam') {
      // 4-променевий обертовий плазмовий хрест!
      const col = e.type === 'stormlord' ? '#48c8ff' : e.type === 'keeper' ? '#ff6a1a' : e.type === 'dragon' ? '#ffe169' : '#f05cff';
      this.beams.push({
        owner: e, x: e.x, z: e.z, a: ang, spd: (Math.random() < 0.5 ? 1 : -1) * (rage ? 1.15 : 0.88),
        t: -0.95, dur: rage ? 2.4 : 1.9, len: 36, dmg: dmg * 0.95, hit: {}, col
      });
    }
  }

  // ---------- головний крок симуляції ----------
  step(dt) {
    if (this.clients.size === 0) {
      this.bot.amp = 0;
      this.bot.away = true;
      return;
    }
    const now = Date.now();
    const anyOnline = [...this.clients.values()].some(c => !c.away && now - (c.last || 0) <= 12000);
    if (!anyOnline) {
      // Усі гравці офлайн або згорнули гру — бот і симуляція стоять на паузі (АФК)
      this.bot.amp = 0;
      this.bot.away = true;
      return;
    }

    this.time += dt;
    const W = this.world;

    // 1. Кулдауни та регенерація HP гравців (і відродження бота!)
    if (this.bot.active && this.bot.deadT > 0) {
      this.bot.deadT = Math.max(0, this.bot.deadT - dt);
      if (this.bot.deadT <= 0) {
        this.resetBot();
        this.pushEvent({ k: 'toast', txt: `✨ ${this.bot.name} відродився на базі!`, col: '#7dff8a' });
      }
    }
    for (const p of this.allActors()) {
      if (p.deadT > 0) continue;
      p.atk = Math.max(0, p.atk - dt);
      p.atkCd = Math.max(0, p.atkCd - dt);
      p.inv = Math.max(0, p.inv - dt);
      p.combat = Math.max(0, p.combat - dt);
      for (let i = 0; i < 3; i++) p.cd[i] = Math.max(0, p.cd[i] - dt);
      const mh = this.maxHp();
      if (p.combat <= 0 && p.hp < mh) p.hp = Math.min(mh, p.hp + mh * 0.08 * dt);
    }

    // 2. Авторитетний ІІ бот-напарника у соло-режимі
    if (this.bot.active && this.bot.deadT <= 0) this.stepBot(dt);

    // 3. Дропери, конвеєри, полірувальники та синергія
    const synK = this.synergyMult();
    const wMult = this.worldIncomeMult();
    for (const b of W.belts) {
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
      const b = W.belts.find(q => q.key === o.bk);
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
          if (b.wallet === 'fire') this.wallets.fire += v;
          else if (b.wallet === 'thunder') this.wallets.thunder += v;
          else { this.wallets.fire += v * 0.55; this.wallets.thunder += v * 0.55; }
        } else {
          this.chests[b.key] = (this.chests[b.key] || 0) + v;
        }
        this.drops.splice(i, 1);
      }
    }

    // Пасивний дохід споруд (таверна, маяк, статуя, пагода)
    this.incomeT += dt;
    if (this.incomeT >= 1) {
      this.incomeT -= 1;
      const sh = this.calcSharedRate();
      if (sh > 0) {
        this.wallets.fire += sh;
        this.wallets.thunder += sh;
      }
    }

    // 4. Скарби
    if (!this.tre) {
      this.treT -= dt;
      if (this.treT <= 0) this.spawnTreasure();
    } else {
      this.tre.t += dt;
      if (this.tre.t > 210) { this.tre = null; this.treT = 30; }
    }

    // 5. Гравецькі снаряди (кулі, метеори, кульова блискавка)
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const pr = this.projectiles[i];
      if (pr.kind === 'fireball') {
        pr.x += pr.vx * dt; pr.z += pr.vz * dt; pr.life -= dt;
        let boom = pr.life <= 0;
        for (const e of this.enemies) if (!e.dead && Math.hypot(e.x - pr.x, e.z - pr.z) < 1.8 + e.sc * 1.4) boom = true;
        if (boom) {
          this.pushEvent({ k: 'boom', x: pr.x, y: pr.y, z: pr.z, r: pr.rad, col: '#ff6a1a' });
          for (const e of this.enemies) if (!e.dead && Math.hypot(e.x - pr.x, e.z - pr.z) < pr.rad + e.sc * 1.5) this.damageEnemy(e, pr.dmg, pr.role, pr.owner);
          this.projectiles.splice(i, 1);
        }
      } else if (pr.kind === 'meteor') {
        pr.t += dt;
        pr.y = Math.max(0, 45 * (1 - pr.t / pr.dur));
        if (pr.t >= pr.dur) {
          this.pushEvent({ k: 'boom', x: pr.tx, y: 1.5, z: pr.tz, r: pr.rad, col: '#ff3d1a', big: 1 });
          for (const e of this.enemies) if (!e.dead && Math.hypot(e.x - pr.tx, e.z - pr.tz) < pr.rad + e.sc * 1.5) this.damageEnemy(e, pr.dmg, pr.role, pr.owner);
          this.projectiles.splice(i, 1);
        }
      } else if (pr.kind === 'orb') {
        pr.x += pr.vx * dt; pr.z += pr.vz * dt; pr.life -= dt; pr.tick -= dt;
        if (pr.tick <= 0) {
          pr.tick = 0.34;
          for (const e of this.enemies) {
            if (!e.dead && Math.hypot(e.x - pr.x, e.z - pr.z) < pr.rad + e.sc) {
              this.pushEvent({ k: 'bolt', x: e.x, z: e.z, col: '#48c8ff' });
              this.damageEnemy(e, pr.dmg, pr.role, pr.owner);
            }
          }
        }
        if (pr.life <= 0) this.projectiles.splice(i, 1);
      }
    }

    // 6. Вороги та боси
    for (const e of this.enemies) {
      if (e.gone) continue;
      e.flash = Math.max(0, e.flash - dt);
      e.stagger = Math.max(0, e.stagger - dt);
      e.marks.fire = Math.max(0, e.marks.fire - dt);
      e.marks.thunder = Math.max(0, e.marks.thunder - dt);
      e.threat.fire = Math.max(0, e.threat.fire - dt * 12);
      e.threat.thunder = Math.max(0, e.threat.thunder - dt * 12);

      if (e.dead) {
        if (e.resp) { e.dead -= dt; if (e.dead <= 0) this.resetEnemy(e); }
        else e.gone = true;
        continue;
      }

      if (e.stagger > 0) { e.walk = 0; continue; }

      const I = W.islands[e.isl];
      const clampI = () => {
        const q = Math.hypot(e.x - I.x, e.z - I.z), m = I.r - 4;
        if (q > m) { e.x = I.x + (e.x - I.x) / q * m; e.z = I.z + (e.z - I.z) / q * m; }
      };

      // Перехід фази боса
      if (e.boss && e.phase < (e.T.summon || []).length && e.hp < e.max * e.T.summon[e.phase]) {
        e.phase++;
        this.pushEvent({ k: 'boss_phase', id: e.uid, x: e.x, z: e.z, name: e.name, phase: e.phase });
        this.pushEvent({ k: 'toast', txt: `⚠ ${e.name}: Фаза ${e.phase + 1}! Кличе підмогу`, col: '#ff8a80' });
        const subType = this.worldId === 2 ? 'spirit' : 'melee';
        for (let i = 0; i < 3; i++) {
          const a = i / 3 * 6.283;
          this.mkEnemy(subType, e.isl, e.x + Math.cos(a) * 10, e.z + Math.sin(a) * 10, { owner: e, scale: this.enemyScale(e.isl, false) });
        }
      }

      if (e.leapDur > 0) {
        e.leapT += dt;
        const k = Math.min(1, e.leapT / e.leapDur);
        e.x = e.leapSX + (e.leapTX - e.leapSX) * k;
        e.z = e.leapSZ + (e.leapTZ - e.leapSZ) * k;
        e.leapY = Math.sin(k * Math.PI) * 28;
        clampI();
        if (k >= 1) {
          e.leapDur = 0; e.leapY = 0;
          this.pushEvent({ k: 'boom', x: e.x, y: 1.5, z: e.z, r: 12, col: e.T.look?.aura || '#ff6a1a' });
          this.pushEvent({ k: 'shock', x: e.x, z: e.z, r: 14, col: e.T.look?.aura || '#ff6a1a' });
          this.rings.push({ x: e.x, z: e.z, r: 2.5, maxR: 34, spd: 28, dmg: e.dmg * 0.85, hit: {}, col: e.T.look?.aura || '#ff6a1a' });
          for (const p of this.allActors()) {
            if (!p.ship && Math.hypot(p.x - e.x, p.z - e.z) < 12.5 && p.y < 3.5) {
              this.hurtActor(p, e.dmg * 1.45);
            }
          }
          e.stagger = 0.7;
        }
        continue;
      }

      if (e.dash > 0) {
        e.dash -= dt; e.x += e.dx * e.dsp * dt; e.z += e.dz * e.dsp * dt; e.walk += dt * 16; clampI();
        if (!e.hitDone) {
          for (const p of this.allActors()) {
            if (!p.ship && Math.hypot(p.x - e.x, p.z - e.z) < 2.6 + e.sc * 1.4 && p.y < 5 * e.sc) {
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
        if (e.wind > 0.25 && target) { e.ax = target.x; e.az = target.z; e.yaw = Math.atan2(target.x - e.x, target.z - e.z); }
        e.wind -= dt;
        if (e.wind <= 0) {
          e.wind = 0;
          const rage = e.boss && e.hp < e.max * 0.55;
          e.cd = (e.boss ? 1.55 : 1.75) * (rage ? 0.72 : 1);
          this.execEnemyAttack(e, target);
        }
        continue;
      }

      if (target) {
        const d = Math.hypot(target.x - e.x, target.z - e.z);
        e.yaw = Math.atan2(target.x - e.x, target.z - e.z);
        const chase = e.wave || e.owner || d < (e.boss ? 48 : 28) || e.hp < e.max;
        if (chase) {
          if (e.cd <= 0 && d < (e.boss ? 44 : (e.T.range ? 32 : 24))) {
            const atks = e.T.atk;
            e.atk = atks[Math.random() * atks.length | 0];
            const rage = e.boss && e.hp < e.max * 0.55;
            e.wmax = e.wind = (e.boss ? 0.92 : 0.62) * (rage ? 0.85 : 1);
            e.ax = target.x; e.az = target.z; e.walk = 0;
            continue;
          }
          const want = e.T.range;
          let dir = 0;
          if (want) { if (d > want) dir = 1; else if (d < want * 0.48) dir = -0.55; }
          else if (d > this.reachOf(e) * 0.75) dir = 1;
          if (dir) {
            const k = dir * e.sp * dt / Math.max(d, 0.01);
            e.x += (target.x - e.x) * k; e.z += (target.z - e.z) * k; e.walk += dt * 9; clampI();
          } else e.walk = 0;
          continue;
        }
      }

      // Повернення додому та регенерація
      const dd = Math.hypot(e.hx - e.x, e.hz - e.z);
      if (dd > 0.8) {
        e.yaw = Math.atan2(e.hx - e.x, e.hz - e.z);
        e.x += (e.hx - e.x) / dd * e.sp * dt; e.z += (e.hz - e.z) / dd * e.sp * dt; e.walk += dt * 8;
      } else e.walk = 0;
      if (!e.wave && e.hp < e.max) e.hp = Math.min(e.max, e.hp + e.max * 0.05 * dt);
    }
    this.enemies = this.enemies.filter(e => !e.gone);

    // 7. Ворожі небезпеки (снаряди, бомби, кільця, щупальця/блискавки)
    this.stepHazards(dt);

    // 8. Хвилі захоплення островів
    this.stepCapture(dt);

    // 9. Періодичне збереження в DO storage
    this.saveT += dt;
    if (this.saveT >= 8 && this.onPersist) {
      this.saveT = 0;
      this.onPersist(this.serialize());
    }
  }

  nearestIslandIdx(x, z) {
    const isl = this.world.islands;
    for (let i = 0; i < isl.length; i++) {
      if (Math.hypot(x - isl[i].x, z - isl[i].z) <= isl[i].r + 12) return i;
    }
    return -1;
  }

  pickBotPurchase(curIsl, includeRemoteHome = false) {
    const b = this.bot;
    const W = this.world;
    const own = [];
    const shared = [];
    for (const it of W.items) {
      if (!this.itemVisible(it)) continue;
      const isl = it.isl ?? 0;
      const onScope = isl === curIsl || (includeRemoteHome && isl === 0);
      if (!onScope) continue;
      if (it.side === b.role) own.push(it);
      else if (it.side === 'both') shared.push(it);
    }
    own.sort((a, c) => a.price - c.price);
    shared.sort((a, c) => a.price - c.price);
    // Спочатку бот розвиває власне крило (дропери, полірувальники, авто-збір, святилище)
    const cash = this.wallets[b.role] || 0;
    if (own.length && shared.length) {
      if (cash >= own[0].price) return own[0];
      if (shared[0].price * 1.6 < own[0].price) return shared[0];
      return own[0];
    }
    if (own.length) return own[0];
    if (shared.length) return shared[0];
    return null;
  }

  stepBot(dt) {
    const b = this.bot;
    const human = [...this.clients.values()][0];
    if (!human || human.away || Date.now() - (human.last || 0) > 12000) {
      b.amp = 0;
      b.away = true;
      return;
    }
    b.away = false;
    const W = this.world;
    b.maxHp = this.maxHp();
    b.buyCd = Math.max(0, (b.buyCd || 0) - dt);
    b.colCd = Math.max(0, (b.colCd || 0) - dt);
    b.ecoT = (b.ecoT || 0) - dt;

    // 1. Супровід на кораблі: коли гравець кудись пливе, бот пливе поруч на власному кораблі
    const hasShip = this.owned.has(W.prefix + 'ship');
    if (human.ship && hasShip) {
      const side = b.role === 'fire' ? -15 : 15;
      const hAng = human.syaw || human.yaw || 0;
      const gx = human.x + Math.cos(hAng) * side - Math.sin(hAng) * 12;
      const gz = human.z - Math.sin(hAng) * side - Math.cos(hAng) * 12;
      if (!b.ship) {
        b.ship = true;
        b.x = gx; b.z = gz; b.y = 0;
      }
      const dx = gx - b.x, dz = gz - b.z, d = Math.hypot(dx, dz);
      if (d > 140) {
        b.x = gx; b.z = gz;
      } else if (d > 1.5) {
        const sp = Math.min(48, Math.max(24, d * 2.2));
        b.x += dx / d * sp * dt;
        b.z += dz / d * sp * dt;
      }
      const targetYaw = d > 4 ? Math.atan2(dx, dz) : hAng;
      let da = targetYaw - b.yaw;
      da = Math.atan2(Math.sin(da), Math.cos(da));
      b.yaw += da * Math.min(1, dt * 6);
      b.y = 0; b.amp = 0; b.walk = 0;
      b.sx = b.x; b.sz = b.z; b.syaw = b.yaw;

      // Поки пливемо, бот усе одно може віддалено забрати свою домашню скриню й докупити дропер
      if (b.ecoT <= 0) {
        b.ecoT = 3.2;
        const ownBelt = W.belts.find(q => q.wallet === b.role && this.owned.has(q.gate));
        if (ownBelt && (this.chests[ownBelt.key] || 0) >= 15) this.tryCollect(b, ownBelt.key);
        const want = this.pickBotPurchase(0, true);
        if (want && want.side === b.role && this.wallets[b.role] >= want.price && b.buyCd <= 0) {
          this.tryBuy(b, want.id);
          b.buyCd = 2.6;
        }
      }
      return;
    }

    // Висадка з корабля поруч із гравцем
    if (b.ship && !human.ship) {
      b.ship = false;
      b.y = 0;
      const offX = b.role === 'fire' ? -7 : 7;
      b.x = human.x + offX; b.z = human.z + 4;
      if (hasShip) {
        const sOff = b.role === 'fire' ? -14 : 14;
        b.sx = human.sx + sOff;
        b.sz = human.sz + 4;
        b.syaw = human.syaw || Math.PI;
      }
    }

    const humanIsl = this.nearestIslandIdx(human.x, human.z);
    const botIsl = this.nearestIslandIdx(b.x, b.z);

    // Якщо гравець опинився на іншому острові або занадто далеко — швидко переходимо до нього
    const distToHuman = Math.hypot(human.x - b.x, human.z - b.z);
    if ((humanIsl >= 0 && botIsl >= 0 && humanIsl !== botIsl) || distToHuman > 105) {
      const offX = b.role === 'fire' ? -7 : 7;
      b.x = human.x + offX; b.z = human.z + 4; b.y = human.y;
      b.walk = 0; b.amp = 0;
      if (hasShip && Math.hypot(b.sx - human.sx, b.sz - human.sz) > 90) {
        b.sx = human.sx + (b.role === 'fire' ? -14 : 14);
        b.sz = human.sz + 4;
        b.syaw = human.syaw || Math.PI;
      }
    }

    const curIsl = humanIsl >= 0 ? humanIsl : botIsl;

    // 2. Пошук ворогів і босів (приорітет — боси та хвиля захоплення!)
    let target = null, bestScore = 1e9;
    const capHere = this.cap && this.cap.islIdx === curIsl;
    for (const e of this.enemies) {
      if (e.dead || e.gone) continue;
      const dh = Math.hypot(e.x - human.x, e.z - human.z);
      const db = Math.hypot(e.x - b.x, e.z - b.z);
      const onCap = capHere && e.wave;
      if (onCap || dh < 58 || db < 42) {
        const score = (e.boss ? db - 25 : db) + (onCap ? -12 : 0);
        if (score < bestScore) { bestScore = score; target = e; }
      }
    }

    // Якщо є ворог — бот атакує, ухиляється від телеграфів боса й кидає стихійні скіли для ПЕРЕВАНТАЖЕННЯ
    if (target) {
      const dx = target.x - b.x, dz = target.z - b.z, d = Math.hypot(dx, dz);
      b.yaw = Math.atan2(dx, dz);
      const hitRange = 5.2 + target.sc * 1.25;
      const sp = 18.5 * this.speedMult();
      if (target.boss && target.wind > 0 && d < 12) {
        // Невеликий відхід убік під час удару боса
        const px = -dz / Math.max(1, d), pz = dx / Math.max(1, d);
        b.x += px * sp * 0.85 * dt;
        b.z += pz * sp * 0.85 * dt;
        b.walk += dt * 11; b.amp = 0.85;
      } else if (d > hitRange) {
        b.x += dx / Math.max(0.01, d) * sp * dt;
        b.z += dz / Math.max(0.01, d) * sp * dt;
        b.walk += dt * 11; b.amp = 0.85;
      } else {
        b.amp = 0;
        if (b.atkCd <= 0) this.playerAttack(b);
      }
      if (d < 38) {
        if (this.hasSkill(3) && b.cd[2] <= 0 && (target.boss || d < 24)) this.playerCast(b, 3);
        else if (this.hasSkill(2) && b.cd[1] <= 0) this.playerCast(b, 2);
        else if (b.cd[0] <= 0) this.playerCast(b, 1);
      }
      // Навіть у бою на чужому острові раз на кілька секунд бот підтримує власне крило вдома
      if (curIsl !== 0 && b.ecoT <= 0) {
        b.ecoT = 4.5;
        const ownBelt = W.belts.find(q => q.wallet === b.role && this.owned.has(q.gate));
        if (ownBelt && (this.chests[ownBelt.key] || 0) >= 20) this.tryCollect(b, ownBelt.key);
        const wantHome = this.pickBotPurchase(0, true);
        if (wantHome && wantHome.side === b.role && this.wallets[b.role] >= wantHome.price && b.buyCd <= 0) {
          this.tryBuy(b, wantHome.id);
          b.buyCd = 2.8;
        }
      }
      return;
    }

    // 3. Автономна гра тайкуна: збір скарбів, скринь та купівля дроперів / апгрейдів
    const moveTo = (tx, tz, stopDist, speed = 17.5) => {
      const dx = tx - b.x, dz = tz - b.z, d = Math.hypot(dx, dz);
      if (d > stopDist) {
        const sp = speed * this.speedMult();
        b.x += dx / Math.max(0.01, d) * sp * dt;
        b.z += dz / Math.max(0.01, d) * sp * dt;
        b.yaw = Math.atan2(dx, dz);
        b.walk += dt * 10.5;
        b.amp = 0.8;
        return false;
      }
      b.amp = 0;
      return true;
    };

    // 3a. Якщо поруч на цьому острові є скарб — бот біжить і забирає його для обох!
    if (this.tre && this.tre.islIdx === curIsl && Math.hypot(this.tre.x - b.x, this.tre.z - b.z) < 55) {
      if (moveTo(this.tre.x, this.tre.z, 4.2, 18.5)) this.tryClaimTreasure(b);
      return;
    }

    // 3b. Якщо бот на іншому острові (не на базі) — віддалено розвиває власне домашнє крило
    if (curIsl !== 0 && b.ecoT <= 0) {
      b.ecoT = 3.2;
      const ownBelt = W.belts.find(q => q.wallet === b.role && this.owned.has(q.gate));
      if (ownBelt && (this.chests[ownBelt.key] || 0) >= 15) this.tryCollect(b, ownBelt.key);
      const wantHome = this.pickBotPurchase(0, true);
      if (wantHome && wantHome.side === b.role && this.wallets[b.role] >= wantHome.price && b.buyCd <= 0) {
        this.tryBuy(b, wantHome.id);
        b.buyCd = 2.6;
      }
    }

    // 3c. На поточному острові (база або захоплений острів з фабрикою): реально підходить до скринь і купує кнопки!
    if (curIsl >= 0) {
      const I = W.islands[curIsl];
      const want = this.pickBotPurchase(curIsl, false);
      const beltHere = W.belts.find(q => {
        if (!this.owned.has(q.gate)) return false;
        if (curIsl === 0) return q.wallet === b.role;
        return q.wallet === 'split' && Math.hypot(q.cx - I.x, q.cz - I.z) < I.r + 12;
      });
      const chestVal = beltHere ? Math.floor(this.chests[beltHere.key] || 0) : 0;

      // Якщо вже вистачає монет на потрібний дропер/апгрейд — біжимо на кнопку і купуємо!
      if (want && this.wallets[b.role] >= want.price && b.buyCd <= 0) {
        if (moveTo(want.btn[0], want.btn[1], 4.2, 18.5)) {
          this.tryBuy(b, want.id);
          b.buyCd = 1.6;
        }
        return;
      }

      // Якщо у скрині є монети — біжимо збирати їх
      const needMore = want ? this.wallets[b.role] < want.price : true;
      const minCollect = needMore ? 1 : 25;
      if (beltHere && chestVal >= minCollect && b.colCd <= 0) {
        if (moveTo(beltHere.cx, beltHere.cz, 5.2, 18.0)) {
          this.tryCollect(b, beltHere.key);
          b.colCd = 1.2;
        }
        return;
      }

      // Якщо чекаємо на гроші вдома, стоїмо біля власної скрині/конвеєра, інакше — поруч із гравцем
      if (curIsl === 0 && beltHere && want && Math.hypot(human.x - I.x, human.z - I.z) < I.r + 6) {
        moveTo(beltHere.cx + (b.role === 'fire' ? -3.5 : 3.5), beltHere.cz - 2.5, 2.2, 15.5);
        return;
      }
    }

    // 4. Спокійний супровід поруч із гравцем
    const offX = b.role === 'fire' ? -7 : 7;
    const gx = human.x + offX, gz = human.z + 5;
    moveTo(gx, gz, 2.4, 17.5);
  }

  stepHazards(dt) {
    for (let i = this.shots.length - 1; i >= 0; i--) {
      const s = this.shots[i];
      s.x += s.vx * dt; s.z += s.vz * dt; s.life -= dt;
      for (const p of this.allActors()) {
        if (!p.ship && Math.hypot(p.x - s.x, p.z - s.z) < 1.5 + s.s * 0.6 && Math.abs(s.y - (p.y + 2.6)) < 2.8) {
          this.hurtActor(p, s.dmg); s.life = 0; break;
        }
      }
      if (s.life <= 0) this.shots.splice(i, 1);
    }
    for (let i = this.bombs.length - 1; i >= 0; i--) {
      const b = this.bombs[i];
      b.t += dt;
      if (b.t >= (b.dur || 1.1)) {
        this.pushEvent({ k: 'boom', x: b.x, y: 1.2, z: b.z, r: b.rad || 6.5, col: b.boulder ? '#9aa3b2' : '#ff5a00' });
        for (const p of this.allActors()) if (!p.ship && Math.hypot(p.x - b.x, p.z - b.z) < (b.rad || 6.5) && p.y < 3.6) this.hurtActor(p, b.dmg);
        this.bombs.splice(i, 1);
      }
    }
    for (let i = this.rings.length - 1; i >= 0; i--) {
      const r = this.rings[i];
      r.r += (r.spd || 25) * dt;
      for (const p of this.allActors()) {
        if (!p.ship && !r.hit[p.role] && Math.abs(Math.hypot(p.x - r.x, p.z - r.z) - r.r) < 1.4 && p.y < 2.0) {
          r.hit[p.role] = 1;
          this.hurtActor(p, r.dmg);
        }
      }
      if (r.r > (r.maxR || 38)) this.rings.splice(i, 1);
    }
    for (let i = this.spikes.length - 1; i >= 0; i--) {
      const q = this.spikes[i];
      q.t += dt;
      if (q.t >= 0 && !q.fired) {
        q.fired = 1;
        this.pushEvent({ k: q.kind === 'bolts' ? 'bolt' : q.kind === 'geyser' ? 'boom' : 'spike', x: q.x, y: 1.5, z: q.z, r: 6.5, col: q.col });
        for (const p of this.allActors()) if (!p.ship && Math.hypot(p.x - q.x, p.z - q.z) < (q.kind === 'geyser' ? 5.2 : 4.5) && p.y < 6) this.hurtActor(p, q.dmg);
      }
      if (q.t > (q.kind === 'geyser' ? 1.05 : 0.85)) this.spikes.splice(i, 1);
    }
    // Відкладені сейсмічні кільця (quake)
    for (let i = this.pendingRings.length - 1; i >= 0; i--) {
      const pr = this.pendingRings[i];
      pr.delay -= dt;
      if (pr.delay <= 0) {
        this.rings.push({ x: pr.x, z: pr.z, r: 2.2, maxR: pr.maxR, spd: pr.spd, dmg: pr.dmg, hit: {}, col: pr.col });
        this.pushEvent({ k: 'shock', x: pr.x, z: pr.z, r: 10, col: pr.col });
        this.pendingRings.splice(i, 1);
      }
    }
    // Спіральні черги снарядів (spiral)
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
            vx: Math.sin(a) * 29, vz: Math.cos(a) * 29, life: 2.6, dmg: sp.dmg, c: sp.col, s: 1.4
          });
        }
        sp.ang += 0.36;
        if (sp.waves <= 0) this.spirals.splice(i, 1);
      }
    }
    // Обертові хрестові промені (crossbeam)
    for (let i = this.beams.length - 1; i >= 0; i--) {
      const bm = this.beams[i];
      if (bm.owner && (bm.owner.dead || bm.owner.gone)) { this.beams.splice(i, 1); continue; }
      if (bm.owner) { bm.x = bm.owner.x; bm.z = bm.owner.z; }
      bm.t += dt;
      if (bm.t >= 0) {
        bm.a += bm.spd * dt;
        for (const p of this.allActors()) {
          if (p.ship || p.deadT > 0 || p.hp <= 0) continue;
          for (let arm = 0; arm < 4; arm++) {
            const ang = bm.a + arm * (Math.PI / 2);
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
    // Захист від переповнення
    if (this.shots.length > MAX_PARTS_HAZARDS) this.shots.splice(0, this.shots.length - MAX_PARTS_HAZARDS);
  }

  stepCapture(dt) {
    if (!this.cap) return;
    const I = this.world.islands[this.cap.islIdx];
    const playersHere = this.allActors().filter(p => !p.ship && p.hp > 0 && Math.hypot(p.x - I.x, p.z - I.z) < I.r + 14);
    if (!playersHere.length) {
      // Всі пішли з острова — скидаємо захоплення
      for (const e of this.enemies) if (e.wave) e.gone = true;
      this.cap = null;
      this.shots = []; this.bombs = []; this.rings = []; this.spikes = [];
      this.beams = []; this.pendingRings = []; this.spirals = [];
      this.pushEvent({ k: 'toast', txt: 'Захоплення перервано — команда покинула острів', col: '#ff8a80' });
      return;
    }

    if (this.cap.t > 0) {
      this.cap.t -= dt;
      if (this.cap.t <= 0) {
        this.cap.t = 0;
        const w = I.cap.waves[this.cap.wave];
        for (const [type, n] of Object.entries(w)) {
          for (let j = 0; j < n; j++) {
            const a = Math.random() * 6.283, q = I.r * (0.35 + Math.random() * 0.35);
            const tx = I.x + Math.cos(a) * q, tz = I.z + Math.sin(a) * q;
            const boss = !!(ENEMY_TYPES[type] && ENEMY_TYPES[type].boss);
            this.mkEnemy(type, I.idx, tx, tz, {
              hk: boss ? 1 : I.cap.hk,
              dk: boss ? 1 : I.cap.dk,
              rk: boss ? 1 : I.cap.rk,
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
      // Острів захоплено!
      const cIdx = this.cap.islIdx;
      this.cap = null;
      this.captured.add(cIdx);
      const bonus = Math.round(I.cap.bonus * this.ascensionMult());
      this.wallets.fire += Math.round(bonus * 0.65);
      this.wallets.thunder += Math.round(bonus * 0.65);

      let rewardTxt = '';
      if (I.reward && !this.relics.has(I.reward)) {
        this.relics.add(I.reward);
        const rel = RELICS[I.reward];
        if (rel) {
          rewardTxt = rel.type === 'skill'
            ? ` · Нова здібність: ${rel.fireName} / ${rel.thunderName}!`
            : ` · Отримано: ${rel.name}!`;
        }
      }
      // Лікуємо команду
      for (const p of this.allActors()) p.hp = this.maxHp();
      this.dirtyMeta = true;
      this.pushEvent({ k: 'capture', isl: cIdx, x: I.x, z: I.z, bonus, reward: I.reward || null });
      this.pushEvent({ k: 'toast', txt: `🚩 ${I.name} — ВАШ!${rewardTxt}`, col: '#ffe066' });
      if (this.onPersist) this.onPersist(this.serialize());
      return;
    }

    this.cap.wave++;
    this.cap.t = 3.0;
    for (const p of this.allActors()) p.hp = Math.min(this.maxHp(), p.hp + this.maxHp() * 0.4);
    this.pushEvent({ k: 'toast', txt: `✅ Хвилю пройдено! +40% HP`, col: '#7dff8a' });
  }

  spawnTreasure() {
    const W = this.world;
    const hasShip = this.owned.has(W.prefix + 'ship');
    const idx = hasShip ? (1 + Math.floor(Math.random() * (W.islands.length - 1))) : 0;
    const I = W.islands[idx];
    const a = Math.random() * 6.283, q = I.r * (0.22 + Math.random() * 0.42);
    this.tre = { x: I.x + Math.cos(a) * q, z: I.z + Math.sin(a) * q, islIdx: idx, t: 0 };
    this.pushEvent({ k: 'toast', txt: `💎 На «${I.name}» з'явився скарб!`, col: '#6df0ff' });
  }

  // ---------- формування знімка стану для розсилки ----------
  buildSnapshot() {
    const players = [];
    for (const p of this.allActors()) {
      players.push([
        p.id || ('bot_' + p.role), p.role, p.name,
        r1(p.x), r1(p.y), r1(p.z), r2(p.yaw),
        Math.ceil(p.hp), p.ship ? 1 : 0, p.atk > 0 ? 1 : 0,
        r1(p.sx || 0), r1(p.sz || 0), r2(p.syaw || 0),
        p === this.bot ? 1 : 0, p.emoteV | 0,
        [r1(p.cd[0]), r1(p.cd[1]), r1(p.cd[2])],
        r2(p.amp || 0), r2(p.walk || 0), p.away ? 1 : 0, Math.ceil(p.deadT || 0)
      ]);
    }
    const enemies = [];
    for (const e of this.enemies) {
      if (e.dead || e.gone) continue;
      enemies.push([
        e.uid, e.type, e.isl, r1(e.x), r1(e.z), r2(e.yaw),
        Math.ceil(e.hp), e.max, r2(e.walk),
        e.wind > 0 ? r2(e.wind) : 0, r2(e.wmax), e.atk || '',
        r1(e.ax), r1(e.az), e.dash > 0 ? 1 : 0,
        e.flash > 0 ? 1 : 0, e.stagger > 0 ? 1 : 0,
        e.phase, e.marks.fire > 0 ? 1 : (e.marks.thunder > 0 ? 2 : 0),
        e.targetRole === 'fire' ? 1 : (e.targetRole === 'thunder' ? 2 : 0),
        e.boss ? 1 : 0, r1(e.leapY || 0), e.leapDur > 0 ? r1(e.leapTX) : 0, e.leapDur > 0 ? r1(e.leapTZ) : 0
      ]);
    }
    const drops = this.drops.map(o => [o.id, o.el, r1(o.x), r1(o.y), r1(o.z), o.n, Math.round(o.val)]);
    const shots = this.shots.map(s => [r1(s.x), r1(s.y), r1(s.z), s.c, s.s]);
    const bombs = this.bombs.map(b => [r1(b.sx), r1(b.sz), r1(b.x), r1(b.z), r2(b.t / (b.dur || 1.1)), b.rad || 6.5, b.boulder ? 1 : 0]);
    const rings = this.rings.map(r => [r1(r.x), r1(r.z), r1(r.r), r.col || '#ffe14a']);
    const spikes = this.spikes.map(q => [r1(q.x), r1(q.z), r2(q.t), q.col || '#d65cff', q.kind === 'geyser' ? 1 : 0]);
    const beams = this.beams.map(bm => [r1(bm.x), r1(bm.z), r2(bm.a), r2(bm.t), bm.len, bm.col]);
    const projs = this.projectiles.map(pr => [pr.kind, r1(pr.x), r1(pr.y), r1(pr.z), pr.rad, pr.t ? r2(pr.t / pr.dur) : 0]);

    const snap = {
      t: 'u',
      w: [Math.floor(this.wallets.fire), Math.floor(this.wallets.thunder)],
      ch: { fire: Math.floor(this.chests.fire || 0), thunder: Math.floor(this.chests.thunder || 0), ...Object.fromEntries(Object.entries(this.chests).map(([k, v]) => [k, Math.floor(v)])) },
      p: players,
      e: enemies,
      d: drops,
      sh: shots,
      bm: bombs,
      rg: rings,
      sp: spikes,
      bb: beams,
      pr: projs,
      cap: this.cap ? [this.cap.islIdx, this.cap.wave, r1(this.cap.t)] : null,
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
