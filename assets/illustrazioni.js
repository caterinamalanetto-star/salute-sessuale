/* Piccole illustrazioni animate: <main class="radar" data-ill="nome"> */
(function () {
  var S = {
    cal: '<rect class="ln" x="14" y="16" width="44" height="42" rx="4"/><path class="ln" d="M14 27h44M24 11v9M48 11v9"/>' +
         '<g class="ln">' + [0,1,2,3].map(function (r) { return [0,1,2,3,4].map(function (c) { return '<circle cx="' + (21 + c * 7.5) + '" cy="' + (33 + r * 6.5) + '" r=".8"/>'; }).join(""); }).join("") + '</g>' +
         '<circle class="dot f1" cx="28.5" cy="39.5" r="2.4"/><circle class="dot f2" cx="43.5" cy="46" r="2.4"/>',
    heart: '<path class="ac br tb" d="M36 56C20 45 15 36 18 28c3-7 12-8 18-1 6-7 15-6 18 1 3 8-2 17-18 28z"/>',
    people: '<circle class="ac" cx="24" cy="26" r="6"/><path class="ac" d="M14 56c0-9 4-15 10-15s10 6 10 15"/>' +
            '<g class="f1"><circle class="ln" cx="44" cy="29" r="5"/><path class="ln" d="M36 56c0-7 3-12 8-12s8 5 8 12"/></g>' +
            '<g class="f1" style="animation-delay:1.2s"><circle class="ln" cx="58" cy="31" r="4"/><path class="ln" d="M52 56c0-6 2-10 6-10s6 4 6 10"/></g>',
    glass: '<path class="ln" d="M24 12h24M24 60h24M27 12c0 12 18 14 18 24S27 48 27 60M45 12c0 12-18 14-18 24s18 12 18 24"/>' +
           '<path class="ac" d="M31 18h10c-1 5-4 7-5 9-1-2-4-4-5-9z" style="fill:var(--blue);stroke:none;opacity:.25"/>' +
           '<path class="ac fa" d="M36 30v18"/><path d="M29 58c2-4 4-6 7-6s5 2 7 6z" style="fill:var(--blue);opacity:.25"/>',
    phone: '<rect class="ln" x="23" y="10" width="26" height="52" rx="5"/><path class="ln" d="M33 15h6"/>' +
           '<rect class="ln f1" x="27" y="22" width="14" height="7" rx="3.5"/><rect class="ac f1" style="animation-delay:1.5s" x="31" y="33" width="14" height="7" rx="3.5"/>' +
           '<path class="ac f1" style="animation-delay:3s" d="M34 52c-3-2-5-4-5-6a2.4 2.4 0 0 1 5-1 2.4 2.4 0 0 1 5 1c0 2-2 4-5 6z"/>',
    bag: '<g class="fl"><path class="ln" d="M30 20c0-7 12-7 12 0"/><rect class="ln" x="20" y="20" width="32" height="38" rx="8"/>' +
         '<rect class="ac" x="26" y="38" width="20" height="12" rx="3"/><path class="ac" d="M33 38v3h6v-3"/></g>',
    pin: '<path class="ln" d="M10 54l16-7 20 7 16-7v12l-16 7-20-7-16 7z"/>' +
         '<g class="fl"><path class="ac" d="M36 44c-7-8-10-12-10-17a10 10 0 0 1 20 0c0 5-3 9-10 17z"/><circle class="ac" cx="36" cy="27" r="3.5"/></g>'
  };
  function add() {
    var m = document.querySelector(".radar[data-ill]"); if (!m) return;
    var k = m.getAttribute("data-ill"); if (!S[k]) return;
    var host = m.querySelector(".r-big") || m.querySelector("header");
    if (!host || host.querySelector(".r-ill")) return;
    var d = document.createElement("span");
    d.innerHTML = '<svg class="r-ill r-ill-' + k + '" viewBox="0 0 72 72" aria-hidden="true" focusable="false">' + S[k] + '</svg>';
    host.appendChild(d.firstChild);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", add); else add();
})();
