/* Ilustrações SVG, logótipo e ícones (dados puros, sem lógica). */
/* =========================================================
   ILUSTRAÇÕES SVG (gradientes, sombras, brilhos, caras)
   ids reutilizados; art() torna-os únicos em cada render
   ========================================================= */
const F = { /* fragmentos reutilizáveis */
  blush:'<circle cx="74" cy="112" r="8" fill="#FF97A8" opacity=".55"/><circle cx="126" cy="112" r="8" fill="#FF97A8" opacity=".55"/>',
  eyes:'<circle cx="86" cy="100" r="7" fill="#3a2f2a"/><circle cx="114" cy="100" r="7" fill="#3a2f2a"/><circle cx="88" cy="98" r="2.2" fill="#fff"/><circle cx="116" cy="98" r="2.2" fill="#fff"/>',
  smile:'<path d="M85 116 Q100 132 115 116" fill="none" stroke="#3a2f2a" stroke-width="5.5" stroke-linecap="round"/>'
};
const ART = {
  sol:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="44%" r="62%"><stop offset="0" stop-color="#FFF7DB"/><stop offset="1" stop-color="#FFE6A6"/></radialGradient>
    <radialGradient id="bd" cx="42%" cy="36%" r="68%"><stop offset="0" stop-color="#FFE889"/><stop offset="1" stop-color="#FFB62E"/></radialGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <g stroke="#FFB62E" stroke-width="9" stroke-linecap="round">
    <line x1="156" y1="102" x2="184" y2="102"/><line x1="148" y1="130" x2="172" y2="144"/><line x1="128" y1="150" x2="142" y2="174"/>
    <line x1="100" y1="158" x2="100" y2="186"/><line x1="72" y1="150" x2="58" y2="174"/><line x1="51" y1="130" x2="27" y2="144"/>
    <line x1="44" y1="102" x2="16" y2="102"/><line x1="51" y1="74" x2="27" y2="60"/><line x1="72" y1="53" x2="58" y2="29"/>
    <line x1="100" y1="46" x2="100" y2="18"/><line x1="128" y1="53" x2="142" y2="29"/><line x1="148" y1="74" x2="172" y2="60"/></g>
    <circle cx="100" cy="102" r="52" fill="url(#bd)" stroke="#F59E0B" stroke-width="3"/>
    <ellipse cx="82" cy="84" rx="15" ry="10" fill="#fff" opacity=".45"/>${F.eyes}${F.smile}${F.blush}</svg>`,

  lua:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#EEF1FF"/><stop offset="1" stop-color="#D6DEFF"/></radialGradient>
    <linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF3B0"/><stop offset="1" stop-color="#FFD95A"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <circle cx="150" cy="58" r="4" fill="#fff"/><circle cx="156" cy="138" r="3" fill="#fff"/><circle cx="140" cy="150" r="2.5" fill="#fff"/>
    <path d="M128 32 A74 74 0 1 0 128 168 A58 58 0 1 1 128 32 Z" fill="url(#bd)" stroke="#F1C33C" stroke-width="4"/>
    <circle cx="92" cy="90" r="6.5" fill="#7a5a00"/><circle cx="94" cy="88" r="2" fill="#fff"/>
    <path d="M80 108 Q92 122 104 108" fill="none" stroke="#7a5a00" stroke-width="5.5" stroke-linecap="round"/>
    <circle cx="78" cy="102" r="7" fill="#FFB0A0" opacity=".5"/></svg>`,

  estrela:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#FFF8DC"/><stop offset="1" stop-color="#FFEBA8"/></radialGradient>
    <linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE164"/><stop offset="1" stop-color="#FFBE21"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <polygon points="100,26 122,80 180,84 135,120 150,178 100,146 50,178 65,120 20,84 78,80" fill="url(#bd)" stroke="#F1A81C" stroke-width="4" stroke-linejoin="round"/>
    ${F.eyes}${F.smile}<circle cx="76" cy="112" r="7" fill="#FF97A8" opacity=".5"/><circle cx="124" cy="112" r="7" fill="#FF97A8" opacity=".5"/></svg>`,

  nuvem:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#EAF6FF"/><stop offset="1" stop-color="#CFEBFF"/></radialGradient>
    <linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#E4F0FB"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <g fill="url(#bd)" stroke="#C4DCF0" stroke-width="3">
    <circle cx="70" cy="118" r="28"/><circle cx="104" cy="98" r="36"/><circle cx="140" cy="118" r="26"/>
    <rect x="56" y="116" width="98" height="34" rx="17"/></g>
    <circle cx="92" cy="104" r="6.5" fill="#5b6b7a"/><circle cx="120" cy="104" r="6.5" fill="#5b6b7a"/>
    <path d="M92 122 Q106 136 120 122" fill="none" stroke="#5b6b7a" stroke-width="5" stroke-linecap="round"/>
    <circle cx="80" cy="118" r="7" fill="#FF97A8" opacity=".5"/><circle cx="132" cy="118" r="7" fill="#FF97A8" opacity=".5"/></svg>`,

  flor:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#FFF0F6"/><stop offset="1" stop-color="#FFDCEA"/></radialGradient>
    <linearGradient id="pt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF9CC4"/><stop offset="1" stop-color="#FF6FA5"/></linearGradient>
    <radialGradient id="ct" cx="45%" cy="40%" r="65%"><stop offset="0" stop-color="#FFE07A"/><stop offset="1" stop-color="#FFB62E"/></radialGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <path d="M100 96 L100 176" stroke="#4CAF50" stroke-width="9" stroke-linecap="round"/>
    <path d="M100 148 q30 -4 42 -30" fill="none" stroke="#4CAF50" stroke-width="9" stroke-linecap="round"/>
    <g fill="url(#pt)" stroke="#E85E97" stroke-width="3">
    <ellipse cx="100" cy="52" rx="19" ry="27"/><ellipse cx="145" cy="86" rx="27" ry="19"/><ellipse cx="55" cy="86" rx="27" ry="19"/>
    <ellipse cx="125" cy="124" rx="19" ry="25"/><ellipse cx="75" cy="124" rx="19" ry="25"/></g>
    <circle cx="100" cy="88" r="24" fill="url(#ct)" stroke="#E89A18" stroke-width="3"/>
    <circle cx="93" cy="84" r="3.5" fill="#7a4d00"/><circle cx="107" cy="84" r="3.5" fill="#7a4d00"/>
    <path d="M92 94 Q100 102 108 94" fill="none" stroke="#7a4d00" stroke-width="3.5" stroke-linecap="round"/></svg>`,

  arvore:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#EEFBE4"/><stop offset="1" stop-color="#D3F0C0"/></radialGradient>
    <linearGradient id="lf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7BD16B"/><stop offset="1" stop-color="#4CAF50"/></linearGradient>
    <linearGradient id="tk" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#A9713F"/><stop offset="1" stop-color="#8B5A2B"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <rect x="88" y="118" width="24" height="60" rx="8" fill="url(#tk)"/>
    <circle cx="100" cy="78" r="44" fill="url(#lf)" stroke="#3f9a45" stroke-width="3"/>
    <circle cx="64" cy="100" r="31" fill="url(#lf)" stroke="#3f9a45" stroke-width="3"/>
    <circle cx="136" cy="100" r="31" fill="url(#lf)" stroke="#3f9a45" stroke-width="3"/>
    <circle cx="100" cy="104" r="35" fill="#69c46d"/>
    <circle cx="84" cy="72" r="6" fill="#E4572E"/><circle cx="120" cy="90" r="6" fill="#E4572E"/><circle cx="98" cy="108" r="6" fill="#E4572E"/>
    <ellipse cx="80" cy="64" rx="10" ry="7" fill="#fff" opacity=".35"/></svg>`,

  gato:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#F1F3FF"/><stop offset="1" stop-color="#DFE3F5"/></radialGradient>
    <linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#AEB8C4"/><stop offset="1" stop-color="#8F9BA9"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <polygon points="56,74 68,30 96,60" fill="url(#bd)"/><polygon points="144,74 132,30 104,60" fill="url(#bd)"/>
    <polygon points="65,64 71,44 84,58" fill="#FFB7C9"/><polygon points="135,64 129,44 116,58" fill="#FFB7C9"/>
    <circle cx="100" cy="106" r="52" fill="url(#bd)" stroke="#7d8b95" stroke-width="3"/>
    <ellipse cx="86" cy="100" rx="8" ry="11" fill="#3a7d44"/><ellipse cx="114" cy="100" rx="8" ry="11" fill="#3a7d44"/>
    <circle cx="86" cy="102" r="4" fill="#111"/><circle cx="114" cy="102" r="4" fill="#111"/>
    <polygon points="94,118 106,118 100,126" fill="#FF6F8E"/>
    <path d="M100 126 Q100 134 108 137 M100 126 Q100 134 92 137" fill="none" stroke="#4b5560" stroke-width="3" stroke-linecap="round"/>
    <g stroke="#7d8b95" stroke-width="3" stroke-linecap="round"><line x1="58" y1="116" x2="26" y2="110"/><line x1="58" y1="124" x2="26" y2="126"/><line x1="142" y1="116" x2="174" y2="110"/><line x1="142" y1="124" x2="174" y2="126"/></g>
    <circle cx="72" cy="118" r="7" fill="#FF97A8" opacity=".45"/><circle cx="128" cy="118" r="7" fill="#FF97A8" opacity=".45"/></svg>`,

  cao:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#FFF3E4"/><stop offset="1" stop-color="#FBE1C4"/></radialGradient>
    <linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D69A63"/><stop offset="1" stop-color="#B87A3E"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <ellipse cx="50" cy="108" rx="22" ry="42" fill="#8B5A2B"/><ellipse cx="150" cy="108" rx="22" ry="42" fill="#8B5A2B"/>
    <circle cx="100" cy="104" r="52" fill="url(#bd)" stroke="#8B5A2B" stroke-width="3"/>
    <ellipse cx="100" cy="122" rx="30" ry="24" fill="#F6E1C4"/>
    <circle cx="83" cy="96" r="7" fill="#3a2a17"/><circle cx="117" cy="96" r="7" fill="#3a2a17"/><circle cx="85" cy="94" r="2" fill="#fff"/><circle cx="119" cy="94" r="2" fill="#fff"/>
    <ellipse cx="100" cy="114" rx="12" ry="9" fill="#3a2a17"/><path d="M100 123 L100 134" stroke="#3a2a17" stroke-width="4"/>
    <path d="M100 134 Q88 140 84 132 M100 134 Q112 140 116 132" fill="none" stroke="#3a2a17" stroke-width="4" stroke-linecap="round"/>
    <circle cx="72" cy="112" r="7" fill="#FF97A8" opacity=".45"/><circle cx="128" cy="112" r="7" fill="#FF97A8" opacity=".45"/></svg>`,

  pato:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#FFFBE4"/><stop offset="1" stop-color="#FFF0B8"/></radialGradient>
    <linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE167"/><stop offset="1" stop-color="#FFC728"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <ellipse cx="102" cy="132" rx="58" ry="42" fill="url(#bd)" stroke="#E6A700" stroke-width="3"/>
    <path d="M150 118 q30 -4 34 10 q-16 14 -34 4 Z" fill="#FFE9A0"/>
    <circle cx="66" cy="80" r="34" fill="url(#bd)" stroke="#E6A700" stroke-width="3"/>
    <circle cx="58" cy="74" r="6.5" fill="#222"/><circle cx="60" cy="72" r="2" fill="#fff"/>
    <path d="M30 80 q-24 2 -24 11 q0 9 24 8 q6 -10 0 -19 Z" fill="#F5872E" stroke="#d96f18" stroke-width="2.5"/>
    <circle cx="50" cy="92" r="6" fill="#FF97A8" opacity=".5"/></svg>`,

  peixe:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#E6FAFF"/><stop offset="1" stop-color="#C6EEFB"/></radialGradient>
    <linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5FCBF2"/><stop offset="1" stop-color="#2FA9DE"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <polygon points="150,100 190,74 190,126" fill="#F5872E"/>
    <ellipse cx="90" cy="102" rx="70" ry="46" fill="url(#bd)" stroke="#2790c4" stroke-width="3"/>
    <path d="M90 62 q18 -18 34 -6 q-6 14 -22 16 Z" fill="#8FDBF7"/>
    <circle cx="56" cy="94" r="11" fill="#fff"/><circle cx="54" cy="94" r="5" fill="#111"/><circle cx="56" cy="92" r="1.6" fill="#fff"/>
    <path d="M66 118 q10 8 22 0 M92 118 q10 8 22 0" fill="none" stroke="#2790c4" stroke-width="3" stroke-linecap="round"/>
    <circle cx="76" cy="112" r="7" fill="#FF97A8" opacity=".5"/></svg>`,

  vaca:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#EAFBF3"/><stop offset="1" stop-color="#CDEFDF"/></radialGradient>
    <linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#EDEFF2"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <polygon points="52,62 38,38 70,52" fill="#CBA24B"/><polygon points="148,62 162,38 130,52" fill="#CBA24B"/>
    <ellipse cx="46" cy="96" rx="18" ry="13" fill="#FFB7C9"/><ellipse cx="154" cy="96" rx="18" ry="13" fill="#FFB7C9"/>
    <circle cx="100" cy="100" r="54" fill="url(#bd)" stroke="#cfcfcf" stroke-width="3"/>
    <path d="M68 64 q18 -6 22 12 q-10 16 -26 6 Z" fill="#4a4a4a"/><path d="M140 118 q-16 -4 -12 16 q14 10 22 -6 Z" fill="#4a4a4a"/>
    <ellipse cx="100" cy="132" rx="34" ry="24" fill="#FFB7C9" stroke="#e58aa0" stroke-width="3"/>
    <circle cx="88" cy="132" r="5" fill="#a85c72"/><circle cx="112" cy="132" r="5" fill="#a85c72"/>
    <circle cx="80" cy="92" r="7" fill="#222"/><circle cx="120" cy="92" r="7" fill="#222"/><circle cx="82" cy="90" r="2" fill="#fff"/><circle cx="122" cy="90" r="2" fill="#fff"/></svg>`,

  rato:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#F3F5F8"/><stop offset="1" stop-color="#DFE4EA"/></radialGradient>
    <linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#CDD4DB"/><stop offset="1" stop-color="#AEB7C0"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <circle cx="56" cy="64" r="30" fill="url(#bd)"/><circle cx="144" cy="64" r="30" fill="url(#bd)"/>
    <circle cx="56" cy="64" r="16" fill="#FFB7C9"/><circle cx="144" cy="64" r="16" fill="#FFB7C9"/>
    <path d="M150 138 q42 6 32 42" fill="none" stroke="#FFB7C9" stroke-width="8" stroke-linecap="round"/>
    <circle cx="100" cy="110" r="50" fill="url(#bd)" stroke="#98a1aa" stroke-width="3"/>
    <circle cx="84" cy="104" r="7" fill="#111"/><circle cx="116" cy="104" r="7" fill="#111"/><circle cx="86" cy="102" r="2" fill="#fff"/><circle cx="118" cy="102" r="2" fill="#fff"/>
    <ellipse cx="100" cy="124" rx="9" ry="7" fill="#FF6F8E"/>
    <circle cx="74" cy="120" r="7" fill="#FF97A8" opacity=".5"/><circle cx="126" cy="120" r="7" fill="#FF97A8" opacity=".5"/></svg>`,

  leao:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#FFF3E0"/><stop offset="1" stop-color="#FFE0B0"/></radialGradient>
    <radialGradient id="mn" cx="50%" cy="50%" r="55%"><stop offset="0" stop-color="#F4A23C"/><stop offset="1" stop-color="#D97A1E"/></radialGradient>
    <linearGradient id="fc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD79A"/><stop offset="1" stop-color="#F6BE6E"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <g fill="url(#mn)"><circle cx="100" cy="100" r="66"/>
    <g fill="#E88A24"><circle cx="100" cy="30" r="14"/><circle cx="150" cy="50" r="14"/><circle cx="170" cy="100" r="14"/><circle cx="150" cy="150" r="14"/><circle cx="100" cy="170" r="14"/><circle cx="50" cy="150" r="14"/><circle cx="30" cy="100" r="14"/><circle cx="50" cy="50" r="14"/></g></g>
    <circle cx="100" cy="100" r="48" fill="url(#fc)"/>
    <circle cx="70" cy="66" r="14" fill="url(#mn)"/><circle cx="130" cy="66" r="14" fill="url(#mn)"/>
    <circle cx="85" cy="96" r="6.5" fill="#3a2a17"/><circle cx="115" cy="96" r="6.5" fill="#3a2a17"/>
    <polygon points="94,110 106,110 100,118" fill="#7a4a2a"/>
    <path d="M100 118 Q100 126 108 128 M100 118 Q100 126 92 128" fill="none" stroke="#7a4a2a" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="74" cy="110" r="7" fill="#FF97A8" opacity=".45"/><circle cx="126" cy="110" r="7" fill="#FF97A8" opacity=".45"/></svg>`,

  borboleta:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#F3EEFF"/><stop offset="1" stop-color="#E1D6FF"/></radialGradient>
    <linearGradient id="w1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FF9CC4"/><stop offset="1" stop-color="#FF6F8E"/></linearGradient>
    <linearGradient id="w2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9E8CFF"/><stop offset="1" stop-color="#7A66E6"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <ellipse cx="66" cy="76" rx="34" ry="28" fill="url(#w1)" stroke="#E85E97" stroke-width="3"/>
    <ellipse cx="134" cy="76" rx="34" ry="28" fill="url(#w1)" stroke="#E85E97" stroke-width="3"/>
    <ellipse cx="72" cy="128" rx="28" ry="24" fill="url(#w2)" stroke="#6b5ad1" stroke-width="3"/>
    <ellipse cx="128" cy="128" rx="28" ry="24" fill="url(#w2)" stroke="#6b5ad1" stroke-width="3"/>
    <circle cx="66" cy="76" r="8" fill="#fff" opacity=".6"/><circle cx="134" cy="76" r="8" fill="#fff" opacity=".6"/>
    <rect x="93" y="66" width="14" height="72" rx="7" fill="#5a4a34"/>
    <path d="M96 66 q-8 -18 -20 -22 M104 66 q8 -18 20 -22" fill="none" stroke="#5a4a34" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="94" cy="80" r="3" fill="#fff"/><circle cx="106" cy="80" r="3" fill="#fff"/>
    <path d="M94 90 Q100 96 106 90" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>`,

  abelha:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#FFF8DE"/><stop offset="1" stop-color="#FFECAF"/></radialGradient>
    <linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD65A"/><stop offset="1" stop-color="#FBB918"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <ellipse cx="60" cy="82" rx="30" ry="22" fill="#fff" opacity=".85" stroke="#dfe6ee" stroke-width="2"/>
    <ellipse cx="140" cy="82" rx="30" ry="22" fill="#fff" opacity=".85" stroke="#dfe6ee" stroke-width="2"/>
    <ellipse cx="100" cy="110" rx="50" ry="46" fill="url(#bd)" stroke="#E09B12" stroke-width="3"/>
    <path d="M78 72 A50 46 0 0 1 122 72 Z" fill="#3a2f2a" opacity=".9"/>
    <rect x="55" y="96" width="90" height="14" rx="7" fill="#3a2f2a"/>
    <rect x="62" y="124" width="76" height="13" rx="6.5" fill="#3a2f2a"/>
    <circle cx="86" cy="86" r="6.5" fill="#3a2f2a"/><circle cx="114" cy="86" r="6.5" fill="#3a2f2a"/><circle cx="88" cy="84" r="2" fill="#fff"/><circle cx="116" cy="84" r="2" fill="#fff"/>
    <path d="M62 44 q-4 -14 -14 -16 M138 44 q4 -14 14 -16" fill="none" stroke="#3a2f2a" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="48" cy="28" r="4" fill="#3a2f2a"/><circle cx="152" cy="28" r="4" fill="#3a2f2a"/></svg>`,

  bola:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#F3F5F8"/><stop offset="1" stop-color="#DFE4EA"/></radialGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <circle cx="100" cy="100" r="60" fill="#fff"/>
    <path d="M100 40 A60 60 0 0 1 152 130 L100 100 Z" fill="#FF6B6B"/>
    <path d="M152 130 A60 60 0 0 1 48 130 L100 100 Z" fill="#FFC93C"/>
    <path d="M48 130 A60 60 0 0 1 100 40 L100 100 Z" fill="#4FC3F7"/>
    <circle cx="100" cy="100" r="10" fill="#fff" stroke="#cfcfcf" stroke-width="2"/>
    <ellipse cx="80" cy="70" rx="16" ry="10" fill="#fff" opacity=".45"/>
    <circle cx="100" cy="100" r="60" fill="none" stroke="#c9c9c9" stroke-width="3"/></svg>`,

  casa:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#FFF3E9"/><stop offset="1" stop-color="#FCE0CE"/></radialGradient>
    <linearGradient id="wl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD79A"/><stop offset="1" stop-color="#F6BE6E"/></linearGradient>
    <linearGradient id="rf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F0704A"/><stop offset="1" stop-color="#D9482A"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <rect x="48" y="94" width="104" height="80" rx="8" fill="url(#wl)" stroke="#d99a3a" stroke-width="3"/>
    <polygon points="100,36 170,98 30,98" fill="url(#rf)" stroke="#b23c1c" stroke-width="3"/>
    <rect x="88" y="124" width="30" height="50" rx="5" fill="#8B5A2B"/><circle cx="112" cy="150" r="3.5" fill="#FFD23F"/>
    <rect x="58" y="114" width="26" height="26" rx="4" fill="#9BDDF5" stroke="#3aa9d4" stroke-width="3"/>
    <line x1="71" y1="114" x2="71" y2="140" stroke="#3aa9d4" stroke-width="2"/><line x1="58" y1="127" x2="84" y2="127" stroke="#3aa9d4" stroke-width="2"/></svg>`,

  carro:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#EAF3FF"/><stop offset="1" stop-color="#CFE4FB"/></radialGradient>
    <linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5FB0F2"/><stop offset="1" stop-color="#2E86DE"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <path d="M28 128 L34 106 Q40 90 60 88 L82 74 Q90 68 104 68 L138 70 Q150 71 158 88 L168 104 Q174 112 172 128 Z" fill="url(#bd)" stroke="#2270bd" stroke-width="3"/>
    <path d="M84 78 Q92 74 102 74 L128 76 Q136 78 142 90 L96 90 Z" fill="#CDEBFF" stroke="#8fc7ec" stroke-width="2"/>
    <rect x="24" y="122" width="152" height="16" rx="8" fill="#2270bd"/>
    <circle cx="62" cy="140" r="20" fill="#333"/><circle cx="62" cy="140" r="8" fill="#bbb"/>
    <circle cx="138" cy="140" r="20" fill="#333"/><circle cx="138" cy="140" r="8" fill="#bbb"/>
    <circle cx="164" cy="106" r="7" fill="#FFE07A"/><ellipse cx="70" cy="100" rx="14" ry="8" fill="#fff" opacity=".35"/></svg>`,

  maca:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#FFEFEF"/><stop offset="1" stop-color="#FFD6D6"/></radialGradient>
    <radialGradient id="bd" cx="40%" cy="34%" r="72%"><stop offset="0" stop-color="#FF6B6B"/><stop offset="1" stop-color="#D62839"/></radialGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <path d="M100 62 C70 42 40 62 44 98 C48 142 78 172 100 172 C122 172 152 142 156 98 C160 62 130 42 100 62 Z" fill="url(#bd)" stroke="#b52836" stroke-width="3"/>
    <path d="M100 64 C100 46 112 36 128 36" fill="none" stroke="#8B5A2B" stroke-width="6" stroke-linecap="round"/>
    <path d="M128 42 q26 -10 34 8 q-24 12 -34 -2 Z" fill="#4CAF50" stroke="#3a8a3d" stroke-width="2.5"/>
    <ellipse cx="76" cy="92" rx="13" ry="18" fill="#fff" opacity=".38"/>
    <circle cx="86" cy="108" r="5" fill="#7a1720"/><circle cx="114" cy="108" r="5" fill="#7a1720"/>
    <path d="M86 122 Q100 134 114 122" fill="none" stroke="#7a1720" stroke-width="4.5" stroke-linecap="round"/></svg>`,

  banana:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#FFFBE0"/><stop offset="1" stop-color="#FFF0AE"/></radialGradient>
    <linearGradient id="bd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE267"/><stop offset="1" stop-color="#FBC22B"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <path d="M46 70 Q40 130 92 158 Q150 176 168 120 Q150 150 104 138 Q66 124 68 74 Z" fill="url(#bd)" stroke="#E4A417" stroke-width="3"/>
    <path d="M46 70 Q52 66 60 72 L68 74 Q64 66 56 62 Z" fill="#6B4A1E"/>
    <path d="M162 116 q10 -2 8 8 q-8 4 -10 -4 Z" fill="#6B4A1E"/>
    <path d="M74 96 Q80 132 116 142" fill="none" stroke="#E4A417" stroke-width="3" opacity=".6"/>
    <circle cx="96" cy="120" r="5" fill="#7a5a12"/><circle cx="120" cy="126" r="5" fill="#7a5a12"/>
    <path d="M98 132 Q109 140 120 134" fill="none" stroke="#7a5a12" stroke-width="4" stroke-linecap="round"/></svg>`,

  balao:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#FFF0F6"/><stop offset="1" stop-color="#FFDCEB"/></radialGradient>
    <radialGradient id="bd" cx="38%" cy="32%" r="72%"><stop offset="0" stop-color="#FF9CC4"/><stop offset="1" stop-color="#F0508D"/></radialGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <path d="M100 150 q-18 12 -6 30" fill="none" stroke="#B0778F" stroke-width="3" stroke-linecap="round"/>
    <path d="M100 44 C66 44 52 74 56 104 C60 132 82 150 100 150 C118 150 140 132 144 104 C148 74 134 44 100 44 Z" fill="url(#bd)" stroke="#D63A78" stroke-width="3"/>
    <polygon points="94,150 106,150 100,160" fill="#D63A78"/>
    <ellipse cx="82" cy="76" rx="12" ry="18" fill="#fff" opacity=".4"/>
    <circle cx="88" cy="100" r="6" fill="#fff"/><circle cx="112" cy="100" r="6" fill="#fff"/>
    <circle cx="88" cy="100" r="2.5" fill="#a0335f"/><circle cx="112" cy="100" r="2.5" fill="#a0335f"/>
    <path d="M88 116 Q100 126 112 116" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/></svg>`,

  coracao:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#FFEFF3"/><stop offset="1" stop-color="#FFD5E1"/></radialGradient>
    <radialGradient id="bd" cx="40%" cy="34%" r="72%"><stop offset="0" stop-color="#FF7AA8"/><stop offset="1" stop-color="#E8447E"/></radialGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <path d="M100 158 C40 118 46 66 82 62 C98 60 100 78 100 78 C100 78 102 60 118 62 C154 66 160 118 100 158 Z" fill="url(#bd)" stroke="#C93670" stroke-width="3"/>
    <ellipse cx="78" cy="88" rx="12" ry="16" fill="#fff" opacity=".4"/>
    <circle cx="86" cy="102" r="6" fill="#fff"/><circle cx="114" cy="102" r="6" fill="#fff"/>
    <circle cx="86" cy="102" r="2.5" fill="#a52a5c"/><circle cx="114" cy="102" r="2.5" fill="#a52a5c"/>
    <path d="M86 118 Q100 128 114 118" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/></svg>`,

  /* ---- Palavras das sílabas ---- */
  lapis:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#FFF7DE"/><stop offset="1" stop-color="#FFECB0"/></radialGradient>
    <linearGradient id="bd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFD65A"/><stop offset="1" stop-color="#F5B01E"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <g transform="rotate(45 100 100)"><rect x="82" y="40" width="36" height="104" rx="6" fill="url(#bd)" stroke="#E09B12" stroke-width="3"/>
    <rect x="82" y="40" width="36" height="20" fill="#FF7AA8"/><rect x="82" y="52" width="36" height="8" fill="#f2f2f2"/>
    <polygon points="82,144 118,144 100,176" fill="#F6E1C4" stroke="#c9a24b" stroke-width="2"/><polygon points="90,160 110,160 100,176" fill="#3a2f2a"/></g></svg>`,
  limao:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#FBFFE0"/><stop offset="1" stop-color="#EDF7B8"/></radialGradient>
    <radialGradient id="bd" cx="40%" cy="34%" r="72%"><stop offset="0" stop-color="#FFF06B"/><stop offset="1" stop-color="#E9C21E"/></radialGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <ellipse cx="100" cy="108" rx="58" ry="50" fill="url(#bd)" stroke="#c9a11a" stroke-width="3"/>
    <circle cx="150" cy="70" r="8" fill="#FFF06B" stroke="#c9a11a" stroke-width="2"/>
    <path d="M126 52 q20 -8 30 6 q-20 10 -30 -2 Z" fill="#4CAF50" stroke="#3a8a3d" stroke-width="2"/>
    <ellipse cx="78" cy="92" rx="12" ry="16" fill="#fff" opacity=".35"/></svg>`,
  lobo:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#EEF2F8"/><stop offset="1" stop-color="#D6DEEA"/></radialGradient>
    <linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A9B4C0"/><stop offset="1" stop-color="#7E8B99"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <polygon points="54,72 60,34 92,60" fill="url(#bd)"/><polygon points="146,72 140,34 108,60" fill="url(#bd)"/>
    <circle cx="100" cy="104" r="52" fill="url(#bd)" stroke="#6b7885" stroke-width="3"/>
    <path d="M100 88 L74 118 Q88 140 100 140 Q112 140 126 118 Z" fill="#E8ECF1"/>
    <circle cx="84" cy="96" r="6.5" fill="#2a2f36"/><circle cx="116" cy="96" r="6.5" fill="#2a2f36"/>
    <ellipse cx="100" cy="118" rx="10" ry="7" fill="#2a2f36"/><path d="M100 125 L100 134" stroke="#2a2f36" stroke-width="4"/>
    <path d="M100 134 Q90 140 86 132 M100 134 Q110 140 114 132" fill="none" stroke="#2a2f36" stroke-width="3.5" stroke-linecap="round"/></svg>`,
  melao:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#EEFBE4"/><stop offset="1" stop-color="#D3F0C0"/></radialGradient>
    <radialGradient id="bd" cx="42%" cy="36%" r="70%"><stop offset="0" stop-color="#9BD86B"/><stop offset="1" stop-color="#5DA83C"/></radialGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <circle cx="100" cy="104" r="60" fill="url(#bd)" stroke="#4d922f" stroke-width="3"/>
    <g stroke="#3f7d27" stroke-width="3" fill="none" opacity=".7"><path d="M100 46 Q86 104 100 162"/><path d="M60 64 Q80 104 60 144"/><path d="M140 64 Q120 104 140 144"/></g>
    <ellipse cx="80" cy="80" rx="12" ry="18" fill="#fff" opacity=".3"/></svg>`,
  milho:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#FFFBE0"/><stop offset="1" stop-color="#FFF0AE"/></radialGradient>
    <linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE267"/><stop offset="1" stop-color="#F5C21E"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <path d="M60 62 Q100 34 140 62 Q150 120 100 170 Q50 120 60 62 Z" fill="#7BD16B"/>
    <ellipse cx="100" cy="104" rx="34" ry="60" fill="url(#bd)" stroke="#E0A712" stroke-width="3"/>
    <g fill="#E0A712"><circle cx="88" cy="72" r="5"/><circle cx="100" cy="68" r="5"/><circle cx="112" cy="72" r="5"/><circle cx="84" cy="94" r="5"/><circle cx="96" cy="90" r="5"/><circle cx="108" cy="92" r="5"/><circle cx="118" cy="96" r="5"/><circle cx="88" cy="116" r="5"/><circle cx="100" cy="112" r="5"/><circle cx="112" cy="116" r="5"/><circle cx="94" cy="138" r="5"/><circle cx="106" cy="136" r="5"/></g></svg>`,
  morango:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#FFEFF1"/><stop offset="1" stop-color="#FFD6DD"/></radialGradient>
    <radialGradient id="bd" cx="42%" cy="34%" r="72%"><stop offset="0" stop-color="#FF6B6B"/><stop offset="1" stop-color="#D62839"/></radialGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <path d="M100 74 C64 74 52 102 60 128 C68 154 88 170 100 170 C112 170 132 154 140 128 C148 102 136 74 100 74 Z" fill="url(#bd)" stroke="#b52836" stroke-width="3"/>
    <path d="M100 78 L82 52 M100 78 L118 52 M100 78 L100 46 M100 78 L70 64 M100 78 L130 64" stroke="#3a8a3d" stroke-width="7" stroke-linecap="round"/>
    <g fill="#FFE07A"><circle cx="86" cy="104" r="3"/><circle cx="110" cy="102" r="3"/><circle cx="98" cy="122" r="3"/><circle cx="120" cy="124" r="3"/><circle cx="78" cy="128" r="3"/><circle cx="100" cy="144" r="3"/></g></svg>`,
  musica:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#F3EEFF"/><stop offset="1" stop-color="#E1D6FF"/></radialGradient>
    <linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9E8CFF"/><stop offset="1" stop-color="#7A66E6"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <rect x="112" y="48" width="12" height="86" rx="6" fill="url(#bd)"/><rect x="62" y="62" width="12" height="80" rx="6" fill="url(#bd)"/>
    <path d="M74 62 L124 48 L124 68 L74 82 Z" fill="url(#bd)"/>
    <ellipse cx="58" cy="142" rx="20" ry="15" fill="url(#bd)" stroke="#6b5ad1" stroke-width="2"/><ellipse cx="108" cy="134" rx="20" ry="15" fill="url(#bd)" stroke="#6b5ad1" stroke-width="2"/>
    <circle cx="150" cy="70" r="6" fill="#FFD23F"/><circle cx="42" cy="98" r="5" fill="#FF7AA8"/></svg>`,
  rei:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#FFF8DC"/><stop offset="1" stop-color="#FFEBA8"/></radialGradient>
    <linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE164"/><stop offset="1" stop-color="#F5B301"/></linearGradient>
    <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE0BD"/><stop offset="1" stop-color="#F6C89B"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <circle cx="100" cy="122" r="46" fill="url(#sk)" stroke="#e0a76f" stroke-width="2"/>
    <path d="M52 86 L64 110 L82 90 L100 114 L118 90 L136 110 L148 86 L148 98 L52 98 Z" fill="url(#bd)" stroke="#D98E12" stroke-width="3"/>
    <circle cx="52" cy="84" r="6" fill="#FF6B6B"/><circle cx="100" cy="82" r="6" fill="#4FC3F7"/><circle cx="148" cy="84" r="6" fill="#4CC36B"/>
    <circle cx="86" cy="122" r="5" fill="#3a2f2a"/><circle cx="114" cy="122" r="5" fill="#3a2f2a"/>
    <path d="M86 136 Q100 148 114 136" fill="none" stroke="#3a2f2a" stroke-width="4" stroke-linecap="round"/>
    <circle cx="74" cy="132" r="6" fill="#FF97A8" opacity=".5"/><circle cx="126" cy="132" r="6" fill="#FF97A8" opacity=".5"/></svg>`,
  rio:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#E6FAFF"/><stop offset="1" stop-color="#C6EEFB"/></radialGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <circle cx="150" cy="58" r="14" fill="#FFD23F"/>
    <path d="M44 76 q14 -10 28 0 t28 0 t28 0 t28 0 v14 q-14 10 -28 0 t-28 0 t-28 0 t-28 0 Z" fill="#4FC3F7"/>
    <path d="M44 106 q14 -10 28 0 t28 0 t28 0 t28 0 v14 q-14 10 -28 0 t-28 0 t-28 0 t-28 0 Z" fill="#2FA9DE"/>
    <path d="M44 136 q14 -10 28 0 t28 0 t28 0 t28 0 v14 q-14 10 -28 0 t-28 0 t-28 0 t-28 0 Z" fill="#4FC3F7"/>
    <ellipse cx="40" cy="152" rx="26" ry="14" fill="#7BD16B"/><ellipse cx="160" cy="152" rx="26" ry="14" fill="#7BD16B"/></svg>`,
  robo:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#EEF3F8"/><stop offset="1" stop-color="#D6E2EC"/></radialGradient>
    <linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9AD3E8"/><stop offset="1" stop-color="#4FB0D4"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <line x1="100" y1="40" x2="100" y2="56" stroke="#7a8892" stroke-width="4"/><circle cx="100" cy="36" r="8" fill="#FF6B6B"/>
    <rect x="54" y="56" width="92" height="80" rx="16" fill="url(#bd)" stroke="#3f93b5" stroke-width="3"/>
    <rect x="70" y="74" width="60" height="34" rx="8" fill="#083b4a"/>
    <circle cx="86" cy="91" r="8" fill="#7CFCE0"/><circle cx="114" cy="91" r="8" fill="#7CFCE0"/>
    <rect x="80" y="118" width="40" height="8" rx="4" fill="#3f93b5"/>
    <rect x="66" y="140" width="68" height="30" rx="8" fill="#8FA0AC"/>
    <rect x="40" y="96" width="14" height="30" rx="6" fill="#8FA0AC"/><rect x="146" y="96" width="14" height="30" rx="6" fill="#8FA0AC"/></svg>`,
  rua:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#EAF3FF"/><stop offset="1" stop-color="#D2E4FB"/></radialGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <circle cx="150" cy="52" r="12" fill="#FFD23F"/>
    <rect x="24" y="120" width="152" height="52" fill="#7A828C"/>
    <line x1="30" y1="146" x2="170" y2="146" stroke="#FFD23F" stroke-width="5" stroke-dasharray="14 12"/>
    <rect x="50" y="70" width="44" height="54" fill="#FFCF7A" stroke="#d99a3a" stroke-width="2"/><polygon points="72,44 96,72 48,72" fill="#E4572E"/><rect x="64" y="92" width="16" height="32" fill="#8B5A2B"/>
    <rect x="108" y="82" width="44" height="42" fill="#9BDDF5" stroke="#3aa9d4" stroke-width="2"/><polygon points="130,58 154,84 106,84" fill="#8E7CFF"/><rect x="122" y="100" width="16" height="24" fill="#5a4a34"/></svg>`,
  sapo:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#EEFBE4"/><stop offset="1" stop-color="#D0EFBF"/></radialGradient>
    <linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8BD86B"/><stop offset="1" stop-color="#57A83C"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <circle cx="66" cy="70" r="22" fill="url(#bd)" stroke="#4d922f" stroke-width="3"/><circle cx="134" cy="70" r="22" fill="url(#bd)" stroke="#4d922f" stroke-width="3"/>
    <circle cx="66" cy="66" r="9" fill="#fff"/><circle cx="66" cy="66" r="4.5" fill="#111"/><circle cx="134" cy="66" r="9" fill="#fff"/><circle cx="134" cy="66" r="4.5" fill="#111"/>
    <path d="M50 96 Q100 76 150 96 Q160 140 100 150 Q40 140 50 96 Z" fill="url(#bd)" stroke="#4d922f" stroke-width="3"/>
    <path d="M70 122 Q100 140 130 122" fill="none" stroke="#3a6d22" stroke-width="5" stroke-linecap="round"/>
    <circle cx="74" cy="112" r="6" fill="#FF97A8" opacity=".5"/><circle cx="126" cy="112" r="6" fill="#FF97A8" opacity=".5"/></svg>`,
  sete:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#F3EEFF"/><stop offset="1" stop-color="#E1D6FF"/></radialGradient>
    <linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9E8CFF"/><stop offset="1" stop-color="#7A66E6"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <text x="100" y="152" font-family="Baloo 2,Comic Sans MS,sans-serif" font-size="140" font-weight="800" fill="url(#bd)" stroke="#6b5ad1" stroke-width="2" text-anchor="middle">7</text></svg>`,
  sino:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#FFF7DE"/><stop offset="1" stop-color="#FFE7A6"/></radialGradient>
    <linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD65A"/><stop offset="1" stop-color="#F2A81C"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <rect x="94" y="42" width="12" height="14" rx="6" fill="#E0951A"/>
    <path d="M100 54 C70 54 66 98 52 130 C48 140 56 148 66 148 L134 148 C144 148 152 140 148 130 C134 98 130 54 100 54 Z" fill="url(#bd)" stroke="#D98E12" stroke-width="3"/>
    <rect x="48" y="146" width="104" height="12" rx="6" fill="#E0951A"/><circle cx="100" cy="166" r="10" fill="#C77E0C"/>
    <ellipse cx="82" cy="92" rx="10" ry="20" fill="#fff" opacity=".35"/></svg>`,
  sumo:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#FFF1E4"/><stop offset="1" stop-color="#FFDDC0"/></radialGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <rect x="112" y="34" width="8" height="70" rx="4" fill="#FF5D8F" transform="rotate(12 116 60)"/>
    <path d="M64 66 L136 66 L128 156 Q126 166 116 166 L84 166 Q74 166 72 156 Z" fill="#CDEFFF" stroke="#9fd0e6" stroke-width="3"/>
    <path d="M70 98 L130 98 L124 152 Q122 160 114 160 L86 160 Q78 160 76 152 Z" fill="#FF8A3C"/>
    <ellipse cx="100" cy="66" rx="36" ry="8" fill="#fff" opacity=".6"/><circle cx="90" cy="122" r="6" fill="#fff" opacity=".5"/></svg>`,
  tambor:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#FFEFEF"/><stop offset="1" stop-color="#FFD6D6"/></radialGradient>
    <linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF8B8B"/><stop offset="1" stop-color="#E4572E"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <line x1="118" y1="46" x2="140" y2="78" stroke="#8B5A2B" stroke-width="6" stroke-linecap="round"/><circle cx="116" cy="44" r="8" fill="#8B5A2B"/>
    <line x1="82" y1="46" x2="60" y2="78" stroke="#8B5A2B" stroke-width="6" stroke-linecap="round"/><circle cx="84" cy="44" r="8" fill="#8B5A2B"/>
    <rect x="48" y="82" width="104" height="52" fill="url(#bd)"/>
    <ellipse cx="100" cy="82" rx="52" ry="16" fill="#FFF3E0" stroke="#E4572E" stroke-width="3"/>
    <ellipse cx="100" cy="134" rx="52" ry="16" fill="#E4572E"/>
    <g stroke="#FFD23F" stroke-width="4"><path d="M54 88 L80 128 M80 88 L54 128 M100 86 L100 130 M120 88 L146 128 M146 88 L120 128"/></g>
    <circle cx="52" cy="108" r="5" fill="#FFD23F"/><circle cx="148" cy="108" r="5" fill="#FFD23F"/></svg>`,
  tesoura:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#F1F5F8"/><stop offset="1" stop-color="#DCE6EC"/></radialGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <line x1="156" y1="54" x2="96" y2="104" stroke="#B0BAC4" stroke-width="13" stroke-linecap="round"/>
    <line x1="156" y1="150" x2="96" y2="100" stroke="#C6D0D8" stroke-width="13" stroke-linecap="round"/>
    <circle cx="66" cy="74" r="20" fill="none" stroke="#FF6B6B" stroke-width="10"/>
    <circle cx="66" cy="130" r="20" fill="none" stroke="#4FC3F7" stroke-width="10"/>
    <circle cx="100" cy="102" r="6" fill="#8B95A0"/></svg>`,
  tigre:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#FFF3E0"/><stop offset="1" stop-color="#FFE0B0"/></radialGradient>
    <linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFB24D"/><stop offset="1" stop-color="#F5851E"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <polygon points="56,72 68,32 96,60" fill="url(#bd)"/><polygon points="144,72 132,32 104,60" fill="url(#bd)"/>
    <circle cx="100" cy="106" r="52" fill="url(#bd)" stroke="#d97316" stroke-width="3"/>
    <ellipse cx="100" cy="120" rx="30" ry="22" fill="#FFF3E0"/>
    <g stroke="#3a2f2a" stroke-width="5" stroke-linecap="round"><line x1="100" y1="58" x2="100" y2="74"/><line x1="72" y1="66" x2="78" y2="82"/><line x1="128" y1="66" x2="122" y2="82"/><line x1="58" y1="96" x2="74" y2="100"/><line x1="142" y1="96" x2="126" y2="100"/></g>
    <circle cx="84" cy="102" r="6" fill="#2a2a2a"/><circle cx="116" cy="102" r="6" fill="#2a2a2a"/>
    <polygon points="94,116 106,116 100,124" fill="#FF6F8E"/>
    <path d="M100 124 Q100 132 108 134 M100 124 Q100 132 92 134" fill="none" stroke="#4b5560" stroke-width="3" stroke-linecap="round"/></svg>`,
  tomate:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#FFEFEF"/><stop offset="1" stop-color="#FFD6D6"/></radialGradient>
    <radialGradient id="bd" cx="40%" cy="34%" r="72%"><stop offset="0" stop-color="#FF6B6B"/><stop offset="1" stop-color="#D62839"/></radialGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <circle cx="100" cy="110" r="56" fill="url(#bd)" stroke="#b52836" stroke-width="3"/>
    <path d="M100 72 L82 54 M100 72 L118 54 M100 72 L100 48 M100 72 L72 64 M100 72 L128 64" stroke="#3a8a3d" stroke-width="7" stroke-linecap="round"/>
    <circle cx="100" cy="66" r="7" fill="#4CAF50"/>
    <ellipse cx="78" cy="98" rx="12" ry="16" fill="#fff" opacity=".32"/></svg>`,
  tubarao:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#E6FAFF"/><stop offset="1" stop-color="#C6EEFB"/></radialGradient>
    <linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9FB4C2"/><stop offset="1" stop-color="#6E8695"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <polygon points="150,104 190,80 188,128" fill="#6E8695"/><polygon points="96,44 118,86 82,86" fill="#6E8695"/>
    <ellipse cx="92" cy="104" rx="70" ry="42" fill="url(#bd)" stroke="#5a7180" stroke-width="3"/>
    <path d="M22 104 q20 -4 46 0 q-26 8 -46 0 Z" fill="#5a7180"/>
    <path d="M30 110 L60 116 M42 118 L64 122" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
    <circle cx="70" cy="96" r="7" fill="#fff"/><circle cx="68" cy="96" r="3.5" fill="#111"/></svg>`,
  bebe:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#EAF6FF"/><stop offset="1" stop-color="#D3EAFF"/></radialGradient>
    <radialGradient id="sk" cx="42%" cy="38%" r="70%"><stop offset="0" stop-color="#FFE3C6"/><stop offset="1" stop-color="#F6C79B"/></radialGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <circle cx="100" cy="104" r="56" fill="url(#sk)" stroke="#e6b184" stroke-width="2"/>
    <path d="M84 52 q16 -12 32 0" fill="none" stroke="#C58A54" stroke-width="8" stroke-linecap="round"/>
    <circle cx="84" cy="100" r="7" fill="#3a2a17"/><circle cx="116" cy="100" r="7" fill="#3a2a17"/><circle cx="86" cy="98" r="2" fill="#fff"/><circle cx="118" cy="98" r="2" fill="#fff"/>
    <path d="M88 122 Q100 132 112 122" fill="none" stroke="#c96a6a" stroke-width="4" stroke-linecap="round"/>
    <circle cx="72" cy="116" r="8" fill="#FF97A8" opacity=".55"/><circle cx="128" cy="116" r="8" fill="#FF97A8" opacity=".55"/>
    <ellipse cx="100" cy="140" rx="14" ry="10" fill="#FFB7C9" stroke="#e58aa0" stroke-width="2"/></svg>`,
  bicicleta:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#EAFBF3"/><stop offset="1" stop-color="#CDEFDF"/></radialGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <circle cx="54" cy="128" r="30" fill="none" stroke="#37474F" stroke-width="7"/><circle cx="146" cy="128" r="30" fill="none" stroke="#37474F" stroke-width="7"/>
    <circle cx="54" cy="128" r="5" fill="#37474F"/><circle cx="146" cy="128" r="5" fill="#37474F"/>
    <g stroke="#FF6B6B" stroke-width="7" fill="none" stroke-linecap="round"><path d="M54 128 L124 128"/><path d="M96 128 L84 84 L124 128"/><path d="M84 84 L72 84"/><path d="M124 128 L134 82"/></g>
    <rect x="126" y="76" width="22" height="8" rx="4" fill="#37474F"/></svg>`,
  burro:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#F5F1E6"/><stop offset="1" stop-color="#E4DCC6"/></radialGradient>
    <linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C9BEA6"/><stop offset="1" stop-color="#A99B7E"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <ellipse cx="62" cy="58" rx="14" ry="34" fill="url(#bd)" stroke="#8f8265" stroke-width="3" transform="rotate(-18 62 58)"/>
    <ellipse cx="138" cy="58" rx="14" ry="34" fill="url(#bd)" stroke="#8f8265" stroke-width="3" transform="rotate(18 138 58)"/>
    <circle cx="100" cy="108" r="50" fill="url(#bd)" stroke="#8f8265" stroke-width="3"/>
    <ellipse cx="100" cy="128" rx="30" ry="26" fill="#D9D0BC"/>
    <circle cx="84" cy="100" r="6.5" fill="#3a3226"/><circle cx="116" cy="100" r="6.5" fill="#3a3226"/>
    <ellipse cx="88" cy="130" rx="5" ry="7" fill="#3a3226"/><ellipse cx="112" cy="130" rx="5" ry="7" fill="#3a3226"/></svg>`,

  /* ---- Palavras das sílabas: D F G N P V ---- */
  dado:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#FFEFEF"/><stop offset="1" stop-color="#FFD6D6"/></radialGradient>
    <linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#EEF1F5"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <rect x="52" y="52" width="96" height="96" rx="20" fill="url(#bd)" stroke="#C9D0D8" stroke-width="3"/>
    <g fill="#E4572E"><circle cx="78" cy="78" r="8"/><circle cx="122" cy="78" r="8"/><circle cx="78" cy="122" r="8"/><circle cx="122" cy="122" r="8"/><circle cx="100" cy="100" r="8"/></g>
    <rect x="62" y="62" width="28" height="12" rx="6" fill="#fff" opacity=".5"/></svg>`,
  dedo:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#FFF3E9"/><stop offset="1" stop-color="#FCE0CE"/></radialGradient>
    <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE0BD"/><stop offset="1" stop-color="#F6C89B"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <rect x="86" y="50" width="28" height="82" rx="14" fill="url(#sk)" stroke="#e0a76f" stroke-width="2"/>
    <rect x="88" y="48" width="24" height="12" rx="6" fill="#FFB7C9"/>
    <path d="M70 116 q-14 -2 -14 12 q0 12 16 10 Z" fill="url(#sk)" stroke="#e0a76f" stroke-width="2"/>
    <rect x="68" y="108" width="64" height="48" rx="20" fill="url(#sk)" stroke="#e0a76f" stroke-width="2"/></svg>`,
  dino:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#EEFBE4"/><stop offset="1" stop-color="#D0EFBF"/></radialGradient>
    <linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7BD16B"/><stop offset="1" stop-color="#4C9E45"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <path d="M40 152 Q36 110 70 104 Q76 70 112 74 Q150 78 150 114 L150 152 L134 152 L134 134 Q120 140 108 134 L108 152 L92 152 L92 136 Q78 142 66 134 L66 152 Z" fill="url(#bd)" stroke="#3f8a3a" stroke-width="3"/>
    <polygon points="70,104 78,90 86,104" fill="#3f8a3a"/><polygon points="90,98 98,84 106,98" fill="#3f8a3a"/>
    <circle cx="130" cy="98" r="6" fill="#1f3d1f"/><circle cx="132" cy="96" r="2" fill="#fff"/>
    <circle cx="86" cy="122" r="8" fill="#B6E59B"/><circle cx="110" cy="126" r="7" fill="#B6E59B"/></svg>`,
  doce:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#FFEFF6"/><stop offset="1" stop-color="#FFD9EA"/></radialGradient>
    <linearGradient id="bd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FF8AC0"/><stop offset="1" stop-color="#F0508D"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <polygon points="58,100 30,78 40,100 30,122" fill="#FF9CC4" stroke="#d63a86" stroke-width="2"/>
    <polygon points="142,100 170,78 160,100 170,122" fill="#FF9CC4" stroke="#d63a86" stroke-width="2"/>
    <circle cx="100" cy="100" r="42" fill="url(#bd)" stroke="#d63a86" stroke-width="3"/>
    <path d="M84 92 q16 -12 32 0 M84 108 q16 12 32 0" stroke="#fff" stroke-width="4" fill="none" opacity=".6"/>
    <circle cx="88" cy="88" r="7" fill="#fff" opacity=".5"/></svg>`,
  duende:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#EEFBE9"/><stop offset="1" stop-color="#D3F0C6"/></radialGradient>
    <linearGradient id="ht" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF8B8B"/><stop offset="1" stop-color="#E4572E"/></linearGradient>
    <radialGradient id="sk" cx="42%" cy="38%" r="70%"><stop offset="0" stop-color="#FFE3C6"/><stop offset="1" stop-color="#F6C89B"/></radialGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <circle cx="100" cy="116" r="40" fill="url(#sk)" stroke="#e6b184" stroke-width="2"/>
    <polygon points="60,96 100,30 140,96" fill="url(#ht)" stroke="#c33f1e" stroke-width="3"/><circle cx="100" cy="30" r="8" fill="#FFD23F"/>
    <path d="M78 150 Q100 176 122 150 Q100 168 78 150 Z" fill="#fff"/>
    <circle cx="88" cy="112" r="6" fill="#3a2a17"/><circle cx="112" cy="112" r="6" fill="#3a2a17"/>
    <path d="M92 128 Q100 134 108 128" fill="none" stroke="#c96a6a" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="76" cy="122" r="7" fill="#FF97A8" opacity=".5"/><circle cx="124" cy="122" r="7" fill="#FF97A8" opacity=".5"/></svg>`,
  fada:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#FBEFFF"/><stop offset="1" stop-color="#F0D9FF"/></radialGradient>
    <radialGradient id="sk" cx="42%" cy="38%" r="70%"><stop offset="0" stop-color="#FFE3C6"/><stop offset="1" stop-color="#F6C89B"/></radialGradient>
    <linearGradient id="wg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#CDEBFF"/><stop offset="1" stop-color="#9BD3F5"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <g fill="url(#wg)" stroke="#8fc7ec" stroke-width="2" opacity=".9"><ellipse cx="52" cy="88" rx="24" ry="34"/><ellipse cx="148" cy="88" rx="24" ry="34"/></g>
    <path d="M100 132 L90 170 L110 170 Z" fill="#FF9CC4"/>
    <circle cx="100" cy="96" r="34" fill="url(#sk)" stroke="#e6b184" stroke-width="2"/>
    <path d="M66 86 Q100 50 134 86 Q120 72 100 72 Q80 72 66 86 Z" fill="#C58A54"/>
    <circle cx="90" cy="96" r="5" fill="#3a2a17"/><circle cx="110" cy="96" r="5" fill="#3a2a17"/>
    <path d="M90 108 Q100 116 110 108" fill="none" stroke="#c96a6a" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M150 58 l4 8 l8 4 l-8 4 l-4 8 l-4 -8 l-8 -4 l8 -4 Z" fill="#FFD23F"/></svg>`,
  feijao:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#F5EFE2"/><stop offset="1" stop-color="#E7D9BE"/></radialGradient>
    <linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C0704A"/><stop offset="1" stop-color="#8B4A2B"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <g fill="url(#bd)" stroke="#6e3a20" stroke-width="2">
    <path d="M70 66 q28 -6 28 26 q0 32 -30 26 q-24 -6 -16 -32 q4 -14 18 -20 Z"/>
    <path d="M120 96 q28 -6 28 26 q0 32 -30 26 q-24 -6 -16 -32 q4 -14 18 -20 Z"/>
    <path d="M72 116 q24 -4 24 22 q0 28 -26 22 q-20 -6 -14 -28 Z"/></g>
    <path d="M76 82 q10 8 6 24 M126 112 q10 8 6 24" stroke="#e8c9a0" stroke-width="3" fill="none"/></svg>`,
  fita:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#FFEFF5"/><stop offset="1" stop-color="#FFD6E6"/></radialGradient>
    <linearGradient id="bd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FF8AC0"/><stop offset="1" stop-color="#E8447E"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <path d="M100 100 L44 68 Q32 92 44 132 L100 100 Z" fill="url(#bd)" stroke="#c93670" stroke-width="3"/>
    <path d="M100 100 L156 68 Q168 92 156 132 L100 100 Z" fill="url(#bd)" stroke="#c93670" stroke-width="3"/>
    <path d="M100 100 L80 152 L100 138 L120 152 Z" fill="url(#bd)" stroke="#c93670" stroke-width="3"/>
    <circle cx="100" cy="100" r="15" fill="#FF9CC4" stroke="#c93670" stroke-width="3"/></svg>`,
  foca:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#EAF6FF"/><stop offset="1" stop-color="#CFE7FA"/></radialGradient>
    <linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9AA7B4"/><stop offset="1" stop-color="#6E7C8A"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <ellipse cx="104" cy="128" rx="54" ry="34" fill="url(#bd)" stroke="#5a6774" stroke-width="3"/>
    <path d="M150 118 q26 4 30 -10 q-6 -10 -24 -6 Z" fill="url(#bd)"/>
    <circle cx="76" cy="92" r="34" fill="url(#bd)" stroke="#5a6774" stroke-width="3"/>
    <circle cx="66" cy="86" r="6" fill="#1f2a33"/><circle cx="88" cy="86" r="6" fill="#1f2a33"/>
    <circle cx="77" cy="100" r="6" fill="#3a2f2a"/>
    <g stroke="#4a5560" stroke-width="2"><line x1="70" y1="104" x2="48" y2="102"/><line x1="70" y1="108" x2="50" y2="112"/></g>
    <ellipse cx="52" cy="150" rx="16" ry="8" fill="url(#bd)"/></svg>`,
  funil:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#EEF3F8"/><stop offset="1" stop-color="#D6E2EC"/></radialGradient>
    <linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7FD0E8"/><stop offset="1" stop-color="#3FA8CC"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <path d="M46 62 L154 62 L116 120 L116 152 L84 152 L84 120 Z" fill="url(#bd)" stroke="#2f88a8" stroke-width="3"/>
    <ellipse cx="100" cy="62" rx="54" ry="12" fill="#9AD3E8" stroke="#2f88a8" stroke-width="3"/>
    <ellipse cx="100" cy="62" rx="40" ry="7" fill="#2f88a8" opacity=".4"/></svg>`,
  gelado:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#FFF3F0"/><stop offset="1" stop-color="#FFDAD0"/></radialGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <polygon points="76,118 124,118 100,178" fill="#E8B06A" stroke="#c9924a" stroke-width="2"/>
    <g stroke="#c9924a" stroke-width="2"><line x1="86" y1="126" x2="98" y2="150"/><line x1="114" y1="126" x2="102" y2="150"/><line x1="90" y1="140" x2="110" y2="140"/></g>
    <circle cx="82" cy="96" r="24" fill="#FF9CC4"/><circle cx="118" cy="96" r="24" fill="#8FD3F5"/><circle cx="100" cy="74" r="24" fill="#FFE07A"/>
    <circle cx="100" cy="52" r="6" fill="#E4572E"/><circle cx="92" cy="70" r="4" fill="#fff" opacity=".6"/></svg>`,
  girafa:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#FFFBE0"/><stop offset="1" stop-color="#FFF0B8"/></radialGradient>
    <linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD98A"/><stop offset="1" stop-color="#F0B44A"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <rect x="84" y="96" width="30" height="66" rx="12" fill="url(#bd)"/>
    <rect x="78" y="40" width="8" height="18" rx="4" fill="#8B5A2B"/><circle cx="82" cy="38" r="6" fill="#8B5A2B"/>
    <rect x="114" y="40" width="8" height="18" rx="4" fill="#8B5A2B"/><circle cx="118" cy="38" r="6" fill="#8B5A2B"/>
    <circle cx="100" cy="80" r="34" fill="url(#bd)" stroke="#d99a3a" stroke-width="3"/>
    <g fill="#C77E2E"><circle cx="120" cy="92" r="6"/><circle cx="92" cy="120" r="6"/><circle cx="106" cy="142" r="6"/><circle cx="80" cy="86" r="5"/></g>
    <circle cx="90" cy="76" r="5" fill="#3a2a17"/><circle cx="110" cy="76" r="5" fill="#3a2a17"/>
    <ellipse cx="100" cy="94" rx="9" ry="6" fill="#C77E2E"/></svg>`,
  gorro:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#EAF3FF"/><stop offset="1" stop-color="#D2E4FB"/></radialGradient>
    <linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6FB0F2"/><stop offset="1" stop-color="#2E86DE"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <circle cx="100" cy="54" r="14" fill="#fff"/>
    <path d="M52 130 Q52 66 100 66 Q148 66 148 130 Z" fill="url(#bd)" stroke="#2270bd" stroke-width="3"/>
    <path d="M76 74 L76 128 M100 68 L100 128 M124 74 L124 128" stroke="#2270bd" stroke-width="3" opacity=".35" fill="none"/>
    <rect x="44" y="126" width="112" height="22" rx="11" fill="#fff" stroke="#dfe6ee" stroke-width="2"/></svg>`,
  guitarra:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#FFF3E4"/><stop offset="1" stop-color="#FBE1C4"/></radialGradient>
    <linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E4903C"/><stop offset="1" stop-color="#B5641E"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <rect x="92" y="30" width="16" height="80" rx="6" fill="#6B4A2A"/><rect x="90" y="26" width="20" height="14" rx="4" fill="#4a3320"/>
    <g fill="#FFD23F"><circle cx="88" cy="30" r="3"/><circle cx="112" cy="30" r="3"/><circle cx="88" cy="38" r="3"/><circle cx="112" cy="38" r="3"/></g>
    <path d="M100 100 Q60 104 62 134 Q64 166 100 168 Q136 166 138 134 Q140 104 100 100 Z" fill="url(#bd)" stroke="#8a4e18" stroke-width="3"/>
    <circle cx="100" cy="132" r="14" fill="#3a2412"/>
    <g stroke="#f6e1c4" stroke-width="1.5"><line x1="94" y1="108" x2="94" y2="166"/><line x1="100" y1="106" x2="100" y2="168"/><line x1="106" y1="108" x2="106" y2="166"/></g></svg>`,
  nariz:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#FFF3E9"/><stop offset="1" stop-color="#FCE0CE"/></radialGradient>
    <radialGradient id="sk" cx="42%" cy="38%" r="70%"><stop offset="0" stop-color="#FFE3C6"/><stop offset="1" stop-color="#F6C89B"/></radialGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <circle cx="100" cy="104" r="66" fill="url(#sk)" stroke="#e6b184" stroke-width="2"/>
    <circle cx="74" cy="86" r="7" fill="#3a2a17"/><circle cx="126" cy="86" r="7" fill="#3a2a17"/>
    <path d="M100 88 Q90 120 84 128 Q92 138 100 132 Q108 138 116 128 Q110 120 100 88 Z" fill="#F3B98A" stroke="#d89a68" stroke-width="2"/>
    <ellipse cx="92" cy="128" rx="4" ry="3" fill="#b9764a"/><ellipse cx="108" cy="128" rx="4" ry="3" fill="#b9764a"/>
    <path d="M84 150 Q100 160 116 150" fill="none" stroke="#c96a6a" stroke-width="4" stroke-linecap="round"/></svg>`,
  neve:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#EDF7FF"/><stop offset="1" stop-color="#D2ECFF"/></radialGradient>
    <linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FD3F5"/><stop offset="1" stop-color="#4FB0E8"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <g stroke="url(#bd)" stroke-width="8" stroke-linecap="round"><line x1="100" y1="40" x2="100" y2="160"/><line x1="48" y1="70" x2="152" y2="130"/><line x1="152" y1="70" x2="48" y2="130"/></g>
    <g stroke="#4FB0E8" stroke-width="6" stroke-linecap="round" fill="none">
    <path d="M100 40 l-12 14 M100 40 l12 14"/><path d="M100 160 l-12 -14 M100 160 l12 -14"/>
    <path d="M48 70 l2 18 M48 70 l16 -6"/><path d="M152 130 l-2 -18 M152 130 l-16 6"/>
    <path d="M152 70 l-16 -6 M152 70 l-2 18"/><path d="M48 130 l16 6 M48 130 l2 -18"/></g>
    <circle cx="100" cy="100" r="9" fill="#fff" stroke="#4FB0E8" stroke-width="3"/></svg>`,
  ninho:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#EEFBE4"/><stop offset="1" stop-color="#D3F0C0"/></radialGradient>
    <linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B5824A"/><stop offset="1" stop-color="#8B5A2B"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <ellipse cx="100" cy="122" rx="66" ry="38" fill="url(#bd)" stroke="#6e4522" stroke-width="3"/>
    <ellipse cx="100" cy="112" rx="50" ry="22" fill="#5a3a1e"/>
    <ellipse cx="84" cy="108" rx="16" ry="19" fill="#FBEFDD" stroke="#e6d3b8" stroke-width="2"/>
    <ellipse cx="116" cy="108" rx="16" ry="19" fill="#FBEFDD" stroke="#e6d3b8" stroke-width="2"/>
    <ellipse cx="100" cy="116" rx="16" ry="19" fill="#FFF6EA" stroke="#e6d3b8" stroke-width="2"/>
    <g stroke="#6e4522" stroke-width="2" opacity=".5"><path d="M40 120 q30 -6 60 0 M100 120 q30 6 60 0"/></g></svg>`,
  nozes:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#F5EFE2"/><stop offset="1" stop-color="#E7D9BE"/></radialGradient>
    <radialGradient id="bd" cx="42%" cy="36%" r="70%"><stop offset="0" stop-color="#D6A96A"/><stop offset="1" stop-color="#A9793E"/></radialGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <ellipse cx="100" cy="104" rx="52" ry="58" fill="url(#bd)" stroke="#845c2a" stroke-width="3"/>
    <path d="M100 48 L100 160" stroke="#7a5326" stroke-width="4"/>
    <path d="M100 70 Q78 90 82 120 Q86 146 100 156 M100 70 Q122 90 118 120 Q114 146 100 156" fill="none" stroke="#7a5326" stroke-width="3"/>
    <path d="M84 96 Q94 104 82 118 M116 96 Q106 104 118 118" fill="none" stroke="#7a5326" stroke-width="2.5"/>
    <ellipse cx="80" cy="80" rx="10" ry="14" fill="#fff" opacity=".25"/></svg>`,
  pinguim:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#EAF6FF"/><stop offset="1" stop-color="#CFE7FA"/></radialGradient>
    <linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a5560"/><stop offset="1" stop-color="#2a333c"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <ellipse cx="100" cy="108" rx="50" ry="58" fill="url(#bd)" stroke="#1f2830" stroke-width="3"/>
    <ellipse cx="100" cy="120" rx="32" ry="42" fill="#fff"/>
    <polygon points="60,150 90,158 66,170" fill="#F5A623"/><polygon points="140,150 110,158 134,170" fill="#F5A623"/>
    <circle cx="86" cy="86" r="6" fill="#1f2830"/><circle cx="114" cy="86" r="6" fill="#1f2830"/><circle cx="86" cy="86" r="2" fill="#fff"/><circle cx="114" cy="86" r="2" fill="#fff"/>
    <polygon points="92,96 108,96 100,110" fill="#F5A623"/></svg>`,
  porco:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#FFEFF5"/><stop offset="1" stop-color="#FFD9E6"/></radialGradient>
    <radialGradient id="bd" cx="45%" cy="40%" r="65%"><stop offset="0" stop-color="#FFB6CE"/><stop offset="1" stop-color="#F589AC"/></radialGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <polygon points="60,66 52,42 82,58" fill="#F589AC"/><polygon points="140,66 148,42 118,58" fill="#F589AC"/>
    <circle cx="100" cy="106" r="54" fill="url(#bd)" stroke="#e070a0" stroke-width="3"/>
    <ellipse cx="100" cy="120" rx="26" ry="20" fill="#F589AC" stroke="#e070a0" stroke-width="2"/>
    <ellipse cx="92" cy="120" rx="5" ry="7" fill="#c9557f"/><ellipse cx="108" cy="120" rx="5" ry="7" fill="#c9557f"/>
    <circle cx="82" cy="94" r="6" fill="#3a2f2a"/><circle cx="118" cy="94" r="6" fill="#3a2f2a"/>
    <circle cx="74" cy="112" r="7" fill="#FF7AA8" opacity=".5"/><circle cx="126" cy="112" r="7" fill="#FF7AA8" opacity=".5"/></svg>`,
  puma:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#FBF3E4"/><stop offset="1" stop-color="#F0DEC0"/></radialGradient>
    <linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E0B57A"/><stop offset="1" stop-color="#C8924A"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <polygon points="58,74 66,38 94,62" fill="url(#bd)"/><polygon points="142,74 134,38 106,62" fill="url(#bd)"/>
    <polygon points="66,66 71,48 82,60" fill="#7a5a2a"/><polygon points="134,66 129,48 118,60" fill="#7a5a2a"/>
    <circle cx="100" cy="106" r="52" fill="url(#bd)" stroke="#b07e3e" stroke-width="3"/>
    <ellipse cx="100" cy="118" rx="28" ry="20" fill="#F6E4C4"/>
    <circle cx="84" cy="100" r="6" fill="#4a3a1a"/><circle cx="116" cy="100" r="6" fill="#4a3a1a"/>
    <polygon points="94,114 106,114 100,122" fill="#8a5a3a"/>
    <path d="M100 122 Q100 130 108 132 M100 122 Q100 130 92 132" fill="none" stroke="#7a5a2a" stroke-width="3" stroke-linecap="round"/>
    <g stroke="#b07e3e" stroke-width="2.5" stroke-linecap="round"><line x1="72" y1="116" x2="46" y2="112"/><line x1="72" y1="122" x2="46" y2="126"/><line x1="128" y1="116" x2="154" y2="112"/><line x1="128" y1="122" x2="154" y2="126"/></g></svg>`,
  vela:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#FFF8E4"/><stop offset="1" stop-color="#FFEDC0"/></radialGradient>
    <linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF0F5"/><stop offset="1" stop-color="#FAD8E4"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <rect x="80" y="86" width="40" height="82" rx="8" fill="url(#bd)" stroke="#e6c3d0" stroke-width="3"/>
    <line x1="80" y1="104" x2="120" y2="104" stroke="#e6c3d0" stroke-width="3" opacity=".6"/>
    <rect x="98" y="72" width="4" height="16" fill="#5a4a34"/>
    <path d="M100 40 Q86 58 100 72 Q114 58 100 40 Z" fill="#FFC93C"/>
    <path d="M100 50 Q92 62 100 72 Q108 62 100 50 Z" fill="#FF7A3C"/>
    <ellipse cx="100" cy="60" rx="18" ry="24" fill="#FFE07A" opacity=".35"/></svg>`,
  violino:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#FFF3E4"/><stop offset="1" stop-color="#FBE1C4"/></radialGradient>
    <linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D98A3C"/><stop offset="1" stop-color="#A9601E"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <line x1="120" y1="40" x2="176" y2="96" stroke="#8B5A2B" stroke-width="4" stroke-linecap="round"/>
    <g transform="rotate(-20 100 118)">
    <rect x="94" y="34" width="12" height="60" rx="4" fill="#5a3a1e"/>
    <path d="M100 84 Q72 88 74 118 Q64 120 66 134 Q68 150 84 150 Q88 168 100 168 Q112 168 116 150 Q132 150 134 134 Q136 120 126 118 Q128 88 100 84 Z" fill="url(#bd)" stroke="#8a4e18" stroke-width="3"/>
    <line x1="100" y1="92" x2="100" y2="160" stroke="#3a2412" stroke-width="2"/></g></svg>`,
  vovo:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#FFEFF3"/><stop offset="1" stop-color="#FFD9E2"/></radialGradient>
    <radialGradient id="sk" cx="42%" cy="38%" r="70%"><stop offset="0" stop-color="#FFE3C6"/><stop offset="1" stop-color="#F6C89B"/></radialGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <path d="M56 96 Q56 44 100 44 Q144 44 144 96 Q144 70 100 70 Q56 70 56 96 Z" fill="#E6E9EE" stroke="#cdd3da" stroke-width="2"/>
    <circle cx="100" cy="106" r="48" fill="url(#sk)" stroke="#e6b184" stroke-width="2"/>
    <path d="M60 96 Q60 60 100 60 Q140 60 140 96 Q140 78 100 78 Q60 78 60 96 Z" fill="#EDEFF3"/>
    <ellipse cx="84" cy="104" rx="12" ry="10" fill="none" stroke="#c9b7a0" stroke-width="2"/><ellipse cx="116" cy="104" rx="12" ry="10" fill="none" stroke="#c9b7a0" stroke-width="2"/>
    <circle cx="84" cy="104" r="5" fill="#3a2a17"/><circle cx="116" cy="104" r="5" fill="#3a2a17"/>
    <path d="M88 126 Q100 134 112 126" fill="none" stroke="#c96a6a" stroke-width="4" stroke-linecap="round"/>
    <circle cx="72" cy="120" r="7" fill="#FF97A8" opacity=".5"/><circle cx="128" cy="120" r="7" fill="#FF97A8" opacity=".5"/></svg>`,
  vulcao:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#F2EEEA"/><stop offset="1" stop-color="#E0D6CE"/></radialGradient>
    <linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8A6E5A"/><stop offset="1" stop-color="#5A4436"/></linearGradient>
    <linearGradient id="lv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD23F"/><stop offset="1" stop-color="#E4572E"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <path d="M40 158 L74 84 L126 84 L160 158 Z" fill="url(#bd)" stroke="#463328" stroke-width="3"/>
    <path d="M84 84 Q84 60 78 46 M100 82 Q100 54 100 40 M116 84 Q116 60 122 48" stroke="url(#lv)" stroke-width="7" fill="none" stroke-linecap="round"/>
    <circle cx="78" cy="44" r="7" fill="#FF7A3C"/><circle cx="100" cy="38" r="8" fill="#FFC93C"/><circle cx="122" cy="46" r="7" fill="#FF7A3C"/>
    <path d="M74 84 Q84 96 100 96 Q116 96 126 84 L134 100 Q116 112 100 112 Q84 112 66 100 Z" fill="url(#lv)"/>
    <path d="M40 158 L160 158" stroke="#463328" stroke-width="4"/></svg>`,

  /* ---- Palavras alternativas (variedade por sílaba) ---- */
  galo:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#FFF3E9"/><stop offset="1" stop-color="#FBE1CE"/></radialGradient>
    <linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E4703C"/><stop offset="1" stop-color="#B5461E"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <g fill="#E4322E"><circle cx="86" cy="46" r="9"/><circle cx="102" cy="40" r="10"/><circle cx="118" cy="46" r="9"/></g>
    <path d="M64 96 Q40 108 44 140 Q70 150 96 138 Q120 120 104 100 Q86 118 64 96 Z" fill="#F5A623" stroke="#d98e18" stroke-width="2"/>
    <circle cx="104" cy="86" r="42" fill="url(#bd)" stroke="#933a18" stroke-width="3"/>
    <polygon points="140,84 172,80 140,98" fill="#FFC93C"/>
    <path d="M118 108 q10 14 -2 22 q-8 -2 -6 -14 Z" fill="#E4322E"/>
    <circle cx="98" cy="80" r="6" fill="#2a2a2a"/><circle cx="100" cy="78" r="2" fill="#fff"/>
    <path d="M60 148 l-8 16 M78 156 l-4 18" stroke="#E4703C" stroke-width="6" stroke-linecap="round"/></svg>`,
  panda:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#EFF7EE"/><stop offset="1" stop-color="#D6E8D2"/></radialGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <circle cx="62" cy="66" r="20" fill="#2b2b2b"/><circle cx="138" cy="66" r="20" fill="#2b2b2b"/>
    <circle cx="100" cy="106" r="54" fill="#fff" stroke="#e2e6e2" stroke-width="3"/>
    <ellipse cx="80" cy="100" rx="14" ry="18" fill="#2b2b2b" transform="rotate(-18 80 100)"/>
    <ellipse cx="120" cy="100" rx="14" ry="18" fill="#2b2b2b" transform="rotate(18 120 100)"/>
    <circle cx="82" cy="102" r="5" fill="#fff"/><circle cx="118" cy="102" r="5" fill="#fff"/>
    <ellipse cx="100" cy="120" rx="9" ry="7" fill="#2b2b2b"/>
    <path d="M100 127 Q92 136 84 132 M100 127 Q108 136 116 132" fill="none" stroke="#2b2b2b" stroke-width="3.5" stroke-linecap="round"/></svg>`,
  boneca:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#FFF0F6"/><stop offset="1" stop-color="#FFD9EA"/></radialGradient>
    <radialGradient id="sk" cx="42%" cy="38%" r="70%"><stop offset="0" stop-color="#FFE3C6"/><stop offset="1" stop-color="#F6C89B"/></radialGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <path d="M48 96 Q48 40 100 40 Q152 40 152 96 Q152 120 132 132 L68 132 Q48 120 48 96 Z" fill="#8B5A2B"/>
    <circle cx="100" cy="102" r="44" fill="url(#sk)" stroke="#e6b184" stroke-width="2"/>
    <path d="M56 92 Q56 56 100 56 Q144 56 144 92 Q130 74 100 74 Q70 74 56 92 Z" fill="#A9713F"/>
    <circle cx="52" cy="104" r="12" fill="#8B5A2B"/><circle cx="148" cy="104" r="12" fill="#8B5A2B"/>
    <circle cx="86" cy="100" r="6" fill="#3a2a17"/><circle cx="114" cy="100" r="6" fill="#3a2a17"/><circle cx="88" cy="98" r="2" fill="#fff"/><circle cx="116" cy="98" r="2" fill="#fff"/>
    <path d="M90 116 Q100 124 110 116" fill="none" stroke="#c96a6a" stroke-width="4" stroke-linecap="round"/>
    <circle cx="74" cy="112" r="7" fill="#FF7AA8" opacity=".55"/><circle cx="126" cy="112" r="7" fill="#FF7AA8" opacity=".55"/>
    <circle cx="100" cy="52" r="8" fill="#FF7AA8"/></svg>`,
  pe:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#FFF3E9"/><stop offset="1" stop-color="#FCE0CE"/></radialGradient>
    <radialGradient id="sk" cx="42%" cy="38%" r="70%"><stop offset="0" stop-color="#FFE0BD"/><stop offset="1" stop-color="#F6C89B"/></radialGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <path d="M74 44 Q118 44 122 96 Q124 130 108 150 Q92 166 74 158 Q58 150 60 128 Q64 108 66 96 Q64 60 74 44 Z" fill="url(#sk)" stroke="#e0a76f" stroke-width="3"/>
    <g fill="#FFD3E0"><ellipse cx="118" cy="66" rx="8" ry="10"/><ellipse cx="122" cy="86" rx="7" ry="9"/><ellipse cx="120" cy="104" rx="6" ry="8"/><ellipse cx="114" cy="120" rx="5" ry="7"/></g>
    <ellipse cx="86" cy="150" rx="16" ry="10" fill="#F3B98A" opacity=".5"/></svg>`,
  luva:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#EAF3FF"/><stop offset="1" stop-color="#D2E4FB"/></radialGradient>
    <linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF8B8B"/><stop offset="1" stop-color="#E4572E"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <path d="M70 62 Q70 46 84 46 Q98 46 98 62 L98 96 L104 96 Q104 74 118 74 Q130 74 130 92 L130 140 Q130 158 108 158 L86 158 Q64 158 62 138 L60 108 Q60 96 70 100 Z" fill="url(#bd)" stroke="#b5451e" stroke-width="3"/>
    <rect x="58" y="150" width="80" height="18" rx="9" fill="#fff" stroke="#e0e6ee" stroke-width="2"/></svg>`,
  faca:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#F1F5F8"/><stop offset="1" stop-color="#DCE6EC"/></radialGradient>
    <linearGradient id="bl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E6EDF3"/><stop offset="1" stop-color="#B9C5CF"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <path d="M60 44 Q120 60 120 120 L96 120 Q96 76 60 60 Z" fill="url(#bl)" stroke="#9aa7b2" stroke-width="3"/>
    <rect x="88" y="118" width="28" height="52" rx="10" fill="#8B5A2B" stroke="#6e4522" stroke-width="3"/>
    <circle cx="102" cy="132" r="3" fill="#5a3a1e"/><circle cx="102" cy="148" r="3" fill="#5a3a1e"/></svg>`,
  mao:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#FFF3E9"/><stop offset="1" stop-color="#FCE0CE"/></radialGradient>
    <radialGradient id="sk" cx="42%" cy="38%" r="70%"><stop offset="0" stop-color="#FFE0BD"/><stop offset="1" stop-color="#F6C89B"/></radialGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <g fill="url(#sk)" stroke="#e0a76f" stroke-width="2">
    <rect x="60" y="70" width="15" height="60" rx="7"/><rect x="80" y="52" width="15" height="80" rx="7"/><rect x="100" y="48" width="15" height="84" rx="7"/><rect x="120" y="56" width="15" height="76" rx="7"/>
    <path d="M52 108 q-8 -18 8 -22 q6 -2 8 6 l0 20 Z"/><rect x="58" y="112" width="82" height="52" rx="22"/></g></svg>`,
  dente:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#EAF6FF"/><stop offset="1" stop-color="#D3EAFF"/></radialGradient>
    <linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#E6EEF5"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <path d="M60 60 Q60 44 100 44 Q140 44 140 60 Q140 110 122 150 Q114 166 104 150 Q100 140 100 128 Q100 140 96 150 Q86 166 78 150 Q60 110 60 60 Z" fill="url(#bd)" stroke="#c9d4de" stroke-width="3"/>
    <circle cx="86" cy="84" r="6" fill="#3a4a58"/><circle cx="114" cy="84" r="6" fill="#3a4a58"/>
    <path d="M86 100 Q100 110 114 100" fill="none" stroke="#3a4a58" stroke-width="4" stroke-linecap="round"/>
    <circle cx="74" cy="96" r="6" fill="#FF97A8" opacity=".5"/><circle cx="126" cy="96" r="6" fill="#FF97A8" opacity=".5"/></svg>`,

  /* ---- Mais palavras alternativas ---- */
  laranja:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#FFF3E4"/><stop offset="1" stop-color="#FFE0C0"/></radialGradient>
    <radialGradient id="bd" cx="40%" cy="34%" r="72%"><stop offset="0" stop-color="#FFB347"/><stop offset="1" stop-color="#F0821E"/></radialGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <circle cx="100" cy="108" r="56" fill="url(#bd)" stroke="#d9721a" stroke-width="3"/>
    <circle cx="100" cy="52" r="7" fill="#8B5A2B"/>
    <path d="M104 52 q22 -12 34 0 q-16 12 -34 2 Z" fill="#4CAF50" stroke="#3a8a3d" stroke-width="2"/>
    <ellipse cx="80" cy="90" rx="12" ry="16" fill="#fff" opacity=".3"/></svg>`,
  leite:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#EEF6FF"/><stop offset="1" stop-color="#D6E8FB"/></radialGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <path d="M66 60 L134 60 L126 152 Q124 162 114 162 L86 162 Q76 162 74 152 Z" fill="#EAF2FA" stroke="#c3d4e2" stroke-width="3"/>
    <path d="M70 92 L130 92 L126 148 Q124 156 116 156 L84 156 Q76 156 74 148 Z" fill="#fff"/>
    <ellipse cx="100" cy="60" rx="34" ry="8" fill="#fff" stroke="#c3d4e2" stroke-width="2"/>
    <ellipse cx="100" cy="92" rx="30" ry="6" fill="#F4F8FC"/><circle cx="86" cy="120" r="6" fill="#fff" opacity=".8"/></svg>`,
  livro:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#EAF7F5"/><stop offset="1" stop-color="#CDEDE7"/></radialGradient>
    <linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF8B8B"/><stop offset="1" stop-color="#E4572E"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <path d="M100 60 Q76 48 44 54 L44 140 Q76 134 100 146 Z" fill="#fff" stroke="#cfd8dc" stroke-width="3"/>
    <path d="M100 60 Q124 48 156 54 L156 140 Q124 134 100 146 Z" fill="#fff" stroke="#cfd8dc" stroke-width="3"/>
    <path d="M100 60 L100 146" stroke="#cfd8dc" stroke-width="3"/>
    <g stroke="#9fb2bd" stroke-width="3" opacity=".6"><line x1="54" y1="74" x2="90" y2="72"/><line x1="54" y1="90" x2="90" y2="88"/><line x1="54" y1="106" x2="90" y2="104"/><line x1="110" y1="72" x2="146" y2="74"/><line x1="110" y1="88" x2="146" y2="90"/><line x1="110" y1="104" x2="146" y2="106"/></g>
    <path d="M38 52 L44 54 L44 140 L38 142 Q32 100 38 52 Z" fill="url(#bd)"/></svg>`,
  mesa:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#F7F0E4"/><stop offset="1" stop-color="#E9DBC2"/></radialGradient>
    <linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C58A54"/><stop offset="1" stop-color="#9A6636"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <rect x="38" y="78" width="124" height="22" rx="7" fill="url(#bd)" stroke="#7d4f24" stroke-width="2"/>
    <rect x="52" y="100" width="14" height="62" rx="4" fill="url(#bd)"/><rect x="134" y="100" width="14" height="62" rx="4" fill="url(#bd)"/>
    <ellipse cx="100" cy="85" rx="12" ry="4" fill="#fff" opacity=".3"/></svg>`,
  minhoca:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#EEFBE4"/><stop offset="1" stop-color="#D3F0C0"/></radialGradient>
    <linearGradient id="bd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FF9CC4"/><stop offset="1" stop-color="#F0508D"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <path d="M44 150 Q40 110 72 108 Q104 106 100 78 Q98 54 128 52" fill="none" stroke="url(#bd)" stroke-width="26" stroke-linecap="round"/>
    <circle cx="128" cy="52" r="15" fill="#FF9CC4" stroke="#e0508a" stroke-width="2"/>
    <circle cx="124" cy="48" r="3.5" fill="#3a2a17"/><circle cx="134" cy="48" r="3.5" fill="#3a2a17"/>
    <path d="M124 58 q6 5 12 0" fill="none" stroke="#c04a76" stroke-width="2.5" stroke-linecap="round"/></svg>`,
  mota:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#FFEFEF"/><stop offset="1" stop-color="#FFD6D6"/></radialGradient>
    <linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF6B6B"/><stop offset="1" stop-color="#D62839"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <circle cx="54" cy="128" r="26" fill="none" stroke="#37474F" stroke-width="8"/><circle cx="146" cy="128" r="26" fill="none" stroke="#37474F" stroke-width="8"/>
    <circle cx="54" cy="128" r="5" fill="#37474F"/><circle cx="146" cy="128" r="5" fill="#37474F"/>
    <path d="M54 128 L96 128 Q110 128 118 112 L138 112 L146 128" fill="none" stroke="url(#bd)" stroke-width="10" stroke-linecap="round"/>
    <path d="M90 108 L110 108 Q120 108 122 118 L92 118 Z" fill="url(#bd)"/>
    <rect x="118" y="98" width="26" height="8" rx="4" fill="#37474F"/></svg>`,
  navio:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#EAF6FF"/><stop offset="1" stop-color="#CFE7FA"/></radialGradient>
    <linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF6B6B"/><stop offset="1" stop-color="#D62839"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <path d="M44 118 L156 118 L138 150 Q134 156 126 156 L74 156 Q66 156 62 150 Z" fill="url(#bd)" stroke="#b52836" stroke-width="3"/>
    <rect x="70" y="90" width="60" height="28" fill="#fff" stroke="#cfd8dc" stroke-width="2"/>
    <circle cx="82" cy="104" r="5" fill="#9BDDF5"/><circle cx="100" cy="104" r="5" fill="#9BDDF5"/><circle cx="118" cy="104" r="5" fill="#9BDDF5"/>
    <rect x="96" y="52" width="6" height="40" fill="#8B5A2B"/><path d="M102 56 L134 76 L102 84 Z" fill="#FFC93C"/>
    <path d="M30 150 q14 -8 28 0 t28 0 t28 0 t28 0" fill="none" stroke="#4FC3F7" stroke-width="4"/></svg>`,
  pincel:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#F3EEFF"/><stop offset="1" stop-color="#E1D6FF"/></radialGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <g transform="rotate(20 100 100)">
    <rect x="92" y="34" width="16" height="72" rx="6" fill="#FFC93C" stroke="#E6A700" stroke-width="2"/>
    <rect x="90" y="104" width="20" height="20" rx="3" fill="#B0BAC4"/>
    <path d="M92 122 Q92 160 100 172 Q108 160 108 122 Z" fill="#8E7CFF" stroke="#6b5ad1" stroke-width="2"/></g>
    <ellipse cx="128" cy="150" rx="16" ry="7" fill="#8E7CFF" opacity=".5"/></svg>`,
  pombo:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#EEF3F8"/><stop offset="1" stop-color="#D6E2EC"/></radialGradient>
    <linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#AEB8C4"/><stop offset="1" stop-color="#808C9A"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <ellipse cx="96" cy="118" rx="50" ry="38" fill="url(#bd)" stroke="#6e7a86" stroke-width="3"/>
    <path d="M140 100 q30 -8 40 6 q-16 18 -40 8 Z" fill="#9aa6b2"/>
    <circle cx="70" cy="82" r="26" fill="url(#bd)" stroke="#6e7a86" stroke-width="3"/>
    <circle cx="62" cy="78" r="5" fill="#1f2830"/><polygon points="44,84 26,86 44,92" fill="#F5A623"/>
    <path d="M60 150 q6 8 16 6 M84 150 q6 8 16 6" fill="none" stroke="#F5A623" stroke-width="4" stroke-linecap="round"/></svg>`,
  pulga:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#F5EFE6"/><stop offset="1" stop-color="#E7DAC6"/></radialGradient>
    <linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A9713F"/><stop offset="1" stop-color="#7A4A24"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <ellipse cx="104" cy="104" rx="40" ry="46" fill="url(#bd)" stroke="#5f3a1c" stroke-width="3"/>
    <circle cx="76" cy="82" r="18" fill="url(#bd)" stroke="#5f3a1c" stroke-width="3"/>
    <circle cx="70" cy="80" r="4" fill="#fff"/>
    <path d="M60 66 q-8 -14 -18 -14 M64 60 q-4 -16 -14 -20" stroke="#5f3a1c" stroke-width="3" fill="none" stroke-linecap="round"/>
    <g stroke="#5f3a1c" stroke-width="4" stroke-linecap="round"><path d="M92 140 q-6 20 -22 26 M112 144 q0 22 -10 32 M128 138 q10 16 4 34"/></g></svg>`,
  regua:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#FFFBE0"/><stop offset="1" stop-color="#FFF0B8"/></radialGradient>
    <linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE07A"/><stop offset="1" stop-color="#F5C21E"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <g transform="rotate(-10 100 100)"><rect x="40" y="76" width="120" height="48" rx="8" fill="url(#bd)" stroke="#e0a712" stroke-width="3"/>
    <g stroke="#b5860c" stroke-width="3"><line x1="56" y1="76" x2="56" y2="96"/><line x1="72" y1="76" x2="72" y2="88"/><line x1="88" y1="76" x2="88" y2="96"/><line x1="104" y1="76" x2="104" y2="88"/><line x1="120" y1="76" x2="120" y2="96"/><line x1="136" y1="76" x2="136" y2="88"/></g></g></svg>`,
  roda:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#EEF3F8"/><stop offset="1" stop-color="#D6E2EC"/></radialGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <circle cx="100" cy="100" r="58" fill="#37474F" stroke="#263238" stroke-width="4"/>
    <circle cx="100" cy="100" r="34" fill="#9aa6b2"/>
    <g stroke="#5a6672" stroke-width="8"><line x1="100" y1="66" x2="100" y2="134"/><line x1="66" y1="100" x2="134" y2="100"/><line x1="76" y1="76" x2="124" y2="124"/><line x1="124" y1="76" x2="76" y2="124"/></g>
    <circle cx="100" cy="100" r="11" fill="#37474F"/></svg>`,
  sapato:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#EAF3FF"/><stop offset="1" stop-color="#D2E4FB"/></radialGradient>
    <linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF6B6B"/><stop offset="1" stop-color="#D62839"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <path d="M40 118 Q40 96 64 96 L96 96 Q120 96 140 112 Q160 124 160 138 Q160 148 148 148 L52 148 Q40 148 40 136 Z" fill="url(#bd)" stroke="#b52836" stroke-width="3"/>
    <path d="M64 96 Q66 82 80 84 L96 96 Z" fill="#fff" opacity=".8"/>
    <rect x="40" y="146" width="122" height="10" rx="5" fill="#fff" stroke="#cfd8dc" stroke-width="2"/>
    <path d="M78 108 l10 8 M92 106 l10 8" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>`,
  seta:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#F3EEFF"/><stop offset="1" stop-color="#E1D6FF"/></radialGradient>
    <linearGradient id="bd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9E8CFF"/><stop offset="1" stop-color="#6b5ad1"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <path d="M40 100 L120 100" stroke="url(#bd)" stroke-width="20" stroke-linecap="round"/>
    <polygon points="112,62 170,100 112,138" fill="url(#bd)"/></svg>`,
  taca:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#FFF8DC"/><stop offset="1" stop-color="#FFEBA8"/></radialGradient>
    <linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE164"/><stop offset="1" stop-color="#F5B301"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <path d="M64 48 L136 48 Q136 96 100 104 Q64 96 64 48 Z" fill="url(#bd)" stroke="#d98e12" stroke-width="3"/>
    <path d="M64 56 Q40 56 40 72 Q40 88 64 86 M136 56 Q160 56 160 72 Q160 88 136 86" fill="none" stroke="#d98e12" stroke-width="6"/>
    <rect x="92" y="102" width="16" height="26" fill="url(#bd)"/>
    <rect x="72" y="128" width="56" height="16" rx="6" fill="url(#bd)" stroke="#d98e12" stroke-width="2"/>
    <rect x="64" y="144" width="72" height="14" rx="6" fill="#E0951A"/></svg>`,
  teia:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#EFF3F7"/><stop offset="1" stop-color="#DCE4EC"/></radialGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <g stroke="#8b98a5" stroke-width="3" fill="none">
    <line x1="100" y1="40" x2="100" y2="160"/><line x1="40" y1="100" x2="160" y2="100"/><line x1="58" y1="58" x2="142" y2="142"/><line x1="142" y1="58" x2="58" y2="142"/>
    <path d="M100 62 L124 76 L138 100 L124 124 L100 138 L76 124 L62 100 L76 76 Z"/>
    <path d="M100 84 L112 92 L118 100 L112 108 L100 114 L88 108 L82 100 L88 92 Z"/></g>
    <circle cx="128" cy="128" r="12" fill="#3a2f2a"/><circle cx="123" cy="124" r="3" fill="#fff"/><circle cx="133" cy="124" r="3" fill="#fff"/></svg>`,
  tinta:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#F3EEFF"/><stop offset="1" stop-color="#E1D6FF"/></radialGradient>
    <linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7FD0E8"/><stop offset="1" stop-color="#2E86DE"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <path d="M62 60 L138 60 L134 96 Q134 104 126 104 L74 104 Q66 104 66 96 Z" fill="#B0BAC4" stroke="#8b98a5" stroke-width="2"/>
    <rect x="70" y="48" width="60" height="16" rx="4" fill="#9aa6b2"/>
    <path d="M74 104 Q72 150 100 168 Q128 150 126 104 Z" fill="url(#bd)" stroke="#2270bd" stroke-width="2"/>
    <ellipse cx="100" cy="112" rx="24" ry="8" fill="#5aa0e0"/><circle cx="88" cy="140" r="6" fill="#fff" opacity=".5"/></svg>`,
  veado:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#FBF3E4"/><stop offset="1" stop-color="#F0DEC0"/></radialGradient>
    <linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D6A96A"/><stop offset="1" stop-color="#A9793E"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <g stroke="#8B5A2B" stroke-width="6" fill="none" stroke-linecap="round"><path d="M78 66 L66 34 M66 48 L50 40 M66 42 L54 28"/><path d="M122 66 L134 34 M134 48 L150 40 M134 42 L146 28"/></g>
    <polygon points="60,80 74,72 76,90" fill="url(#bd)"/><polygon points="140,80 126,72 124,90" fill="url(#bd)"/>
    <circle cx="100" cy="104" r="46" fill="url(#bd)" stroke="#8f6330" stroke-width="3"/>
    <ellipse cx="100" cy="124" rx="26" ry="22" fill="#F0DEC0"/>
    <circle cx="86" cy="100" r="6" fill="#3a2a17"/><circle cx="114" cy="100" r="6" fill="#3a2a17"/>
    <ellipse cx="100" cy="120" rx="8" ry="6" fill="#5a3a1e"/>
    <path d="M92 132 Q100 138 108 132" fill="none" stroke="#5a3a1e" stroke-width="3" stroke-linecap="round"/></svg>`,
  domino:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#EEF3F8"/><stop offset="1" stop-color="#D6E2EC"/></radialGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <rect x="66" y="40" width="68" height="120" rx="12" fill="#fff" stroke="#c9d2da" stroke-width="3"/>
    <line x1="66" y1="100" x2="134" y2="100" stroke="#c9d2da" stroke-width="3"/>
    <g fill="#37474F"><circle cx="84" cy="62" r="7"/><circle cx="116" cy="62" r="7"/><circle cx="84" cy="82" r="7"/><circle cx="116" cy="82" r="7"/>
    <circle cx="84" cy="122" r="7"/><circle cx="116" cy="122" r="7"/><circle cx="100" cy="138" r="7"/></g></svg>`,
  figo:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#F3EDFA"/><stop offset="1" stop-color="#E4D4F0"/></radialGradient>
    <radialGradient id="bd" cx="42%" cy="34%" r="72%"><stop offset="0" stop-color="#A15CC0"/><stop offset="1" stop-color="#6B2E8F"/></radialGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <path d="M100 66 C68 66 58 100 66 128 C74 156 88 168 100 168 C112 168 126 156 134 128 C142 100 132 66 100 66 Z" fill="url(#bd)" stroke="#571f7a" stroke-width="3"/>
    <path d="M100 66 L86 46 L100 56 L104 40 L112 54 L126 46 Z" fill="#4CAF50" stroke="#3a8a3d" stroke-width="2"/>
    <g fill="#FFD6E8"><circle cx="92" cy="118" r="3"/><circle cx="108" cy="114" r="3"/><circle cx="100" cy="132" r="3"/><circle cx="86" cy="134" r="3"/><circle cx="114" cy="132" r="3"/></g></svg>`,
  folha:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#EEFBE4"/><stop offset="1" stop-color="#D0EFBF"/></radialGradient>
    <linearGradient id="bd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8BD86B"/><stop offset="1" stop-color="#4C9E45"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <path d="M52 148 Q60 60 148 52 Q140 140 52 148 Z" fill="url(#bd)" stroke="#3f8a3a" stroke-width="3"/>
    <path d="M52 148 Q100 100 148 52" fill="none" stroke="#3f8a3a" stroke-width="4"/>
    <g stroke="#3f8a3a" stroke-width="2.5" fill="none"><path d="M84 116 Q96 108 96 92"/><path d="M104 104 Q116 96 118 80"/><path d="M72 128 Q84 122 86 108"/></g></svg>`,
  gelo:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#EAFBFF"/><stop offset="1" stop-color="#CFEEFB"/></radialGradient>
    <linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#CDEFFF"/><stop offset="1" stop-color="#8FD3F5"/></linearGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <path d="M56 84 L96 64 L136 84 L136 132 L96 152 L56 132 Z" fill="url(#bd)" stroke="#7fc0e0" stroke-width="3"/>
    <path d="M56 84 L96 104 L136 84 M96 104 L96 152" fill="none" stroke="#7fc0e0" stroke-width="3"/>
    <path d="M66 92 L80 100 L66 116 Z" fill="#fff" opacity=".55"/>
    <path d="M120 74 l4 8 l8 4 l-8 4 l-4 8 l-4 -8 l-8 -4 l8 -4 Z" fill="#fff" opacity=".7"/></svg>`,
  gota:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#EAFBFF"/><stop offset="1" stop-color="#CFEEFB"/></radialGradient>
    <radialGradient id="bd" cx="40%" cy="32%" r="72%"><stop offset="0" stop-color="#7FD0F0"/><stop offset="1" stop-color="#2E86DE"/></radialGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <path d="M100 44 C100 44 148 108 148 132 A48 48 0 1 1 52 132 C52 108 100 44 100 44 Z" fill="url(#bd)" stroke="#2270bd" stroke-width="3"/>
    <ellipse cx="82" cy="120" rx="10" ry="16" fill="#fff" opacity=".45"/><circle cx="112" cy="150" r="8" fill="#fff" opacity=".35"/></svg>`,
  besouro:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#EEF7EE"/><stop offset="1" stop-color="#D6E8D2"/></radialGradient>
    <radialGradient id="bd" cx="42%" cy="34%" r="72%"><stop offset="0" stop-color="#E4572E"/><stop offset="1" stop-color="#B5321E"/></radialGradient></defs>
    <circle cx="100" cy="100" r="94" fill="url(#bg)"/>
    <circle cx="100" cy="66" r="20" fill="#2b2b2b"/>
    <path d="M74 60 q-10 -10 -18 -8 M126 60 q10 -10 18 -8" stroke="#2b2b2b" stroke-width="3" fill="none" stroke-linecap="round"/>
    <ellipse cx="100" cy="118" rx="46" ry="52" fill="url(#bd)" stroke="#8a2416" stroke-width="3"/>
    <line x1="100" y1="74" x2="100" y2="166" stroke="#7a1f12" stroke-width="4"/>
    <g fill="#2b2b2b"><circle cx="78" cy="104" r="6"/><circle cx="122" cy="104" r="6"/><circle cx="82" cy="134" r="6"/><circle cx="118" cy="134" r="6"/></g>
    <g stroke="#2b2b2b" stroke-width="4" stroke-linecap="round"><path d="M56 100 l-14 -8 M54 124 l-16 4 M60 146 l-14 12 M144 100 l14 -8 M146 124 l16 4 M140 146 l14 12"/></g></svg>`,

  /* ---- Ícones do menu ---- */
  icoSyl:`<svg viewBox="0 0 200 200"><defs>
    <linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#28d3c4"/><stop offset="1" stop-color="#00BFB2"/></linearGradient></defs>
    <circle cx="60" cy="38" r="7" fill="#028f86"/><line x1="60" y1="45" x2="60" y2="54" stroke="#028f86" stroke-width="5"/>
    <circle cx="140" cy="38" r="7" fill="#028f86"/><line x1="140" y1="45" x2="140" y2="54" stroke="#028f86" stroke-width="5"/>
    <rect x="32" y="54" width="136" height="108" rx="20" fill="url(#bd)" stroke="#028f86" stroke-width="4"/>
    <rect x="50" y="76" width="100" height="64" rx="12" fill="#053a37"/>
    <text x="100" y="122" font-family="Baloo 2,Comic Sans MS,sans-serif" font-size="42" font-weight="800" fill="#7CFCE0" text-anchor="middle">BA</text>
    <circle cx="66" cy="150" r="5" fill="#ffffff" opacity=".6"/><circle cx="134" cy="150" r="5" fill="#ffffff" opacity=".6"/></svg>`,

  icoLet:`<svg viewBox="0 0 200 200">
    <text x="82" y="152" font-family="Baloo 2,Comic Sans MS,sans-serif" font-size="140" font-weight="800" fill="#FF6B6B" text-anchor="middle">A</text>
    <g transform="rotate(38 150 108)">
    <rect x="136" y="30" width="26" height="96" rx="5" fill="#FFC93C" stroke="#E6A700" stroke-width="3"/>
    <rect x="136" y="30" width="26" height="16" fill="#FF7AA8"/>
    <polygon points="136,126 162,126 149,158" fill="#F6E1C4" stroke="#c9a24b" stroke-width="2"/>
    <polygon points="143,146 155,146 149,158" fill="#333"/></g></svg>`,

  icoEng:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="bd" cx="42%" cy="36%" r="70%"><stop offset="0" stop-color="#6FC7F7"/><stop offset="1" stop-color="#2E86DE"/></radialGradient></defs>
    <circle cx="100" cy="100" r="68" fill="url(#bd)" stroke="#2270bd" stroke-width="4"/>
    <path d="M40 86 q30 -14 60 0 t60 0" fill="none" stroke="#fff" stroke-width="4"/>
    <path d="M40 116 q30 14 60 0 t60 0" fill="none" stroke="#fff" stroke-width="4"/>
    <ellipse cx="100" cy="100" rx="30" ry="68" fill="none" stroke="#fff" stroke-width="4"/>
    <line x1="32" y1="100" x2="168" y2="100" stroke="#fff" stroke-width="4"/>
    <path d="M64 70 q10 20 -2 34 q22 6 20 26" fill="#7CCB6B" opacity=".9"/>
    <path d="M122 60 q18 8 14 26 q-16 4 -10 20" fill="#7CCB6B" opacity=".9"/>
    <ellipse cx="76" cy="70" rx="12" ry="7" fill="#fff" opacity=".35"/></svg>`,

  icoMaze:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="sn" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#FFC27A"/><stop offset="1" stop-color="#F2795A"/></radialGradient></defs>
    <rect x="22" y="30" width="156" height="146" rx="14" fill="#fff" stroke="#AEB8C2" stroke-width="6"/>
    <g fill="none" stroke="#252a33" stroke-width="5" stroke-linecap="round">
    <path d="M40 52 H90 M112 52 H160 V156 H112 M90 156 H40 V52"/>
    <path d="M62 52 V96 H86 M112 74 H138 V120 M62 120 H112 V96 M86 138 V156 M138 138 H160"/></g>
    <path d="M101 168 V146 H74 V108 H100 V84 H124 V62 H101 V40" fill="none" stroke="#FF5D6C" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/>
    <circle cx="101" cy="24" r="14" fill="#FFC93C" stroke="#F59E0B" stroke-width="3"/>
    <g stroke="#FFB62E" stroke-width="4" stroke-linecap="round"><line x1="78" y1="24" x2="70" y2="24"/><line x1="124" y1="24" x2="132" y2="24"/><line x1="84" y1="10" x2="79" y2="4"/><line x1="118" y1="10" x2="123" y2="4"/></g>
    <rect x="86" y="178" width="34" height="10" rx="5" fill="#9ED86A"/><circle cx="110" cy="174" r="11" fill="url(#sn)" stroke="#c85a3a" stroke-width="2.5"/><circle cx="89" cy="176" r="6" fill="#9ED86A"/></svg>`,

  caracol:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="sh" cx="38%" cy="32%" r="72%"><stop offset="0" stop-color="#FFC98A"/><stop offset="1" stop-color="#F2795A"/></radialGradient>
    <linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BDEB8A"/><stop offset="1" stop-color="#8CCB55"/></linearGradient></defs>
    <rect x="14" y="128" width="180" height="34" rx="17" fill="url(#bd)" stroke="#5c9a2e" stroke-width="4"/>
    <path d="M22 150 L22 104 A28 28 0 0 1 78 104 L78 150 Z" fill="url(#bd)" stroke="#5c9a2e" stroke-width="4" stroke-linejoin="round"/>
    <g stroke="#5c9a2e" stroke-width="5" stroke-linecap="round"><line x1="38" y1="80" x2="28" y2="46"/><line x1="62" y1="80" x2="68" y2="46"/></g>
    <circle cx="28" cy="42" r="11" fill="#fff" stroke="#5c9a2e" stroke-width="3"/><circle cx="68" cy="42" r="11" fill="#fff" stroke="#5c9a2e" stroke-width="3"/>
    <circle cx="26" cy="43" r="5.5" fill="#222"/><circle cx="66" cy="43" r="5.5" fill="#222"/>
    <path d="M36 112 Q48 124 62 112" fill="none" stroke="#2f5a14" stroke-width="5" stroke-linecap="round"/>
    <circle cx="30" cy="116" r="6" fill="#FF97A8" opacity=".6"/>
    <circle cx="126" cy="94" r="56" fill="url(#sh)" stroke="#c85a3a" stroke-width="5"/>
    <path d="M126 94 m-8 0 a8 8 0 1 1 8 8 a16 16 0 1 1 -16 -16 a26 26 0 1 1 26 26 a36 36 0 1 1 -36 -36" fill="none" stroke="#c85a3a" stroke-width="6" stroke-linecap="round"/>
    <ellipse cx="102" cy="64" rx="14" ry="8" fill="#fff" opacity=".4" transform="rotate(-30 102 64)"/></svg>`,

  solMaze:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="gl" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FFF3C4"/><stop offset="1" stop-color="#FFF3C4" stop-opacity="0"/></radialGradient>
    <radialGradient id="bd" cx="42%" cy="36%" r="68%"><stop offset="0" stop-color="#FFE889"/><stop offset="1" stop-color="#FFB62E"/></radialGradient></defs>
    <circle cx="100" cy="100" r="98" fill="url(#gl)"/>
    <g class="rays" stroke="#FFB62E" stroke-width="10" stroke-linecap="round">
    <line x1="160" y1="100" x2="188" y2="100"/><line x1="142" y1="142" x2="162" y2="162"/><line x1="100" y1="160" x2="100" y2="188"/><line x1="58" y1="142" x2="38" y2="162"/>
    <line x1="40" y1="100" x2="12" y2="100"/><line x1="58" y1="58" x2="38" y2="38"/><line x1="100" y1="40" x2="100" y2="12"/><line x1="142" y1="58" x2="162" y2="38"/></g>
    <circle cx="100" cy="100" r="50" fill="url(#bd)" stroke="#F59E0B" stroke-width="4"/>
    <ellipse cx="82" cy="82" rx="14" ry="9" fill="#fff" opacity=".45"/>
    <circle cx="86" cy="98" r="7" fill="#3a2f2a"/><circle cx="114" cy="98" r="7" fill="#3a2f2a"/><circle cx="88" cy="96" r="2.2" fill="#fff"/><circle cx="116" cy="96" r="2.2" fill="#fff"/>
    <path d="M85 114 Q100 130 115 114" fill="none" stroke="#3a2f2a" stroke-width="5.5" stroke-linecap="round"/>
    <circle cx="74" cy="110" r="8" fill="#FF97A8" opacity=".55"/><circle cx="126" cy="110" r="8" fill="#FF97A8" opacity=".55"/></svg>`,

  trofeu:`<svg viewBox="0 0 200 200"><defs>
    <radialGradient id="gl" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FFF1B8"/><stop offset="1" stop-color="#FFF1B8" stop-opacity="0"/></radialGradient>
    <linearGradient id="gd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE57A"/><stop offset="1" stop-color="#FFAE1A"/></linearGradient></defs>
    <circle cx="100" cy="100" r="98" fill="url(#gl)"/>
    <path d="M60 52 H38 Q30 96 68 104 M140 52 H162 Q170 96 132 104" fill="none" stroke="#F5A81C" stroke-width="10" stroke-linecap="round"/>
    <path d="M56 38 H144 V76 Q144 128 100 132 Q56 128 56 76 Z" fill="url(#gd)" stroke="#E09B12" stroke-width="4" stroke-linejoin="round"/>
    <rect x="89" y="130" width="22" height="22" fill="#F5A81C"/>
    <rect x="60" y="150" width="80" height="24" rx="9" fill="#8E7CFF" stroke="#6b5ad1" stroke-width="3"/>
    <polygon points="100,58 108,76 128,78 113,91 117,111 100,101 83,111 87,91 72,78 92,76" fill="#fff" opacity=".95"/>
    <ellipse cx="74" cy="56" rx="7" ry="14" fill="#fff" opacity=".4"/></svg>`,

  icoCores:`<svg viewBox="0 0 200 200">
    <g stroke="#9aa6b5" stroke-width="3" fill="none"><path d="M60 128 q-8 20 6 44"/><path d="M100 112 q8 26 -4 60"/><path d="M142 128 q10 20 -6 44"/></g>
    <ellipse cx="60" cy="86" rx="32" ry="40" fill="#FF4D4D" stroke="#d93a3a" stroke-width="3"/><ellipse cx="142" cy="86" rx="32" ry="40" fill="#3B82F6" stroke="#2563c9" stroke-width="3"/>
    <ellipse cx="100" cy="68" rx="34" ry="42" fill="#FFD23F" stroke="#e0aa10" stroke-width="3"/>
    <g fill="#fff" opacity=".5"><ellipse cx="48" cy="70" rx="7" ry="12"/><ellipse cx="88" cy="50" rx="7" ry="12"/><ellipse cx="130" cy="70" rx="7" ry="12"/></g></svg>`,
  icoFormas:`<svg viewBox="0 0 200 200"><g stroke="rgba(0,0,0,.15)" stroke-width="4" stroke-linejoin="round">
    <circle cx="62" cy="64" r="36" fill="#FF5D5D"/><rect x="108" y="30" width="66" height="66" rx="8" fill="#00BFB2"/>
    <polygon points="62,110 102,176 22,176" fill="#FFB91F"/>
    <polygon points="140,108 151,138 183,138 157,156 167,186 140,168 113,186 123,156 97,138 129,138" fill="#8E7CFF"/></g></svg>`,
  icoMem:`<svg viewBox="0 0 200 200">
    <g transform="rotate(-10 70 100)"><rect x="28" y="40" width="84" height="116" rx="16" fill="url(#mb)" stroke="#5a4bc9" stroke-width="3"/>
    <polygon points="70,78 77,94 94,95 81,106 85,123 70,114 55,123 59,106 46,95 63,94" fill="#fff"/></g>
    <g transform="rotate(8 132 100)"><rect x="90" y="40" width="84" height="116" rx="16" fill="#fff" stroke="#cfd6df" stroke-width="3"/>
    <circle cx="132" cy="98" r="26" fill="#FFC93C" stroke="#F59E0B" stroke-width="3"/><circle cx="124" cy="94" r="3.5" fill="#3a2f2a"/><circle cx="140" cy="94" r="3.5" fill="#3a2f2a"/>
    <path d="M122 104 Q132 114 142 104" fill="none" stroke="#3a2f2a" stroke-width="3.5" stroke-linecap="round"/></g>
    <defs><linearGradient id="mb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9E8CFF"/><stop offset="1" stop-color="#7B6CF6"/></linearGradient></defs></svg>`,
  icoDiff:`<svg viewBox="0 0 200 200">
    <rect x="14" y="44" width="80" height="96" rx="14" fill="#fff" stroke="#cfd6df" stroke-width="3"/>
    <rect x="106" y="44" width="80" height="96" rx="14" fill="#fff" stroke="#cfd6df" stroke-width="3"/>
    <path d="M14 112 Q54 92 94 112 V126 a14 14 0 0 1 -14 14 H28 a14 14 0 0 1 -14 -14Z" fill="#9BE07A"/>
    <path d="M106 112 Q146 92 186 112 V126 a14 14 0 0 1 -14 14 H120 a14 14 0 0 1 -14 -14Z" fill="#9BE07A"/>
    <circle cx="40" cy="72" r="13" fill="#FFC93C"/><circle cx="132" cy="72" r="13" fill="#FFC93C"/>
    <circle cx="70" cy="98" r="11" fill="#FF5D5D"/><circle cx="162" cy="98" r="11" fill="#8E7CFF"/>
    <circle cx="140" cy="128" r="34" fill="rgba(255,255,255,.35)" stroke="#d9548a" stroke-width="9"/>
    <line x1="164" y1="152" x2="186" y2="176" stroke="#d9548a" stroke-width="14" stroke-linecap="round"/></svg>`,
  icoContar:`<svg viewBox="0 0 200 200">
    <g stroke="#c0392b" stroke-width="3"><circle cx="50" cy="70" r="24" fill="#FF5D5D"/><circle cx="100" cy="70" r="24" fill="#FF5D5D"/><circle cx="150" cy="70" r="24" fill="#FF5D5D"/></g>
    <g stroke="#4CAF50" stroke-width="5" stroke-linecap="round"><line x1="50" y1="46" x2="54" y2="36"/><line x1="100" y1="46" x2="104" y2="36"/><line x1="150" y1="46" x2="154" y2="36"/></g>
    <rect x="62" y="108" width="76" height="76" rx="20" fill="#FFB91F" stroke="#c98a00" stroke-width="3"/>
    <text x="100" y="168" font-family="inherit" font-size="62" font-weight="900" fill="#fff" text-anchor="middle">3</text></svg>`,
  icoSeq:`<svg viewBox="0 0 200 200"><g stroke="rgba(0,0,0,.15)" stroke-width="3">
    <circle cx="34" cy="100" r="20" fill="#FF5D5D"/><rect x="62" y="80" width="40" height="40" rx="6" fill="#00BFB2"/><circle cx="130" cy="100" r="20" fill="#FF5D5D"/></g>
    <rect x="152" y="76" width="44" height="48" rx="10" fill="#FFF3D1" stroke="#FFB91F" stroke-width="3" stroke-dasharray="6 5"/>
    <text x="174" y="113" font-family="inherit" font-size="34" font-weight="900" fill="#c98a00" text-anchor="middle">?</text></svg>`,
  icoContas:`<svg viewBox="0 0 200 200">
    <rect x="20" y="40" width="72" height="72" rx="18" fill="#FF6B6B"/><rect x="108" y="40" width="72" height="72" rx="18" fill="#00BFB2"/>
    <text x="56" y="96" font-family="inherit" font-size="54" font-weight="900" fill="#fff" text-anchor="middle">+</text>
    <text x="144" y="96" font-family="inherit" font-size="54" font-weight="900" fill="#fff" text-anchor="middle">−</text>
    <rect x="64" y="124" width="72" height="56" rx="16" fill="#8E7CFF"/><text x="100" y="166" font-family="inherit" font-size="42" font-weight="900" fill="#fff" text-anchor="middle">=</text></svg>`,
  icoHoras:`<svg viewBox="0 0 200 200"><circle cx="100" cy="104" r="78" fill="#fff" stroke="#FFB91F" stroke-width="12"/>
    <g fill="#26324a"><circle cx="100" cy="40" r="5"/><circle cx="164" cy="104" r="5"/><circle cx="100" cy="168" r="5"/><circle cx="36" cy="104" r="5"/></g>
    <line x1="100" y1="104" x2="100" y2="56" stroke="#FF5D5D" stroke-width="8" stroke-linecap="round"/>
    <line x1="100" y1="104" x2="134" y2="120" stroke="#26324a" stroke-width="10" stroke-linecap="round"/><circle cx="100" cy="104" r="9" fill="#26324a"/>
    <rect x="62" y="14" width="22" height="18" rx="6" fill="#FFB91F"/><rect x="116" y="14" width="22" height="18" rx="6" fill="#FFB91F"/></svg>`,
  icoTab:`<svg viewBox="0 0 200 200"><g font-family="inherit" font-weight="900" text-anchor="middle">
    <rect x="24" y="24" width="152" height="152" rx="26" fill="#8E7CFF"/>
    <text x="100" y="94" font-size="58" fill="#fff">7×8</text>
    <rect x="46" y="112" width="108" height="48" rx="14" fill="#fff"/><text x="100" y="150" font-size="38" fill="#6b5ad1">56</text></g></svg>`,
  icoOrto:`<svg viewBox="0 0 200 200">
    <rect x="22" y="36" width="130" height="128" rx="16" fill="#fff" stroke="#cfd6df" stroke-width="4"/>
    <g stroke="#e3e8ef" stroke-width="3"><line x1="36" y1="120" x2="138" y2="120"/><line x1="36" y1="146" x2="138" y2="146"/></g>
    <text x="84" y="108" font-family="inherit" font-size="70" font-weight="900" fill="#FF6B6B" text-anchor="middle">ç</text>
    <g transform="rotate(35 160 100)"><rect x="148" y="20" width="24" height="104" rx="5" fill="#FFC93C" stroke="#E6A700" stroke-width="3"/>
    <rect x="148" y="20" width="24" height="16" fill="#FF7AA8"/><polygon points="148,124 172,124 160,156" fill="#F6E1C4" stroke="#c9a24b" stroke-width="2"/></g></svg>`,
  tresEstrelas:`<svg viewBox="0 0 300 130"><defs>
    <linearGradient id="st" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE164"/><stop offset="1" stop-color="#FFB21F"/></linearGradient></defs>
    <g fill="url(#st)" stroke="#E6990F" stroke-width="5" stroke-linejoin="round">
    <polygon transform="translate(20 34) scale(.8) rotate(-12 50 50)" points="50,2 62,36 98,37 69,58 80,94 50,73 20,94 31,58 2,37 38,36"/>
    <polygon transform="translate(100 4)" points="50,2 62,36 98,37 69,58 80,94 50,73 20,94 31,58 2,37 38,36"/>
    <polygon transform="translate(200 34) scale(.8) rotate(12 50 50)" points="50,2 62,36 98,37 69,58 80,94 50,73 20,94 31,58 2,37 38,36"/></g></svg>`
};

/* ---------- Logótipo (blocos de brincar A·b·c) ---------- */
const LOGO = `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"><defs>
  <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FF8A80"/><stop offset=".55" stop-color="#B07CF0"/><stop offset="1" stop-color="#7B6CF6"/></linearGradient></defs>
  <rect x="6" y="6" width="188" height="188" rx="54" fill="url(#lg)"/>
  <ellipse cx="78" cy="40" rx="58" ry="22" fill="#fff" opacity=".16"/>
  <g font-family="'Baloo 2','Arial Rounded MT Bold','Nunito','Verdana',sans-serif" font-weight="900" text-anchor="middle">
    <g transform="rotate(-8 100 72)"><rect x="70" y="44" width="60" height="60" rx="14" fill="#C9473F"/><rect x="70" y="38" width="60" height="60" rx="14" fill="#FF6B6B"/>
      <text x="100" y="87" font-size="46" fill="#fff">c</text></g>
    <rect x="38" y="104" width="62" height="62" rx="15" fill="#D99A00"/><rect x="38" y="97" width="62" height="62" rx="15" fill="#FFC93C"/>
    <text x="69" y="146" font-size="48" fill="#fff">A</text>
    <rect x="104" y="104" width="62" height="62" rx="15" fill="#008C83"/><rect x="104" y="97" width="62" height="62" rx="15" fill="#00BFB2"/>
    <text x="135" y="146" font-size="48" fill="#fff">b</text></g>
  <path d="M156 30 l5 12 12 5 -12 5 -5 12 -5 -12 -12 -5 12 -5 z" fill="#fff"/>
  <circle cx="40" cy="64" r="5" fill="#fff" opacity=".8"/></svg>`;

/* ícones da interface (brancos, 24x24) */
const UI = {
  home:'<svg viewBox="0 0 24 24"><path d="M3 11.2 12 3.5l9 7.7" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M5.5 10v9.2c0 .7.5 1.3 1.2 1.3H10v-5.5h4v5.5h3.3c.7 0 1.2-.6 1.2-1.3V10" fill="#fff"/></svg>',
  ear:'<svg viewBox="0 0 24 24"><path d="M3 9.5h4l5-4.5v14l-5-4.5H3z" fill="#fff" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" fill="none" stroke="#fff" stroke-width="2.3" stroke-linecap="round"/></svg>',
  bulb:'<svg viewBox="0 0 24 24"><path d="M12 2.5a7 7 0 0 0-4.2 12.6c.7.6 1.2 1.4 1.2 2.4h6c0-1 .5-1.8 1.2-2.4A7 7 0 0 0 12 2.5z" fill="#fff"/><rect x="9" y="18.6" width="6" height="2.4" rx="1.2" fill="#fff"/></svg>'
};
const STAR = on => `<svg viewBox="0 0 24 24"><polygon points="12,1.8 15,8.6 22.4,9.2 16.8,14.1 18.5,21.4 12,17.6 5.5,21.4 7.2,14.1 1.6,9.2 9,8.6" fill="${on?'#FFC93C':'#E3E8EF'}" stroke="${on?'#E6990F':'#CBD3DD'}" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
