/* Piccole illustrazioni animate: <main class="radar" data-ill="nome"> */
(function () {
  var S = {
    cal: '<rect class="bg" x="12" y="16" width="48" height="44" rx="5"/><rect class="fg" x="12" y="16" width="48" height="11" rx="4"/>' +
         '<rect class="st" x="22" y="10" width="0.1" height="10"/><rect class="st" x="50" y="10" width="0.1" height="10"/>' +
         '<g class="page tb"><rect x="15" y="29" width="42" height="28" rx="2" style="fill:var(--bg)"/>' +
         '<rect class="gr" x="20" y="34" width="6" height="6" rx="1.5"/><rect class="bg" x="30" y="34" width="6" height="6" rx="1.5"/><rect class="bg" x="40" y="34" width="6" height="6" rx="1.5"/>' +
         '<rect class="bg" x="20" y="45" width="6" height="6" rx="1.5"/><rect class="fg" x="30" y="45" width="6" height="6" rx="1.5"/><rect class="bg" x="40" y="45" width="6" height="6" rx="1.5"/></g>',
    heart: '<g class="h tb"><path class="fg" d="M36 60 C14 44 10 32 16 24 C22 16 32 18 36 26 C40 18 50 16 56 24 C62 32 58 44 36 60Z"/></g>' +
           '<path class="st" d="M4 40h12l4-8 6 16 4-8h4" style="stroke:var(--ink-2);opacity:.6"/>',
    people: '<circle class="fg" cx="18" cy="28" r="7"/><path class="fg" d="M7 60c0-10 5-17 11-17s11 7 11 17z"/>' +
            '<g class="x tb" style="animation-delay:0s"><circle class="gr" cx="40" cy="32" r="5.5"/><path class="gr" d="M32 60c0-8 4-13 8-13s8 5 8 13z"/></g>' +
            '<g class="x tb" style="animation-delay:.5s"><circle class="gr" cx="58" cy="32" r="5.5"/><path class="gr" d="M50 60c0-8 4-13 8-13s8 5 8 13z"/></g>' +
            '<g class="x tb" style="animation-delay:1s"><circle class="bg" cx="49" cy="14" r="4.5"/><path class="bg" d="M43 34c0-6 3-10 6-10s6 4 6 10z"/></g>',
    glass: '<g class="g"><path class="st" d="M22 10h28M22 62h28M25 10c0 16 22 16 22 26S25 46 25 62M47 10c0 16-22 16-22 26s22 10 22 26"/>' +
           '<path class="fg top tb" d="M29 16h14c-1 9-7 12-7 16-0 -4-6-7-7-16z"/><path class="fg bot tb" d="M27 58h18c-2-7-6-10-9-11-3 1-7 4-9 11z"/>' +
           '<rect class="fg drip" x="35.2" y="38" width="1.6" height="4" rx=".8"/></g>' +
           '<text x="4" y="14" style="font:600 8px var(--sans);fill:var(--ink-2)">2000</text><text x="50" y="70" style="font:600 8px var(--sans);fill:var(--ink-2)">2025</text>',
    phone: '<g class="ph"><rect class="st" x="22" y="6" width="28" height="56" rx="5"/><rect x="31" y="10" width="10" height="2" rx="1" style="fill:var(--ink-2)"/>' +
           '<rect class="b bg tb" x="26" y="18" width="16" height="8" rx="4"/><rect class="b fg tb" style="animation-delay:.6s" x="30" y="30" width="16" height="8" rx="4"/>' +
           '<path class="b ac tb" style="animation-delay:1.2s" d="M31 52c-4-3-6-5-6-8a3 3 0 0 1 6-1 3 3 0 0 1 6 1c0 3-2 5-6 8z"/></g>',
    bag: '<ellipse class="gr sh" cx="36" cy="66" rx="16" ry="3"/><g class="bag"><path class="st" d="M28 18c0-8 16-8 16 0"/><rect class="fg" x="18" y="18" width="36" height="42" rx="9"/>' +
         '<rect x="24" y="38" width="24" height="14" rx="4" style="fill:var(--blue-2)"/><rect x="33" y="38" width="6" height="3" rx="1.5" style="fill:var(--bg)"/></g>',
    pin: '<path class="bg" d="M10 56l16-8 20 8 16-8v14l-16 8-20-8-16 8z"/>' +
         '<g class="pin"><path class="fg" d="M26 46c-6-8-9-12-9-16a9 9 0 0 1 18 0c0 4-3 8-9 16z"/><circle cx="26" cy="30" r="3" style="fill:var(--bg)"/></g>' +
         '<g class="pin pin2"><path class="gr" d="M46 52c-5-6-7-9-7-12a7 7 0 0 1 14 0c0 3-2 6-7 12z"/></g>' +
         '<g class="pin pin3"><path class="ac" d="M58 42c-4-5-6-8-6-10a6 6 0 0 1 12 0c0 2-2 5-6 10z"/></g>'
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
