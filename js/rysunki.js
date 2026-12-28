// Rysunki miejsc w arkadach. Klucz to „id” miejsca z dane.js.
// Miejsce bez rysunku dostaje samo niebo z latarnią (RYSUNKI.domyslny).
const RYSUNKI = (() => {
  const niebo = (a, b) => `<defs><linearGradient id="n${a.slice(1)}${b.slice(1)}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><path fill="url(#n${a.slice(1)}${b.slice(1)})" d="M0 0h200v260H0Z"/>`;
  const powtorz = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
  const luk = (x, y, w, h, c) => `<path fill="${c}" d="M${x} ${y}v${-(h - w / 2)}a${w / 2} ${w / 2} 0 0 1 ${w} 0v${h - w / 2}Z"/>`;
  const Z = "#d9b154", J = "#f4dc98", C = "#8d651f", T = "#a4472a", B = "#5a2c17", N = "#1a0e07";
  return {
    duomo: niebo("#6fb3c8", "#f8cf94") + `<circle cx="146" cy="70" r="20" fill="${J}"/><image href="img/duomo.svg" x="-8" y="45" width="216" height="205"/><path fill="${B}" d="M0 246h200v14H0Z"/>`,

    wieczerza: `<path fill="#3a1f10" d="M0 0h200v260H0Z"/><path fill="${B}" d="M0 0l60 62h80L200 0Z"/><path fill="#7a4526" d="M60 62h80v84H60Z"/>
      ${powtorz(5, i => `<path stroke="#3a1f10" stroke-width="2" d="M${i * 50} 0L${60 + i * 20} 62"/>`)}
      <path fill="#a9c0b4" d="M68 88h16v38H68ZM116 88h16v38h-16Z"/><path fill="${J}" d="M91 126V92a9 9 0 0 1 18 0v34Z"/>
      ${[8, 34, 156, 182].map(x => `<path fill="#24120a" d="M${x} 80h12v62H${x}Z"/>`).join("")}
      ${[[14, T], [32, "#4d6a62"], [50, Z], [68, "#7a3b52"], [132, "#4d6a62"], [150, T], [168, Z], [186, "#5d4a7a"]].map(([x, k]) => `<circle cx="${x}" cy="140" r="7.500" fill="#d9a77a"/><path fill="${k}" d="M${x - 11} 176v-18q11-14 22 0v18Z"/>`).join("")}
      <circle cx="100" cy="132" r="9" fill="#e6b98c"/><path fill="${T}" d="M80 176l12-32h8v32Z"/><path fill="#3f5f7a" d="M120 176l-12-32h-8v32Z"/>
      <path fill="#f3e8cd" d="M0 172h200v44H0Z"/><path fill="#cbb98c" d="M0 184h200v3H0ZM24 187h3v29h-3ZM96 187h3v29h-3ZM170 187h3v29h-3Z"/>
      ${powtorz(8, i => `<ellipse cx="${14 + i * 25}" cy="176" rx="7" ry="2.500" fill="${Z}"/>`)}<path fill="${N}" d="M0 216h200v44H0Z"/>`,

    galleria: `<path fill="#e9b95a" d="M0 0h200v260H0Z"/><path fill="#f7e3a8" d="M100 0a100 120 0 0 1 100 120H0A100 120 0 0 1 100 0Z"/>
      ${powtorz(9, i => `<path stroke="${C}" stroke-width="2" d="M100 118L${i * 25} ${i % 8 ? 0 : 60}"/>`)}${[30, 58, 88].map(q => `<path fill="none" stroke="${C}" stroke-width="2" d="M${100 - q} 120a${q} ${q * 1.1} 0 0 1 ${2 * q} 0"/>`).join("")}
      <path fill="${T}" d="M0 104l62 24v132H0Z"/><path fill="#7d3420" d="M200 104l-62 24v132h62Z"/><path fill="#c9973f" d="M62 128h76v132H62Z"/>
      ${luk(82, 236, 36, 86, "#fff3cf")}${[4, 26, 45].map((x, i) => luk(x, 236, 15 - i * 2, 72 - i * 8, "#3a1f10") + luk(200 - x - 15 + i * 2, 236, 15 - i * 2, 72 - i * 8, "#24120a")).join("")}
      <path fill="${J}" d="M0 146l62 10v4L0 151ZM200 146l-62 10v4l62-9Z"/><path fill="#e8d3a0" d="M62 236h76l62 24H0Z"/><path fill="${T}" d="M100 238l22 9-22 9-22-9Z"/><path fill="${Z}" d="M100 242l11 5-11 5-11-5Z"/>`,

    scala: `<path fill="#3a0f0c" d="M0 0h200v260H0Z"/>${[0, 1, 2].map(q => `<path fill="${Z}" d="M0 ${70 + q * 34}q100 26 200 0v9q-100 26-200 0Z"/>${powtorz(8, i => `<circle cx="${12 + i * 25}" cy="${64 + q * 34 + 11 - Math.abs(i - 3.5) * 2.6}" r="5" fill="#ffdf8c"/>`)}`).join("")}
      <path fill="none" stroke="${J}" stroke-width="2" d="M100 0v26"/><path fill="${J}" d="M74 38q26-22 52 0l-8 14H82Z"/>${powtorz(6, i => `<circle cx="${77 + i * 9.2}" cy="36" r="3.500" fill="#fff3cf"/>`)}
      <path fill="#8d1f1a" d="M0 0h52q-4 110-40 170 14 40 6 90H0ZM200 0h-52q4 110 40 170-14 40-6 90h18Z"/><path fill="#6d1512" d="M16 0h10q0 100-22 160L0 160V130Q16 70 16 0ZM184 0h-10q0 100 22 160h4v-30Q184 70 184 0Z"/>
      <path fill="${Z}" d="M3 156q12 0 22 12l-4 7Q12 164 0 164ZM197 156q-12 0-22 12l4 7q9-11 21-11Z"/><path fill="#c9973f" d="M18 206h164v8H18Z"/><path fill="${B}" d="M18 214h164v46H18Z"/><path fill="#f3e8cd" d="M94 176q6-8 12 0l8 30H86Z"/><circle cx="100" cy="168" r="5" fill="#e6b98c"/>`,

    brera: `<path fill="#5d2a1c" d="M0 0h200v260H0Z"/><path fill="#4a2015" d="M0 196h200v8H0Z"/><path fill="${N}" d="M0 204h200v56H0Z"/>
      <path fill="${C}" d="M42 44h124v136H42Z"/><path fill="${Z}" d="M38 40h124v136H38Z"/><path fill="${J}" d="M44 46h112v4H44ZM44 46h4v124h-4Z"/><path fill="#2a2016" d="M52 54h96v108H52Z"/><path fill="#5f5136" d="M52 54h40v108H52Z"/>
      <path fill="#7a2f22" d="M84 162V112q0-14 14-14t14 14l6 50Z"/><path fill="#6f9fb5" d="M106 162l4-52q14-4 20 14l14 38Z"/><circle cx="100" cy="90" r="9" fill="#e6b98c"/><path fill="#3a1f10" d="M86 86q12-18 26-4l-4 4Z"/><circle cx="113" cy="93" r="8" fill="#efc9a0"/><path fill="${T}" d="M112 85q14-2 10 16l-4-4Z"/>
      <path fill="#fff3cf" opacity=".12" d="M100 0L20 204h160Z"/><path fill="${Z}" d="M84 12h32v6H84Z"/><path fill="#c9973f" d="M50 226h100v6H50ZM58 232h5v18h-5ZM137 232h5v18h-5Z"/>`,

    castello: niebo("#6fb3c8", "#fbdda0") + `<circle cx="42" cy="78" r="15" fill="#ffe0a0"/>
      <path fill="#8d3f24" d="M0 156h200v104H0Z"/>${powtorz(10, i => `<path fill="#8d3f24" d="M${i * 21 - 3} 156v-12l5 4 5-4v12Z"/>`)}
      <path fill="${T}" d="M66 108h68v152H66Z"/><path fill="#7d3420" d="M112 108h22v152h-22Z"/>${powtorz(4, i => `<path fill="${T}" d="M${62 + i * 20} 108V94l7 5 7-5v14Z"/>`)}
      <path fill="#b9583a" d="M80 62h40v46H80Z"/><path fill="#7d3420" d="M106 62h14v46h-14Z"/><path fill="${T}" d="M86 40h28v22H86Z"/><path fill="#7d3420" d="M104 40h10v22h-10Z"/><path fill="${B}" d="M82 40l18-22 18 22Z"/><circle cx="100" cy="82" r="9" fill="#f3e8cd"/><path stroke="${N}" stroke-width="1.800" fill="none" d="M100 82v-6M100 82h4"/>
      ${luk(82, 260, 36, 74, N)}${luk(88, 260, 24, 60, "#e9b95a")}${[20, 154].map(x => luk(x, 212, 12, 26, N) + luk(x + 20, 212, 12, 26, N)).join("")}<path stroke="${Z}" stroke-width="2" d="M100 18V6"/><path fill="${T}" d="M100 6l14 4-14 4Z"/>`,

    sempione: niebo("#7fbccb", "#fbd593") + `<circle cx="100" cy="150" r="46" fill="#ffe9ad"/><path fill="#5d6231" d="M0 182q26-30 50-10 14-22 30 0h40q16-22 30 0 24-20 50 10v78H0Z"/>
      <path fill="#f0dcae" d="M46 116h108v114H46Z"/><path fill="#c7a76a" d="M118 116h36v114h-36Z"/><path fill="#fbeec9" d="M40 106h120v10H40Z"/><path fill="#e3c98f" d="M54 86h92v20H54Z"/>
      ${luk(80, 230, 40, 88, "#8a5a28")}${luk(84, 230, 36, 82, "#ffd98a")}${luk(54, 230, 18, 56, "#7a4c20")}${luk(128, 230, 18, 56, "#7a4c20")}
      <path fill="${B}" d="M78 86q2-12 8-12l4-8 4 9q6-9 10 0l4-9 5 9q8 0 9 11ZM100 66v-9q5-7 7 0v11Z"/><path fill="#3f4522" d="M0 230h200v30H0Z"/><path fill="#d9b98a" d="M84 230h32l26 30H58Z"/>`,

    ambrogio: niebo("#5fa6bf", "#f6d8a4") + `<path fill="#7d3420" d="M18 84h34v150H18Z"/><path fill="#9b4a2c" d="M18 84h20v150H18Z"/><path fill="${B}" d="M14 84l21-20 21 20Z"/>
      <path fill="#7d3420" d="M146 52h38v182h-38Z"/><path fill="#a9512f" d="M146 52h24v182h-24Z"/><path fill="${B}" d="M142 52l23-24 23 24Z"/>${[70, 112, 154].map(y => luk(153, y + 18, 9, 20, N) + luk(167, y + 18, 9, 20, N)).join("")}${luk(26, 112, 8, 18, N)}${luk(37, 112, 8, 18, N)}
      <path fill="#b9633d" d="M44 236V146l56-40 56 40v90Z"/><path fill="#93452a" d="M100 106l56 40v90h-56Z"/><path fill="none" stroke="#e9c07a" stroke-width="4" d="M42 148l58-42 58 42"/>
      ${[[52, 34], [70, 44], [89, 54], [112, 44], [131, 34]].map(([x, h]) => luk(x, 184, 17 + (x === 89 ? 5 : 0), h, N)).join("")}${powtorz(4, i => luk(50 + i * 26, 236, 21, 40, N))}<path fill="#d9a35c" d="M44 188h112v4H44Z"/><path fill="#c7a76a" d="M0 236h200v24H0Z"/>`,

    navigli: niebo("#79b9c9", "#fcd092") + `<path fill="${T}" d="M0 84h44v92H0Z"/><path fill="${Z}" d="M44 100h34v76H44Z"/><path fill="#8d3f24" d="M122 92h36v84h-36Z"/><path fill="#c9823f" d="M158 72h42v104h-42Z"/>
      <path fill="${B}" d="M0 84l6-9h34l8 9ZM42 100l6-8h26l6 8ZM118 92l6-8h30l6 8ZM154 72l6-9h40v9Z"/>
      ${[[8, 96], [26, 96], [8, 126], [26, 126], [51, 112], [65, 112], [51, 138], [65, 138], [129, 104], [143, 104], [129, 134], [143, 134], [166, 86], [182, 86], [166, 118], [182, 118]].map(([x, y], i) => `<path fill="${i % 3 ? "#3a1f10" : "#ffe0a0"}" d="M${x} ${y}h9v17h-9Z"/>`).join("")}
      <path fill="#3f8a8f" d="M0 176h200v84H0Z"/><path fill="${Z}" opacity=".45" d="M50 196h26v3H50ZM56 208h16v3H56ZM158 200h32v3h-32ZM164 214h20v3h-20Z"/><path fill="#ffe0a0" opacity=".5" d="M88 190h24v3H88ZM92 236h18v3H92Z"/>
      <path fill="#e3c98f" d="M30 180q70-62 140 0v10h-12q-58-44-116 0H30Z"/><path fill="#a9854a" d="M42 190q58-44 116 0l-4 3q-54-36-108 0Z"/><path fill="none" stroke="${N}" stroke-width="2" d="M32 170q68-58 136 0"/>${powtorz(9, i => `<path stroke="${N}" stroke-width="1.500" d="M${40 + i * 15} ${164 - (16 - (i - 4) ** 2) * 1.500}v14"/>`)}
      <path fill="${N}" d="M70 224h62l-9 14H79Z"/><path fill="${T}" d="M74 220h54v4H74Z"/>`,

    portanuova: niebo("#5fa6bf", "#f9dcab") + `<path fill="#4a5a60" d="M8 260V78l30-26v208Z"/><path fill="#6d8086" d="M8 78l30-26v14L8 92Z"/><path stroke="${J}" stroke-width="2.500" d="M38 52V8"/>
      ${[[58, 62, 58], [130, 96, 52]].map(([x, y, w]) => `<path fill="#5a4a3a" d="M${x} ${y}h${w}v${260 - y}h${-w}Z"/><path fill="#3a2f25" d="M${x + w * .6} ${y}h${w * .4}v${260 - y}h${-w * .4}Z"/>${powtorz(Math.floor((240 - y) / 21), i => `<path fill="#f3e8cd" d="M${x - 5 + (i % 2) * 6} ${y + 20 + i * 21}h${w * .7}v3h${-w * .7}Z"/><path fill="${i % 3 ? "#ffe0a0" : "#24303a"}" d="M${x + w * .45} ${y + 6 + i * 21}h9v11h-9Z"/><circle cx="${x + 3 + (i % 2) * 8}" cy="${y + 14 + i * 21}" r="7" fill="#6f7a3a"/><circle cx="${x + 14 + (i % 2) * 18}" cy="${y + 13 + i * 21}" r="8" fill="#555f2b"/><circle cx="${x + w - 6 - (i % 2) * 10}" cy="${y + 14 + i * 21}" r="6.500" fill="${i % 4 ? "#6f7a3a" : T}"/>`)}<circle cx="${x + 12}" cy="${y - 4}" r="8" fill="#6f7a3a"/><circle cx="${x + w - 14}" cy="${y - 5}" r="9" fill="#555f2b"/>`).join("")}
      <path fill="#3f4522" d="M0 240q50-14 100 0t100 0v20H0Z"/>`,

    domyslny: niebo("#6fb3c8", "#f8cf94") + `<path fill="${N}" d="M96 110h8v150h-8Z"/><path fill="#ffe9ad" d="M84 72h32l-6 34H90Z"/><path fill="${N}" d="M80 72l20-18 20 18Z"/>`
  };
})();
