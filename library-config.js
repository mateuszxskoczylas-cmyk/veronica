// Lokalna konfiguracja biblioteki uzytkownika.
// Statusy: done = ukonczona, todo = do ukonczenia.
window.STEAM_HIDDEN_APPIDS = [271590, 739630, 1144200, 377160, 2101960, 2668510, 1259420];

// Indywidualne statusy dla filtra Steam.
window.STEAM_STATUSES = Object.assign(window.STEAM_STATUSES || {}, {
  "4115450": "done",
  "582160": "done",
  "2208920": "done",
  "1086940": "todo",
  "1091500": "todo",
  "990080": "done",
  "1245620": "todo",
  "2215430": "todo",
  "4354570": "todo",
  "2322010": "todo",
  "3240220": "done",
  "920210": "done",
  "1817070": "done",
  "1817190": "done",
  "2651280": "done",
  "1174180": "todo",
  "2638890": "done",
  "1196590": "todo",
  "1636440": "done",
  "1888930": "done",
  "2531310": "done",
  "3558670": "todo",
  "1659420": "todo"
});

// Gry przed premiera pozostaja nieukonczone, ale wizualnie maja tylko czysta okladke.
// Po dacie premiery automatycznie pozostaja w statusie todo.
window.STEAM_RELEASE_DATES = {
  "4115450": "2026-10-29T02:00:00Z",
  "1636440": "2026-09-24T04:00:00Z",
  "3558670": "2027-02-12T18:00:00Z",
  "4354570": "2027-04-08T14:00:00Z"
};

// Indywidualne podmiany coverow.
window.STEAM_COVERS = window.STEAM_COVERS || {};
window.STEAM_COVERS[393080] = "https://cdn2.steamgriddb.com/grid/a3116fcb0ff78581d441a3de68287e73.png";

// Profil Steam uzywany w prawym gornym rogu.
(() => {
  const profileUrl = "https://steamcommunity.com/id/shinhati4/";
  const avatarUrl = "https://avatars.fastly.steamstatic.com/695c832b5e2b02942a76eff9c17af8d607d51879_full.jpg";

  const avatar = document.getElementById("avatar");
  avatar.closest("a").href = profileUrl;
  avatar.onerror = () => {
    avatar.remove();
    document.getElementById("avatarFallback").hidden = false;
  };
  avatar.src = avatarUrl;
})();

// Prosty 4-cyfrowy PIN dostepowy. Po wpisaniu czwartej cyfry sprawdza sie automatycznie.
(() => {
  const PIN = "4444";

  const style = document.createElement('style')
  style.textContent = `
    html:has(#pinGate[open]){overflow:hidden}
    #pinGate{position:fixed;inset:0;margin:0;padding:0;border:none;width:100%;height:100%;max-width:none;max-height:none;overflow:auto;color:#f6faff;background:#070a10;font:400 16px "Segoe UI",system-ui,sans-serif;transition:opacity .32s ease}
    #pinGate::backdrop{background:transparent}
    #pinGate .stage{position:relative;min-height:100%;display:grid;place-items:center;overflow:hidden;padding:32px 0;isolation:isolate}
    #pinGate .entry{text-align:center;animation:pinIn .45s ease-out;transition:transform .32s ease}
    #pinGate h1{font:400 clamp(18px,1.4vw,27px) system-ui;letter-spacing:.04em;margin:0 0 22px;color:#e2e8f4}
    #pinGate .code{position:relative;display:flex;gap:clamp(8px,1vw,18px)}
    #pinGate input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:text;font-size:20px;z-index:1}
    #pinGate i{width:min(17vw,clamp(58px,4.7vw,100px));aspect-ratio: .88;border-radius:14px;display:grid;place-items:center;background:#ffffff08;box-shadow:inset 0 0 0 1px #ffffff30;transition:transform .2s,box-shadow .2s,background .2s}
    #pinGate .code:focus-within i.next{background:#69baff23;box-shadow:inset 0 0 0 2px #adf1ff,0 0 16px #48baff16}
    #pinGate i:before{content:"";width:10%;aspect-ratio:1;border-radius:50%;background:#c2d6fa55;transition:transform .18s ease-out,background .18s}
    #pinGate i.filled:before{transform:scale(2.5);background:white;box-shadow:0 0 6px #93e8ff77}
    #pinGate .notice{height:24px;margin-top:20px;color:#ffb6bf;font-size:15px}
    #pinGate.invalid i{box-shadow:inset 0 0 0 2px #ff9aab}
    #pinGate.invalid .code{animation:pinShake .28s ease}
    #pinGate.done{opacity:0}
    #pinGate.done .entry{transform:scale(1.05)}
    @keyframes pinIn{from{transform:translateY(12px);opacity:0}}
    @keyframes pinShake{25%,75%{transform:translateX(-5px)}50%{transform:translateX(5px)}}
    @media(prefers-reduced-motion:reduce){#pinGate,#pinGate *,#pinGate i:before{animation:none!important;transition:none!important}}
  `
  document.head.append(style)
  const gate=document.createElement('dialog')
  gate.id='pinGate'
  gate.setAttribute('aria-labelledby','pinTitle')
  gate.innerHTML=`<div class="stage"><div class="entry">
    <h1 id="pinTitle">Wpisz PIN</h1>
    <div class="code">
      <input type="password" inputmode="numeric" autocomplete="off" aria-label="Czterocyfrowy PIN" autofocus>
      <i aria-hidden="true" class="next"></i><i aria-hidden="true"></i><i aria-hidden="true"></i><i aria-hidden="true"></i>
    </div>
    <div class="notice" role="status"></div>
  </div></div>`
  document.body.append(gate)
  const input=gate.querySelector('input'), notice=gate.querySelector('.notice')
  const slots=[...gate.querySelectorAll('i')]
  function paint(){
    slots.forEach((slot,i)=>{
      slot.classList.toggle('filled',i<input.value.length)
      slot.classList.toggle('next',i===input.value.length)
    })
  }
  gate.oncancel=e=>e.preventDefault()
  gate.onkeydown=e=>e.stopPropagation()
  gate.onclick=()=>{input.focus();input.setSelectionRange(input.value.length,input.value.length)}
  input.oninput=()=>{
    input.value=input.value.replace(/\D/g,'').slice(0,4)
    paint()
    notice.textContent=''
    if(input.value.length<4)return
    input.readOnly=true
    const ok=input.value===PIN
    input.value=''
    if(ok){
      gate.classList.add('done')
      document.dispatchEvent(new Event("library:unlock"))
      setTimeout(()=>{
        gate.close()
        gate.remove()
        document.querySelector('#pslib:not([hidden]) .selected, #grid .chosen')?.focus({preventScroll:true})
      },matchMedia('(prefers-reduced-motion: reduce)').matches?0:330)
    }else{
      gate.classList.add('invalid')
      notice.textContent='Błędny PIN. Spróbuj ponownie.'
      setTimeout(()=>{
        gate.classList.remove('invalid')
        input.readOnly=false
        paint()
        input.focus()
      },310)
    }
  }
  gate.showModal()
})()

